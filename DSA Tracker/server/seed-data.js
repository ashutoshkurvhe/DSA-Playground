import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import Problem from "./models/Problem.js";

const catalogPath = path.join(path.dirname(fileURLToPath(import.meta.url)), "data", "catalog.json");

export async function seedDatabase({ onlyWhenEmpty = false } = {}) {
  if (onlyWhenEmpty && (await Problem.estimatedDocumentCount()) > 0) {
    return { inserted: 0, skipped: true };
  }

  const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
  const operations = [];

  for (const [structureOrder, structure] of catalog.entries()) {
    for (const pattern of structure.patterns) {
      for (const problem of pattern.problems) {
        operations.push({
          updateOne: {
            filter: { _id: problem.id },
            update: {
              $set: {
                patternId: pattern.id,
                structure: structure.name,
                structureOrder,
                pattern: pattern.name,
                patternOrder: pattern.order,
                priority: pattern.priority,
                name: problem.name,
                difficulty: problem.difficulty,
                guide: problem.guide ?? null,
                companies: problem.companies ?? [],
                problemOrder: problem.order
              },
              $setOnInsert: { completed: false, progressStatus: "not_started" }
            },
            upsert: true
          }
        });
      }
    }
  }

  if (operations.length === 0) {
    throw new Error("The DSA catalog is empty; run npm run build:catalog to rebuild it.");
  }

  const result = await Problem.bulkWrite(operations, { ordered: false });
  return { inserted: result.upsertedCount, skipped: false };
}
