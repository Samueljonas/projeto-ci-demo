# Calculadora CI Demo
### Projeto de demonstração — Módulo 3: Pipelines de Build

---

## Estrutura do projeto

```
projeto-ci-demo/
│
├── .github/
│   └── workflows/
│       └── ci.yml              ← A PIPELINE (slide 07 da aula)
│
├── src/
│   ├── calculadora.js          ← Código de produção
│   ├── index.js                ← Ponto de entrada
│   └── __tests__/
│       └── calculadora.test.js ← Testes automatizados (Módulo 2)
│
├── scripts/
│   └── build.js                ← Script que gera o artefato em dist/
│
├── dist/                       ← Artefato gerado (criado pelo build)
│   ├── calculadora.js
│   ├── index.js
│   └── build-info.json         ← "Passaporte" do artefato
│
├── coverage/                   ← Relatório de cobertura (gerado pelos testes)
├── .gitignore
├── package.json
└── README.md
```

---

## Roteiro de demonstração em aula

### Passo 0 — Rodar localmente antes de mostrar

```bash
npm install
npm test       # todos os testes devem passar
npm run build  # dist/ deve ser criada
node src/index.js  # deve imprimir os resultados
```

---

### Passo 1 — Mostrar o código (src/)

Abra `src/calculadora.js` e explique:

> "Este é o nosso código de produção. Quatro operações matemáticas. Simples de entender para a turma focar na pipeline, não na lógica de negócio."

Abra `src/__tests__/calculadora.test.js` e conecte com o Módulo 2:

> "Estes são os testes do Módulo 2 rodando dentro da pipeline. Cada `test()` descreve um comportamento esperado. Se a função `soma` parar de funcionar, esse teste acende o alarme."

---

### Passo 2 — Rodar os testes ao vivo

```bash
npm test
```

Saída esperada (todos passando ✅):

```
  soma()
    ✓ soma dois números positivos
    ✓ soma número positivo com negativo
    ✓ soma dois números negativos
    ✓ soma com zero
    ✓ lança erro se argumento não for número

  subtracao()
    ✓ subtrai dois números positivos
    ✓ resultado negativo quando subtraendo é maior
    ✓ lança erro se argumento não for número

  multiplicacao()
    ✓ multiplica dois positivos
    ✓ positivo vezes negativo resulta em negativo
    ✓ qualquer número vezes zero é zero
    ✓ lança erro se argumento não for número

  divisao()
    ✓ divide dois positivos
    ✓ divisão com resultado decimal
    ✓ LANÇA ERRO ao dividir por zero
    ✓ lança erro se argumento não for número

Test Suites: 1 passed, 1 total
Tests:       16 passed, 16 total
Coverage:    100% Statements | 100% Branches | 100% Functions
```

---

### Passo 3 — Rodar o build ao vivo

```bash
npm run build
```

Saída esperada:

```
[build] Iniciando build...
[build] Versão: 1.0.0
[build] copiado: src/calculadora.js → dist/calculadora.js
[build] copiado: src/index.js → dist/index.js
[build] gerado: dist/build-info.json

✅ Build concluído com sucesso!
   Artefato em: dist/
   Versão:      1.0.0
   Commit:      local-build
   Build #:     0
```

Abra `dist/build-info.json` e mostre:

```json
{
  "name": "calculadora-ci-demo",
  "version": "1.0.0",
  "buildDate": "2025-...",
  "commit": "local-build",
  "runNumber": "0",
  "buildBy": "seu-usuario",
  "environment": "development"
}
```

> "Este é o passaporte do artefato. Na pipeline real, o campo `commit` vai ter o hash exato do Git, e `runNumber` vai ter o número da execução. Isso garante rastreabilidade total."

---

### Passo 4 — Ler o YAML ao vivo (slide 07)

Abra `.github/workflows/ci.yml` no VS Code e percorra:

```
name: CI Pipeline          → nome que aparece no GitHub Actions
on: push / pull_request    → o trigger — o que dispara a esteira
jobs:                      → os jobs
  test:                    → job 1: roda os testes
    runs-on: ubuntu-latest → runner: VM Linux limpa
    steps: ...             → steps sequenciais dentro do job
  build:                   → job 2: gera o artefato
    needs: test            → só roda se o job "test" passou
```

> "Reparem no `needs: test`. Isso cria uma dependência explícita. O job de build só começa se o job de testes passou. Código quebrado nunca vira artefato."

---

### Passo 5 — QUEBRAR de propósito (momento mais importante!)

Abra `src/calculadora.js` e introduza um bug intencional:

```js
// ANTES (correto):
function soma(a, b) {
  return a + b;
}

// DEPOIS (bugado — para demonstração):
function soma(a, b) {
  return a - b;  // ← bug intencional
}
```

Faça commit e push:

```bash
git add src/calculadora.js
git commit -m "bug: soma subtraindo em vez de somar"
git push
```

Vá para a aba **Actions** do GitHub e mostre:

- O ícone 🔴 vermelho no job "test"
- O log mostrando qual teste falhou e por quê:
  ```
  ✗ soma dois números positivos
    Expected: 5
    Received: -1
  ```
- O job "build" que **não chegou a rodar** (bloqueado pelo `needs: test`)

> "A pipeline bloqueou. O artefato não foi gerado. O main continua íntegro. Nenhum usuário vai receber esse bug."

---

### Passo 6 — Corrigir e ver a pipeline passar

Reverta o bug:

```bash
git revert HEAD --no-edit
git push
```

Mostre o ícone 🟢 verde e o artefato publicado em **Actions → Artifacts**.

> "O mesmo ciclo que aconteceu agora vai acontecer cada vez que alguém fizer push. Automático. Sem intervenção humana. Isso é a pipeline de build."

---

## Erros comuns dos alunos

| Erro | Causa | Solução |
|---|---|---|
| `YAML parse error` | Indentação com TAB em vez de espaço | Configurar VS Code: `editor.insertSpaces: true` |
| `npm: command not found` | Node.js não instalado no runner | Adicionar o step `actions/setup-node@v4` |
| Workflow não aparece no GitHub | Arquivo fora de `.github/workflows/` | Verificar o caminho exato |
| Artefato não é gerado | Job de build falhou silenciosamente | Verificar se `npm run build` funciona localmente primeiro |
| Pipeline não dispara | Branch errada no `on: push: branches:` | Verificar se está fazendo push para `main` |
