import { readFile, readdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const html = await readFile(path.join(root, "DSA Tracker.html"), "utf8");
const enhancements = JSON.parse(await readFile(path.join(here, "data", "enhancements.json"), "utf8"));
const guideDataDirectory = path.join(here, "data");
const guideFiles = (await readdir(guideDataDirectory))
  .filter((name) => /^problem-guides(?:-batch-[a-z])?\.json$/.test(name))
  .sort();
const problemGuides = (
  await Promise.all(guideFiles.map(async (name) =>
    JSON.parse(await readFile(path.join(guideDataDirectory, name), "utf8"))
  ))
).flat();
const additionalHardProblems = JSON.parse(await readFile(path.join(here, "data", "hard-problems.json"), "utf8"));
const companyTagData = JSON.parse(await readFile(path.join(here, "data", "company-tags.json"), "utf8"));

const catalogSource = html.match(/const R=`([\s\S]*?)`;/)?.[1];
const easySource = html.match(/const EZ=new Set\(`([\s\S]*?)`\.split/)?.[1];
const hardSource = html.match(/HD=new Set\(`([\s\S]*?)`\.split/)?.[1];

if (!catalogSource || !easySource || !hardSource) {
  throw new Error("Could not locate the source catalog and difficulty sets in DSA Tracker.html.");
}

const easyProblems = new Set(easySource.split(";").map((name) => name.trim()));
const hardProblems = new Set([
  ...hardSource.split(";").map((name) => name.trim()),
  ...additionalHardProblems
]);
const structures = [];
const structureByName = new Map();
let currentStructure;

for (const line of catalogSource.split("\n")) {
  if (!line.includes("|")) {
    currentStructure = { name: line.trim(), patterns: [] };
    structures.push(currentStructure);
    structureByName.set(currentStructure.name, currentStructure);
    continue;
  }

  const [priority, patternName, problemList] = line.split("|");
  if (!currentStructure || !problemList) {
    throw new Error(`Invalid catalog entry: ${line}`);
  }

  const problemNames = [];
  const seenProblems = new Set();
  for (const name of problemList.split(";").map((value) => value.trim()).filter(Boolean)) {
    if (seenProblems.has(name.toLowerCase())) continue;
    seenProblems.add(name.toLowerCase());
    problemNames.push(name);
  }

  currentStructure.patterns.push({
    name: patternName,
    priority,
    problems: problemNames,
    difficultyOverrides: {},
    problemGuides: {}
  });
}

for (const enhancement of enhancements) {
  let structure = structureByName.get(enhancement.structure);
  if (!structure && enhancement.addStructure === true) {
    structure = { name: enhancement.structure, patterns: [] };
    structures.push(structure);
    structureByName.set(structure.name, structure);
  }

  if (!structure) {
    throw new Error(`Unknown data structure in enhancements: ${enhancement.structure}`);
  }

  let pattern = structure.patterns.find((item) => item.name === enhancement.pattern);
  if (!pattern) {
    pattern = {
      name: enhancement.pattern,
      priority: enhancement.priority ?? "S",
      problems: [],
      difficultyOverrides: {},
      problemGuides: {}
    };
    structure.patterns.push(pattern);
  }

  const existing = new Set(pattern.problems.map((name) => name.toLowerCase()));
  for (const problem of enhancement.problems) {
    const name = (typeof problem === "string" ? problem : problem.name)?.trim();
    if (!name) {
      throw new Error(`Invalid problem in enhancement: ${enhancement.structure} / ${enhancement.pattern}`);
    }
    if (!existing.has(name.toLowerCase())) {
      pattern.problems.push(name);
      existing.add(name.toLowerCase());
    }
  }
  Object.assign(pattern.difficultyOverrides, enhancement.difficultyOverrides ?? {});
  for (const [name, guide] of Object.entries(enhancement.problemGuides ?? {})) {
    if (typeof guide === "string") {
      throw new Error(`Problem guide must be a structured object: ${enhancement.structure} / ${name}`);
    }
    pattern.problemGuides[name] = guide;
  }
}

const seenGuideEntries = new Set();
for (const entry of problemGuides) {
  const guideKey = `${entry.structure}\u0000${entry.pattern}\u0000${entry.problem}`;
  if (seenGuideEntries.has(guideKey)) {
    throw new Error(`Duplicate problem guide: ${entry.structure} / ${entry.pattern} / ${entry.problem}`);
  }
  seenGuideEntries.add(guideKey);

  for (const field of ["sampleInput", "sampleOutput", "description"]) {
    if (typeof entry[field] !== "string" || !entry[field].trim()) {
      throw new Error(`Problem guide is missing ${field}: ${entry.structure} / ${entry.pattern} / ${entry.problem}`);
    }
  }

  const pattern = structureByName.get(entry.structure)?.patterns.find((item) => item.name === entry.pattern);
  if (!pattern || !pattern.problems.some((name) => name.toLowerCase() === entry.problem.toLowerCase())) {
    throw new Error(`Problem guide does not match a catalog entry: ${entry.structure} / ${entry.pattern} / ${entry.problem}`);
  }
  pattern.problemGuides[entry.problem] = {
    ...(pattern.problemGuides[entry.problem] ?? {}),
    description: entry.description,
    sampleInput: entry.sampleInput,
    sampleOutput: entry.sampleOutput,
    notes: entry.notes ?? []
  };
}

const catalog = structures.map((structure, structureIndex) => ({
  name: structure.name,
  order: structureIndex,
  patterns: structure.patterns.map((pattern, patternIndex) => ({
    name: pattern.name,
    priority: pattern.priority,
    order: patternIndex,
    id: slug(`${structure.name}-${pattern.name}`),
    problems: pattern.problems
      .sort((first, second) => {
        const difficulty = (name) => {
          const label = pattern.difficultyOverrides[name] ?? (easyProblems.has(name) ? "Easy" : hardProblems.has(name) ? "Hard" : "Medium");
          return { Easy: 0, Medium: 1, Hard: 2 }[label] ?? 1;
        };
        return difficulty(first) - difficulty(second);
      })
      .map((name, problemIndex) => {
        const id = slug(`${structure.name}-${pattern.name}-${name}`);
        return {
          id,
          name,
          difficulty: pattern.difficultyOverrides[name] ?? (easyProblems.has(name) ? "Easy" : hardProblems.has(name) ? "Hard" : "Medium"),
          companies: (companyTagData.byProblemId[id] ?? []).map(({ name, reportedCount }) => ({
            name,
            reportedCount
          })),
          guide: pattern.problemGuides[name] ?? null,
          order: problemIndex
        };
      })
  }))
}));

const problemCount = catalog.reduce(
  (total, structure) => total + structure.patterns.reduce((subtotal, pattern) => subtotal + pattern.problems.length, 0),
  0
);
const outputPath = path.join(here, "data", "catalog.json");
await writeFile(outputPath, `${JSON.stringify(catalog, null, 2)}\n`, "utf8");
console.log(`Built ${problemCount} problems across ${catalog.length} data structures in ${outputPath}`);

function slug(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
