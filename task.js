const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  title: String,
  description: String,
  projectId: String,
  assignedTo: String,
  status: { type: String, default: "todo" },
  deadline: String
});

module.exports = mongoose.model("Task", taskSchema);