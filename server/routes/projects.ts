import { RequestHandler } from "express";
import { Project } from "@shared/api";

// In-memory store for demonstration. In a real app, this would be a database.
let projects: Project[] = [];

export const getProjects: RequestHandler = (req, res) => {
  res.json(projects);
};

export const createProject: RequestHandler = (req, res) => {
  const project: Project = req.body;
  projects.push(project);
  res.json(project);
};

export const updateProject: RequestHandler = (req, res) => {
  const { id } = req.params;
  const updates: Partial<Project> = req.body;
  projects = projects.map((p) => (p.id === id ? { ...p, ...updates } : p));
  const updated = projects.find((p) => p.id === id);
  res.json(updated);
};

export const deleteProject: RequestHandler = (req, res) => {
  const { id } = req.params;
  projects = projects.filter((p) => p.id !== id);
  res.sendStatus(204);
};

export const getProject: RequestHandler = (req, res) => {
  const { id } = req.params;
  const project = projects.find((p) => p.id === id);
  if (project) {
    res.json(project);
  } else {
    res.status(404).json({ message: "Project not found" });
  }
};
