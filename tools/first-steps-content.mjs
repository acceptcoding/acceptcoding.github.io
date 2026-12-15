// Content of the "First steps" page. Written as a draft for a teacher to review:
// short sentences, one idea per sentence, literal meaning, numbered steps.
// Code is shared by every language; only the text around it is translated.

export const SAMPLE_PROGRAMS = Object.freeze([
  { id: 'python', label: 'Python', code: `def main():
    n = int(input())
    numbers = list(map(int, input().split()))
    print(sum(numbers))


if __name__ == "__main__":
    main()
` },
  { id: 'cpp', label: 'C++', code: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    long long sum = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        sum += x;
    }
    cout << sum << endl;
    return 0;
}
` },
  { id: 'c', label: 'C', code: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    long long sum = 0;
    for (int i = 0; i < n; i++) {
        long long x;
        scanf("%lld", &x);
        sum += x;
    }
    printf("%lld\\n", sum);
    return 0;
}
` },
  { id: 'java', label: 'Java', code: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        long sum = 0;
        for (int i = 0; i < n; i++) {
            sum += in.nextLong();
        }
        System.out.println(sum);
    }
}
` },
  { id: 'kotlin', label: 'Kotlin', code: `fun main() {
    val n = readLine()!!.trim().toInt()
    val numbers = readLine()!!.trim().split(" ").map { it.toLong() }
    println(numbers.take(n).sum())
}
` },
]);

export const SAMPLE_INPUT = '3\n10 20 30\n';
export const SAMPLE_OUTPUT = '60\n';

const LIMITS = Object.freeze([
  ['n ≤ 10', 'n!'],
  ['n ≤ 20', '2ⁿ'],
  ['n ≤ 500', 'n³'],
  ['n ≤ 5 000', 'n²'],
  ['n ≤ 100 000', 'n log n'],
  ['n ≤ 1 000 000', 'n'],
  ['n ≥ 10⁹', 'log n'],
]);

export const FIRST_STEPS = Object.freeze({
  pt: {
    title: 'Primeiros passos',
    description: 'O mínimo para começar a resolver problemas de competição, mesmo sem saber programar.',
    lead: 'Esta página é para quem nunca programou, ou não conhece a linguagem de competição. Você precisa de quatro coisas: escolher uma linguagem, ler a entrada, imprimir a saída e olhar os limites.',
    steps: [
      { h: '1. O que é um problema de competição', p: [
        'Você escreve um programa. O programa lê dados da entrada. Depois ele imprime um resultado na saída.',
        'O Codeforces roda o seu programa com muitos testes escondidos. Ele só aceita se todas as saídas estiverem certas e rápidas.'] },
      { h: '2. Escolha uma linguagem', p: [
        'Use a que você já conhece. Se não conhece nenhuma, comece por Python ou C++.'],
        ul: ['Python: mais fácil de ler. É mais lento.', 'C++: a mais usada em competições. É mais rápido.', 'C: parecida com C++, com menos recursos.', 'Java e Kotlin também são aceitas na maioria dos juízes, mas poucos competidores as usam. Estão nas últimas abas.'] },
      { h: '3. Um programa completo', p: [
        'O problema de exemplo: leia n e depois n números. Imprima a soma.'], sample: true },
      { h: '4. Estilo de competição', p: ['O estilo de competição é diferente do estilo de mercado.'],
        ul: ['Tudo fica no main. Sem classes e sem arquivos extras.',
          'Imprima só o que o problema pede. Não escreva "Digite um número".',
          'Respeite o formato: espaços, quebras de linha e letras maiúsculas ou minúsculas.',
          'Nomes curtos, como n, x e i, são normais.'] },
      { h: '5. Os limites mostram a velocidade necessária', p: [
        'Um computador faz cerca de 100 milhões de operações simples por segundo. O limite de tempo costuma ser de 1 a 2 segundos.',
        'Olhe o maior valor de n no enunciado. A tabela diz que tipo de programa cabe no tempo.'], limits: { head: ['Limite', 'Cabe um programa de ordem'] } },
      { h: '6. Números grandes', p: [
        'O tipo int guarda até cerca de 2 bilhões. Se a resposta pode passar disso, use long long em C e C++, ou long em Java e Kotlin.',
        'Python não tem esse problema.'] },
      { h: '7. Quando der erro', ul: [
        'Wrong answer no teste 1: compare a sua saída com o exemplo do enunciado.',
        'Time limit exceeded: o programa é lento. Volte aos limites.',
        'Runtime error: quase sempre é a leitura da entrada.',
        'Compilation error: leia a mensagem. Ela diz a linha do erro.'] },
      { h: '8. Peça ajuda', p: [
        'Em cada problema, clique em Ajuda e escolha Primeiros passos. O assistente explica o mínimo para aquele problema, um passo por vez.',
        'Confira sempre a resposta do assistente com o enunciado original.'] },
    ],
    labels: { others: 'Também aceitas', javaNote: 'Em Java, o nome da classe depende da regra de cada juiz. Veja a regra do juiz antes de enviar.', sampleProblem: 'Problema de exemplo', input: 'Entrada', output: 'Saída', code: 'Código', example: 'Exemplo' },
  },
  en: {
    title: 'First steps',
    description: 'The minimum to start solving contest problems, even if you do not know how to program.',
    lead: 'This page is for people who never programmed, or do not know the contest style. You need four things: pick a language, read the input, print the output and look at the limits.',
    steps: [
      { h: '1. What a contest problem is', p: [
        'You write a program. The program reads data from the input. Then it prints a result to the output.',
        'Codeforces runs your program on many hidden tests. It accepts only if all outputs are right and fast.'] },
      { h: '2. Pick a language', p: [
        'Use the one you already know. If you know none, start with Python or C++.'],
        ul: ['Python: easier to read. It is slower.', 'C++: the most used in contests. It is faster.', 'C: like C++, with fewer features.', 'Java and Kotlin are also accepted by most judges, but few contestants use them. They are in the last tabs.'] },
      { h: '3. A complete program', p: [
        'The sample problem: read n and then n numbers. Print the sum.'], sample: true },
      { h: '4. Contest style', p: ['Contest style is different from industry style.'],
        ul: ['Everything goes in main. No classes and no extra files.',
          'Print only what the problem asks. Do not write "Enter a number".',
          'Respect the format: spaces, line breaks and upper or lower case.',
          'Short names, like n, x and i, are normal.'] },
      { h: '5. The limits show the speed you need', p: [
        'A computer does about 100 million simple operations per second. The time limit is usually 1 to 2 seconds.',
        'Look at the largest value of n in the statement. The table says which kind of program fits in the time.'], limits: { head: ['Limit', 'A program of this order fits'] } },
      { h: '6. Big numbers', p: [
        'The int type holds up to about 2 billion. If the answer can pass that, use long long in C and C++, or long in Java and Kotlin.',
        'Python does not have this problem.'] },
      { h: '7. When it fails', ul: [
        'Wrong answer on test 1: compare your output with the sample in the statement.',
        'Time limit exceeded: the program is slow. Go back to the limits.',
        'Runtime error: it is almost always reading the input.',
        'Compilation error: read the message. It says the line of the error.'] },
      { h: '8. Ask for help', p: [
        'In each problem, click Help and choose First steps. The assistant explains the minimum for that problem, one step at a time.',
        'Always check the answer of the assistant against the original statement.'] },
    ],
    labels: { others: 'Also accepted', javaNote: "In Java, the class name depends on the rule of each judge. Check the judge's rule before you submit.", sampleProblem: 'Sample problem', input: 'Input', output: 'Output', code: 'Code', example: 'Example' },
  },
  es: {
    title: 'Primeros pasos',
    description: 'Lo mínimo para empezar a resolver problemas de competencia, aunque no sepas programar.',
    lead: 'Esta página es para quien nunca programó, o no conoce el estilo de competencia. Necesitas cuatro cosas: elegir un lenguaje, leer la entrada, imprimir la salida y mirar los límites.',
    steps: [
      { h: '1. Qué es un problema de competencia', p: [
        'Escribes un programa. El programa lee datos de la entrada. Después imprime un resultado en la salida.',
        'Codeforces ejecuta tu programa con muchas pruebas ocultas. Solo lo acepta si todas las salidas son correctas y rápidas.'] },
      { h: '2. Elige un lenguaje', p: [
        'Usa el que ya conoces. Si no conoces ninguno, empieza por Python o C++.'],
        ul: ['Python: más fácil de leer. Es más lento.', 'C++: el más usado en competencias. Es más rápido.', 'C: parecido a C++, con menos recursos.', 'Java y Kotlin también los aceptan la mayoría de los jueces, pero pocos competidores los usan. Están en las últimas pestañas.'] },
      { h: '3. Un programa completo', p: [
        'El problema de ejemplo: lee n y después n números. Imprime la suma.'], sample: true },
      { h: '4. Estilo de competencia', p: ['El estilo de competencia es distinto del estilo de la industria.'],
        ul: ['Todo va en main. Sin clases y sin archivos extra.',
          'Imprime solo lo que pide el problema. No escribas "Ingresa un número".',
          'Respeta el formato: espacios, saltos de línea y mayúsculas o minúsculas.',
          'Los nombres cortos, como n, x e i, son normales.'] },
      { h: '5. Los límites muestran la velocidad necesaria', p: [
        'Un computador hace cerca de 100 millones de operaciones simples por segundo. El límite de tiempo suele ser de 1 a 2 segundos.',
        'Mira el mayor valor de n en el enunciado. La tabla dice qué tipo de programa cabe en el tiempo.'], limits: { head: ['Límite', 'Cabe un programa de orden'] } },
      { h: '6. Números grandes', p: [
        'El tipo int guarda hasta cerca de 2 mil millones. Si la respuesta puede pasar de eso, usa long long en C y C++, o long en Java y Kotlin.',
        'Python no tiene este problema.'] },
      { h: '7. Cuando falla', ul: [
        'Wrong answer en la prueba 1: compara tu salida con el ejemplo del enunciado.',
        'Time limit exceeded: el programa es lento. Vuelve a los límites.',
        'Runtime error: casi siempre es la lectura de la entrada.',
        'Compilation error: lee el mensaje. Dice la línea del error.'] },
      { h: '8. Pide ayuda', p: [
        'En cada problema, haz clic en Ayuda y elige Primeros pasos. El asistente explica lo mínimo para ese problema, un paso a la vez.',
        'Revisa siempre la respuesta del asistente con el enunciado original.'] },
    ],
    labels: { others: 'También aceptadas', javaNote: 'En Java, el nombre de la clase depende de la regla de cada juez. Revisa la regla del juez antes de enviar.', sampleProblem: 'Problema de ejemplo', input: 'Entrada', output: 'Salida', code: 'Código', example: 'Ejemplo' },
  },
});

function escapeHtml(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}


const KEYWORDS = {
  python: 'def if elif else for while in return import from as not and or print range True False None',
  cpp: 'int long double char bool void return for while if else using namespace include true false const',
  c: 'int long double char void return for while if else include const',
  java: 'import public class static void int long double String return for while if else new',
  kotlin: 'fun val var if else for while in return println readLine',
};
const BUILTINS = {
  python: 'input int list map sum len',
  cpp: 'cin cout endl std',
  c: 'scanf printf',
  java: 'Scanner System',
  kotlin: 'toInt toLong split map trim take sum',
};

/** Tiny build-time highlighter: comments, strings, preprocessor lines, numbers, keywords. */
export function highlight(code, id) {
  const words = (list) => `\\b(?:${list.split(' ').join('|')})\\b`;
  const pattern = new RegExp([
    '(?<comment>//.*|#(?!include).*$)',
    '(?<pre>#include.*$)',
    '(?<string>"(?:\\\\.|[^"\\\\])*")',
    `(?<keyword>${words(KEYWORDS[id])})`,
    `(?<builtin>${words(BUILTINS[id])})`,
    '(?<number>\\b\\d+\\b)',
  ].join('|'), 'gm');
  let out = '';
  let last = 0;
  for (const match of code.matchAll(pattern)) {
    out += escapeHtml(code.slice(last, match.index));
    const [kind] = Object.entries(match.groups).find(([, value]) => value !== undefined);
    out += `<span class="tok-${kind}">${escapeHtml(match[0])}</span>`;
    last = match.index + match[0].length;
  }
  return out + escapeHtml(code.slice(last));
}

function codeBlock(label, text, name, id = null) {
  return `<figure class="fs-code">${label ? `<figcaption>${escapeHtml(label)}</figcaption>` : ''}<pre tabindex="0" translate="no" aria-label="${escapeHtml(name)}"><code>${id ? highlight(text, id) : escapeHtml(text)}</code></pre></figure>`;
}

function stepHtml(step, labels) {
  const parts = [`<h2>${escapeHtml(step.h)}</h2>`];
  for (const text of step.p ?? []) parts.push(`<p>${escapeHtml(text)}</p>`);
  if (step.ul) parts.push(`<ul>${step.ul.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`);
  if (step.sample) {
    parts.push(`<div class="fs-io">${codeBlock(labels.input, SAMPLE_INPUT, `${labels.example}: ${labels.input}`)}${codeBlock(labels.output, SAMPLE_OUTPUT, `${labels.example}: ${labels.output}`)}</div>`);
    const tabs = SAMPLE_PROGRAMS.map((program) => `<button type="button" role="tab" id="fs-tab-${program.id}" aria-controls="fs-panel-${program.id}" aria-selected="false" tabindex="-1" translate="no">${escapeHtml(program.label)}</button>`).join('');
    const panels = SAMPLE_PROGRAMS.map((program) => `<div role="tabpanel" id="fs-panel-${program.id}" aria-labelledby="fs-tab-${program.id}" data-lang="${program.id}">${codeBlock('', program.code, `${labels.code} ${program.label}`, program.id)}</div>`).join('');
    parts.push(`<div class="fs-tabs"><div class="fs-tablist" role="tablist" aria-label="${escapeHtml(labels.code)}">${tabs}</div>${panels}</div><p class="fs-java-note">${escapeHtml(labels.javaNote)}</p>`);
  }
  if (step.limits) {
    const [a, b] = step.limits.head;
    parts.push(`<table class="fs-limits"><thead><tr><th scope="col">${escapeHtml(a)}</th><th scope="col">${escapeHtml(b)}</th></tr></thead><tbody>${LIMITS.map(([limit, order]) => `<tr><th scope="row" translate="no">${escapeHtml(limit)}</th><td translate="no">${escapeHtml(order)}</td></tr>`).join('')}</tbody></table>`);
  }
  return parts.join('');
}

/** The <section> of the page for one language. */
export function firstStepsSection(language) {
  const page = FIRST_STEPS[language];
  return `<section class="how-to-content first-steps" aria-labelledby="first-steps-title">
      <h1 id="first-steps-title">${escapeHtml(page.title)}</h1>
      <p class="fs-lead">${escapeHtml(page.lead)}</p>
      ${page.steps.map((step) => stepHtml(step, page.labels)).join('\n      ')}
    </section>`;
}
