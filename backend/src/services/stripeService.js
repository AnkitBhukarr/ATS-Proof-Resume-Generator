const Stripe = require('stripe');

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const PRO_PRICE_ID = process.env.STRIPE_PRO_PRICE_ID; // Set in Stripe dashboard

/**
 * Create a Stripe Checkout Session for Pro plan upgrade.
 */
async function createCheckoutSession({ userId, userEmail, successUrl, cancelUrl }) {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card'],
    mode: 'subscription',
    customer_email: userEmail,
    line_items: [{ price: PRO_PRICE_ID, quantity: 1 }],
    success_url: successUrl || `${process.env.CLIENT_URL}/dashboard?upgraded=true`,
    cancel_url: cancelUrl || `${process.env.CLIENT_URL}/pricing`,
    metadata: { userId },
  });

  return { url: session.url, sessionId: session.id };
}

/**
 * Verify a Stripe webhook signature and return the event.
 */
function constructWebhookEvent(rawBody, signature) {
  return stripe.webhooks.constructEvent(
    rawBody,
    signature,
    process.env.STRIPE_WEBHOOK_SECRET
  );
}

module.exports = { createCheckoutSession, constructWebhookEvent };