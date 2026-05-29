const router = require("express").Router();
const { authMiddleware } = require("../middleware/authMiddleware");
const {
  analyzeJDController,
  rewriteBulletController,
  coverLetterController,
} = require("../controllers/aiController");

console.log("Loading AI routes...");

router.post("/analyze-jd", authMiddleware, analyzeJDController);
router.post("/rewrite-bullet", authMiddleware, rewriteBulletController);
router.post("/cover-letter", authMiddleware, coverLetterController);

module.exports = router;
