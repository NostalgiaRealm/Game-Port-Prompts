import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, readdirSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { BEHAVIOR, CASES, check, compare, decode, encode, template } from "./screens.mjs";

// A 320 x 200 menu: a patterned background, a panel and a scrollbar thumb.
function menu({ thumb = 40, panel = [60, 90, 200], shift = 0, noise = 0 } = {}) {
  const width = 320, height = 200, rgb = Buffer.alloc(width * height * 3);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    let color = [(x * 7 + y * 3) % 60, 40, 90 + (x ^ y) % 40];
    if (x > 40 + shift && x < 280 + shift && y > 30 && y < 170) color = (x - shift) % 24 < 4 ? [250, 220, 40] : panel;
    if (x >= 290 && x < 302 && y >= thumb && y < thumb + 18) color = [255, 80, 20];
    for (let i = 0; i < 3; i++) rgb[(y * width + x) * 3 + i] = Math.min(255, color[i] + (noise && (x * y) % noise));
  }
  return { width, height, rgb };
}

function project(change = () => {}) {
  const folder = mkdtempSync(join(tmpdir(), "screens-"));
  mkdirSync(join(folder, "screens"));
  const save = (name, image) => writeFileSync(join(folder, "screens", name + ".png"), encode(image));
  save("menu-original", menu());
  save("menu-port", menu({ noise: 9 }));
  const write = (name, value) => writeFileSync(join(folder, name + ".json"), JSON.stringify(value));
  for (const side of ["original", "port"]) write("start-" + side, { money: 0, karts: ["red"], shop: [1, 1, 0], heard: ["welcome"] });
  const list = {
    reference: "Comet Circuit 1.0 on Windows 98", port: "Browser build with the overlays hidden", gamma: 1,
    screens: [{ id: "menu", source: "FUN_00401000 menu form", how: "Start the game", reference: "screens/menu-original.png", port: "screens/menu-port.png" }],
    replaced: [{ original: "FUN_00401000", port: "source/menu.js", screens: ["menu"] }],
    behavior: [{ id: "start", source: "FUN_00403000 new player", how: "Create a player and read the save", reference: "start-original.json", port: "start-port.json" }],
    cases: Object.fromEntries([...Object.keys(CASES).map(name => [name, ["menu"]]), ...Object.keys(BEHAVIOR).map(name => [name, ["start"]])])
  };
  change(list, save, write);
  const file = join(folder, "screens.json");
  writeFileSync(file, JSON.stringify(list));
  const result = check(file, { out: join(folder, "out") });
  const written = readdirSync(folder).includes("out") ? readdirSync(join(folder, "out")) : [];
  rmSync(folder, { recursive: true });
  return { ...result, written };
}
const fails = (pattern, change) => assert.match(project(change).problems.join("\n"), pattern);

test("a complete list with matching pictures passes", () => {
  const result = project();
  assert.deepEqual(result.problems, []);
  assert.equal(result.compared, 1);
  assert.equal(result.same, 1);
});
test("a silent menu, a locked shop and a second prize fail with the values", () => {
  const start = { money: 0, karts: ["red"], shop: [1, 1, 0], heard: ["welcome"] };
  const port = (value, pattern) => fails(pattern, (list, save, write) => write("start-port", { ...start, ...value }));
  port({ heard: [] }, /start: heard\.0: original "welcome", port nothing/);
  port({ shop: [1, 0, 0] }, /start: shop\.1: original 1, port 0/);
  port({ karts: ["red", "silver"] }, /start: karts\.1: original nothing, port "silver"/);
});
test("behavior needs recorded values from both sides", () => {
  fails(/behavior: list what/, list => { delete list.behavior; });
  fails(/port values are missing/, list => { delete list.behavior[0].port; });
  fails(/same file/, list => { list.behavior[0].port = list.behavior[0].reference; });
  fails(/port values are empty/, (list, save, write) => write("start-port", {}));
  fails(/unknown behavior menu/, list => { list.cases.sounds = ["menu"]; });
  const result = project((list, save, write) => {
    write("start-port", { money: 50 });
    list.behavior[0].difference = "The port gives new players some money";
  });
  assert.deepEqual(result.problems, []);
  assert.equal(result.deliberate, 1);
});
test("PNG images survive a round trip", () => {
  const image = menu();
  assert.ok(decode(encode(image)).rgb.equals(image.rgb));
});
test("a misplaced scrollbar thumb fails although most pixels match", () => {
  const result = compare(menu(), menu({ thumb: 90 }));
  assert.equal(result.ok, false);
  assert.ok(result.share < 0.01);
});
test("a shifted panel reports its offset", () => {
  assert.deepEqual(compare(menu(), menu({ shift: 2 })).shift, [2, 0]);
});
test("a wrong panel fails and writes a side-by-side image", () => {
  const result = project((list, save) => save("menu-port", menu({ panel: [200, 170, 120] })));
  assert.match(result.problems[0], /menu: .*% differs/);
  assert.deepEqual(result.written, ["menu.png"]);
});
test("each required case needs an answer", () => {
  for (const name of Object.keys({ ...CASES, ...BEHAVIOR })) fails(new RegExp("case " + name), list => { delete list.cases[name]; });
  assert.deepEqual(project(list => { list.cases.reward = { none: "The game has no ending" }; }).problems, []);
  fails(/unknown screen/, list => { list.cases.reward = ["diploma"]; });
});
test("replaced drawing needs a compared screen", () => {
  fails(/replaced/, list => { delete list.replaced; });
  fails(/needs a compared screen/, list => {
    list.screens.push({ id: "end", source: "FUN_00402000", how: "Win the last race", evidence: "Artwork 31 at 137,64 in FUN_00402000" });
    list.replaced[0].screens = ["end"];
  });
});
test("missing, copied and blank pictures fail", () => {
  fails(/no picture of the original/, list => { delete list.screens[0].reference; });
  fails(/no picture of the port/, list => { delete list.screens[0].port; });
  fails(/same file/, list => { list.screens[0].port = list.screens[0].reference; });
  fails(/single color/, (list, save) => save("menu-port", { ...menu(), rgb: Buffer.alloc(320 * 200 * 3) }));
  fails(/more than a quarter/, list => { list.screens[0].ignore = [{ box: [0, 0, 320, 100], why: "Moves constantly" }]; });
});
test("an explained difference is reported", () => {
  const result = project((list, save) => {
    save("menu-port", menu({ thumb: 90 }));
    list.screens[0].difference = "The port starts lower in the list";
  });
  assert.deepEqual(result.problems, []);
  assert.equal(result.deliberate, 1);
});
test("the empty template does not pass", () => {
  assert.ok(Object.keys(template().cases).length === Object.keys({ ...CASES, ...BEHAVIOR }).length);
  assert.ok(project(list => Object.assign(list, template())).problems.length > 10);
});
test("the prompt names every required case", () => {
  const rule = readFileSync(new URL("../prompts/screens.md", import.meta.url), "utf8");
  for (const name of Object.keys({ ...CASES, ...BEHAVIOR })) assert.ok(rule.includes("`" + name + "`"), name);
});
