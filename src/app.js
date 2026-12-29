import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

// Basic configuration
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public")); // understood it make accesible to public user test it http://localhost:3000/images/Rolls-Royce_image.png
app.use(cookieParser());

// CORS configurations
app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173", // ?. is called Optional Chaining in JavaScript.
    // "If CORS_ORIGIN is not null or undefined, call split(","). Otherwise, return undefined without throwing an error."
    credentials: true,
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// import routes
import healthCheckRouter from "./routes/healthCheck.routes.js";
import authRouter from "./routes/auth.routes.js";
import todoListRouter from "./routes/todoList.routes.js";
import taskRouter from "./routes/task.routes.js";
import subTaskRouter from "./routes/subTask.routes.js";
import noteRouter from "./routes/note.routes.js";

app.use("/api/v1/healthCheck", healthCheckRouter);
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/todoLists", todoListRouter);
app.use("/api/v1/tasks", taskRouter);
app.use("/api/v1/sub-tasks", subTaskRouter);
app.use("/api/v1/notes", noteRouter);
app.use((err, req, res, next) => {
  if (res.headersSent) return next(err);

  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Something went wrong",
    errors: err.errors || [],
  });
});

app.get("/", (req, res) => {
  res.send("Hello, World!");
});

export default app;
