import express from "express";
import cors from "cors";
import taskRoutes from "./routes/taskRoutes.js";
import { loggerMiddleware } from "./middleware/loggerMiddleware.js";
import { notFoundMiddleware } from "./middleware/notFoundMiddleware.js";
import { errorMiddleware } from "./middleware/errorMiddleware.js";

const app = express();

app.use(loggerMiddleware);
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  const timestamp = new Date().toISOString();
  res.status(200).json({
    status: "ok",
    message: "DevTrack API is running",
    timestamp,
  });
});

app.use("/api/tasks", taskRoutes);
app.use(notFoundMiddleware);
app.use(errorMiddleware);

export default app;
