const mongoose = require('mongoose');

const resumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  data: {
    personal:  { type: Object, default: {} },
    education: { type: Array,  default: [] },
    experience:{ type: Array,  default: [] },
    skills:    { type: Array,  default: [] },
    atsScore:  { type: Number, default: 0 },
    matchedKeywords: { type: Array, default: [] },
  },
}, { timestamps: true });

resumeSchema.index({ userId: 1, createdAt: -1 });

module.exports = mongoose.model('Resume', resumeSchema);