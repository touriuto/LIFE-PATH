import test from "node:test";
import assert from "node:assert/strict";
import { validateData } from "../scripts/validate-data.mjs";

test("data files satisfy Phase 0 validation rules", async () => {
  const errors = await validateData();
  assert.deepEqual(errors, []);
});
