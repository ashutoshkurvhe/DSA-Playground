import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const catalog = JSON.parse(await readFile(path.join(here, "data", "catalog.json"), "utf8"));
const problemCount = catalog.reduce(
  (total, structure) => total + structure.patterns.reduce((count, pattern) => count + pattern.problems.length, 0),
  0
);
const patternCount = catalog.reduce((total, structure) => total + structure.patterns.length, 0);
const guidedCount = catalog.reduce(
  (total, structure) => total + structure.patterns.reduce(
    (count, pattern) => count + pattern.problems.filter((problem) => problem.guide?.sampleInput && problem.guide?.sampleOutput).length,
    0
  ),
  0
);
const lines = [
  "# DSA Tracker | Complete Problem Roadmap",
  "",
  "A self-contained roadmap organized by data structure, pattern priority, and difficulty. Examples are locally authored illustrations, not official platform samples.",
  "",
  "## At a glance",
  "",
  "| Data structures | Patterns | Problem entries | Entries with sample input/output |",
  "|---:|---:|---:|---:|",
  `| ${catalog.length} | ${patternCount} | ${problemCount} | ${guidedCount} |`,
  "",
  "## How to use this roadmap",
  "",
  "- Work through data structures and patterns from top to bottom.",
  "- Within each pattern, problems are ordered by difficulty: Easy, Medium, then Hard.",
  "- Every listed problem includes a paraphrased problem description and a locally authored illustrative input/output example.",
  ""
];

let structureIndex = 0;
for (const structure of catalog) {
  const structureProblemCount = structure.patterns.reduce((count, pattern) => count + pattern.problems.length, 0);
  lines.push(`## ${++structureIndex}. ${structure.name}`, "", `_${structureProblemCount} problem entries_`, "");

  for (const pattern of structure.patterns) {
    const priority = { M: "Must", S: "Should", A: "Advanced" }[pattern.priority] ?? pattern.priority;
    lines.push(
      `### ${pattern.name}`,
      "",
      `**Priority:** ${priority}  `,
      `**Core technique:** ${pattern.name}`,
      ""
    );

    pattern.problems.forEach((problem, index) => {
      lines.push(`${index + 1}. **${problem.name}**  `, `   _${problem.difficulty}_`);
      const guide = problem.guide;

      if (guide?.sampleInput && guide?.sampleOutput) {
        lines.push(
          "",
          "   **Input**",
          "",
          `   \`${guide.sampleInput}\``,
          "",
          "   **Output**",
          "",
          `   \`${guide.sampleOutput}\``
        );
        if (guide.description) lines.push("", `   **Problem:** ${guide.description}`);
        if (guide.notes?.length) lines.push("", `   **Key note:** ${guide.notes.join(" ")}`);
        if (guide.constraints?.length) lines.push("", `   **Constraints:** ${guide.constraints.join("; ")}`);
        if (guide.timeComplexity || guide.spaceComplexity) {
          lines.push("", `   **Complexity:** time ${guide.timeComplexity ?? "not specified"}; space ${guide.spaceComplexity ?? "not specified"}`);
        }
      }

      lines.push("");
    });

    lines.push("---", "");
  }
}

await writeFile(path.join(root, "doc1.md"), `${lines.join("\n")}\n`, "utf8");
console.log(`Generated doc1.md with ${catalog.length} data structures, ${patternCount} patterns, ${problemCount} problems, and ${guidedCount} sample pairs.`);
