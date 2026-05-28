const router = require('express').Router();
const { authMiddleware } = require('../middleware/authMiddleware');
const {
  createSession, handleWebhook,
} = require('../controllers/paymentController');

router.post('/create-session', authMiddleware, createSession);
router.post('/webhook', handleWebhook); // Raw body — no auth, Stripe signs it

module.exports = router;