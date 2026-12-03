import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const publicDirectory = path.resolve(here, "..", "client", "public");
const manifestPath = path.join(publicDirectory, "assets", "companies", "manifest.json");
let logoManifest;

export function companyLogoPath(companyName) {
  if (!logoManifest) {
    if (!existsSync(manifestPath)) {
      throw new Error("Company logo manifest is missing. Run npm run build:company-logos.");
    }
    logoManifest = JSON.parse(readFileSync(manifestPath, "utf8"));
  }

  const logo = logoManifest[companyName];

  if (!logo || !logo.file.startsWith("/assets/companies/") || !existsSync(path.resolve(publicDirectory, `.${logo.file}`))) {
    throw new Error(`Missing local company logo for "${companyName}". Run npm run build:company-logos.`);
  }

  return logo.file;
}

export function slug(value) {
  return value
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
