import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import Problem from "./models/Problem.js";
import { companyTagSource } from "./company-tag-source.js";
import { companyLogoPath } from "./company-logo.js";
import { seedDatabase } from "./seed-data.js";

const app = express();
const port = Number(process.env.PORT) || 5000;
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const clientBuild = path.join(root, "client", "dist");
const progressStatuses = new Set(["not_started", "self_solved", "hint_used", "solution_viewed"]);

function getProgressStatus(problem) {
  return progressStatuses.has(problem.progressStatus)
    ? problem.progressStatus
    : problem.completed ? "self_solved" : "not_started";
}

app.use(express.json({ limit: "16kb" }));

app.get("/api/health", (_request, response) => {
  response.json({ status: mongoose.connection.readyState === 1 ? "ok" : "disconnected" });
});

app.get("/api/problems", async (_request, response) => {
  const documents = await Problem.find()
    .sort({ structureOrder: 1, patternOrder: 1, problemOrder: 1 })
    .lean();

  const structures = [];
  const patternsById = new Map();

  for (const document of documents) {
    let structure = structures[structures.length - 1];
    if (!structure || structure.name !== document.structure) {
      structure = { name: document.structure, patterns: [] };
      structures.push(structure);
    }

    let pattern = patternsById.get(document.patternId);
    if (!pattern) {
      pattern = {
        id: document.patternId,
        name: document.pattern,
        priority: document.priority,
        problems: []
      };
      patternsById.set(document.patternId, pattern);
      structure.patterns.push(pattern);
    }

    pattern.problems.push({
      id: document._id,
      name: document.name,
      difficulty: document.difficulty,
      guide: document.guide ?? null,
      companies: (document.companies ?? []).map(({ name, reportedCount }) => ({
        name,
        logo: companyLogoPath(name),
        reportedCount
      })),
      progressStatus: getProgressStatus(document),
      completed: getProgressStatus(document) === "self_solved"
    });
  }

  const patterns = [...patternsById.values()];
  const problems = documents.length;
  const progressCounts = documents.reduce((counts, problem) => {
    counts[getProgressStatus(problem)] += 1;
    return counts;
  }, { not_started: 0, self_solved: 0, hint_used: 0, solution_viewed: 0 });
  const completed = progressCounts.self_solved;

  response.json({
    structures,
    companyTagSource,
    stats: {
      problems,
      completed,
      progressCounts,
      patterns: patterns.length,
      completedPatterns: patterns.filter((pattern) => pattern.problems.every((problem) => problem.completed)).length
    }
  });
});

app.patch("/api/problems/:id", async (request, response) => {
  let progressStatus;
  if (request.body && progressStatuses.has(request.body.progressStatus)) {
    progressStatus = request.body.progressStatus;
  } else if (request.body && typeof request.body.completed === "boolean") {
    progressStatus = request.body.completed ? "self_solved" : "not_started";
  } else {
    return response.status(400).json({
      error: "progressStatus must be one of: not_started, self_solved, hint_used, solution_viewed."
    });
  }

  const problem = await Problem.findByIdAndUpdate(
    request.params.id,
    {
      $set: {
        progressStatus,
        completed: progressStatus === "self_solved"
      }
    },
    { new: true, runValidators: true }
  ).lean();

  if (!problem) {
    return response.status(404).json({ error: "Problem not found." });
  }

  response.json({
    id: problem._id,
    progressStatus,
    completed: progressStatus === "self_solved"
  });
});

app.patch("/api/patterns/:id/progress", async (request, response) => {
  if (!request.body || typeof request.body.completed !== "boolean") {
    return response.status(400).json({ error: "completed must be a boolean." });
  }

  const progressStatus = request.body.completed ? "self_solved" : "not_started";
  const result = await Problem.updateMany(
    { patternId: request.params.id },
    { $set: { completed: request.body.completed, progressStatus } }
  );

  if (result.matchedCount === 0) {
    return response.status(404).json({ error: "Pattern not found." });
  }

  response.json({ updated: result.matchedCount });
});

if (existsSync(clientBuild)) {
  app.use(express.static(clientBuild));
}

app.use((request, response, next) => {
  if (request.path === "/api" || request.path.startsWith("/api/")) {
    return response.status(404).json({ error: "API route not found." });
  }

  if (request.method === "GET") {
    return response.sendFile(path.join(clientBuild, "index.html"), (error) => {
      if (error) next(error);
    });
  }

  next();
});

app.use((error, _request, response, _next) => {
  const status = Number.isInteger(error.status) && error.status >= 400 ? error.status : 500;
  if (status >= 500) {
    console.error("Request failed:", error);
  }
  response.status(status).json({ error: status === 500 ? "The request could not be completed." : error.message });
});

try {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is missing. Add it to the root .env file.");
  }

  await mongoose.connect(process.env.MONGODB_URI);
  const seedResult = await seedDatabase();
  console.log(`Synchronized DSA catalog; added ${seedResult.inserted} new problems without resetting saved progress.`);

  app.listen(port, () => {
    console.log(`DSA Tracker API listening on http://localhost:${port}`);
  });
} catch (error) {
  console.error("Could not start the DSA Tracker API:", error.message);
  await mongoose.disconnect();
  process.exitCode = 1;
}
