#!/usr/bin/env node
// Compare every screen of a game port with the original, and what those screens
// do, using a list that cannot leave out the parts ports usually miss.
// Node.js 22.2 or later, no packages.
//
//   node screens.mjs init docs/screens.json     write a list to fill in
//   node screens.mjs check docs/screens.json    compare, exit 1 on any gap
//        [--out folder]                         also write side-by-side images
//
// Image paths are relative to the list. PNG (8 bits, not interlaced) and
// binary PPM are supported. The guide is in SCREENS.md.
import { readFileSync, writeFileSync, mkdirSync, existsSync, realpathSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { deflateSync, inflateSync, crc32 } from "node:zlib";

// Each game answers every line with screen ids or with { "none": "reason" }.
export const CASES = {
  "first-start": "the first screen and an empty profile or save list",
  "every-menu": "every menu, dialog and tab found in the original code",
  "settings": "every settings page, including one changed value",
  "in-game-menu": "the original's own pause or Escape menu and its pages",
  "quit": "the question before leaving, at each place that asks it",
  "failure": "what the player sees after losing",
  "result": "the screen after completing one level or activity",
  "finished-game": "each menu opened with a save that completed the game",
  "reward": "the ending, diploma, certificate or trophy as shown to the player",
  "full-list": "every list with more rows than fit, at the top and the end",
  "longest-text": "the longest names, scores and messages allowed",
  "control-states": "selected, pressed, hovered and disabled controls"
};

// Answered with ids from "behavior": values recorded from the original and the port.
export const BEHAVIOR = {
  "new-save": "everything stored for a new player, including money, owned items, locks and open levels",
  "player-name": "only if the game asks for a name or shows it: a new player types one before the main menu, never empty or a stand-in",
  "sounds": "each sound and spoken line that menus, results and rewards start or stop",
  "given-once": "each prize, unlock and payment, counted again after Help and back, reopening and a restart",
  "every-win": "what the player owns after winning each stage in order, in every edition, and what each ceremony promises",
  "shop-and-locks": "what can be bought or opened at the start, with too little and with enough",
  "old-save": "a save from each earlier release of the port, opened in this build",
  "unused-files": "original sounds, speech, pictures and texts that the original loads and the port never does"
};

const paeth = (a, b, c) => {
  const p = a + b - c, x = Math.abs(p - a), y = Math.abs(p - b), z = Math.abs(p - c);
  return x <= y && x <= z ? a : y <= z ? b : c;
};

function png(bytes) {
  let at = 8, head, palette, alpha;
  const parts = [];
  while (at < bytes.length) {
    const size = bytes.readUInt32BE(at), type = bytes.toString("latin1", at + 4, at + 8);
    const body = bytes.subarray(at + 8, at + 8 + size);
    if (type === "IHDR") head = body;
    else if (type === "PLTE") palette = body;
    else if (type === "tRNS") alpha = body;
    else if (type === "IDAT") parts.push(body);
    else if (type === "IEND") break;
    at += size + 12;
  }
  const width = head.readUInt32BE(0), height = head.readUInt32BE(4), color = head[9];
  const channels = { 0: 1, 2: 3, 3: 1, 4: 2, 6: 4 }[color], bits = head[8];
  if (head[12] || !(bits === 8 || (bits < 8 && channels === 1))) throw new Error("save it as an 8-bit PNG without interlacing");
  const raw = inflateSync(Buffer.concat(parts)), stride = Math.ceil(width * channels * bits / 8);
  const step = Math.max(1, channels * bits >> 3), rgb = Buffer.alloc(width * height * 3);
  let before = Buffer.alloc(stride);
  for (let y = 0; y < height; y++) {
    const filter = raw[y * (stride + 1)];
    const line = Buffer.from(raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1)));
    for (let x = 0; x < stride; x++) {
      const a = x >= step ? line[x - step] : 0, b = before[x], c = x >= step ? before[x - step] : 0;
      line[x] += [0, a, b, a + b >> 1, paeth(a, b, c)][filter];
    }
    for (let x = 0; x < width; x++) {
      const to = (y * width + x) * 3;
      let v = line[x * channels];
      if (bits < 8) v = line[x * bits >> 3] >> 8 - bits - (x * bits & 7) & (1 << bits) - 1;
      if (color === 3) for (let i = 0; i < 3; i++) rgb[to + i] = palette[v * 3 + i];
      else if (channels < 3) rgb.fill(bits < 8 ? v * 255 / ((1 << bits) - 1) : v, to, to + 3);
      else line.copy(rgb, to, x * channels, x * channels + 3);
      const a = color === 3 ? alpha?.[v] ?? 255 : channels % 2 ? 255 : line[(x + 1) * channels - 1];
      if (a < 255) for (let i = 0; i < 3; i++) rgb[to + i] = rgb[to + i] * a / 255;
    }
    before = line;
  }
  return { width, height, rgb };
}

function ppm(bytes) {
  const [all, width, height, max] = /^P6\s+(\d+)\s+(\d+)\s+(\d+)\s/.exec(bytes.toString("latin1", 0, 60)) || [];
  if (max !== "255") throw new Error("use a binary 8-bit PPM");
  return { width: +width, height: +height, rgb: bytes.subarray(all.length) };
}

export function decode(bytes) {
  if (bytes.readUInt32BE(0) === 0x89504e47) return png(bytes);
  if (bytes.toString("latin1", 0, 2) === "P6") return ppm(bytes);
  throw new Error("is not a PNG or PPM image");
}

export function encode({ width, height, rgb }) {
  const chunk = (type, body) => {
    const out = Buffer.alloc(body.length + 12);
    out.writeUInt32BE(body.length);
    out.write(type, 4, "latin1");
    body.copy(out, 8);
    out.writeUInt32BE(crc32(out.subarray(4, body.length + 8)), body.length + 8);
    return out;
  };
  const head = Buffer.from([0, 0, 0, 0, 0, 0, 0, 0, 8, 2, 0, 0, 0]);
  head.writeUInt32BE(width);
  head.writeUInt32BE(height, 4);
  const raw = Buffer.alloc(height * (width * 3 + 1));
  for (let y = 0; y < height; y++) rgb.copy(raw, y * (width * 3 + 1) + 1, y * width * 3, (y + 1) * width * 3);
  return Buffer.concat([Buffer.from("\x89PNG\r\n\x1a\n", "latin1"), chunk("IHDR", head), chunk("IDAT", deflateSync(raw)), chunk("IEND", Buffer.alloc(0))]);
}

const CELL = 16, LIMIT = CELL * CELL / 8;

// A small misplaced button barely changes the total, so each 16-pixel cell is
// judged by itself. Dithering and font smoothing stay below the limits.
export function compare(reference, port, { ignore = [], gamma = 1, channel = 48 } = {}) {
  const { width, height } = reference;
  if (port.width !== width || port.height !== height)
    return { problem: `sizes differ: original ${width}×${height}, port ${port.width}×${port.height}` };
  const flat = image => image.rgb.every((v, i) => v === image.rgb[i % 3]);
  if (flat(reference)) return { problem: "the original's picture is a single color" };
  if (flat(port)) return { problem: "the port's picture is a single color" };
  const curve = Uint8Array.from({ length: 256 }, (_, v) => Math.round(255 * (v / 255) ** (1 / gamma)));
  const hidden = (x, y) => ignore.some(({ box: [l, t, w, h] }) => x >= l && y >= t && x < l + w && y < t + h);
  const differs = (x, y, dx = 0, dy = 0) => {
    const a = (y * width + x) * 3, b = ((y + dy) * width + x + dx) * 3;
    for (let i = 0; i < 3; i++) if (Math.abs(reference.rgb[a + i] - curve[port.rgb[b + i]]) > channel) return true;
    return false;
  };
  const mask = new Uint8Array(width * height), cells = new Map();
  let total = 0, seen = 0;
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    if (hidden(x, y)) continue;
    seen++;
    if (!differs(x, y)) continue;
    total++;
    mask[y * width + x] = 1;
    const cell = (y / CELL | 0) * 1000 + (x / CELL | 0);
    cells.set(cell, (cells.get(cell) || 0) + 1);
  }
  const share = total / Math.max(1, seen), most = Math.max(0, ...cells.values());
  const ok = most <= LIMIT && share <= 0.005;
  const bad = (ok ? [] : [...cells]).filter(([, n]) => n > Math.min(LIMIT, most / 2)).map(([cell]) => [cell % 1000, cell / 1000 | 0]);
  const result = { total, share, ok, mask };
  if (bad.length) {
    const xs = bad.map(([x]) => x), ys = bad.map(([, y]) => y);
    const area = [Math.min(...xs) * CELL, Math.min(...ys) * CELL];
    area.push(Math.min(width, (Math.max(...xs) + 1) * CELL) - area[0], Math.min(height, (Math.max(...ys) + 1) * CELL) - area[1]);
    result.area = area;
    // Report a plain shift, the usual cause of a wrong text position.
    let best = Infinity, base = 0;
    for (let dy = -4; dy <= 4; dy++) for (let dx = -4; dx <= 4; dx++) {
      let n = 0;
      for (let y = area[1]; y < area[1] + area[3]; y++) for (let x = area[0]; x < area[0] + area[2]; x++)
        if (x + dx >= 0 && y + dy >= 0 && x + dx < width && y + dy < height && differs(x, y, dx, dy)) n++;
      if (!dx && !dy) base = n;
      if (n < best) { best = n; result.shift = [dx, dy]; }
    }
    if (best > base / 3 || !(result.shift[0] || result.shift[1])) delete result.shift;
  }
  return result;
}

function sideBySide(reference, port, mask) {
  const { width, height } = reference, rgb = Buffer.alloc(width * 3 * height * 3);
  for (let y = 0; y < height; y++) {
    const row = y * width * 9;
    reference.rgb.copy(rgb, row, y * width * 3, (y + 1) * width * 3);
    port.rgb.copy(rgb, row + width * 3, y * width * 3, (y + 1) * width * 3);
    for (let x = 0; x < width; x++) if (mask[y * width + x]) rgb.fill(255, row + (width * 2 + x) * 3, row + (width * 2 + x) * 3 + 3);
  }
  return encode({ width: width * 3, height, rgb });
}

// The first place where two recorded values differ, or undefined.
export function differs(a, b, at = "") {
  const kind = v => v === null ? "null" : Array.isArray(v) ? "array" : typeof v;
  const show = v => v === undefined ? "nothing" : JSON.stringify(v).slice(0, 60);
  if (kind(a) !== kind(b) || (kind(a) !== "object" && kind(a) !== "array"))
    return Object.is(a, b) ? undefined : `${at || "value"}: original ${show(a)}, port ${show(b)}`;
  for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
    const found = differs(a[key], b[key], at ? `${at}.${key}` : key);
    if (found) return found;
  }
}

const said = text => typeof text === "string" && text.trim().length > 7 && !/^(todo|tbd|reason)/i.test(text.trim());

export function check(file, { out } = {}) {
  const list = JSON.parse(readFileSync(file, "utf8")), folder = dirname(resolve(file));
  const problems = [], lines = [], seen = new Map();
  const bad = text => problems.push(text);
  let compared = 0, codeOnly = 0, deliberate = 0;
  if (!said(list.reference)) bad("reference: say which original version ran where");
  if (!said(list.port)) bad("port: say which build was captured and how");
  if (!Array.isArray(list.screens) || !list.screens.length) bad("screens: the list is empty");

  for (const screen of list.screens || []) {
    const { id } = screen, wrong = text => bad(`${id}: ${text}`);
    if (!id || seen.has(id)) { bad(`${id || "a screen"}: needs a unique id`); continue; }
    seen.set(id, false);
    if (!said(screen.source)) wrong("source: name the original function, form or script");
    if (!said(screen.how)) wrong("how: describe how a player reaches it");
    if ((screen.ignore || []).some(i => !said(i.why) || i.box?.length !== 4)) { wrong("each ignore needs a box [x, y, width, height] and why"); continue; }
    if (screen.difference !== undefined && !said(screen.difference)) wrong("difference: explain the deliberate change");
    if (!screen.reference) {
      // Unreachable in the original. The code that draws it is the evidence.
      if (said(screen.evidence)) { codeOnly++; lines.push(`code only  ${id}: ${screen.evidence}`); }
      else wrong("no picture of the original. Capture it, or give evidence from the code that draws it");
      continue;
    }
    if (!screen.port) { wrong("no picture of the port"); continue; }
    const images = [];
    for (const key of ["reference", "port"]) {
      const path = join(folder, screen[key]);
      if (!existsSync(path)) { wrong(`${key} picture is missing: ${screen[key]}`); continue; }
      images.push(readFileSync(path));
    }
    if (images.length < 2) continue;
    if (images[0].equals(images[1])) { wrong("the original and port pictures are the same file"); continue; }
    try {
      const [a, b] = images.map(decode), ignored = (screen.ignore || []).reduce((n, i) => n + i.box[2] * i.box[3], 0);
      if (ignored > a.width * a.height / 4) { wrong("more than a quarter of the picture is ignored"); continue; }
      const result = compare(a, b, { ignore: screen.ignore, gamma: list.gamma });
      if (result.problem) { wrong(result.problem); continue; }
      compared++;
      seen.set(id, true);
      const amount = `${(result.share * 100).toFixed(2)}% differs`;
      if (!result.ok && out) {
        mkdirSync(out, { recursive: true });
        writeFileSync(join(out, id.replace(/[^\w.-]/g, "_") + ".png"), sideBySide(a, b, result.mask));
      }
      if (result.ok) lines.push(`same       ${id}: ${amount}`);
      else if (said(screen.difference) && ++deliberate) lines.push(`deliberate ${id}: ${screen.difference}`);
      else wrong(amount + (result.area ? `, mainly at x ${result.area[0]}, y ${result.area[1]}, ${result.area[2]}×${result.area[3]}` : "") +
        (result.shift ? `. The port is about ${result.shift[0]}, ${result.shift[1]} pixels off` : ""));
    } catch (error) { wrong(error.message); }
  }

  // A picture cannot show a missing voice, a locked shop or a prize given twice.
  const acts = new Set();
  let same = 0;
  if (!Array.isArray(list.behavior)) bad("behavior: list what the original's screens do, with recorded values");
  for (const act of list.behavior || []) {
    const { id } = act, wrong = text => bad(`${id}: ${text}`);
    if (!id || acts.has(id) || seen.has(id)) { bad(`${id || "a behavior"}: needs a unique id`); continue; }
    acts.add(id);
    if (!said(act.source)) wrong("source: name the original function that does it");
    if (!said(act.how)) wrong("how: describe the steps and what was recorded");
    if (act.difference !== undefined && !said(act.difference)) wrong("difference: explain the deliberate change");
    const values = [];
    for (const key of ["reference", "port"]) {
      const path = act[key] && join(folder, act[key]);
      if (!path || !existsSync(path)) { wrong(`${key} values are missing${act[key] ? ": " + act[key] : ""}`); continue; }
      try {
        const value = JSON.parse(readFileSync(path, "utf8"));
        if (value === null || typeof value !== "object" || !Object.keys(value).length) wrong(`${key} values are empty`);
        else values.push(value);
      } catch { wrong(`${key} values are not JSON`); }
    }
    if (values.length < 2) continue;
    if (resolve(folder, act.reference) === resolve(folder, act.port)) { wrong("the original and port values are the same file"); continue; }
    const found = differs(...values);
    if (!found) { same++; lines.push(`same       ${id}${said(act.evidence) ? ": original from code, " + act.evidence : ""}`); }
    else if (said(act.difference) && ++deliberate) lines.push(`deliberate ${id}: ${act.difference}`);
    else wrong(found);
  }

  for (const [cases, known, word] of [[CASES, seen, "screen"], [BEHAVIOR, acts, "behavior"]]) for (const [name, meaning] of Object.entries(cases)) {
    const answer = list.cases?.[name];
    if (said(answer?.none)) lines.push(`not in game ${name}: ${answer.none}`);
    else if (!Array.isArray(answer) || !answer.length) bad(`case ${name}: list the ${word} ids for ${meaning}, or give { "none": "reason" }`);
    else for (const id of answer) if (!known.has(id)) bad(`case ${name}: unknown ${word} ${id}`);
  }
  // Host code that took over original drawing is where ports go wrong.
  if (!Array.isArray(list.replaced)) bad("replaced: list each original drawing or menu function rewritten by hand, or []");
  for (const item of list.replaced || []) {
    if (!said(item.original) || !said(item.port)) bad("replaced: name the original function and the port's file");
    else if (!(item.screens || []).some(id => seen.get(id))) bad(`replaced ${item.original}: needs a compared screen`);
  }
  return { problems, lines, compared, same, codeOnly, deliberate, total: list.screens?.length || 0, acts: acts.size };
}

export const template = () => ({
  reference: "TODO original version, system and resolution",
  port: "TODO build, browser and how the added buttons were hidden",
  gamma: 1,
  screens: [{
    id: "main-menu", source: "TODO original function, form or script", how: "TODO steps from the first screen",
    reference: "screens/original/main-menu.png", port: "screens/port/main-menu.png", ignore: []
  }],
  replaced: [{ original: "TODO address or name", port: "TODO source file", screens: ["main-menu"] }],
  behavior: [{
    id: "new-player", source: "TODO original function that creates a player", how: "TODO steps, and which values were written down",
    reference: "behavior/original/new-player.json", port: "behavior/port/new-player.json"
  }],
  cases: Object.fromEntries(Object.keys({ ...CASES, ...BEHAVIOR }).map(name => [name, []]))
});

if (process.argv[1] && realpathSync(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [command, file, ...rest] = process.argv.slice(2);
  if (command === "init" && file) {
    if (existsSync(file)) { console.error(file + " already exists"); process.exit(1); }
    writeFileSync(file, JSON.stringify(template(), null, 2) + "\n");
    console.log("Wrote " + file);
  } else if (command === "check" && file) {
    const at = rest.indexOf("--out"), result = check(file, { out: at < 0 ? undefined : rest[at + 1] });
    for (const line of result.lines) console.log(line);
    for (const text of result.problems) console.error("PROBLEM    " + text);
    console.log(`${result.compared} of ${result.total} screens compared, ${result.same} of ${result.acts} behaviors the same, ${result.deliberate} deliberately different, ${result.codeOnly} from code only, ${result.problems.length} problems`);
    process.exitCode = result.problems.length ? 1 : 0;
  } else {
    console.error("Usage: node screens.mjs init|check docs/screens.json [--out folder]");
    process.exitCode = 1;
  }
}
