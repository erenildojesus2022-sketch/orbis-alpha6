const MAX_TEXT = 8000;

function clean(value) {
  return String(value ?? "").trim().slice(0, MAX_TEXT);
}

function safeNumber(value) {
  if (!Number.isFinite(value)) throw new Error("Número inválido.");
  return value;
}

// Parser aritmético próprio: não executa JavaScript e não usa eval().
function calculate(source) {
  const input = source.replace(/\s+/g, "").replace(/,/g, ".");
  let i = 0;

  function expression() {
    let value = term();
    while (input[i] === "+" || input[i] === "-") {
      const op = input[i++];
      const right = term();
      value = op === "+" ? value + right : value - right;
    }
    return value;
  }
  function term() {
    let value = factor();
    while (["*", "/", "%"].includes(input[i])) {
      const op = input[i++];
      const right = factor();
      if ((op === "/" || op === "%") && right === 0) throw new Error("Não é possível dividir por zero.");
      value = op === "*" ? value * right : op === "/" ? value / right : value % right;
    }
    return value;
  }
  function factor() {
    if (input[i] === "+") { i++; return factor(); }
    if (input[i] === "-") { i++; return -factor(); }
    if (input[i] === "(") {
      i++;
      const value = expression();
      if (input[i++] !== ")") throw new Error("Confira os parênteses.");
      return value;
    }
    const match = input.slice(i).match(/^(?:\d+\.?\d*|\.\d+)/);
    if (!match) throw new Error("Não consegui interpretar essa conta.");
    i += match[0].length;
    return Number(match[0]);
  }
  if (!input || !/^[\d+\-*/%.()]+$/.test(input)) throw new Error("Envie uma conta usando números e +, -, *, /, %, parênteses.");
  const result = safeNumber(expression());
  if (i !== input.length) throw new Error("Confira a expressão.");
  return Number(result.toFixed(10));
}

export class ORBISEngine {
  constructor() {
    this.version = "1.0.0-alpha.6";
  }

  respond(message, history = []) {
    const text = clean(message);
    const lower = text.toLocaleLowerCase("pt-BR");
    if (!text) return this.reply("Escreva uma mensagem para começarmos.");
    if (["oi", "olá", "ola", "e aí", "eai", "bom dia", "boa tarde", "boa noite"].some(g => lower === g || lower.startsWith(g + " ")))
      return this.reply("Olá! Eu sou a ORBIS. Posso ajudar com cálculos, ideias, textos, explicações e organização de tarefas.");
    if (["quem é você", "quem e voce", "o que é orbis", "o que e orbis"].some(q => lower.includes(q)))
      return this.reply("Sou a ORBIS, um protótipo de assistente digital. Nesta versão, uso ferramentas locais e respostas orientadas por regras. Ainda não sou um modelo de linguagem geral.");
    if (/\b(ajuda|o que você faz|o que voce faz|comandos)\b/.test(lower))
      return this.reply("Posso fazer contas, ajudar a estruturar planos, organizar ideias, explicar assuntos e criar rascunhos. Experimente: “Quanto é (12 + 8) * 3?”");
    const calc = text.match(/(?:quanto é|quanto e|calcule|calcular|resultado de)\s+(.+)\??$/i);
    if (calc) {
      try { return this.reply(`Resultado: ${calculate(calc[1].replace(/\?$/, ""))}`, { tool: "calculator" }); }
      catch (error) { return this.reply(error.message, { tool: "calculator" }); }
    }
    if (/^[\d\s()+\-*/%.]+$/.test(text)) {
      try { return this.reply(`Resultado: ${calculate(text)}`, { tool: "calculator" }); }
      catch (error) { return this.reply(error.message, { tool: "calculator" }); }
    }
    if (/\b(plano|planejar|organizar|cronograma)\b/.test(lower))
      return this.reply("Vamos dividir isso em etapas: 1) defina o resultado; 2) liste o que já existe; 3) escolha a menor próxima ação; 4) estabeleça um prazo; 5) revise o progresso. Conte o objetivo e posso ajudar a montar um plano.");
    if (/\b(ideia|ideias|criar|projeto)\b/.test(lower))
      return this.reply("Podemos transformar a ideia em um projeto: problema que resolve, público, proposta de valor, primeira versão simples e teste com pessoas reais. Qual problema você quer resolver?");
    if (/\b(escreva|escrever|texto|mensagem|legenda)\b/.test(lower))
      return this.reply("Posso ajudar a preparar um texto. Diga para quem é, o objetivo e o tom desejado.");
    if (/\b(obrigad[oa]|valeu)\b/.test(lower))
      return this.reply("Por nada! Quando quiser, podemos continuar.");
    if (/\b(continuar|e agora|próximo|proximo)\b/.test(lower) && history.length)
      return this.reply("Vamos continuar a partir do contexto recente. Diga qual parte você quer desenvolver agora.");
    return this.reply("Entendi o que você escreveu. Nesta Alpha 6, ainda não tenho compreensão livre como um modelo de IA avançado. Posso ajudar melhor se você pedir um cálculo, plano, explicação, ideia ou texto de forma direta.");
  }

  reply(text, meta = {}) {
    return { text, engine: "local", version: this.version, ...meta };
  }
}
