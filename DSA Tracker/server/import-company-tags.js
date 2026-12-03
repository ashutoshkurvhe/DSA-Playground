import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { companyTagSource } from "./company-tag-source.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const catalogPath = path.join(here, "data", "catalog.json");
const outputPath = path.join(here, "data", "company-tags.json");
const sourceDirectory = path.resolve(process.argv[2] ?? "");

if (!process.argv[2]) {
  throw new Error("Pass the companies folder from the extracted company-wise dataset.");
}

const files = (await readdir(sourceDirectory, { withFileTypes: true }))
  .filter((entry) => entry.isFile() && entry.name.toLowerCase().endsWith(".csv"))
  .map((entry) => entry.name)
  .sort((first, second) => first.localeCompare(second));

if (files.length === 0) {
  throw new Error(`No company CSV files found in ${sourceDirectory}.`);
}

const catalog = JSON.parse(await readFile(catalogPath, "utf8"));
const problemsByTitle = new Map();
for (const structure of catalog) {
  for (const pattern of structure.patterns) {
    for (const problem of pattern.problems) {
      const key = normalize(problem.name);
      const matches = problemsByTitle.get(key) ?? [];
      matches.push(problem);
      problemsByTitle.set(key, matches);
    }
  }
}

const associations = new Map();
const companyCoverage = [];
let unavailableReportedCounts = 0;
for (const fileName of files) {
  const csv = await readFile(path.join(sourceDirectory, fileName), "utf8");
  const rows = parseCsv(csv);
  const headers = rows.shift()?.map((value) => value.trim().toLowerCase()) ?? [];
  const titleColumn = headers.indexOf("problem_name");
  const countColumn = headers.indexOf("num_occur");
  const linkColumn = headers.indexOf("problem_link");

  if (titleColumn < 0 || countColumn < 0 || linkColumn < 0) {
    throw new Error(`${fileName} is missing the problem_name, num_occur or problem_link column.`);
  }

  const sourceCompany = path.basename(fileName, path.extname(fileName));
  const company = displayCompanyName(sourceCompany);
  const sourceUrl = `${companyTagSource.snapshotUrl}/${encodeURIComponent(fileName)}`;
  let matchedRows = 0;

  for (const row of rows) {
    const title = row[titleColumn]?.trim();
    const rawCount = row[countColumn]?.trim();
    const problemLink = row[linkColumn]?.trim();
    const slug = problemSlug(problemLink);
    const slugMatches = problemsByTitle.get(normalize(slug.replace(/-/g, " "))) ?? [];
    const titleMatches = problemsByTitle.get(normalize(title)) ?? [];
    const matches = slugMatches.length > 0 ? slugMatches : titleMatches;

    if (!title || matches.length === 0) continue;
    const reportedCount = /^\d+$/.test(rawCount ?? "") ? Number(rawCount) : null;
    if (reportedCount === null) unavailableReportedCounts += 1;

    matchedRows += 1;
    for (const problem of matches) {
      const problemAssociations = associations.get(problem.id) ?? new Map();
      const key = company.toLocaleLowerCase();
      const existing = problemAssociations.get(key);
      if (!existing || existing.reportedCount < reportedCount) {
        problemAssociations.set(key, { name: company, reportedCount, sourceUrl });
      }
      associations.set(problem.id, problemAssociations);
    }
  }

  companyCoverage.push({ company, matchedRows });
}

const byProblemId = Object.fromEntries(
  [...associations.entries()]
    .sort(([first], [second]) => first.localeCompare(second))
    .map(([problemId, companyMap]) => [
      problemId,
      [...companyMap.values()].sort((first, second) => first.name.localeCompare(second.name))
    ])
);
const taggedProblems = Object.keys(byProblemId).length;
const companyTags = Object.values(byProblemId).reduce((count, companies) => count + companies.length, 0);
const output = {
  source: {
    ...companyTagSource,
    importedAt: new Date().toISOString().slice(0, 10),
    companyFiles: files.length
  },
  byProblemId
};

await writeFile(outputPath, `${JSON.stringify(output, null, 2)}\n`, "utf8");
console.log(`Imported ${companyTags} reported tags across ${taggedProblems} problems from ${files.length} company CSVs.`);
if (unavailableReportedCounts > 0) {
  console.log(`${unavailableReportedCounts} matched source rows had no numeric occurrence count; those counts are marked unavailable.`);
}
console.log(`Wrote ${outputPath}`);
console.log("Top company coverage:", companyCoverage.sort((a, b) => b.matchedRows - a.matchedRows).slice(0, 10));

function normalize(value = "") {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, " ")
    .trim()
    .replace(/\s+/g, " ");
}

function problemSlug(value = "") {
  try {
    const url = new URL(value);
    const segments = url.pathname.split("/").filter(Boolean);
    return segments[segments.indexOf("problems") + 1] ?? "";
  } catch {
    return "";
  }
}

function displayCompanyName(value) {
  const normalized = value.toLocaleLowerCase();
  const names = {
    docusign: "DocuSign",
    paypal: "PayPal",
    paytm: "Paytm",
    payu: "PayU",
    tcs: "TCS",
    tiktok: "TikTok"
  };
  return names[normalized] ?? value;
}

function parseCsv(input) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;

  for (let index = 0; index < input.length; index += 1) {
    const character = input[index];
    if (quoted) {
      if (character === '"' && input[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (character === '"') {
        quoted = false;
      } else {
        field += character;
      }
    } else if (character === '"') {
      quoted = true;
    } else if (character === ",") {
      row.push(field);
      field = "";
    } else if (character === "\n" || character === "\r") {
      if (character === "\r" && input[index + 1] === "\n") index += 1;
      row.push(field);
      field = "";
      if (row.some((value) => value.length > 0)) rows.push(row);
      row = [];
    } else {
      field += character;
    }
  }

  if (quoted) throw new Error("Company CSV contains an unterminated quoted field.");
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows;
}
