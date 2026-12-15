import test from 'node:test';
import assert from 'node:assert/strict';
import { createStuckMenus } from '../ui/stuck-menu.js';

// Browser collections (HTMLCollection) are array-like but have no array methods:
// a `.filter`/`.map` on them is a real runtime error, so the fake must not allow it.
function htmlCollection(items) {
  const collection = { length: items.length, item: (index) => items[index] ?? null, [Symbol.iterator]: () => items[Symbol.iterator]() };
  items.forEach((item, index) => { collection[index] = item; });
  return Object.freeze(collection);
}

class Node {
  constructor(tag) {
    this.tagName = tag; this.kids = []; this.attributes = {}; this.className = ''; this.textContent = '';
    this.listeners = {}; this.focused = 0; this.classes = new Set();
    this.classList = { add: (name) => this.classes.add(name), remove: (name) => this.classes.delete(name) };
  }
  get children() { return htmlCollection(this.kids); }
  append(...nodes) { this.kids.push(...nodes); }
  getAttribute(name) { return name in this.attributes ? this.attributes[name] : null; }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  addEventListener(name, listener) { this.listeners[name] = listener; }
  focus() { this.focused += 1; this.ownerDocument.activeElement = this; }
  contains(node) { return node === this || this.kids.some((child) => child.contains(node)); }
  getBoundingClientRect() { return { bottom: this.bottom ?? 100 }; }
}
class Document {
  constructor() { this.listeners = {}; this.activeElement = null; }
  createElement(tag) { const node = new Node(tag); node.ownerDocument = this; return node; }
  addEventListener(name, listener) { this.listeners[name] = listener; }
}

const pick = (part, mode = 'explain') => { part.trigger.listeners.click(); part[mode].listeners.click(); };
const problems = [{ id: '1A', name: 'First' }, { id: '2B', name: 'Second' }];
const help = {
  label: 'Stuck?',
  copyLabel: 'Copy text',
  copiedLabel: 'Copied!',
  copyFailedLabel: 'Could not copy.',
  newTabLabel: 'opens in a new tab',
  problemId: (problem) => problem.id,
  menuTitle: (problem) => `${problem.id} · ${problem.name}`,
  backLabel: 'back',
  modes: [{ id: 'explain', label: 'Understand the statement' }, { id: 'ask', label: 'Ask a question' }, { id: 'start', label: 'First steps' }],
  links: (problem, mode) => [
    { id: 'chatgpt', label: 'ChatGPT', href: `https://chatgpt.com/?q=${problem.id}:${mode}` },
    { id: 'claude', label: 'Claude', href: `https://claude.ai/new?q=${problem.id}:${mode}` },
    { id: 'grok', label: 'Grok', href: `https://grok.com/?q=${problem.id}:${mode}` },
  ],
  prompt: (problem, mode) => `prompt for ${problem.id} (${mode})`,
  copy: () => Promise.resolve(),
};

function build(overrides = {}) {
  const doc = new Document();
  const menus = createStuckMenus(doc, { ...help, ...overrides });
  const cells = problems.map((problem) => menus.cell(problem));
  const parts = cells.map((cell) => {
    const [trigger, menu] = cell.children;
    const [title, explain, ask, start, back, chatgpt, claude, grok, copy] = menu.children;
    return { cell, trigger, menu, title, explain, ask, start, back, chatgpt, claude, grok, copy };
  });
  return { doc, menus, parts };
}

test('each row gets a cell with one icon button and a menu that starts on the choice of action', () => {
  const { parts: [first] } = build();
  assert.equal(first.cell.className, 'problem-stuck-cell');
  assert.equal(first.cell.attributes.role, 'cell');
  assert.equal(first.trigger.tagName, 'button');
  assert.equal(first.trigger.attributes.type, 'button');
  assert.equal(first.trigger.attributes['aria-label'], 'Stuck? 1A');
  assert.equal(first.trigger.attributes['aria-haspopup'], 'menu');
  assert.equal(first.trigger.attributes['aria-expanded'], 'false');
  assert.equal(first.trigger.attributes['aria-controls'], first.menu.attributes.id);
  assert.deepEqual(Array.from(first.trigger.children, (child) => child.className), ['stuck-icon']);
  assert.equal(first.menu.hidden, true);
  assert.equal(first.menu.attributes.role, 'menu');
  assert.equal(first.title.textContent, '1A · First');
  assert.deepEqual([first.explain, first.ask, first.start].map((mode) => [mode.tagName, mode.textContent, mode.attributes.role, mode.hidden]), [
    ['button', 'Understand the statement', 'menuitem', false],
    ['button', 'Ask a question', 'menuitem', false],
    ['button', 'First steps', 'menuitem', false],
  ]);
  for (const part of [first.back, first.chatgpt, first.claude, first.grok, first.copy]) assert.equal(part.hidden, true);
});

test('choosing an action shows the chatbots for that action, with a back button naming it', () => {
  const { parts: [first] } = build();
  first.trigger.listeners.click();
  first.ask.listeners.click();
  assert.equal(first.menu.hidden, false);
  for (const mode of [first.explain, first.ask, first.start]) assert.equal(mode.hidden, true);
  assert.deepEqual([first.back.hidden, first.back.textContent, first.back.attributes.role, first.back.attributes['aria-label']], [false, 'Ask a question', 'menuitem', 'Ask a question, back']);
  assert.deepEqual([first.chatgpt, first.claude, first.grok].map((link) => [link.tagName, link.textContent, link.href, link.target, link.rel, link.attributes.role, link.hidden, link.children[0].textContent]), [
    ['a', 'ChatGPT', 'https://chatgpt.com/?q=1A:ask', '_blank', 'noopener noreferrer', 'menuitem', false, 'opens in a new tab'],
    ['a', 'Claude', 'https://claude.ai/new?q=1A:ask', '_blank', 'noopener noreferrer', 'menuitem', false, 'opens in a new tab'],
    ['a', 'Grok', 'https://grok.com/?q=1A:ask', '_blank', 'noopener noreferrer', 'menuitem', false, 'opens in a new tab'],
  ]);
  assert.equal(first.copy.hidden, false);
  assert.equal(first.copy.attributes.role, 'menuitem');
  assert.equal(first.copy.children[1].textContent, 'Copy text');
  assert.equal(first.chatgpt.focused, 1);
});

test('back returns to the choice of action and focuses the action that was chosen', () => {
  const { parts: [first] } = build();
  pick(first, 'start');
  first.back.listeners.click();
  assert.equal(first.menu.hidden, false);
  assert.equal(first.start.hidden, false);
  assert.equal(first.chatgpt.hidden, true);
  assert.equal(first.start.focused, 1);
});

test('the icon opens its menu and focuses the first action; pressing it again closes and keeps focus', () => {
  const { parts: [first] } = build();
  first.trigger.listeners.click();
  assert.equal(first.menu.hidden, false);
  assert.equal(first.trigger.attributes['aria-expanded'], 'true');
  assert.equal(first.explain.focused, 1);
  first.trigger.listeners.click();
  assert.equal(first.menu.hidden, true);
  assert.equal(first.trigger.attributes['aria-expanded'], 'false');
  assert.equal(first.trigger.focused, 1);
});

test('reopening a menu always starts on the choice of action', () => {
  const { parts: [first] } = build();
  pick(first, 'ask');
  first.trigger.listeners.click();
  first.trigger.listeners.click();
  assert.equal(first.explain.hidden, false);
  assert.equal(first.chatgpt.hidden, true);
  assert.equal(first.chatgpt.href, 'https://chatgpt.com/?q=1A:ask');
});

test('only one menu is open at a time', () => {
  const { parts: [first, second] } = build();
  first.trigger.listeners.click();
  second.trigger.listeners.click();
  assert.equal(first.menu.hidden, true);
  assert.equal(second.menu.hidden, false);
});

test('Escape closes and returns focus; a click elsewhere closes; a click inside does not', () => {
  const { doc, parts: [first] } = build();
  first.trigger.listeners.click();
  doc.listeners.click({ target: first.title });
  assert.equal(first.menu.hidden, false);
  doc.listeners.keydown({ key: 'a' });
  assert.equal(first.menu.hidden, false);
  doc.listeners.keydown({ key: 'Escape' });
  assert.equal(first.menu.hidden, true);
  assert.equal(first.trigger.focused, 1);
  first.trigger.listeners.click();
  doc.listeners.click({ target: new Node('body') });
  assert.equal(first.menu.hidden, true);
});

test('arrow keys move through the visible items of the step and wrap', () => {
  const { doc, parts: [first] } = build();
  first.trigger.listeners.click();
  const key = (name) => doc.listeners.keydown({ key: name, preventDefault() {} });
  key('ArrowDown');
  assert.equal(doc.activeElement, first.ask);
  key('ArrowUp'); key('ArrowUp');
  assert.equal(doc.activeElement, first.start);
  key('ArrowDown');
  assert.equal(doc.activeElement, first.explain);
  first.explain.listeners.click();
  assert.equal(doc.activeElement, first.chatgpt);
  key('ArrowUp');
  assert.equal(doc.activeElement, first.back);
  key('ArrowUp');
  assert.equal(doc.activeElement, first.copy);
});

test('picking a chatbot closes the menu', () => {
  const { parts: [first] } = build();
  pick(first);
  first.claude.listeners.click();
  assert.equal(first.menu.hidden, true);
});

test('closeAll closes the open menu when the rows are rebuilt', () => {
  const { menus, parts: [first] } = build();
  first.trigger.listeners.click();
  menus.closeAll();
  assert.equal(first.menu.hidden, true);
});

test('the menu flips upward when it would run past the bottom of the window', () => {
  globalThis.innerHeight = 600;
  try {
    const { parts: [first, second] } = build();
    first.menu.offsetHeight = 200;
    first.trigger.bottom = 500;
    first.trigger.listeners.click();
    assert.ok(first.menu.classes.has('is-up'));
    second.menu.offsetHeight = 200;
    second.trigger.bottom = 100;
    second.trigger.listeners.click();
    assert.ok(!second.menu.classes.has('is-up'));
    assert.ok(!first.menu.classes.has('is-up'));
  } finally {
    delete globalThis.innerHeight;
  }
});

test('Copy text copies the prompt of its own problem and the chosen action, and confirms it', async () => {
  const copied = [];
  const { parts: [, second] } = build({ copy: (text) => { copied.push(text); return Promise.resolve(); } });
  pick(second, 'start');
  await second.copy.listeners.click();
  assert.deepEqual(copied, ['prompt for 2B (start)']);
  assert.equal(second.copy.children[1].textContent, 'Copied!');
});

test('a failed copy says so on the item', async () => {
  const { parts: [first] } = build({ copy: () => Promise.reject(new Error('denied')) });
  pick(first);
  await first.copy.listeners.click();
  assert.equal(first.copy.children[1].textContent, 'Could not copy.');
});

test('closing resets the copy label', async () => {
  const { menus, parts: [first] } = build();
  pick(first);
  await first.copy.listeners.click();
  menus.closeAll();
  assert.equal(first.copy.children[1].textContent, 'Copy text');
});

test('the action chosen in one row does not leak into another', () => {
  const { parts: [first, second] } = build();
  pick(first, 'ask');
  second.trigger.listeners.click();
  assert.equal(second.explain.hidden, false);
  assert.equal(second.chatgpt.hidden, true);
});
