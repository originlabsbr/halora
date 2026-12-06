// Native <dialog> helpers: open and close with focus restore, Escape, backdrop click, optional hash deep link.
import { hasDOM } from './env.js';

const triggers = new WeakMap();

/** A click is on the backdrop when it targets the dialog element and lands outside its box. */
export function isBackdropClick(event, dialog) {
  if (event.target !== dialog) return false;
  const rect = dialog.getBoundingClientRect();
  const { clientX: x, clientY: y } = event;
  return x < rect.left || x > rect.right || y < rect.top || y > rect.bottom;
}

/** '#cv' or 'cv' to a dialog id; empty string when there is none. */
export function idFromHash(hash) {
  return String(hash || '').replace(/^#/, '');
}

export function openDialog(dialog, { trigger, hash = false } = {}) {
  if (!dialog || dialog.open) return;
  triggers.set(dialog, trigger || (hasDOM() ? document.activeElement : null));
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
  if (hash && dialog.id && typeof history === 'object') history.replaceState(null, '', `#${dialog.id}`);
}

function afterClose(dialog, hash) {
  const trigger = triggers.get(dialog);
  triggers.delete(dialog);
  if (trigger && typeof trigger.focus === 'function' && trigger.isConnected !== false) trigger.focus();
  if (hash && dialog.id && typeof location === 'object' && idFromHash(location.hash) === dialog.id) {
    history.replaceState(null, '', location.pathname + location.search);
  }
}

export function closeDialog(dialog, { hash = false } = {}) {
  if (!dialog || !dialog.open) return;
  if (typeof dialog.close === 'function') {
    dialog.close(); // the 'close' event restores focus
  } else {
    dialog.removeAttribute('open');
    afterClose(dialog, hash);
  }
}

/**
 * Wire every `dialog.ha-dialog` (or `selector`) under `root`: [data-ha-dialog-open="id"] opens,
 * [data-ha-dialog-close] closes, the backdrop closes, focus returns to the opener.
 * With `hash: true`, #id opens the matching dialog on load and on hashchange.
 */
export function initDialogs({ root, selector = 'dialog.ha-dialog', hash = false } = {}) {
  if (!hasDOM()) return () => {};
  const scope = root || document;
  const dialogs = [...scope.querySelectorAll(selector)];
  const byId = (id) => dialogs.find((d) => d.id === id);

  const onClick = (event) => {
    const target = event.target;
    if (!target || typeof target.closest !== 'function') return;
    const opener = target.closest('[data-ha-dialog-open]');
    if (opener) {
      const dialog = byId(opener.getAttribute('data-ha-dialog-open'));
      if (dialog) {
        event.preventDefault();
        openDialog(dialog, { trigger: opener, hash });
      }
      return;
    }
    const closer = target.closest('[data-ha-dialog-close]');
    if (closer) {
      const dialog = closer.closest('dialog');
      if (dialog) closeDialog(dialog, { hash });
    }
  };

  const closeHandlers = dialogs.map((dialog) => {
    const onBackdrop = (event) => {
      if (isBackdropClick(event, dialog)) closeDialog(dialog, { hash });
    };
    const onClose = () => afterClose(dialog, hash);
    dialog.addEventListener('click', onBackdrop);
    dialog.addEventListener('close', onClose);
    return () => {
      dialog.removeEventListener('click', onBackdrop);
      dialog.removeEventListener('close', onClose);
    };
  });

  const syncHash = () => {
    const dialog = byId(idFromHash(location.hash));
    if (dialog) openDialog(dialog, { hash: false });
    else dialogs.forEach((d) => closeDialog(d, { hash: false }));
  };
  if (hash) {
    addEventListener('hashchange', syncHash);
    const dialog = byId(idFromHash(location.hash));
    if (dialog) openDialog(dialog, { hash: false });
  }

  document.addEventListener('click', onClick);
  return () => {
    document.removeEventListener('click', onClick);
    if (hash) removeEventListener('hashchange', syncHash);
    closeHandlers.forEach((off) => off());
  };
}

export { initDialogs as init };
