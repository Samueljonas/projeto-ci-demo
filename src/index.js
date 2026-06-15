/**
 * Ponto de entrada da aplicação.
 * Demonstra o uso da calculadora no terminal.
 *
 * Execute com: node src/index.js
 */

const { soma, subtracao, multiplicacao, divisao } = require("./calculadora");

console.log("=== Calculadora CI Demo ===\n");
console.log(`10 + 5  = ${soma(10, 5)}`);
console.log(`10 - 3  = ${subtracao(10, 3)}`);
console.log(`4  × 7  = ${multiplicacao(4, 7)}`);
console.log(`20 ÷ 4  = ${divisao(20, 4)}`);
console.log("\nAplicação funcionando corretamente!");
