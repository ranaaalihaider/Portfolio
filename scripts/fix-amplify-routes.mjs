import fs from "node:fs";

const manifestPath = ".amplify/deployment-manifest.json";
const maxPatternLength = 240;
const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));

function splitLiteralAlternatives(body) {
  const parts = [];
  let current = "";
  for (let i = 0; i < body.length; i++) {
    const char = body[i];
    if (char === "\\") {
      if (++i >= body.length) throw new Error("Invalid escaped route pattern");
      current += "\\" + body[i];
    } else if (char === "|") {
      parts.push(current);
      current = "";
    } else {
      if (/[()[\]{}*+?.^$]/.test(char)) {
        throw new Error("Unexpected non-literal prerender route: " + body);
      }
      current += char;
    }
  }
  parts.push(current);
  if (parts.some((part) => !part || !part.endsWith("\\.html"))) {
    throw new Error("Expected only generated prerender artifact HTML paths");
  }
  return parts;
}

let splitCount = 0;
manifest.routes = manifest.routes.flatMap((route) => {
  const { source } = route;
  if (typeof source !== "string" || source.length <= maxPatternLength ||
      route.target?.kind !== "compute" || !source.startsWith("^/(?:") ||
      !source.endsWith(")/?$") || !source.includes("\\.html")) {
    return [route];
  }

  const prefix = "^/(?:";
  const suffix = ")/?$";
  const alternatives = splitLiteralAlternatives(source.slice(prefix.length, -suffix.length));
  const chunks = [];
  let group = [];
  for (const alternative of alternatives) {
    if ((prefix + alternative + suffix).length > maxPatternLength) {
      throw new Error("Single prerender artifact pattern exceeds safe length");
    }
    if (group.length && (prefix + [...group, alternative].join("|") + suffix).length > maxPatternLength) {
      chunks.push(group);
      group = [];
    }
    group.push(alternative);
  }
  if (group.length) chunks.push(group);
  if (chunks.flat().join("|") !== alternatives.join("|")) throw new Error("Route alternatives changed");
  const result = chunks.map((chunk) => ({ ...route, source: prefix + chunk.join("|") + suffix }));
  for (const entry of result) new RegExp(entry.source);
  splitCount += 1;
  console.log(`Split prerender protection route: ${source.length} characters, ${alternatives.length} alternatives, ${result.length} equivalent routes`);
  return result;
});

if (splitCount) {
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
}
console.log(`Amplify manifest: ${manifest.routes.length} routes; ${splitCount} oversized protection rule(s) split.`);
