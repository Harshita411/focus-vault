const asyncHandler = require("express-async-handler");
const Item = require("../models/Item");
// 👇 IMPORT THE WORKING SERVICE
const { generateAIInsights } = require("../services/aiService");

// @desc    Capture a new item
// @route   POST /api/items
const createItem = asyncHandler(async (req, res) => {
  const { content, title, type, priority, dueDate } = req.body;

  if (!content) {
    res.status(400);
    throw new Error("Please add content");
  }

  // 1. Calculate Review Date (Default: Tomorrow)
  const initialNextReview = dueDate
    ? new Date(dueDate)
    : new Date(Date.now() + 24 * 60 * 60 * 1000);

  // 2. Save Basic Item Immediately (Fast UI)
  const item = await Item.create({
    user: req.user.id,
    content,
    title: title || content.substring(0, 30) + "...",
    type: type || "note",
    priority: priority || "medium",
    nextReviewAt: initialNextReview,
  });

  // Respond to user immediately
  res.status(201).json(item);

  // 3. Trigger AI in Background
  // We call your WORKING service here
  generateAIInsights(content).then(async (aiData) => {
    if (aiData) {
      // Update the item with the AI magic
      item.aiSummary = aiData.summary;
      item.complexity = aiData.complexity;

      // If the AI gave us tags, add them
      if (aiData.tags && Array.isArray(aiData.tags)) {
        item.tags = aiData.tags;
      }

      // If user didn't provide a title, use the AI one
      if (!title && aiData.title) {
        item.title = aiData.title;
      }

      await item.save();
      console.log(`✅ DB Updated with AI Intelligence for: ${item.title}`);
    }
  });
});

// @desc    Get Dashboard Items
// @route   GET /api/items
const getItems = asyncHandler(async (req, res) => {
  const items = await Item.find({ user: req.user.id, isArchived: false });

  const scoredItems = items.map((item) => {
    const now = new Date();
    const itemObj = item.toObject();

    itemObj.isDue = new Date(item.nextReviewAt) <= now;
    const daysSinceReview = Math.max(
      0,
      (now - new Date(item.lastReviewedAt)) / (1000 * 60 * 60 * 24),
    );

    const priorityMap = { high: 3, medium: 2, low: 1 };
    const pScore = priorityMap[item.priority] || 1;

    let score = pScore * daysSinceReview;
    if (itemObj.isDue) score += 100;

    itemObj.attentionScore = score;
    return itemObj;
  });

  scoredItems.sort((a, b) => b.attentionScore - a.attentionScore);

  res.status(200).json(scoredItems);
});

// @desc    Review an item
// @route   POST /api/items/:id/review
const reviewItem = asyncHandler(async (req, res) => {
  const item = await Item.findById(req.params.id);

  if (!item) {
    res.status(404);
    throw new Error("Item not found");
  }

  if (item.user.toString() !== req.user.id) {
    res.status(401);
    throw new Error("User not authorized");
  }

  const newInterval = item.interval * 2;
  item.reviewCount += 1;
  item.interval = newInterval;
  item.lastReviewedAt = Date.now();
  item.nextReviewAt = new Date(Date.now() + newInterval * 24 * 60 * 60 * 1000);

  await item.save();

  res.status(200).json(item);
});

module.exports = {
  createItem,
  getItems,
  reviewItem,
};
