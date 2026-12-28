import { spawnSync } from "node:child_process";
import {
  realpathSync,
  mkdtempSync,
  rmSync,
  copyFileSync,
  writeFileSync,
  readFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
const cwd = mkdtempSync(join(realpathSync(tmpdir()), "cover-"));
const file = join(cwd, "cover.svg");
function cli(args, status = 0) {
  const r = spawnSync(resolve("../../bin/assetworks"), [...args, "--json"], {
    cwd,
    encoding: "utf8",
  });
  assert.equal(r.status, status, r.stderr + r.stdout);
  return JSON.parse(r.stdout || r.stderr);
}
function test(shape, status) {
  copyFileSync(shape + ".svg", file);
  const bytes = readFileSync(file);
  const response = cli(["validate"], status);
  const ready =
    response.ok &&
    response.data.valid &&
    !response.data.truncated &&
    response.data.checked === 1;
  return {
    shape,
    bytes: bytes.length,
    sha256: createHash("sha256").update(bytes).digest("hex"),
    status,
    response,
    decision: ready ? "READY" : "HOLD",
  };
}
try {
  cli(["init"]);
  copyFileSync("square.svg", file);
  copyFileSync("manifest.json", join(cwd, "manifest.json"));
  const { actor, id, artifact } = cli([
    "manifest",
    "--id",
    "manifest-cover",
    "--actor",
    "agent",
    "--input",
    "manifest.json",
    "--path",
    file,
  ]).data.record;
  const runs = [test("square", 0), test("circle", 1), test("square", 0)];
  assert.equal(artifact.sha256, runs[0].sha256);
  assert.equal(runs[1].response.data.invalid[0].code, "checksum_drift");
  assert.deepEqual(
    runs.map((r) => r.bytes),
    [256, 256, 256],
  );
  assert.deepEqual(
    runs.map((r) => r.decision),
    ["READY", "HOLD", "READY"],
  );
  const proof = { actor, id, sha256: artifact.sha256, runs };
  if (process.argv.includes("--record"))
    writeFileSync("proof.json", JSON.stringify(proof, null, 2) + "\n");
  const stable = (x) =>
    JSON.stringify(x, (k, v) => (k === "next_history_after" ? undefined : v));
  assert.equal(stable(proof), stable(JSON.parse(readFileSync("proof.json"))));
  console.log("Verified original, substitution and restoration");
} finally {
  rmSync(cwd, { recursive: true, force: true });
}
