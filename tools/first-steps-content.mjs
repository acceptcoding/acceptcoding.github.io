import { MAP_TITLE, STEP_DIAGRAM, STEP_KEYS, diagram, errorCards, icon, summary } from './first-steps-art.mjs';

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
    int sum = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        sum += x;
    }
    cout << sum << "\\n";
    return 0;
}
` },
  { id: 'c', label: 'C', code: `#include <stdio.h>

int main() {
    int n;
    scanf("%d", &n);
    int sum = 0;
    for (int i = 0; i < n; i++) {
        int x;
        scanf("%d", &x);
        sum += x;
    }
    printf("%d\\n", sum);
    return 0;
}
` },
  { id: 'java', label: 'Java', code: `import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int sum = 0;
        for (int i = 0; i < n; i++) {
            sum += in.nextInt();
        }
        System.out.println(sum);
    }
}
` },
  { id: 'kotlin', label: 'Kotlin', code: `fun main() {
    val n = readLine()!!.trim().toInt()
    val numbers = readLine()!!.trim().split(" ").map { it.toInt() }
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
  ['n ≤ 1 000 000', 'n log n | n'],
  ['n', 'log n | 1'],
]);

const bodies = {
  count: {
    python: '    t = int(input())\n    for _ in range(t):\n        a, b = map(int, input().split())\n        print(a + b)\n',
    cpp: '    int t;\n    cin >> t;\n    while (t--) {\n        int a, b;\n        cin >> a >> b;\n        cout << a + b << "\\n";\n    }\n',
    c: '    int t;\n    scanf("%d", &t);\n    while (t--) {\n        int a, b;\n        scanf("%d %d", &a, &b);\n        printf("%d\\n", a + b);\n    }\n',
  },
  zero: {
    python: '    while True:\n        a, b = map(int, input().split())\n        if a == 0 and b == 0:\n            break\n        print(a + b)\n',
    cpp: '    int a, b;\n    while (cin >> a >> b) {\n        if (a == 0 && b == 0) break;\n        cout << a + b << "\\n";\n    }\n',
    c: '    int a, b;\n    while (scanf("%d %d", &a, &b) == 2) {\n        if (a == 0 && b == 0) break;\n        printf("%d\\n", a + b);\n    }\n',
  },
  eof: {
    python: '    for line in sys.stdin:\n        a, b = map(int, line.split())\n        print(a + b)\n',
    cpp: '    int a, b;\n    while (cin >> a >> b) {\n        cout << a + b << "\\n";\n    }\n',
    c: '    int a, b;\n    while (scanf("%d %d", &a, &b) == 2) {\n        printf("%d\\n", a + b);\n    }\n',
  },
};
const wrap = {
  python: (body, uses) => `${uses ? 'import sys\n\n\n' : ''}def main():\n${body}\n\nif __name__ == "__main__":\n    main()\n`,
  cpp: (body) => `#include <iostream>\nusing namespace std;\n\nint main() {\n${body}    return 0;\n}\n`,
  c: (body) => `#include <stdio.h>\n\nint main() {\n${body}    return 0;\n}\n`,
};
export const MULTI_FORMATS = Object.freeze(['count', 'zero', 'eof'].map((format) => ({
  format,
  programs: ['python', 'cpp', 'c'].map((id) => ({ id, label: { python: 'Python', cpp: 'C++', c: 'C' }[id], code: wrap[id](bodies[format][id], format === 'eof' && id === 'python') })),
})));

const BUG_CODE = `int a = 123456789;
long long wrong = a * a;
long long right = (long long)a * a;
`;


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
      { h: 'Várias entradas por execução', p: [
        'Muitos problemas trazem vários casos de teste no mesmo arquivo. Há três formas comuns. Leia o enunciado para saber qual é.'], multi: true },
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
        'Regra de bolso: int serve até cerca de 9 dígitos. long long serve até cerca de 18 dígitos.',
        'Cuidado com a conta a * a: ela é feita em int, mesmo que o resultado vá para um long long. O resultado fica errado. Converta antes de multiplicar.',
        'Python não tem esse problema.'], bug: true },
      { h: 'Antes de enviar', ul: [
        'Rode o exemplo do enunciado e compare com a saída esperada. Use um comparador de arquivos, como o diff. Olhar a olho erra.',
        'Teste casos extremos: n = 0, n = 1 e números negativos.',
        'Teste valores que não cabem em 32 bits.',
        'Com vários casos por execução, repita o mesmo exemplo duas vezes seguidas. Se a segunda resposta mudar, uma variável não foi reiniciada.',
        'Se a história é longa, procure a tarefa real. Muitas vezes ela está na última frase.'] },
      { h: '7. Quando der erro', cards: true, ul: [
        'Wrong answer no teste 1: compare a sua saída com o exemplo do enunciado.',
        'Time limit exceeded: o programa é lento. Volte aos limites.',
        'Runtime error: quase sempre é a leitura da entrada.',
        'Compilation error: leia a mensagem. Ela diz a linha do erro.'] },
      { h: 'Para estudar mais', resources: true },
      { h: '8. Peça ajuda', p: [
        'Em cada problema, clique em Ajuda e escolha Primeiros passos. O assistente explica o mínimo para aquele problema, um passo por vez.',
        'Confira sempre a resposta do assistente com o enunciado original.'] },
    ],
    labels: { multiTitles: ['O número de casos vem na primeira linha', 'A entrada termina com um valor especial, como 0 0', 'A entrada termina no fim do arquivo'], others: 'Também aceitas', javaNote: 'Em Java, o nome da classe depende da regra de cada juiz. Veja a regra do juiz antes de enviar.', sampleProblem: 'Problema de exemplo', input: 'Entrada', output: 'Saída', code: 'Código', example: 'Exemplo' },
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
      { h: 'Many inputs in one run', p: [
        'Many problems put several test cases in the same file. There are three common ways. Read the statement to know which one it is.'], multi: true },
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
        'Rule of thumb: int is safe up to about 9 digits. long long is safe up to about 18 digits.',
        'Be careful with a * a: it is computed in int, even if the result goes to a long long. The result is wrong. Convert before you multiply.',
        'Python does not have this problem.'], bug: true },
      { h: 'Before you submit', ul: [
        'Run the sample of the statement and compare with the expected output. Use a file comparer, like diff. Comparing by eye fails.',
        'Test extreme cases: n = 0, n = 1 and negative numbers.',
        'Test values that do not fit in 32 bits.',
        'With many cases in one run, repeat the same sample twice in a row. If the second answer changes, a variable was not reset.',
        'If the story is long, look for the real task. Often it is in the last sentence.'] },
      { h: '7. When it fails', cards: true, ul: [
        'Wrong answer on test 1: compare your output with the sample in the statement.',
        'Time limit exceeded: the program is slow. Go back to the limits.',
        'Runtime error: it is almost always reading the input.',
        'Compilation error: read the message. It says the line of the error.'] },
      { h: 'To study more', resources: true },
      { h: '8. Ask for help', p: [
        'In each problem, click Help and choose First steps. The assistant explains the minimum for that problem, one step at a time.',
        'Always check the answer of the assistant against the original statement.'] },
    ],
    labels: { multiTitles: ['The number of cases comes on the first line', 'The input ends with a special value, like 0 0', 'The input ends at the end of the file'], others: 'Also accepted', javaNote: "In Java, the class name depends on the rule of each judge. Check the judge's rule before you submit.", sampleProblem: 'Sample problem', input: 'Input', output: 'Output', code: 'Code', example: 'Example' },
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
      { h: 'Varias entradas por ejecución', p: [
        'Muchos problemas traen varios casos de prueba en el mismo archivo. Hay tres formas comunes. Lee el enunciado para saber cuál es.'], multi: true },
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
        'Regla práctica: int sirve hasta unos 9 dígitos. long long sirve hasta unos 18 dígitos.',
        'Cuidado con la cuenta a * a: se hace en int, aunque el resultado vaya a un long long. El resultado queda mal. Convierte antes de multiplicar.',
        'Python no tiene este problema.'], bug: true },
      { h: 'Antes de enviar', ul: [
        'Ejecuta el ejemplo del enunciado y compara con la salida esperada. Usa un comparador de archivos, como diff. Comparar a ojo falla.',
        'Prueba casos extremos: n = 0, n = 1 y números negativos.',
        'Prueba valores que no caben en 32 bits.',
        'Con varios casos por ejecución, repite el mismo ejemplo dos veces seguidas. Si la segunda respuesta cambia, una variable no se reinició.',
        'Si la historia es larga, busca la tarea real. Muchas veces está en la última frase.'] },
      { h: '7. Cuando falla', cards: true, ul: [
        'Wrong answer en la prueba 1: compara tu salida con el ejemplo del enunciado.',
        'Time limit exceeded: el programa es lento. Vuelve a los límites.',
        'Runtime error: casi siempre es la lectura de la entrada.',
        'Compilation error: lee el mensaje. Dice la línea del error.'] },
      { h: 'Para estudiar más', resources: true },
      { h: '8. Pide ayuda', p: [
        'En cada problema, haz clic en Ayuda y elige Primeros pasos. El asistente explica lo mínimo para ese problema, un paso a la vez.',
        'Revisa siempre la respuesta del asistente con el enunciado original.'] },
    ],
    labels: { multiTitles: ['El número de casos viene en la primera línea', 'La entrada termina con un valor especial, como 0 0', 'La entrada termina al final del archivo'], others: 'También aceptadas', javaNote: 'En Java, el nombre de la clase depende de la regla de cada juez. Revisa la regla del juez antes de enviar.', sampleProblem: 'Problema de ejemplo', input: 'Entrada', output: 'Salida', code: 'Código', example: 'Ejemplo' },
  },
});

// Study resources. `english: true` marks material that is only in English.
const RESOURCES = Object.freeze([
  { group: 'languages', items: [
    { name: 'Python Tutorial', url: 'https://docs.python.org/3/tutorial/', d: { pt: 'Tutorial oficial de Python.', en: 'The official Python tutorial.', es: 'El tutorial oficial de Python.' } },
    { name: 'learncpp.com', url: 'https://www.learncpp.com/', english: true, d: { pt: 'Curso gratuito de C++ do zero.', en: 'A free C++ course from zero.', es: 'Curso gratuito de C++ desde cero.' } },
    { name: 'cppreference', url: 'https://en.cppreference.com/', english: true, d: { pt: 'Consulta rápida de C++ e da biblioteca padrão.', en: 'Quick lookup of C++ and its standard library.', es: 'Consulta rápida de C++ y su biblioteca estándar.' } },
    { name: 'The C Programming Language', url: null, d: { pt: 'Livro de Kernighan e Ritchie. O clássico de C.', en: 'Book by Kernighan and Ritchie. The classic for C.', es: 'Libro de Kernighan y Ritchie. El clásico de C.' } },
    { name: 'dev.java/learn', url: 'https://dev.java/learn/', english: true, d: { pt: 'Aprendizado oficial de Java.', en: 'The official way to learn Java.', es: 'Aprendizaje oficial de Java.' } },
    { name: 'Kotlin docs', url: 'https://kotlinlang.org/docs/', english: true, d: { pt: 'Documentação oficial de Kotlin.', en: 'The official Kotlin documentation.', es: 'Documentación oficial de Kotlin.' } },
  ] },
  { group: 'books', items: [
    { name: "Competitive Programmer's Handbook", url: 'https://cses.fi/book/book.pdf', english: true, d: { pt: 'De Antti Laaksonen. Gratuito, em PDF. Os exemplos são em C++.', en: 'By Antti Laaksonen. Free PDF. The examples are in C++.', es: 'De Antti Laaksonen. Gratuito, en PDF. Los ejemplos son en C++.' } },
    { name: 'Guide to Competitive Programming', url: null, english: true, d: { pt: 'Também de Antti Laaksonen. Versão mais longa do Handbook.', en: 'Also by Antti Laaksonen. A longer version of the Handbook.', es: 'También de Antti Laaksonen. Versión más larga del Handbook.' } },
    { name: 'Competitive Programming 4', url: 'https://cpbook.net/', english: true, d: { pt: 'De Steven Halim, Felix Halim e Suhendry Effendy. Referência para maratonas.', en: 'By Steven Halim, Felix Halim and Suhendry Effendy. A reference for ICPC-style contests.', es: 'De Steven Halim, Felix Halim y Suhendry Effendy. Referencia para maratones.' } },
    { name: 'Programming Challenges', url: null, english: true, d: { pt: 'De Steven Skiena e Miguel Revilla. Problemas com explicação das técnicas.', en: 'By Steven Skiena and Miguel Revilla. Problems with the techniques explained.', es: 'De Steven Skiena y Miguel Revilla. Problemas con las técnicas explicadas.' } },
  ] },
  { group: 'practice', items: [
    { name: 'Codeforces', url: 'https://codeforces.com/', d: { pt: 'Competições e o arquivo de problemas que o ACCEPT usa.', en: 'Contests and the problem archive that ACCEPT uses.', es: 'Competencias y el archivo de problemas que usa ACCEPT.' } },
    { name: 'CSES Problem Set', url: 'https://cses.fi/problemset/', english: true, d: { pt: 'Lista organizada de problemas clássicos, em ordem de tema.', en: 'An organized list of classic problems, by topic.', es: 'Lista organizada de problemas clásicos, por tema.' } },
    { name: 'USACO Guide', url: 'https://usaco.guide/', english: true, d: { pt: 'Guia gratuito, com trilha de temas e problemas.', en: 'A free guide with a path of topics and problems.', es: 'Guía gratuita, con ruta de temas y problemas.' } },
    { name: 'CP-Algorithms', url: 'https://cp-algorithms.com/', english: true, d: { pt: 'Algoritmos explicados, para consulta.', en: 'Algorithms explained, for lookup.', es: 'Algoritmos explicados, para consulta.' } },
    { name: 'beecrowd', url: 'https://beecrowd.com.br/', d: { pt: 'Juiz online em português, com problemas por categoria.', en: 'An online judge in Portuguese, with problems by category.', es: 'Juez en línea en portugués, con problemas por categoría.' } },
    { name: 'AtCoder', url: 'https://atcoder.jp/', english: true, d: { pt: 'Competições regulares, com nível para iniciantes.', en: 'Regular contests, with a level for beginners.', es: 'Competencias regulares, con nivel para principiantes.' } },
    { name: 'Kattis', url: 'https://open.kattis.com/', english: true, d: { pt: 'Juiz online com muitos problemas de competições.', en: 'An online judge with many contest problems.', es: 'Juez en línea con muchos problemas de competencias.' } },
  ] },
  { group: 'contests', items: [
    { name: 'Maratona SBC de Programação', url: 'https://maratona.sbc.org.br/', d: { pt: 'A competição brasileira em equipes.', en: 'The Brazilian team contest.', es: 'La competencia brasileña por equipos.' } },
    { name: 'OBI', url: 'https://olimpiada.ic.unicamp.br/', d: { pt: 'Olimpíada Brasileira de Informática, para estudantes de escola.', en: 'The Brazilian Informatics Olympiad, for school students.', es: 'Olimpíada Brasileña de Informática, para estudiantes de escuela.' } },
  ] },
]);

const RESOURCE_TEXT = Object.freeze({
  pt: { groups: { languages: 'Aprender a linguagem', books: 'Livros', practice: 'Treinar e estudar', contests: 'Competições' }, english: 'em inglês' },
  en: { groups: { languages: 'Learn the language', books: 'Books', practice: 'Practice and study', contests: 'Contests' }, english: 'in English' },
  es: { groups: { languages: 'Aprender el lenguaje', books: 'Libros', practice: 'Entrenar y estudiar', contests: 'Competencias' }, english: 'en inglés' },
});

function resourcesHtml(language) {
  const text = RESOURCE_TEXT[language];
  return RESOURCES.map(({ group, items }) => `<h3>${escapeHtml(text.groups[group])}</h3><ul class="fs-resources">${items.map((item) => {
    const name = item.url ? `<a href="${item.url}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.name)}</a>` : `<cite>${escapeHtml(item.name)}</cite>`;
    return `<li>${name}${item.english ? ` <span class="fs-tag">(${escapeHtml(text.english)})</span>` : ''}. ${escapeHtml(item.d[language])}</li>`;
  }).join('')}</ul>`).join('');
}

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

function tabsBlock(prefix, programs, labels) {
  const tabs = programs.map((program) => `<button type="button" role="tab" id="fs-tab-${prefix}-${program.id}" aria-controls="fs-panel-${prefix}-${program.id}" aria-selected="false" tabindex="-1" translate="no">${escapeHtml(program.label)}</button>`).join('');
  const panels = programs.map((program) => `<div role="tabpanel" id="fs-panel-${prefix}-${program.id}" aria-labelledby="fs-tab-${prefix}-${program.id}">${codeBlock('', program.code, `${labels.code} ${program.label}`, program.id)}</div>`).join('');
  return `<div class="fs-tabs"><div class="fs-tablist" role="tablist" aria-label="${escapeHtml(labels.code)}">${tabs}</div>${panels}</div>`;
}

function stepHtml(step, labels, number, language) {
  const key = STEP_KEYS[number - 1];
  const parts = [`<h2 id="fs-step-${number}">${icon(key)}<span class="fs-num">${number}.</span> ${escapeHtml(step.h.replace(/^\d+\.\s*/, ''))}</h2>`, `<p class="fs-tl">${escapeHtml(summary(language, number - 1))}</p>`];
  if (STEP_DIAGRAM[key]) parts.push(diagram(STEP_DIAGRAM[key], language));
  for (const text of step.p ?? []) parts.push(`<p>${escapeHtml(text)}</p>`);
  if (step.cards) parts.push(errorCards(step.ul.map(escapeHtml)));
  else if (step.ul) parts.push(`<ul${key === 'before' ? ' class="fs-checks"' : ''}>${step.ul.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}</ul>`);
  if (step.sample) {
    parts.push(`<div class="fs-io">${codeBlock(labels.input, SAMPLE_INPUT, `${labels.example}: ${labels.input}`)}${codeBlock(labels.output, SAMPLE_OUTPUT, `${labels.example}: ${labels.output}`)}</div>`);
    parts.push(`${tabsBlock('main', SAMPLE_PROGRAMS, labels)}<p class="fs-java-note">${escapeHtml(labels.javaNote)}</p>`);
  }
  if (step.multi) {
    MULTI_FORMATS.forEach(({ format, programs }, index) => parts.push(`<h3>${escapeHtml(labels.multiTitles[index])}</h3>${tabsBlock(format, programs, labels)}`));
  }
  if (step.resources) parts.push(resourcesHtml(language));
  if (step.bug) parts.push(codeBlock('', BUG_CODE, `${labels.code} C++`, 'cpp'));
  if (step.limits) {
    const [a, b] = step.limits.head;
    parts.push(`<table class="fs-limits"><thead><tr><th scope="col">${escapeHtml(a)}</th><th scope="col">${escapeHtml(b)}</th></tr></thead><tbody>${LIMITS.map(([limit, order]) => `<tr><th scope="row" translate="no">${escapeHtml(limit)}</th><td translate="no">${escapeHtml(order)}</td></tr>`).join('')}</tbody></table>`);
  }
  return `<section class="fs-step" aria-labelledby="fs-step-${number}">${parts.join('')}</section>`;
}

/** The <section> of the page for one language. */
export function firstStepsSection(language) {
  const page = FIRST_STEPS[language];
  return `<section class="how-to-content first-steps" aria-labelledby="first-steps-title">
      <h1 id="first-steps-title">${escapeHtml(page.title)}</h1>
      <p class="fs-lead">${escapeHtml(page.lead)}</p>
      <nav class="fs-map" aria-label="${escapeHtml(MAP_TITLE[language])}"><p>${escapeHtml(MAP_TITLE[language])}</p><ol>${page.steps.map((step, index) => `<li><a href="#fs-step-${index + 1}">${icon(STEP_KEYS[index])}<span>${escapeHtml(step.h.replace(/^\d+\.\s*/, ''))}</span></a></li>`).join('')}</ol></nav>
      ${page.steps.map((step, index) => stepHtml(step, page.labels, index + 1, language)).join('\n      ')}
    </section>`;
}
