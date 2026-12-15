// Icons, diagrams and one-line summaries for the first-steps page.
// All drawings use CSS variables, so they follow the light and dark themes.

export const STEP_KEYS = Object.freeze(['what', 'language', 'program', 'multi', 'style', 'limits', 'big', 'before', 'errors', 'resources', 'help']);

const ICON_PATHS = Object.freeze({
  what: 'M3 12h11m-4-4 4 4-4 4M19 5v14',
  language: 'm8 8-4 4 4 4m8-8 4 4-4 4',
  program: 'M7 3h7l4 4v14H7zM14 3v4h4',
  multi: 'M4 6h16M4 12h16M4 18h16',
  style: 'm5 12 4 4 10-10',
  limits: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4l3 2',
  big: 'M4 19h16M7 15v4M12 9v10M17 5v14',
  before: 'M9 4h6v3H9zM7 5H5v16h14V5h-2M9 14l2 2 4-4',
  errors: 'M12 4 3 20h18zM12 10v4M12 17v.1',
  resources: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11',
  help: 'M4 5h16v11H9l-5 4z',
});

export function icon(key) {
  return `<svg class="fs-ico" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${ICON_PATHS[key]}"/></svg>`;
}

const SUMMARY = Object.freeze({
  pt: ['O programa lê a entrada e imprime a saída.', 'Comece com Python ou C++.', 'Ler n, ler n números, imprimir a soma.', 'O enunciado diz como a entrada termina.', 'Simples e curto. Só o que o problema pede.', 'Quanto maior o n, mais rápido o programa precisa ser.', 'Número grande? Use long long.', 'Teste antes de enviar.', 'Cada erro aponta para um lugar diferente.', 'Escolha uma fonte. Não precisa de todas.', 'Peça um passo de cada vez.'],
  en: ['The program reads the input and prints the output.', 'Start with Python or C++.', 'Read n, read n numbers, print the sum.', 'The statement says how the input ends.', 'Simple and short. Only what the problem asks.', 'The larger n is, the faster the program must be.', 'Big number? Use long long.', 'Test before you submit.', 'Each error points to a different place.', 'Pick one source. You do not need them all.', 'Ask for one step at a time.'],
  es: ['El programa lee la entrada e imprime la salida.', 'Empieza con Python o C++.', 'Leer n, leer n números, imprimir la suma.', 'El enunciado dice cómo termina la entrada.', 'Simple y corto. Solo lo que pide el problema.', 'Cuanto mayor es n, más rápido debe ser el programa.', '¿Número grande? Usa long long.', 'Prueba antes de enviar.', 'Cada error apunta a un lugar distinto.', 'Elige una fuente. No necesitas todas.', 'Pide un paso a la vez.'],
});

export function summary(language, index) {
  return SUMMARY[language][index];
}

export const MAP_TITLE = Object.freeze({ pt: 'Neste caminho', en: 'On this page', es: 'En esta página' });

const TEXT = Object.freeze({
  pt: { input: 'Entrada', program: 'Seu programa', output: 'Saída', judge: 'Certo e rápido?', sum: 'soma', small: 'n pequeno', large: 'n grande', slow: 'qualquer ideia serve', fast: 'precisa ser rápido', notToScale: 'fora de escala', digits: 'dígitos', flowAlt: 'A entrada vai para o seu programa. Ele imprime a saída. O juiz confere se está certa e rápida.', arrayAlt: 'Três números, 10, 20 e 30, somados dão 60.', scaleAlt: 'Quanto maior o n, mais rápido o programa precisa ser.', rangeAlt: 'O int guarda até cerca de 9 dígitos. O long long guarda até cerca de 18 dígitos.' },
  en: { input: 'Input', program: 'Your program', output: 'Output', judge: 'Right and fast?', sum: 'sum', small: 'small n', large: 'large n', slow: 'any idea works', fast: 'must be fast', notToScale: 'not to scale', digits: 'digits', flowAlt: 'The input goes to your program. It prints the output. The judge checks that it is right and fast.', arrayAlt: 'Three numbers, 10, 20 and 30, add up to 60.', scaleAlt: 'The larger n is, the faster the program must be.', rangeAlt: 'An int holds up to about 9 digits. A long long holds up to about 18 digits.' },
  es: { input: 'Entrada', program: 'Tu programa', output: 'Salida', judge: '¿Correcto y rápido?', sum: 'suma', small: 'n pequeño', large: 'n grande', slow: 'cualquier idea sirve', fast: 'debe ser rápido', notToScale: 'fuera de escala', digits: 'dígitos', flowAlt: 'La entrada va a tu programa. Él imprime la salida. El juez revisa que sea correcta y rápida.', arrayAlt: 'Tres números, 10, 20 y 30, suman 60.', scaleAlt: 'Cuanto mayor es n, más rápido debe ser el programa.', rangeAlt: 'Un int guarda hasta unos 9 dígitos. Un long long guarda hasta unos 18 dígitos.' },
});

const svg = (alt, viewBox, body) => `<figure class="fs-figure"><svg class="fs-svg" role="img" aria-label="${alt}" viewBox="${viewBox}" xmlns="http://www.w3.org/2000/svg">${body}</svg></figure>`;
const arrow = (x1, x2, y) => `<path class="line" d="M${x1} ${y}H${x2 - 6}m-6-6 6 6-6 6"/>`;

export function diagram(kind, language) {
  const t = TEXT[language];
  if (kind === 'flow') {
    return svg(t.flowAlt, '0 0 520 96', `
      <rect class="box" x="6" y="22" width="120" height="52" rx="12"/><text x="66" y="53" text-anchor="middle">${t.input}</text>
      ${arrow(130, 168, 48)}
      <rect class="box accent" x="172" y="22" width="150" height="52" rx="12"/><text x="247" y="53" text-anchor="middle">${t.program}</text>
      ${arrow(326, 364, 48)}
      <rect class="box" x="368" y="22" width="120" height="52" rx="12"/><text x="428" y="53" text-anchor="middle">${t.output}</text>
      <text class="note" x="428" y="90" text-anchor="middle">${t.judge}</text>`);
  }
  if (kind === 'array') {
    const cell = (x, value) => `<rect class="box" x="${x}" y="30" width="64" height="44" rx="8"/><text x="${x + 32}" y="58" text-anchor="middle">${value}</text>`;
    return svg(t.arrayAlt, '0 0 520 100', `
      <text class="note" x="6" y="20">n = 3</text>
      ${cell(6, 10)}<text class="plus" x="88" y="58" text-anchor="middle">+</text>
      ${cell(104, 20)}<text class="plus" x="186" y="58" text-anchor="middle">+</text>
      ${cell(202, 30)}
      ${arrow(280, 340, 52)}
      <rect class="box accent" x="344" y="30" width="80" height="44" rx="8"/><text x="384" y="58" text-anchor="middle">60</text>
      <text class="note" x="384" y="92" text-anchor="middle">${t.sum}</text>`);
  }
  if (kind === 'scale') {
    return svg(t.scaleAlt, '0 0 520 78', `
      <text class="note" x="6" y="16">${t.small}</text><text class="note" x="514" y="16" text-anchor="end">${t.large}</text>
      <path class="line thick" d="M8 38H500m-8-8 8 8-8 8"/>
      <text class="note" x="6" y="68">${t.slow}</text><text class="note" x="514" y="68" text-anchor="end">${t.fast}</text>`);
  }
  if (kind === 'range') {
    return svg(t.rangeAlt, '0 0 520 128', `
      <text class="note" x="6" y="16">int</text>
      <rect class="box" x="6" y="22" width="70" height="26" rx="6"/><text x="86" y="41">≈ 9 ${t.digits}</text>
      <text class="note" x="6" y="76">long long</text>
      <rect class="box accent" x="6" y="82" width="508" height="26" rx="6"/><text x="260" y="101" text-anchor="middle">≈ 18 ${t.digits}</text>
      <text class="note" x="514" y="16" text-anchor="end">${t.notToScale}</text>`);
  }
  return '';
}

export const STEP_DIAGRAM = Object.freeze({ what: 'flow', program: 'array', limits: 'scale', big: 'range' });

const ERROR_ICONS = Object.freeze({
  WA: 'M5 5l14 14M19 5 5 19',
  TLE: 'M12 4a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM12 8v4l3 2',
  RE: 'M13 3 5 14h6l-1 7 8-11h-6z',
  CE: 'M8 5H5v14h3M16 5h3v14h-3',
});

/** Renders the list "CODE name: what to do" as small cards. */
export function errorCards(items) {
  const codes = ['WA', 'TLE', 'RE', 'CE'];
  return `<div class="fs-cards">${items.map((item, index) => {
    const split = item.indexOf(': ');
    const title = item.slice(0, split);
    const text = item.slice(split + 2);
    const code = codes[index];
    return `<div class="fs-card"><svg class="fs-ico" aria-hidden="true" focusable="false" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${ERROR_ICONS[code]}"/></svg><div><strong translate="no">${title}</strong><p>${text}</p></div></div>`;
  }).join('')}</div>`;
}
