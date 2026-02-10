import "dotenv/config";
import express from "express";
import cors from "cors";
import { handleDemo } from "./routes/demo";
import * as projects from "./routes/projects";

export function createServer() {
  const app = express();

  // Middleware
  app.use(cors());
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));

  // Example API routes
  app.get("/api/ping", (_req, res) => {
    const ping = process.env.PING_MESSAGE ?? "ping";
    res.json({ message: ping });
  });

  app.get("/api/demo", handleDemo);

  // Project API routes
  app.get("/api/projects", projects.getProjects);
  app.get("/api/projects/:id", projects.getProject);
  app.post("/api/projects", projects.createProject);
  app.patch("/api/projects/:id", projects.updateProject);
  app.delete("/api/projects/:id", projects.deleteProject);

  return app;
}
