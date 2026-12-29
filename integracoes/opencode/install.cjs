#!/usr/bin/env node
"use strict";

/** Global OpenCode adapter installer. No network, Git write, or provider changes. */
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { spawnSync } = require("node:child_process");
const { randomUUID } = require("node:crypto");

const BEGIN = "<!-- TFBUILDER:BEGIN -->";
const END = "<!-- TFBUILDER:END -->";
const MANAGED = "<!-- TFBUILDER:MANAGED-ADAPTER -->";
const OWNER = "thetx16/sites";

function existing(file) {
  try {
    const stat = fs.lstatSync(file);
    if (!stat.isFile() || stat.isSymbolicLink()) throw new Error("Arquivo não regular/gerenciado: " + file);
    return fs.readFileSync(file, "utf8");
  } catch (err) {
    if (err.code === "ENOENT") return null;
    throw err;
  }
}

function dirGuard(dir) {
  try {
    const stat = fs.lstatSync(dir);
    if (!stat.isDirectory() || stat.isSymbolicLink()) throw new Error("Diretório gerenciado inválido: " + dir);
  } catch (err) {
    if (err.code !== "ENOENT") throw err;
  }
}

function git(root, args) {
  const r = spawnSync("git", ["-C", root, ...args], { encoding: "utf8", windowsHide: true });
  if (r.error || r.status !== 0) throw new Error("Git não confirmou o checkout (" + args[0] + ").");
  return r.stdout.trim();
}

function officialRemote(raw) {
  return /^(?:https:\/\/github\.com\/|git@github\.com:|ssh:\/\/git@github\.com\/)thetx16\/sites(?:\.git)?\/?$/i.test(raw);
}

function opts(args) {
  const result = { check: false, custom: false };
  for (let i = 0; i < args.length; i++) {
    if (args[i] === "--check") result.check = true;
    else if (args[i] === "--config-dir") {
      const val = args[++i];
      if (!val || !path.isAbsolute(val)) throw new Error("--config-dir exige caminho absoluto.");
      result.dir = path.resolve(val);
      result.custom = true;
    } else throw new Error("Opção desconhecida: " + args[i]);
  }
  if (!result.dir) {
    const xdg = process.env.XDG_CONFIG_HOME;
    result.dir = path.join(xdg && path.isAbsolute(xdg) ? xdg : path.join(os.homedir(), ".config"), "opencode");
  }
  return result;
}

function block(root, lineEnd) {
  return [
    BEGIN,
    "## TFBuilder — regra global de produção web",
    "Para toda criação, revisão, correção, otimização, engenharia reversa, animação ou publicação de sites/LPs/componentes web, carregue a skill nativa tfbuilder (ID @tfbuilder), ainda que eu não escreva o comando. Reconheça também @TFBuilder.",
    "Fonte oficial: https://github.com/thetx16/sites. Checkout local: " + JSON.stringify(root) + ".",
    "Leia a metodologia canônica, catálogo e inteligência pertinentes antes de implementar; consulte a versão atual de main sem alterar trabalho local, ou declare modo offline/bloqueio e SHA consultado.",
    "No encerramento, siga inteligencia/PROTOCOLO-EVOLUCAO.md: registre padrões aplicados, guias afetados e estudos técnicos validados. Mudanças de regra obrigatória exigem pedido explícito ou aprovação inequívoca. Escreva somente metadados públicos sanitizados no repositório autorizado, sem substituir referências nem expor dados privados. Se o GitHub estiver inacessível, informe a pendência.",
    "Respeite todas as demais instruções aplicáveis, escopo e permissões. Não troque provedor/modelo, não publique sem destino autorizado e não invente testes, commits ou deploys.",
    END
  ].join(lineEnd);
}

function mergeAgent(old, root) {
  const before = old ?? "";
  const eol = before.includes("\r\n") ? "\r\n" : "\n";
  const nBegin = before.split(BEGIN).length - 1;
  const nEnd = before.split(END).length - 1;
  if (nBegin !== nEnd || nBegin > 1 || (nBegin && before.indexOf(BEGIN) > before.indexOf(END))) {
    throw new Error("Marcadores TFBuilder conflitantes em AGENTS.md; ajuste manualmente, nada foi substituído.");
  }
  const next = block(root, eol);
  if (nBegin) {
    const a = before.indexOf(BEGIN);
    const b = before.indexOf(END) + END.length;
    return before.slice(0, a) + next + before.slice(b);
  }
  const sep = before.length ? (before.endsWith(eol + eol) ? "" : before.endsWith(eol) ? eol : eol + eol) : "";
  return before + sep + next + eol;
}

function writeIfChanged(file, previous, next) {
  if (previous === next) return "já atualizado";
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const tmp = file + ".tf-" + randomUUID() + ".tmp";
  try {
    const mode = previous === null ? 0o600 : fs.statSync(file).mode & 0o777;
    fs.writeFileSync(tmp, next, { flag: "wx", encoding: "utf8", mode });
    fs.renameSync(tmp, file);
  } finally {
    if (fs.existsSync(tmp)) fs.unlinkSync(tmp);
  }
  return previous === null ? "criado" : "atualizado";
}

function run() {
  if (Number(process.versions.node.split(".")[0]) < 18) throw new Error("Node.js 18+ necessário.");
  const cfg = opts(process.argv.slice(2));
  const root = fs.realpathSync(path.resolve(__dirname, "..", ".."));
  const gitRoot = fs.realpathSync(git(root, ["rev-parse", "--show-toplevel"]));
  if (root !== gitRoot || !officialRemote(git(root, ["remote", "get-url", "origin"]))) {
    throw new Error("Execute a partir de um checkout oficial thetx16/sites (origin GitHub HTTPS ou SSH).");
  }
  const commit = git(root, ["rev-parse", "HEAD"]);
  for (const relative of ["AGENTS.md", "catalogo.json", "skills/tf-web-builder/SKILL.md", "inteligencia/README.md", "inteligencia/PROTOCOLO-EVOLUCAO.md"]) {
    if (existing(path.join(root, relative)) === null) throw new Error("Fonte canônica incompleta: " + relative);
  }
  const adapter = existing(path.join(root, ".opencode", "skills", "tfbuilder", "SKILL.md"));
  if (!adapter || !adapter.includes(MANAGED)) throw new Error("Adaptador oficial ausente.");
  const agentsFile = path.join(cfg.dir, "AGENTS.md");
  const dir = path.join(cfg.dir, "skills", "tfbuilder");
  dirGuard(dir);
  const skillFile = path.join(dir, "SKILL.md");
  const locationFile = path.join(dir, "location.json");
  const a = existing(agentsFile);
  const s = existing(skillFile);
  const l = existing(locationFile);

  // Creating a global AGENTS.md can supersede the existing CLAUDE.md fallback.
  if (a === null && !cfg.custom && fs.existsSync(path.join(os.homedir(), ".claude", "CLAUDE.md"))) {
    throw new Error("Existe CLAUDE.md global. Preserve/integre suas regras em AGENTS.md antes de instalar, para não ocultar instruções anteriores.");
  }
  if (s !== null && !s.includes(MANAGED)) throw new Error("Skill tfbuilder já existe e não é gerenciada. Preserve e resolva manualmente.");
  if (l !== null) {
    let parsed;
    try { parsed = JSON.parse(l); } catch { throw new Error("location.json inválido; preserve-o e resolva manualmente."); }
    if (parsed?.managedBy !== "tfbuilder-opencode" || parsed?.repository !== OWNER) {
      throw new Error("location.json preexistente não gerenciado. Nada foi substituído.");
    }
  }

  const items = [
    [skillFile, s, adapter],
    [locationFile, l, JSON.stringify({ managedBy: "tfbuilder-opencode", repository: OWNER, root }, null, 2) + "\n"],
    [agentsFile, a, mergeAgent(a, root)]
  ];
  if (cfg.check) {
    for (const [file, old, next] of items) {
      if (old !== next) throw new Error("Instalação ausente ou desatualizada: " + file);
    }
    console.log("OK: os três arquivos gerenciados estão corretos.");
  } else {
    for (const [file, old, next] of items) console.log(writeIfChanged(file, old, next) + ": " + file);
  }
  console.log("Checkout: " + root);
  console.log("Commit local: " + commit + " (a rede não foi consultada pelo instalador)");
  console.log("Configuração global: " + cfg.dir);
  console.log("Reabra o OpenCode e teste @tfbuilder. Não houve alteração de provedor, push ou deploy.");
}

try { run(); } catch (err) { console.error("TFBuilder: " + err.message); process.exitCode = 1; }
