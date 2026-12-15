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

const TEMPLATES = Object.freeze({
  pt: ({ url, id, name }) => [
    `Abra ${url} com busca na web e leia o enunciado inteiro. Se não abrir, avise e peça que eu cole o texto. Não invente.`,
    `Problema ${id}: ${name}.`,
    '',
    'Faça:',
    '1. Resuma em até 3 linhas.',
    '2. Copie os exemplos de teste do enunciado, entrada e saída, como estão.',
    '3. Liste o que só aparece lendo o enunciado: restrições, casos de borda, pegadinhas.',
    '4. Aja como tutor socrático. Pergunte qual é a minha dúvida sobre o problema e espere minha resposta. Sem resposta pronta, sem nome de algoritmo, sem código. Dica maior só se eu pedir.',
    '5. Diga que posso continuar perguntando aqui.',
    '',
    'Resposta curta e seca. Frases curtas. Sem elogio, sem enrolação, sem explicar o básico. Não presuma meu nível.',
  ].join('\n'),
  en: ({ url, id, name }) => [
    `Open ${url} with web search and read the full statement. If it won't open, say so and ask me to paste it. Don't guess.`,
    `Problem ${id}: ${name}.`,
    '',
    'Do this:',
    '1. Summarize in 3 lines max.',
    '2. Copy the sample test cases from the statement, input and output, as written.',
    '3. List what only the full statement gives: constraints, edge cases, traps.',
    '4. Act as a Socratic tutor. Ask what my doubt about the problem is and wait for my answer. No ready answer, no algorithm name, no code. Bigger hint only if I ask.',
    '5. Say I can keep asking here.',
    '',
    "Short, blunt answers. Short sentences. No praise, no filler, no basics. Don't assume my level.",
  ].join('\n'),
  es: ({ url, id, name }) => [
    `Abre ${url} con búsqueda web y lee el enunciado completo. Si no abre, avisa y pídeme que pegue el texto. No inventes.`,
    `Problema ${id}: ${name}.`,
    '',
    'Haz esto:',
    '1. Resume en 3 líneas como máximo.',
    '2. Copia los ejemplos de prueba del enunciado, entrada y salida, tal cual.',
    '3. Lista lo que solo da el enunciado completo: restricciones, casos límite, trampas.',
    '4. Actúa como tutor socrático. Pregunta cuál es mi duda sobre el problema y espera mi respuesta. Sin respuesta lista, sin nombre de algoritmo, sin código. Pista mayor solo si la pido.',
    '5. Di que puedo seguir preguntando aquí.',
    '',
    'Respuestas cortas y secas. Frases cortas. Sin elogios, sin relleno, sin explicar lo básico. No supongas mi nivel.',
  ].join('\n'),
});

/** Prompt text in the UI language (pt, en or es; anything else is English). */
export function buildStuckPrompt({ language, url, id, name }) {
  const template = TEMPLATES[language] ?? TEMPLATES.en;
  return template({ url, id, name: cleanName(name) });
}

/** One plain https link per chatbot, with the prompt URL-encoded in `q`. */
export function chatbotLinks(prompt) {
  return CHATBOTS.map(({ id, label, base }) => {
    const url = new URL(base);
    url.searchParams.set('q', prompt);
    return { id, label, href: url.toString() };
  });
}
