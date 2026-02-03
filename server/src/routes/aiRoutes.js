const express = require("express");
const router = express.Router();
const { expandContent } = require("../controllers/aiController");
const { protect } = require("../middleware/authMiddleware");

// Protect this route so only logged-in users can use your AI quota
router.post("/expand", protect, expandContent);

module.exports = router;
