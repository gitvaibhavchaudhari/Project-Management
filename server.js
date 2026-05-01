const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const authRoutes = require("../routes/authRoutes");
const projectRoutes = require("../routes/projectRoutes");
const taskRoutes = require("../routes/taskRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// 👉 Serve frontend files
app.use(express.static(path.join(__dirname, "../frontend")));

// 👉 Fix Cannot GET /
app.get("/", (req, res) => {
  res.redirect("/login.html");
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/tasks", taskRoutes);

// MongoDB Connection
mongoose.connect("mongodb+srv://ethara:5v9IzVh1Aj3aUSyM@cluster0.1vd5e3a.mongodb.net/?retryWrites=true&w=majority")
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB error:", err));

// Start server
app.listen(5000, () => console.log("Server running on port 5000"));