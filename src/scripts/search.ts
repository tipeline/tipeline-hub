// ⌘K / Ctrl+K focuses the hub search.
const input = document.querySelector<HTMLInputElement>('[data-tl-search-shortcut]');
if (input) {
  document.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      input.focus();
      input.select();
    }
  });
}

export {};
