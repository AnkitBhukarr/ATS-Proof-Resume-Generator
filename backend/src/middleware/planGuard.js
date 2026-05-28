const Resume = require('../models/Resume');

/**
 * Guard that enforces plan limits on specific routes.
 * @param {{ freeLimit: number }} options
 */
function planGuard({ freeLimit = 1 } = {}) {
  return async (req, res, next) => {
    if (req.user.plan === 'pro') return next(); // Pro users: unlimited

    try {
      const count = await Resume.countDocuments({ userId: req.user.id });
      if (count >= freeLimit) {
        return res.status(403).json({
          error: `Free plan allows ${freeLimit} resume. Upgrade to Pro for unlimited resumes.`,
          upgradeRequired: true,
        });
      }
      next();
    } catch (err) {
      next(err);
    }
  };
}

module.exports = { planGuard };