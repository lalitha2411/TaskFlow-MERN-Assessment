import Task from "../models/Task.js";

const allowedStatuses = ["Pending", "In Progress", "Completed"];
const allowedPriorities = ["Low", "Medium", "High"];

export async function getTasks(req, res) {
  const { search = "", status = "All", priority = "All" } = req.query;
  const filter = {};
  if (search.trim()) filter.$or = [
    { title: { $regex: search.trim(), $options: "i" } },
    { description: { $regex: search.trim(), $options: "i" } }
  ];
  if (status !== "All") {
    if (!allowedStatuses.includes(status)) return res.status(400).json({ message: "Invalid status filter" });
    filter.status = status;
  }
  if (priority !== "All") {
    if (!allowedPriorities.includes(priority)) return res.status(400).json({ message: "Invalid priority filter" });
    filter.priority = priority;
  }
  const tasks = await Task.find(filter).sort({ createdAt: -1 });
  res.json({ tasks });
}

export async function createTask(req, res) {
  const { title, description = "", status = "Pending", priority = "Medium", dueDate = null } = req.body;
  if (typeof title !== "string" || !title.trim()) return res.status(400).json({ message: "A task title is required" });
  if (!allowedStatuses.includes(status)) return res.status(400).json({ message: "Invalid task status" });
  if (!allowedPriorities.includes(priority)) return res.status(400).json({ message: "Invalid task priority" });
  if (dueDate && Number.isNaN(Date.parse(dueDate))) return res.status(400).json({ message: "Due date is invalid" });
  const task = await Task.create({ title: title.trim(), description, status, priority, dueDate: dueDate || null });
  res.status(201).json({ task });
}

export async function updateTask(req, res) {
  const updates = {};
  for (const key of ["title", "description", "status", "priority", "dueDate"]) {
    if (Object.hasOwn(req.body, key)) updates[key] = req.body[key];
  }
  if (Object.hasOwn(updates, "title") && (typeof updates.title !== "string" || !updates.title.trim()))
    return res.status(400).json({ message: "Task title cannot be empty" });
  if (updates.status && !allowedStatuses.includes(updates.status)) return res.status(400).json({ message: "Invalid task status" });
  if (updates.priority && !allowedPriorities.includes(updates.priority)) return res.status(400).json({ message: "Invalid task priority" });
  if (updates.dueDate && Number.isNaN(Date.parse(updates.dueDate))) return res.status(400).json({ message: "Due date is invalid" });
  if (updates.title) updates.title = updates.title.trim();
  const task = await Task.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ task });
}

export async function deleteTask(req, res) {
  const task = await Task.findByIdAndDelete(req.params.id);
  if (!task) return res.status(404).json({ message: "Task not found" });
  res.json({ message: "Task deleted successfully" });
}