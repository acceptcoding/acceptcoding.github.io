function element(doc, tag, className, text) {
  const node = doc.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function button(doc, className) {
  const node = element(doc, 'button', className);
  node.type = 'button';
  node.setAttribute('type', 'button');
  return node;
}

/**
 * The per-row "Travou?" menu of the problem table: one small icon button in its own
 * column opens a short vertical menu (chatbot links, then "Copy text"). Only one menu
 * is open at a time; Esc or a click elsewhere closes it and gives focus back.
 */
export function createStuckMenus(doc, help) {
  let open = null; // { trigger, menu, cell, reset, paint }
  let serial = 0;
  let mode = help.modes[0].id; // shared by every row; kept while the page lives

  function close({ restoreFocus = false } = {}) {
    if (!open) return;
    const { trigger, menu, reset } = open;
    open = null;
    menu.hidden = true;
    menu.classList?.remove?.('is-up');
    trigger.setAttribute('aria-expanded', 'false');
    reset();
    if (restoreFocus) trigger.focus?.();
  }

  function items() {
    return open ? Array.from(open.menu.children).filter((child) => /^menuitem/.test(child.getAttribute('role') ?? '')) : [];
  }

  doc.addEventListener?.('click', (event) => {
    if (open && !open.cell.contains?.(event.target)) close();
  });
  doc.addEventListener?.('keydown', (event) => {
    if (!open) return;
    if (event.key === 'Escape') { close({ restoreFocus: true }); return; }
    const step = event.key === 'ArrowDown' ? 1 : event.key === 'ArrowUp' ? -1 : 0;
    if (!step) return;
    event.preventDefault?.();
    const list = items();
    const at = list.findIndex((item) => item === doc.activeElement);
    list[(at + step + list.length) % list.length]?.focus?.();
  });

  return {
    /** Closes whatever is open (a new render replaces the rows). */
    closeAll: () => close(),
    /** The table cell with the icon button and its menu, for one problem. */
    cell(problem) {
      serial += 1;
      const id = `stuck-menu-${serial}`;
      const cell = element(doc, 'span', 'problem-stuck-cell');
      cell.setAttribute('role', 'cell');

      const trigger = button(doc, 'stuck-row-button');
      trigger.setAttribute('aria-haspopup', 'menu');
      trigger.setAttribute('aria-expanded', 'false');
      trigger.setAttribute('aria-controls', id);
      trigger.setAttribute('aria-label', `${help.label} ${help.problemId(problem)}`);
      trigger.title = help.label;
      const icon = element(doc, 'span', 'stuck-icon');
      icon.setAttribute('aria-hidden', 'true');
      trigger.append(icon);

      const menu = element(doc, 'div', 'stuck-menu');
      menu.id = id;
      menu.setAttribute('id', id);
      menu.hidden = true;
      menu.setAttribute('role', 'menu');
      menu.setAttribute('aria-label', help.menuTitle(problem));
      const title = element(doc, 'p', 'stuck-menu-title', help.menuTitle(problem));
      title.setAttribute('aria-hidden', 'true');
      menu.append(title);

      const modeButtons = help.modes.map(({ id: modeId, label }) => {
        const choice = button(doc, 'stuck-item stuck-mode');
        choice.setAttribute('role', 'menuitemradio');
        choice.textContent = label;
        choice.addEventListener('click', () => { mode = modeId; paint(); });
        menu.append(choice);
        return { modeId, choice };
      });

      const linkNodes = help.links(problem, mode).map((bot) => {
        const link = element(doc, 'a', 'stuck-item', bot.label);
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.setAttribute('role', 'menuitem');
        link.append(element(doc, 'span', 'sr-only', help.newTabLabel));
        link.addEventListener('click', () => close());
        menu.append(link);
        return link;
      });

      // Reflects the shared mode on the radios and on every chatbot link of this row.
      function paint() {
        for (const { modeId, choice } of modeButtons) choice.setAttribute('aria-checked', String(modeId === mode));
        help.links(problem, mode).forEach((bot, index) => { linkNodes[index].href = bot.href; });
      }
      paint();

      const copy = button(doc, 'stuck-item stuck-copy');
      copy.setAttribute('role', 'menuitem');
      const copyIcon = element(doc, 'span', 'stuck-copy-icon');
      copyIcon.setAttribute('aria-hidden', 'true');
      const copyText = element(doc, 'span', 'stuck-copy-text', help.copyLabel);
      copy.append(copyIcon, copyText);
      let resetTimer = null;
      const reset = () => { globalThis.clearTimeout?.(resetTimer); copyText.textContent = help.copyLabel; };
      copy.addEventListener('click', async () => {
        globalThis.clearTimeout?.(resetTimer);
        try {
          await help.copy(help.prompt(problem, mode));
        } catch {
          copyText.textContent = help.copyFailedLabel;
          return;
        }
        copyText.textContent = help.copiedLabel;
        resetTimer = globalThis.setTimeout?.(() => { copyText.textContent = help.copyLabel; }, 2000);
        resetTimer?.unref?.();
      });
      menu.append(copy);

      trigger.addEventListener('click', () => {
        const wasOpen = open?.trigger === trigger;
        close();
        if (wasOpen) { trigger.focus?.(); return; }
        menu.hidden = false;
        trigger.setAttribute('aria-expanded', 'true');
        const below = (trigger.getBoundingClientRect?.().bottom ?? 0) + (menu.offsetHeight ?? 0);
        if (below > (globalThis.innerHeight ?? Infinity)) menu.classList?.add?.('is-up');
        paint();
        open = { trigger, menu, cell, reset };
        items()[0]?.focus?.();
      });

      cell.append(trigger, menu);
      return cell;
    },
  };
}
