require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const connectDB = require("./src/config/db"); // Points to db.js

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use("/api/users", require("./src/routes/authRoutes"));
app.use("/api/items", require("./src/routes/itemRoutes"));
app.use("/api/ai", require("./src/routes/aiRoutes"));

// --- ROUTES ---
// This line was likely the issue. It must point to the FILE, not just the folder.
app.use("/api/users", require("./src/routes/authRoutes"));

app.get("/", (req, res) => {
  res.json({ message: "focusVault API is online" });
});

// Start Server
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ Server running on http://localhost:${PORT}`);
  });
});
