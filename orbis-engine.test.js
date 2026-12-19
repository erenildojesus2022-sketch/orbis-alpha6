import test from "node:test";
import assert from "node:assert/strict";
import { ORBISEngine } from "../src/orbis-engine.js";

const engine = new ORBISEngine();
test("saudação", () => assert.match(engine.respond("Olá").text, /ORBIS/));
test("identidade", () => assert.match(engine.respond("Quem é você?").text, /protótipo/));
test("cálculo com precedência", () => assert.equal(engine.respond("Quanto é (15 + 5) * 2?").text, "Resultado: 40"));
test("divisão", () => assert.equal(engine.respond("12 / 3").text, "Resultado: 4"));
test("divisão por zero é tratada", () => assert.match(engine.respond("10 / 0").text, /zero/));
test("não executa entrada arbitrária", () => assert.match(engine.respond("process.exit()").text, /não tenho compreensão livre/));
test("mensagem vazia", () => assert.match(engine.respond(" ").text, /Escreva uma mensagem/));
test("plano", () => assert.match(engine.respond("Me ajude a planejar").text, /etapas/));
