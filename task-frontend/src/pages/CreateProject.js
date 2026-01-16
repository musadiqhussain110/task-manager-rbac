// pages/CreateProject.js
import React, { useState, useEffect } from "react";
import axios from "axios";

const CreateProject = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [members, setMembers] = useState([]);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      const { data } = await axios.get("/api/users");
      setUsers(data);
    };
    fetchUsers();
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();
    await axios.post(
      "/api/projects",
      { name, description, members },
      { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
    );
    alert("Project created!");
  };

  return (
    <form onSubmit={submitHandler}>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Project Name" />
      <textarea value={description} onChange={(e) => setDescription(e.target.value)} placeholder="Description" />
      <select multiple value={members} onChange={(e) => setMembers([...e.target.selectedOptions].map(o => o.value))}>
        {users.map((u) => (
          <option key={u._id} value={u._id}>{u.name}</option>
        ))}
      </select>
      <button type="submit">Create Project</button>
    </form>
  );
};

export default CreateProject;
