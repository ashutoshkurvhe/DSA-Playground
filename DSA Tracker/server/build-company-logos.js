import { existsSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import * as fontAwesomeBrands from "@fortawesome/free-brands-svg-icons";
import * as simpleIcons from "simple-icons";
import { slug } from "./company-logo.js";

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, "..");
const tagPath = path.join(here, "data", "company-tags.json");
const publicDirectory = path.join(root, "client", "public", "assets", "companies");
const manifestPath = path.join(publicDirectory, "manifest.json");
const normalizedName = (value) => value.toLocaleLowerCase().replace(/[^a-z0-9]/g, "");
const previousManifest = existsSync(manifestPath)
  ? JSON.parse(await readFile(manifestPath, "utf8"))
  : {};
const companies = new Set(
  Object.values(JSON.parse(await readFile(tagPath, "utf8")).byProblemId)
    .flatMap((companyTags) => companyTags.map((tag) => tag.name))
);
const iconsByTitle = new Map(
  Object.values(simpleIcons)
    .filter((icon) => icon && typeof icon === "object" && typeof icon.title === "string" && typeof icon.path === "string")
    .map((icon) => [normalizedName(icon.title), icon])
);
const brandsByName = new Map(
  Object.values(fontAwesomeBrands)
    .filter((brand) => brand && typeof brand === "object" && typeof brand.iconName === "string" && Array.isArray(brand.icon))
    .map((brand) => [normalizedName(brand.iconName), brand])
);
const aliases = new Map([
  ["Bloomberg", "bloomberg"],
  ["DocuSign", "docusign"],
  ["National Instruments", "ni"],
  ["TCS", "Tata Consultancy Services"],
  ["Salesforce", "salesforce"],
  ["Walmart Global Tech", "walmart"],
  ["Sumologic", "sumo logic"]
]);
const brandColors = new Map([
  ["Amazon", "#ff9900"],
  ["LinkedIn", "#0a66c2"],
  ["Microsoft", "#5e5e5e"],
  ["Salesforce", "#00a1e0"],
  ["Twitter", "#1da1f2"],
  ["Yahoo", "#6001d2"],
  ["Yandex", "#fc3f1d"]
]);
const fallbackColors = [
  { background: "#eeebff", foreground: "#684df2" },
  { background: "#e5f5ed", foreground: "#17865c" },
  { background: "#eaf0fc", foreground: "#4174cf" },
  { background: "#fcf0e2", foreground: "#c87624" },
  { background: "#fbeaec", foreground: "#c5484e" }
];

await mkdir(publicDirectory, { recursive: true });
const manifest = {};
const counts = { "Simple Icons": 0, "Font Awesome": 0, favicon: 0, monogram: 0 };

for (const name of [...companies].sort((first, second) => first.localeCompare(second))) {
  const alias = aliases.get(name) ?? name;
  const simpleIcon = iconsByTitle.get(normalizedName(alias));
  const brandIcon = brandsByName.get(normalizedName(alias));

  if (simpleIcon) {
    const fileName = `${slug(name)}.svg`;
    await writeFile(path.join(publicDirectory, fileName), simpleIconSvg(simpleIcon), "utf8");
    manifest[name] = {
      file: `/assets/companies/${fileName}`,
      kind: "brand",
      source: "Simple Icons",
      icon: simpleIcon.title
    };
    counts["Simple Icons"] += 1;
    continue;
  }

  if (brandIcon) {
    const fileName = `${slug(name)}.svg`;
    await writeFile(path.join(publicDirectory, fileName), fontAwesomeSvg(brandIcon, brandColors.get(name) ?? "#333333"), "utf8");
    manifest[name] = {
      file: `/assets/companies/${fileName}`,
      kind: "brand",
      source: "Font Awesome Free Brands",
      icon: brandIcon.iconName
    };
    counts["Font Awesome"] += 1;
    continue;
  }

  const previousLogo = previousManifest[name];
  const localLogo = getExistingLogo(name, previousLogo);
  if (localLogo) {
    manifest[name] = { ...previousLogo, file: localLogo, kind: "favicon" };
    counts.favicon += 1;
    continue;
  }

  const fileName = `${slug(name)}.svg`;
  await writeFile(path.join(publicDirectory, fileName), monogramSvg(name), "utf8");
  manifest[name] = { file: `/assets/companies/${fileName}`, kind: "monogram" };
  counts.monogram += 1;
}

await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, "utf8");
console.log(`Generated local logos for ${companies.size} companies: ${counts["Simple Icons"]} Simple Icons, ${counts["Font Awesome"]} Font Awesome, ${counts.favicon} existing local icons, ${counts.monogram} monogram fallbacks.`);
console.log(`Logo manifest: ${manifestPath}`);

function getExistingLogo(name, previousLogo) {
  if (
    previousLogo?.kind !== "monogram" &&
    previousLogo?.file?.startsWith("/assets/companies/") &&
    existsSync(localAssetPath(previousLogo.file))
  ) {
    return previousLogo.file;
  }

  const baseName = slug(name);
  for (const extension of [".png", ".jpg", ".jpeg", ".webp", ".ico"]) {
    const fileName = `${baseName}${extension}`;
    const publicPath = `/assets/companies/${fileName}`;
    if (existsSync(localAssetPath(publicPath))) {
      return publicPath;
    }
  }

  return null;
}

function localAssetPath(publicPath) {
  const relativePath = publicPath.replace(/^\/+/, "").split("/").join(path.sep);
  return path.resolve(root, "client", "public", relativePath);
}

function simpleIconSvg(icon) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" role="img" aria-label="${escapeAttribute(icon.title)}"><path fill="#${icon.hex}" d="${icon.path}"/></svg>\n`;
}

function fontAwesomeSvg(brand, color) {
  const [width, height, , , pathData] = brand.icon;
  const paths = (Array.isArray(pathData) ? pathData : [pathData])
    .map((data) => `<path fill="${color}" d="${data}"/>`)
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="${escapeAttribute(brand.iconName)}">${paths}</svg>\n`;
}

function monogramSvg(name) {
  const words = name.replace(/[^a-z0-9 ]/gi, " ").trim().split(/\s+/).filter(Boolean);
  const initials = words.length > 1
    ? `${words[0][0]}${words[1][0]}`.toLocaleUpperCase()
    : words[0]?.slice(0, 2).toLocaleUpperCase() ?? "?";
  const colorIndex = [...name].reduce((total, character) => total + character.charCodeAt(0), 0) % fallbackColors.length;
  const { background, foreground } = fallbackColors[colorIndex];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 36 36" role="img" aria-label="${escapeAttribute(`${name} monogram`)}"><rect width="36" height="36" fill="${background}"/><text x="18" y="19" fill="${foreground}" font-family="Arial, sans-serif" font-size="14" font-weight="700" text-anchor="middle" dominant-baseline="central">${escapeText(initials)}</text></svg>\n`;
}

function escapeAttribute(value) {
  return value.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function escapeText(value) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}
