"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const installer = path.join(__dirname, "install.cjs");
function launch(config, ...args) {
  return spawnSync(process.execPath, [installer, "--config-dir", config, ...args], { encoding: "utf8" });
}
function fixture(t) {
  const p = fs.mkdtempSync(path.join(os.tmpdir(), "tf-install-test-"));
  t.after(() => fs.rmSync(p, { recursive: true, force: true }));
  return p;
}
test("install preserves CRLF/user rules, is idempotent, check is read-only", t => {
  const config = fixture(t), ag = path.join(config, "AGENTS.md");
  const original = "# Regras minhas\r\n- Preservar regras e provedores.\r\n";
  fs.writeFileSync(ag, original);
  const absent = launch(config, "--check");
  assert.notEqual(absent.status, 0);
  assert.equal(fs.readFileSync(ag, "utf8"), original);
  const first = launch(config);
  assert.equal(first.status, 0, first.stderr);
  const after = fs.readFileSync(ag, "utf8");
  assert.ok(after.startsWith(original));
  assert.equal(after.split("<!-- TFBUILDER:BEGIN -->").length, 2);
  assert.ok(after.includes("\r\n## TFBuilder"));
  const skill = path.join(config, "skills", "tfbuilder", "SKILL.md");
  const loc = path.join(config, "skills", "tfbuilder", "location.json");
  const canonical = fs.readFileSync(path.join(__dirname, "../../.opencode/skills/tfbuilder/SKILL.md"), "utf8");
  assert.equal(fs.readFileSync(skill, "utf8"), canonical);
  assert.equal(JSON.parse(fs.readFileSync(loc)).repository, "thetx16/sites");
  assert.equal(launch(config).status, 0);
  assert.equal(fs.readFileSync(ag, "utf8"), after);
  assert.equal(launch(config, "--check").status, 0);
  fs.appendFileSync(ag, "Minha instrução posterior.\r\n");
  assert.equal(launch(config).status, 0);
  assert.ok(fs.readFileSync(ag, "utf8").endsWith("Minha instrução posterior.\r\n"));
});

test("unmanaged skill is preserved and installation stops before writing AGENTS", t => {
  const config = fixture(t), dir = path.join(config, "skills", "tfbuilder");
  fs.mkdirSync(dir, { recursive: true });
  const skill = path.join(dir, "SKILL.md");
  fs.writeFileSync(skill, "minha skill");
  assert.notEqual(launch(config).status, 0);
  assert.equal(fs.readFileSync(skill, "utf8"), "minha skill");
  assert.ok(!fs.existsSync(path.join(config, "AGENTS.md")));
});

test("malformed global markers are rejected without any file writes", t => {
  const config = fixture(t), ag = path.join(config, "AGENTS.md");
  fs.writeFileSync(ag, "# antiga\n<!-- TFBUILDER:BEGIN -->\n");
  assert.notEqual(launch(config).status, 0);
  assert.equal(fs.readFileSync(ag, "utf8"), "# antiga\n<!-- TFBUILDER:BEGIN -->\n");
  assert.ok(!fs.existsSync(path.join(config, "skills")));
});

test("location file conflict is preserved", t => {
  const config = fixture(t), dir = path.join(config, "skills", "tfbuilder");
  fs.mkdirSync(dir, { recursive: true });
  const p = path.join(dir, "location.json");
  fs.writeFileSync(p, '{"root":"outro projeto"}');
  assert.notEqual(launch(config).status, 0);
  assert.equal(fs.readFileSync(p, "utf8"), '{"root":"outro projeto"}');
  assert.ok(!fs.existsSync(path.join(config, "AGENTS.md")));
});
