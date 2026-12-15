// dsh-force-square: force every corner to a right angle.
// Client-side only. Injects one global CSS rule; stacks with any theme,
// disable or uninstall to restore rounded corners instantly.

const CSS = `
*, *::before, *::after {
  border-radius: 0 !important;
}
`;

export const name = 'dsh-force-square';

export function apply(ctx) {
  if (typeof document === 'undefined') return;
  const style = document.createElement('style');
  style.id = 'dsh-force-square';
  style.textContent = CSS;
  document.head.appendChild(style);
  ctx?.effect?.(() => () => style.remove());
}
