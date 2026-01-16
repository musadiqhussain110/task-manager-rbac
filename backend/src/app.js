const express = require("express");
const cors = require("cors"); // ✅ import cors
const dotenv = require("dotenv");
const connectDB = require("./config/db"); // your MongoDB connection file

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(express.json()); // parse JSON body
app.use(cors());         // ✅ enable CORS so React can talk to backend

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));
app.use("/api/projects", require("./routes/projectRoutes"));


// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
