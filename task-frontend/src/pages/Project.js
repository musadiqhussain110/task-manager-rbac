import React, { useEffect, useState } from "react";
import axios from "../services/axios";
import { toast } from "react-toastify";
import "../tasks.css";

const Tasks = ({ setToken }) => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  const fetchTasks = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get("/api/tasks", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setTasks(res.data.tasks);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to fetch tasks");
    }
  };

  const createTask = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.post(
        "/api/tasks",
        { title, project: "6966851fe8f0696f7b43508d" }, // <-- Replace with actual project ID
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setTitle("");
      fetchTasks();
      toast.success("Task created successfully");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to create task");
    }
  };

  const deleteTask = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`/api/tasks/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchTasks();
      toast.success("Task deleted");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to delete task");
    }
  };

  const updateTask = async (id, currentTitle) => {
    const newTitle = prompt("Enter new task title", currentTitle);
    if (!newTitle) return;

    try {
      const token = localStorage.getItem("token");
      await axios.put(
        `/api/tasks/${id}`,
        { title: newTitle },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchTasks();
      toast.success("Task updated");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update task");
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <div className="tasks-wrapper">
      <div className="tasks-container">
        <h2>My Tasks</h2>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>

        <form onSubmit={createTask}>
          <input
            type="text"
            placeholder="New task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
          <button type="submit">Add Task</button>
        </form>

        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task._id}>
              <span className="task-title">{task.title}</span>
              <div>
                <button onClick={() => updateTask(task._id, task.title)}>
                  ✏️
                </button>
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
