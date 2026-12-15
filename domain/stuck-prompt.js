/**
 * "Travou?" / "Stuck?": builds the tutoring prompt and the chatbot links.
 * Pure functions. Only the problem URL, id and name ever enter a prompt.
 */

export const CHATBOTS = Object.freeze([
  Object.freeze({ id: 'chatgpt', label: 'ChatGPT', base: 'https://chatgpt.com/' }),
  Object.freeze({ id: 'claude', label: 'Claude', base: 'https://claude.ai/new' }),
  Object.freeze({ id: 'grok', label: 'Grok', base: 'https://grok.com/' }),
]);

const MAX_NAME_LENGTH = 120;

function cleanName(name) {
  return String(name ?? '').replace(/[<>]/g, '').replace(/\s+/g, ' ').trim().slice(0, MAX_NAME_LENGTH);
}

/** Prompt modes: "explain" translates and simplifies the statement, "ask" starts a tutoring chat, "start" teaches the minimum to a non-programmer. */
export const STUCK_MODES = Object.freeze(['explain', 'ask', 'start']);

const OPENING = Object.freeze({
  pt: ({ url, id, name }) => [
    `Abra ${url} com busca na web e leia o enunciado inteiro. Se não abrir, avise e peça que eu cole o texto. Não invente.`,
    `Problema ${id}: ${name}.`,
  ],
  en: ({ url, id, name }) => [
    `Open ${url} with web search and read the full statement. If it won't open, say so and ask me to paste it. Don't guess.`,
    `Problem ${id}: ${name}.`,
  ],
  es: ({ url, id, name }) => [
    `Abre ${url} con búsqueda web y lee el enunciado completo. Si no abre, avisa y pídeme que pegue el texto. No inventes.`,
    `Problema ${id}: ${name}.`,
  ],
});

const BODY = Object.freeze({
  explain: Object.freeze({
    pt: [
      '',
      'Traduza o enunciado para português e reescreva em linguagem técnica simples.',
      'Uma palavra para cada conceito. Termo em inglês entre parênteses na primeira vez.',
      'Seções: Contexto, Entrada, Saída, Restrições, Exemplos.',
      'Copie números, restrições, nomes de variáveis e exemplos exatamente como estão.',
      'Sem dica de solução, sem nome de algoritmo, sem código.',
      'No fim, pergunte qual é a minha dúvida e espere minha resposta.',
    ],
    en: [
      '',
      'Rewrite the statement in simple, controlled technical English.',
      'One word per concept. Define each technical term once.',
      'Sections: Context, Input, Output, Constraints, Examples.',
      'Copy numbers, constraints, variable names and examples exactly as written.',
      'No solution hint, no algorithm name, no code.',
      'At the end, ask what my doubt is and wait for my answer.',
    ],
    es: [
      '',
      'Traduce el enunciado al español y reescríbelo en lenguaje técnico simple.',
      'Una palabra por concepto. Término en inglés entre paréntesis la primera vez.',
      'Secciones: Contexto, Entrada, Salida, Restricciones, Ejemplos.',
      'Copia números, restricciones, nombres de variables y ejemplos tal cual.',
      'Sin pista de solución, sin nombre de algoritmo, sin código.',
      'Al final, pregunta cuál es mi duda y espera mi respuesta.',
    ],
  }),
  start: Object.freeze({
    pt: [
      '',
      'Eu não sei programar para competições. Quero só o mínimo para este problema.',
      'Pergunte primeiro qual linguagem eu quero usar (C, C++ ou Python; Java e Kotlin também servem), ou se nunca programei. Espere minha resposta.',
      'Depois explique um passo por vez e espere eu dizer "ok" antes do próximo:',
      '1. Como ler a entrada deste problema.',
      '2. Como imprimir a saída no formato exato.',
      '3. O que os limites do enunciado dizem sobre a velocidade necessária.',
      'Use o estilo de competição, não o de mercado: leitura rápida, tudo no main, sem classes. Mostre código só para ler a entrada e imprimir a saída. Nunca a solução, nem nome de algoritmo.',
    ],
    en: [
      '',
      'I do not know how to program for contests. I want only the minimum for this problem.',
      'First ask which language I want to use (C, C++ or Python; Java and Kotlin also work), or if I never programmed. Wait for my answer.',
      'Then explain one step at a time and wait for me to say "ok" before the next:',
      '1. How to read the input of this problem.',
      '2. How to print the output in the exact format.',
      '3. What the limits in the statement say about the speed needed.',
      'Use competition style, not industry style: fast input, everything in main, no classes. Show code only for reading input and printing output. Never the solution, no algorithm name.',
    ],
    es: [
      '',
      'No sé programar para competencias. Quiero solo lo mínimo para este problema.',
      'Pregunta primero qué lenguaje quiero usar (C, C++ o Python; Java y Kotlin también sirven), o si nunca programé. Espera mi respuesta.',
      'Después explica un paso a la vez y espera que yo diga "ok" antes del siguiente:',
      '1. Cómo leer la entrada de este problema.',
      '2. Cómo imprimir la salida en el formato exacto.',
      '3. Qué dicen los límites del enunciado sobre la velocidad necesaria.',
      'Usa el estilo de competencia, no el de la industria: lectura rápida, todo en main, sin clases. Muestra código solo para leer la entrada e imprimir la salida. Nunca la solución, sin nombre de algoritmo.',
    ],
  }),
  ask: Object.freeze({
    pt: [
      '',
      'Aja como tutor socrático. Pergunte qual é a minha dúvida sobre o problema e espere minha resposta. Sem resposta pronta, sem nome de algoritmo, sem código. Dica maior só se eu pedir.',
      '',
      'Resposta curta e seca. Frases curtas. Sem elogio, sem enrolação, sem explicar o básico. Não presuma meu nível.',
    ],
    en: [
      '',
      'Act as a Socratic tutor. Ask what my doubt about the problem is and wait for my answer. No ready answer, no algorithm name, no code. Bigger hint only if I ask.',
      '',
      "Short, blunt answers. Short sentences. No praise, no filler, no basics. Don't assume my level.",
    ],
    es: [
      '',
      'Actúa como tutor socrático. Pregunta cuál es mi duda sobre el problema y espera mi respuesta. Sin respuesta lista, sin nombre de algoritmo, sin código. Pista mayor solo si la pido.',
      '',
      'Respuestas cortas y secas. Frases cortas. Sin elogios, sin relleno, sin explicar lo básico. No supongas mi nivel.',
    ],
  }),
});

const SIMPLE = Object.freeze({
  pt: 'Escreva em linguagem simples: frases curtas, uma ideia por frase, sentido literal, sem metáfora. Use listas e passos numerados.',
  en: 'Write in simple language: short sentences, one idea per sentence, literal meaning, no metaphors. Use lists and numbered steps.',
  es: 'Escribe en lenguaje simple: frases cortas, una idea por frase, sentido literal, sin metáforas. Usa listas y pasos numerados.',
});

/** Prompt text in the UI language (pt, en or es; anything else is English) and mode (explain by default). */
export function buildStuckPrompt({ language, url, id, name, mode = 'explain' }) {
  const lang = OPENING[language] ? language : 'en';
  const body = BODY[STUCK_MODES.includes(mode) ? mode : 'explain'][lang];
  return [...OPENING[lang]({ url, id, name: cleanName(name) }), ...body, '', SIMPLE[lang]].join('\n');
}

/** One plain https link per chatbot, with the prompt URL-encoded in `q`. */
export function chatbotLinks(prompt) {
  return CHATBOTS.map(({ id, label, base }) => {
    const url = new URL(base);
    url.searchParams.set('q', prompt);
    return { id, label, href: url.toString() };
  });
}
