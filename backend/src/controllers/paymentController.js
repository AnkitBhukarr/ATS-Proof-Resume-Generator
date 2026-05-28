const { createCheckoutSession, constructWebhookEvent } = require('../services/stripeService');
const User = require('../models/User');

async function createSession(req, res, next) {
  try {
    const { url, sessionId } = await createCheckoutSession({
      userId: req.user.id,
      userEmail: req.user.email,
    });
    res.json({ url, sessionId });
  } catch (err) {
    next(err);
  }
}

async function handleWebhook(req, res) {
  const sig = req.headers['stripe-signature'];

  let event;
  try {
    event = constructWebhookEvent(req.body, sig);
  } catch (err) {
    console.error('Webhook signature verification failed:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  // Upgrade user immediately on payment confirmation
  if (event.type === 'checkout.session.completed') {
    const session = event.data.object;
    const userId = session.metadata?.userId;
    if (userId) {
      await User.findByIdAndUpdate(userId, { plan: 'pro', stripeCustomerId: session.customer });
      console.log(`User ${userId} upgraded to Pro`);
    }
  }

  // Downgrade on subscription cancellation
  if (event.type === 'customer.subscription.deleted') {
    const customerId = event.data.object.customer;
    await User.findOneAndUpdate({ stripeCustomerId: customerId }, { plan: 'free' });
  }

  res.json({ received: true });
}

module.exports = { createSession, handleWebhook };