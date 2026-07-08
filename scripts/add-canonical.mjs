import { readdirSync, readFileSync, writeFileSync, statSync } from "fs";
import { join } from "path";

function findPages(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    const s = statSync(full);
    if (s.isDirectory()) {
      findPages(full, out);
    } else if (entry === "page.tsx" && !full.includes("page-client")) {
      out.push(full);
    }
  }
  return out;
}

const pages = findPages("src/app");

for (const path of pages) {
  let content = readFileSync(path, "utf-8");
  if (!content.includes("export const metadata")) continue;
  if (content.includes("alternates")) continue;

  // derive canonical path
  let route = path
    .replace(/^src\/app\/\(site\)/, "")
    .replace(/\/page\.tsx$/, "");
  if (!route.startsWith("/")) route = "/" + route;
  if (!route.endsWith("/")) route = route + "/";
  if (route === "//") route = "/";

  // insert alternates into metadata object
  // look for the first closing brace of the metadata object
  // simple heuristic: find `export const metadata: Metadata = {` and insert after it
  const insertAfter = /(export const metadata: Metadata = \{)/;
  if (!insertAfter.test(content)) continue;

  const insert = `  alternates: { canonical: "${route}" },\n  `;
  content = content.replace(insertAfter, `$1\n${insert}`);
  writeFileSync(path, content);
  console.log("OK:", path, "->", route);
}
