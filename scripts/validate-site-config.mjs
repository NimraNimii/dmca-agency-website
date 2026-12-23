import fs from "node:fs";
import path from "node:path";

const projectRoot = process.cwd();

const placeholderHosts = [
  "example.com",
  "your-real-domain.com",
  "yourdomain.com",
  "your-domain.com",
  "domain.com",
  "test.com",
];

function readLocalSiteUrl() {
  const envPath = path.join(projectRoot, ".env.local");

  if (!fs.existsSync(envPath)) {
    return undefined;
  }

  const content = fs.readFileSync(envPath, "utf8");

  for (const line of content.split(/\r?\n/)) {
    const match = line.match(/^\s*NEXT_PUBLIC_SITE_URL\s*=\s*(.*?)\s*$/);

    if (match) {
      return match[1].replace(/^["']|["']$/g, "").trim();
    }
  }

  return undefined;
}

function fail(message) {
  console.error("\nPRODUCTION DOMAIN VALIDATION FAILED");
  console.error(message);
  console.error(
    "\nSet NEXT_PUBLIC_SITE_URL to your real HTTPS domain before running npm run build."
  );
  process.exit(1);
}

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || readLocalSiteUrl();

if (!siteUrl) {
  fail("NEXT_PUBLIC_SITE_URL is missing.");
}

let parsedUrl;

try {
  parsedUrl = new URL(siteUrl);
} catch {
  fail("NEXT_PUBLIC_SITE_URL is not a valid complete URL.");
}

const hostname = parsedUrl.hostname.toLowerCase();

const isPlaceholder = placeholderHosts.some(
  (placeholder) =>
    hostname === placeholder || hostname.endsWith(`.${placeholder}`)
);

if (isPlaceholder) {
  fail(`The configured domain "${hostname}" is a placeholder.`);
}

if (parsedUrl.protocol !== "https:") {
  fail("The production domain must use HTTPS.");
}

if (
  parsedUrl.username ||
  parsedUrl.password ||
  parsedUrl.search ||
  parsedUrl.hash ||
  parsedUrl.pathname !== "/"
) {
  fail("Provide only the domain origin, without paths or URL parameters.");
}

if (!hostname.includes(".")) {
  fail("A valid public domain is required.");
}

console.log("\nPRODUCTION DOMAIN VALIDATION PASSED");
console.log(`Configured website: ${parsedUrl.origin}`);