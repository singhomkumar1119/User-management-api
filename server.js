const express = require("express");

const logger = require("./middleware/logger");
const auth = require("./middleware/auth");
const usersRouter = require("./routes/users");

const app = express();
const PORT = process.env.PORT || 3000;

// Global middleware
app.use(express.json());
app.use(logger); // logs every request

// Health check (no auth required, useful for quick testing)
app.get("/", (req, res) => {
  res.status(200).json({ message: "User Management API is running" });
});

// Auth middleware protects everything under /users
app.use("/users", auth, usersRouter);

// Catch-all 404 handler
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

// Centralized error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Something went wrong on the server" });
});

app.listen(PORT, () => {
  console.log(`User Management API listening on http://localhost:${PORT}`);
});
