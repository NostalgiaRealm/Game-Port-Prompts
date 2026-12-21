import { readFile, readdir, writeFile } from "node:fs/promises";
import { compose } from "../src/compose.mjs";
import { examples } from "../src/examples.mjs";

const root = new URL("../", import.meta.url);
const read = file => readFile(new URL(file, root), "utf8");
const check = process.argv.includes("--check");
const rules = {};
for (const name of (await readdir(new URL("prompts/", root))).sort()) {
  if (name.endsWith(".md")) rules[name.slice(0, -3)] = (await read("prompts/" + name)).trim();
}

async function output(file, text) {
  if (check) {
    if (await read(file) !== text) throw new Error("Out of date: " + file);
  } else {
    await writeFile(new URL(file, root), text);
  }
  console.log((check ? "Verified " : "Wrote ") + file);
}

// Embed the rules as data. Keep the downloaded file independent of a web server.
const bundle = [
  "const rules = " + JSON.stringify(rules).replaceAll("<", "\\u003c") + ";",
  await read("src/examples.mjs"),
  await read("src/compose.mjs"),
  await read("src/ui.mjs")
].join("\n");
if (/<\/script/i.test(bundle)) throw new Error("Invalid embedded script terminator");
const styles = await read("src/style.css");
const page = (await read("src/page.html"))
  .replace("/* styles */", () => styles)
  .replace("/* scripts */", () => bundle);
await output("docs/index.html", page);

for (const [task, input] of Object.entries(examples)) {
  const prompt = compose(rules, input);
  await output("examples/" + task + ".txt", prompt + "\n");
}
