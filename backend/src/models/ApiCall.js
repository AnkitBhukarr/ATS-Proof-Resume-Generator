const mongoose = require("mongoose");

const apiCallSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  feature: { type: String, enum: ["analyze-jd", "rewrite-bullet", "cover-letter"], required: true },
  createdAt: { type: Date, default: Date.now, expires: 2592000 } // Auto-delete after 30 days
});

module.exports = mongoose.model("ApiCall", apiCallSchema);
