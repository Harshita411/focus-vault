const express = require("express");
const router = express.Router();
// 👇 Verify this path matches your file structure
const {
  registerUser,
  loginUser,
  getMe,
} = require("../controllers/authController");
const { protect } = require("../middleware/authMiddleware");

router.post("/", registerUser); // Register
router.post("/login", loginUser); // Login
router.get("/me", protect, getMe); // Get User Info

module.exports = router;
