import { access, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

const requiredPaths = [
  "README.md",
  "CONTRIBUTING.md",
  "LICENSE",
  ".gitignore",
  "project.godot",
  "scenes/Main.tscn",
  "src/ui/main.gd",
  "docs/adr/ADR-001-engine-selection.md",
  "docs/architecture/technical-overview.md",
  "docs/game-design/glossary.md",
  "docs/testing/testing-strategy.md",
  "docs/network/network-architecture.md",
  "docs/security/threat-model.md",
  ".github/ISSUE_TEMPLATE/epic.yml",
  ".github/ISSUE_TEMPLATE/task.yml",
  ".github/PULL_REQUEST_TEMPLATE.md",
  ".github/workflows/ci.yml"
];

export async function validateProject(root = repoRoot) {
  const errors = [];

  for (const requiredPath of requiredPaths) {
    try {
      await access(path.join(root, requiredPath));
    } catch {
      errors.push(`Missing required path: ${requiredPath}`);
    }
  }

  try {
    const project = await readFile(path.join(root, "project.godot"), "utf8");
    if (!project.includes('run/main_scene="res://scenes/Main.tscn"')) {
      errors.push("project.godot does not point to scenes/Main.tscn");
    }
    if (!project.includes('window/size/viewport_width=1280') || !project.includes('window/size/viewport_height=720')) {
      errors.push("project.godot must use a 1280x720 Phase 0 viewport");
    }
  } catch (error) {
    errors.push(`Unable to read project.godot: ${error.message}`);
  }

  try {
    const scene = await readFile(path.join(root, "scenes", "Main.tscn"), "utf8");
    if (!scene.includes('path="res://src/ui/main.gd"')) {
      errors.push("Main.tscn does not reference src/ui/main.gd");
    }
  } catch (error) {
    errors.push(`Unable to read Main.tscn: ${error.message}`);
  }

  return errors;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const errors = await validateProject();
  if (errors.length > 0) {
    console.error(errors.join("\n"));
    process.exitCode = 1;
  } else {
    console.log("Project validation passed.");
  }
}
