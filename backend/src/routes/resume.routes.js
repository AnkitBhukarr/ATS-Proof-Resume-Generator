const router = require('express').Router();
const { authMiddleware } = require('../middleware/authMiddleware');
const { planGuard } = require('../middleware/planGuard');
const {
  createResume, getResumes, generatePDF,
} = require('../controllers/resumeController');

router.get('/', authMiddleware, getResumes);
router.post('/', authMiddleware, planGuard({ freeLimit: 1 }), createResume);
router.post('/pdf', authMiddleware, generatePDF);

module.exports = router;