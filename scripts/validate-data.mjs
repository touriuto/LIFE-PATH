import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const allowedTriggers = new Set([
  "on_stop",
  "on_pass",
  "on_stop_or_pass",
  "on_area_enter",
  "on_area_exit",
  "on_condition"
]);

export async function validateData(root = repoRoot) {
  const errors = [];
  const localization = await readJson(path.join(root, "data", "localization", "ja.json"), errors);

  for (const key of [
    "ui.title",
    "ui.phase0.subtitle",
    "ui.phase0.start_button",
    "ui.phase0.status",
    "ui.phase0.ready"
  ]) {
    if (!Object.hasOwn(localization, key)) {
      errors.push(`Missing localization key: ${key}`);
    }
  }

  const diceDir = path.join(root, "data", "dice");
  for (const file of await listJsonFiles(diceDir)) {
    validateDice(await readJson(file, errors), file, errors);
  }

  const mapDir = path.join(root, "data", "maps");
  for (const file of await listJsonFiles(mapDir)) {
    validateMap(await readJson(file, errors), file, errors);
  }

  return errors;
}

async function listJsonFiles(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  return entries
    .filter((entry) => entry.isFile() && entry.name.endsWith(".json"))
    .map((entry) => path.join(dir, entry.name));
}

async function readJson(file, errors) {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (error) {
    errors.push(`Invalid JSON in ${path.relative(repoRoot, file)}: ${error.message}`);
    return {};
  }
}

function validateDice(dice, file, errors) {
  const label = path.relative(repoRoot, file);
  if (typeof dice.id !== "string" || dice.id.length === 0) {
    errors.push(`${label}: dice.id is required`);
  }
  if (!Array.isArray(dice.faces) || dice.faces.length !== 6) {
    errors.push(`${label}: dice.faces must contain exactly 6 faces`);
    return;
  }

  const values = new Set();
  let total = 0;
  for (const face of dice.faces) {
    values.add(face.value);
    total += Number(face.probability);
    if (!Number.isFinite(face.probability) || face.probability < 0) {
      errors.push(`${label}: probability must be a non-negative number`);
    }
  }

  for (const expected of [1, 2, 3, 4, 5, 6]) {
    if (!values.has(expected)) {
      errors.push(`${label}: missing face value ${expected}`);
    }
  }

  if (Math.abs(total - 100) > 0.0001) {
    errors.push(`${label}: probabilities must total 100, got ${total}`);
  }
}

function validateMap(map, file, errors) {
  const label = path.relative(repoRoot, file);
  if (!Array.isArray(map.spaces)) {
    errors.push(`${label}: spaces must be an array`);
    return;
  }

  const ids = new Set();
  const numbers = new Set();
  for (const space of map.spaces) {
    if (ids.has(space.id)) {
      errors.push(`${label}: duplicate space id ${space.id}`);
    }
    ids.add(space.id);

    if (numbers.has(space.number)) {
      errors.push(`${label}: duplicate space number ${space.number}`);
    }
    numbers.add(space.number);

    if (!allowedTriggers.has(space.trigger)) {
      errors.push(`${label}: invalid trigger ${space.trigger}`);
    }
  }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const errors = await validateData();
  if (errors.length > 0) {
    console.error(errors.join("\n"));
    process.exitCode = 1;
  } else {
    console.log("Data validation passed.");
  }
}
