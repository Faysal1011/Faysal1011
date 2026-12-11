const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

/**
 * Traps Tab / Shift+Tab keyboard navigation inside `containerEl`.
 * Returns true if the event was handled.
 */
export function trapFocusInContainer(event, containerEl) {
  if (event.key !== 'Tab' || !containerEl) return false;
  const focusables = Array.from(
    containerEl.querySelectorAll(FOCUSABLE_SELECTOR)
  ).filter((el) => el.offsetParent !== null || el === document.activeElement);

  if (focusables.length === 0) {
    event.preventDefault();
    return true;
  }

  const first = focusables[0];
  const last = focusables[focusables.length - 1];

  if (!containerEl.contains(document.activeElement)) {
    event.preventDefault();
    first.focus();
    return true;
  }

  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
    return true;
  }

  if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
    return true;
  }

  return false;
}
