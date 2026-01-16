const Task = require("../models/Tasks");
const Project = require("../models/Project");

/**
 * GET TASKS
 * Owner OR Project Member OR Assignee can see tasks
 */
exports.getTasks = async (req, res) => {
  try {
    const filter = {};
    if (req.query.project) filter.project = req.query.project;
    if (req.query.status) filter.status = req.query.status;
    if (req.query.assignee) filter.assignee = req.query.assignee;

    const tasks = await Task.find(filter)
      .populate("project", "name owner members")
      .populate("assignee", "name email");

    const userId = req.user._id.toString();

    const visibleTasks = tasks.filter((task) => {
      if (!task.project) return false;

      const ownerId = task.project.owner?.toString();
      const memberIds = task.project.members
        ? task.project.members.map(String)
        : [];
      const assigneeId = task.assignee?._id?.toString();

      return (
        ownerId === userId ||
        memberIds.includes(userId) ||
        assigneeId === userId
      );
    });

    res.json({ tasks: visibleTasks });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

/**
 * CREATE TASK
 * Only Project Owner or Member can create task
 */
exports.createTask = async (req, res) => {
  try {
    const { title, description, project, assignee, status, priority, dueDate } =
      req.body;

    const proj = await Project.findById(project);
    if (!proj) return res.status(404).json({ message: "Project not found" });

    const userId = req.user._id.toString();
    const ownerId = proj.owner.toString();
    const memberIds = proj.members ? proj.members.map(String) : [];

    if (ownerId !== userId && !memberIds.includes(userId)) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const task = await Task.create({
      title,
      description,
      project,
      assignee,
      status: status || "todo",
      priority: priority || "medium",
      dueDate,
    });

    res.status(201).json({ message: "Task created", task });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

/**
 * UPDATE TASK
 * Owner OR Member OR Assignee can update task
 */
exports.updateTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate("project");
    if (!task) return res.status(404).json({ message: "Task not found" });

    const project = task.project;
    if (!project)
      return res.status(404).json({ message: "Project not found" });

    const userId = req.user._id.toString();
    const ownerId = project.owner?.toString();
    const memberIds = project.members ? project.members.map(String) : [];
    const assigneeId = task.assignee ? task.assignee.toString() : null;

    if (
      ownerId !== userId &&
      !memberIds.includes(userId) &&
      assigneeId !== userId
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const { title, description, assignee, status, priority, dueDate } = req.body;

    if (title !== undefined) task.title = title;
    if (description !== undefined) task.description = description;
    if (assignee !== undefined) task.assignee = assignee;
    if (status !== undefined) task.status = status;
    if (priority !== undefined) task.priority = priority;
    if (dueDate !== undefined) task.dueDate = dueDate;

    await task.save();
    res.json({ message: "Task updated", task });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};

/**
 * DELETE TASK
 * Owner OR Member OR Assignee can delete task
 */
exports.deleteTask = async (req, res) => {
  try {
    const task = await Task.findById(req.params.id).populate("project");
    if (!task) return res.status(404).json({ message: "Task not found" });

    const project = task.project;
    if (!project)
      return res.status(404).json({ message: "Project not found" });

    const userId = req.user._id.toString();
    const ownerId = project.owner?.toString();
    const memberIds = project.members ? project.members.map(String) : [];
    const assigneeId = task.assignee ? task.assignee.toString() : null;

    if (
      ownerId !== userId &&
      !memberIds.includes(userId) &&
      assigneeId !== userId
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    await task.deleteOne();
    res.json({ message: "Task deleted" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};
