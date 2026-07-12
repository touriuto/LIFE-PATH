import test from "node:test";
import assert from "node:assert/strict";
import { validateProject } from "../scripts/validate-project.mjs";

test("project foundation contains required Phase 0 files", async () => {
  const errors = await validateProject();
  assert.deepEqual(errors, []);
});
