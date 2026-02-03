const express = require("express");
const router = express.Router();
const {
  createItem,
  getItems,
  reviewItem,
} = require("../controllers/itemController");
const { protect } = require("../middleware/authMiddleware");

// All routes are protected (must be logged in)
router
  .route("/")
  .get(protect, getItems) // Get dashboard
  .post(protect, createItem); // Save new item

router.route("/:id/review").post(protect, reviewItem); // Complete a review

module.exports = router;
