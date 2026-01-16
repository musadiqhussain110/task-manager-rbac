import React, { useEffect, useState } from "react";
import axios from "../services/axios";
import { toast } from "react-toastify";
import "../tasks.css";

const Tasks = ({ setToken }) => {
  const [tasks, setTasks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [title, setTitle] = useState("");
  const [project, setProject] = useState("");
  const [status, setStatus] = useState("todo");
  const [priority, setPriority] = useState("medium");

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  const fetchTasks = async () => {
    try {
      const res = await axios.get("/api/tasks");
      setTasks(res.data.tasks);
    } catch (error) {
      toast.error("Failed to fetch tasks");
    }
  };

  const fetchProjects = async () => {
    try {
      const res = await axios.get("/api/projects");
      setProjects(res.data.projects || []);
      if (res.data.projects.length > 0) setProject(res.data.projects[0]._id);
    } catch (error) {
      toast.error("Failed to fetch projects");
    }
  };

  const createTask = async (e) => {
    e.preventDefault();
    try {
      await axios.post("/api/tasks", {
        title,
        project,
        status,
        priority,
      });
      setTitle("");
      fetchTasks();
      toast.success("Task created successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create task");
    }
  };

  const updateTask = async (id, currentTitle) => {
    const newTitle = prompt("Enter new task title", currentTitle);
    if (!newTitle) return;
    try {
      await axios.put(`/api/tasks/${id}`, { title: newTitle });
      fetchTasks();
      toast.success("Task updated");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update task");
    }
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`/api/tasks/${id}`);
      fetchTasks();
      toast.success("Task deleted");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete task");
    }
  };

  useEffect(() => {
    fetchTasks();
    fetchProjects();
  }, []);

  return (
    <div className="tasks-wrapper">
      <div className="tasks-container">
        <h2>My Tasks</h2>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>

        <form onSubmit={createTask} style={{ marginBottom: "20px" }}>
          <input
            type="text"
            placeholder="Task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            style={{ padding: "8px", marginRight: "10px", width: "200px" }}
          />

          <select
            value={project}
            onChange={(e) => setProject(e.target.value)}
            style={{ padding: "8px", marginRight: "10px" }}
          >
            {projects.map((p) => (
              <option key={p._id} value={p._id}>
                {p.name}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            style={{ padding: "8px", marginRight: "10px" }}
          >
            <option value="todo">To Do</option>
            <option value="in-progress">In Progress</option>
            <option value="done">Done</option>
          </select>

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            style={{ padding: "8px", marginRight: "10px" }}
          >
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>

          <button type="submit" style={{ padding: "8px 12px" }}>
            Add Task
          </button>
        </form>

        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task._id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "10px" }}>
              <span>
                <strong>{task.title}</strong> | {task.project.name} | {task.status}
              </span>
              <div>
                <button onClick={() => updateTask(task._id, task.title)}>✏️</button>
                <button onClick={() => deleteTask(task._id)}>❌</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Tasks;
