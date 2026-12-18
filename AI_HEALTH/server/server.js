const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { connectDB } = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const aiRoutes = require("./routes/aiRoutes");            // NEW (1)
const authMiddleware = require("./middleware/authMiddleware");

const app = express();

app.use(cors({
  origin: process.env.CLIENT_ORIGIN || "http://localhost:5173"
}));

app.use(express.json());

// Authentication routes
app.use("/api/auth", authRoutes);

// AI chat route (login required)
app.use("/api/ai-chat", authMiddleware, aiRoutes);        // NEW (2)

// Home route
app.get("/", (req, res) => {
  res.send("ApexHealth AI API is running with PostgreSQL.");
});

// Protected route
app.get("/api/protected", authMiddleware, (req, res) => {
  res.json({
    message: "You have accessed a protected API!",
    userId: req.user.id
  });
});

const PORT = process.env.PORT || 5000;

async function startServer() {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });

  } catch (error) {
    console.error("Unable to start API:", error.message);
    process.exit(1);
  }
}

startServer();