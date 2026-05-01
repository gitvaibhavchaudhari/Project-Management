const express = require("express");
const Project = require("../models/Project");
const auth = require("../middleware/auth");
const role = require("../middleware/role");

const router = express.Router();

// Create project (Admin only)
router.post("/", auth, role("admin"), async (req, res) => {
  const project = new Project(req.body);
  await project.save();
  res.json(project);
});

// Get projects
router.get("/", auth, async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});

module.exports = router;