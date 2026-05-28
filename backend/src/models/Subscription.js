const mongoose = require('mongoose');

const subscriptionSchema = new mongoose.Schema({
  userId:             { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  stripeSubscriptionId: { type: String, required: true },
  stripeCustomerId:   { type: String, required: true },
  status:             { type: String, enum: ['active', 'canceled', 'past_due'], default: 'active' },
  currentPeriodEnd:   { type: Date },
}, { timestamps: true });

module.exports = mongoose.model('Subscription', subscriptionSchema);