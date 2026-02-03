const mongoose = require("mongoose");

const itemSchema = mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: "User",
    },
    // --- CAPTURE DATA ---
    content: { type: String, required: true }, // The main text/url
    title: { type: String },
    type: {
      type: String,
      enum: ["note", "url", "idea", "task"],
      default: "note",
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high"],
      default: "medium",
    },

    // --- INTELLIGENCE DATA (Hidden initially) ---
    aiSummary: { type: String },
    recallPrompts: [String], // Array of questions for active recall
    complexity: { type: String },

    // --- REVIEW ENGINE (Spaced Repetition) ---
    reviewCount: { type: Number, default: 0 },
    lastReviewedAt: { type: Date, default: Date.now },
    nextReviewAt: {
      type: Date,
      default: () => Date.now() + 24 * 60 * 60 * 1000,
    }, // Default: Due tomorrow
    interval: { type: Number, default: 1 }, // Current gap in days

    // --- SYSTEM FLAGS ---
    isArchived: { type: Boolean, default: false },
  },
  {
    timestamps: true, // Auto-creates createdAt and updatedAt
  },
);

module.exports = mongoose.model("Item", itemSchema);
