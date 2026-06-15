/**
 * Testes automatizados da Calculadora.
 *
 * MÓDULO 2 na prática: cada test() é uma documentação executável.
 * A pipeline do Módulo 3 vai rodar este arquivo antes de gerar o build.
 *
 * Execute manualmente com: npm test
 */

const { soma, subtracao, multiplicacao, divisao } = require("../calculadora");

// -----------------------------------------------------------------
// SOMA
// -----------------------------------------------------------------
describe("soma()", () => {
  test("soma dois números positivos", () => {
    expect(soma(2, 3)).toBe(5);
  });

  test("soma número positivo com negativo", () => {
    expect(soma(10, -4)).toBe(6);
  });

  test("soma dois números negativos", () => {
    expect(soma(-3, -7)).toBe(-10);
  });

  test("soma com zero", () => {
    expect(soma(5, 0)).toBe(5);
  });

  test("lança erro se argumento não for número", () => {
    expect(() => soma("2", 3)).toThrow(TypeError);
  });
});

// -----------------------------------------------------------------
// SUBTRAÇÃO
// -----------------------------------------------------------------
describe("subtracao()", () => {
  test("subtrai dois números positivos", () => {
    expect(subtracao(10, 3)).toBe(7);
  });

  test("resultado negativo quando subtraendo é maior", () => {
    expect(subtracao(3, 10)).toBe(-7);
  });

  test("lança erro se argumento não for número", () => {
    expect(() => subtracao(5, "dois")).toThrow(TypeError);
  });
});

// -----------------------------------------------------------------
// MULTIPLICAÇÃO
// -----------------------------------------------------------------
describe("multiplicacao()", () => {
  test("multiplica dois positivos", () => {
    expect(multiplicacao(4, 5)).toBe(20);
  });

  test("positivo vezes negativo resulta em negativo", () => {
    expect(multiplicacao(3, -4)).toBe(-12);
  });

  test("qualquer número vezes zero é zero", () => {
    expect(multiplicacao(9999, 0)).toBe(0);
  });

  test("lança erro se argumento não for número", () => {
    expect(() => multiplicacao(2, null)).toThrow(TypeError);
  });
});

// -----------------------------------------------------------------
// DIVISÃO
// -----------------------------------------------------------------
describe("divisao()", () => {
  test("divide dois positivos", () => {
    expect(divisao(20, 4)).toBe(5);
  });

  test("divisão com resultado decimal", () => {
    expect(divisao(10, 3)).toBeCloseTo(3.333, 2);
  });

  test("LANÇA ERRO ao dividir por zero", () => {
    // Este é o teste de regra de negócio mais importante!
    expect(() => divisao(10, 0)).toThrow("Divisão por zero não é permitida.");
  });

  test("lança erro se argumento não for número", () => {
    expect(() => divisao("dez", 2)).toThrow(TypeError);
  });
});
