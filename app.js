const express = require("express");

const app = express();
app.use(express.json());

let tasks = [
  {
    id: 1,
    title: "Set up environment",
    description: "Install Node.js, npm, and git",
    completed: true,
  },
];

let nextId = 2;

function isValidTask(task) {
  return (
    task &&
    typeof task.title === "string" &&
    typeof task.description === "string" &&
    typeof task.completed === "boolean"
  );
}

app.post("/tasks", (req, res) => {
  const { title, description, completed } = req.body;
  if (
    typeof title !== "string" ||
    typeof description !== "string" ||
    typeof completed !== "boolean"
  ) {
    return res.status(400).json({ message: "Invalid task data" });
  }
  const newTask = { id: nextId++, title, description, completed };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

app.get("/tasks", (req, res) => {
  res.status(200).json(tasks);
});

app.get("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find((t) => t.id === id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.status(200).json(task);
});

app.put("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return res.status(404).json({ message: "Task not found" });
  if (!isValidTask(req.body)) return res.status(400).json({ message: "Invalid task data" });
  tasks[index] = { id, ...req.body };
  res.status(200).json(tasks[index]);
});

app.delete("/tasks/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = tasks.findIndex((t) => t.id === id);
  if (index === -1) return res.status(404).json({ message: "Task not found" });
  tasks.splice(index, 1);
  res.status(200).json({ message: "Task deleted successfully" });
});

module.exports = app;