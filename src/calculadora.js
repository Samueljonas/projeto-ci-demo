/**
 * Módulo de calculadora simples.
 *
 * Este arquivo é o "código de produção" que a pipeline vai
 * testar e empacotar.
 */

function soma(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Os dois argumentos precisam ser números.");
  }
  return a + b;
}

function subtracao(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Os dois argumentos precisam ser números.");
  }
  return a - b;
}

function multiplicacao(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Os dois argumentos precisam ser números.");
  }
  return a * b;
}

function divisao(a, b) {
  if (typeof a !== "number" || typeof b !== "number") {
    throw new TypeError("Os dois argumentos precisam ser números.");
  }
  if (b === 0) {
    throw new Error("Divisão por zero não é permitida.");
  }
  return a / b;
}

module.exports = { soma, subtracao, multiplicacao, divisao };
