import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { chunkContent } from "./chunk";
import { extractDiagnosticCodes } from "./extract";

test("keeps late diagnostic table rows inside the embedding window", () => {
  const diagnostics = fs.readFileSync(
    path.resolve(import.meta.dirname, "../../../docs/reference/diagnostics.md"),
    "utf8",
  );
  const chunks = chunkContent(diagnostics);

  assert.ok(chunks.every((chunk) => chunk.text.length <= 1800));
  for (const code of ["W0303", "W0305", "W0503"]) {
    assert.ok(chunks.some((chunk) => extractDiagnosticCodes(chunk.text).includes(code)));
  }
  const warningChunk = chunks.find((chunk) => chunk.text.includes("| W0303 |"));
  assert.match(warningChunk?.text ?? "", /\| Code\s+\| Kind/);
});
