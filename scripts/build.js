/**
 * Script de build — gera o artefato final na pasta dist/
 *
 * Este script simula o que ferramentas como webpack, rollup ou
 * o compilador Java fazem: empacotar o código para distribuição.
 *
 * O que ele faz:
 *   1. Lê a versão do package.json
 *   2. Copia os arquivos de src/ para dist/
 *   3. Injeta metadados de build (versão, data, commit)
 *   4. Gera um manifesto build-info.json — o "passaporte" do artefato
 *
 * Execute manualmente com: npm run build
 */

const fs   = require("fs");
const path = require("path");

// ── Configuração ─────────────────────────────────────────────────
const ROOT     = path.resolve(__dirname, "..");
const SRC_DIR  = path.join(ROOT, "src");
const DIST_DIR = path.join(ROOT, "dist");
const PKG      = JSON.parse(fs.readFileSync(path.join(ROOT, "package.json"), "utf8"));

// ── Helpers ──────────────────────────────────────────────────────
function log(msg) {
  console.log(`[build] ${msg}`);
}

function copyDir(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    // Ignora a pasta de testes — testes não vão para o artefato de produção
    if (entry.name === "__tests__") continue;

    const srcPath  = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
      log(`copiado: src/${entry.name} → dist/${entry.name}`);
    }
  }
}

// ── Build ─────────────────────────────────────────────────────────
log("Iniciando build...");
log(`Versão: ${PKG.version}`);

// 1. Limpa e recria dist/
if (fs.existsSync(DIST_DIR)) {
  fs.rmSync(DIST_DIR, { recursive: true });
}
fs.mkdirSync(DIST_DIR, { recursive: true });

// 2. Copia arquivos de src/ → dist/ (sem a pasta de testes)
copyDir(SRC_DIR, DIST_DIR);

// 3. Gera build-info.json — o "passaporte" do artefato
//    Na pipeline real, GITHUB_SHA e GITHUB_RUN_NUMBER vêm
//    como variáveis de ambiente injetadas pelo Actions.
const buildInfo = {
  name:        PKG.name,
  version:     PKG.version,
  buildDate:   new Date().toISOString(),
  commit:      process.env.GITHUB_SHA      || "local-build",
  runNumber:   process.env.GITHUB_RUN_NUMBER || "0",
  runId:       process.env.GITHUB_RUN_ID    || "0",
  buildBy:     process.env.GITHUB_ACTOR     || require("os").userInfo().username,
  environment: process.env.NODE_ENV         || "development",
};

fs.writeFileSync(
  path.join(DIST_DIR, "build-info.json"),
  JSON.stringify(buildInfo, null, 2)
);
log("gerado: dist/build-info.json");

// 4. Resultado
console.log("\n✅ Build concluído com sucesso!");
console.log(`   Artefato em: ${path.relative(ROOT, DIST_DIR)}/`);
console.log(`   Versão:      ${buildInfo.version}`);
console.log(`   Commit:      ${buildInfo.commit}`);
console.log(`   Build #:     ${buildInfo.runNumber}`);
