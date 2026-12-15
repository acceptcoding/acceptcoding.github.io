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

/** Prompt modes: "explain" translates and simplifies the statement, "ask" starts a tutoring chat. */
export const STUCK_MODES = Object.freeze(['explain', 'ask']);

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
      'Traduza o enunciado para português e reescreva em linguagem técnica simples:',
      '- Frases curtas, uma ideia por frase.',
      '- Uma palavra para cada conceito. Termo em inglês entre parênteses na primeira vez.',
      'Seções: Contexto, Entrada, Saída, Restrições, Exemplos.',
      'Copie números, restrições, nomes de variáveis e exemplos exatamente como estão.',
      'Sem dica de solução, sem nome de algoritmo, sem código.',
      'No fim, pergunte qual é a minha dúvida e espere minha resposta.',
    ],
    en: [
      '',
      'Rewrite the statement in simple, controlled technical English:',
      '- Short sentences, one idea each.',
      '- One word per concept. Define each technical term once.',
      'Sections: Context, Input, Output, Constraints, Examples.',
      'Copy numbers, constraints, variable names and examples exactly as written.',
      'No solution hint, no algorithm name, no code.',
      'At the end, ask what my doubt is and wait for my answer.',
    ],
    es: [
      '',
      'Traduce el enunciado al español y reescríbelo en lenguaje técnico simple:',
      '- Frases cortas, una idea por frase.',
      '- Una palabra por concepto. Término en inglés entre paréntesis la primera vez.',
      'Secciones: Contexto, Entrada, Salida, Restricciones, Ejemplos.',
      'Copia números, restricciones, nombres de variables y ejemplos tal cual.',
      'Sin pista de solución, sin nombre de algoritmo, sin código.',
      'Al final, pregunta cuál es mi duda y espera mi respuesta.',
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

/** Prompt text in the UI language (pt, en or es; anything else is English) and mode (explain by default). */
export function buildStuckPrompt({ language, url, id, name, mode = 'explain' }) {
  const lang = OPENING[language] ? language : 'en';
  const body = BODY[STUCK_MODES.includes(mode) ? mode : 'explain'][lang];
  return [...OPENING[lang]({ url, id, name: cleanName(name) }), ...body].join('\n');
}

/** One plain https link per chatbot, with the prompt URL-encoded in `q`. */
export function chatbotLinks(prompt) {
  return CHATBOTS.map(({ id, label, base }) => {
    const url = new URL(base);
    url.searchParams.set('q', prompt);
    return { id, label, href: url.toString() };
  });
}
