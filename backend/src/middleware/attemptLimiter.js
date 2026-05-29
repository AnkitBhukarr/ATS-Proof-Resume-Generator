const ApiCall = require("../models/ApiCall");

async function checkAttemptLimit(req, res, next) {
  if (req.user.plan === "pro") return next(); // Pro users: unlimited

  try {
    // Count API calls in last 30 days
    const thirtyDaysAgo = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
    const count = await ApiCall.countDocuments({
      userId: req.user.id,
      createdAt: { $gte: thirtyDaysAgo }
    });

    if (count >= 10) {
      return res.status(429).json({
        error: "Free plan limit reached. You have used 10 AI attempts this month.",
        remaining: 0,
        upgradeRequired: true
      });
    }

    // Log the API call
    await ApiCall.create({
      userId: req.user.id,
      feature: req.body.feature || "api-call"
    });

    res.locals.remaining = 10 - count - 1; // -1 for the call we just logged
    next();
  } catch (err) {
    next(err);
  }
}

module.exports = { checkAttemptLimit };
