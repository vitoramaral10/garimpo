import assert from "node:assert/strict";
import { test } from "node:test";
import { pedidoQueVale } from "../src/lib/regras.ts";

const casos = [
  ["Obrigado por entrar em contato, mas não temos interesse", true, "parar"],
  ["sem interesse", true, "parar"],
  ["Posso ajudar? Digite 3 para falar com atendente", true, null],
  ["quero falar com uma pessoa", false, "humano"],
  ["Seja bem-vindo! Não envie áudio", true, null],
  ["não mande mensagem de voz", false, "parar"],
  ["não me envie mais mensagens", false, "parar"],
  ["Seja bem-vindo! Nao envie varias mensagens, a fila anda por ordem de chegada", true, null],
  ["Obrigado por entrar em contato. Não mande mais de uma mensagem para não perder seu lugar na fila", true, null],
  ["Agradece seu contato. Por favor, não envie comprovante por aqui", true, null],
  ["Horário de atendimento 9h as 18h. Não envie fotos", true, null],
  ["Obrigado por entrar em contato. Atendimento humano só para clientes. Não temos interesse em ofertas, não envie mais mensagens", true, "parar"],
  ["Obrigado por entrar em contato. Não envie mais mensagens de voz", true, null],
  ["Obrigado por entrar em contato. Não envie mais nada", true, "parar"],
  ["Obrigado por entrar em contato, mas não envie mais mensagem", true, "parar"],
  ["não me mande mais mensagem", true, "parar"],
  ["Seja bem-vindo! Não envie mais mensagens em áudio", true, null],
  ["Não mande mais mensagem de voz", true, null],
  ["não envie fotos", false, "parar"],
];

for (const [corpo, automatica, esperado] of casos) {
  test(`${corpo} (automática: ${automatica})`, () => {
    assert.equal(pedidoQueVale(corpo, automatica), esperado);
  });
}
