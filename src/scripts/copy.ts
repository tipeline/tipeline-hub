// Copies a value to the clipboard and confirms it for a moment.
document.querySelectorAll<HTMLElement>('[data-tl-copy]').forEach((field) => {
  const status = field.querySelector('[role="status"]')!;
  field.querySelector('button')!.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(field.dataset.tlCopy!);
    } catch {
      // No clipboard access: select the text instead.
      const range = document.createRange();
      range.selectNodeContents(field.querySelector('.tl-copy-field__value')!);
      window.getSelection()?.removeAllRanges();
      window.getSelection()?.addRange(range);
      return;
    }
    field.classList.add('is-copied');
    status.textContent = 'Copied';
    setTimeout(() => {
      field.classList.remove('is-copied');
      status.textContent = '';
    }, 1600);
  });
});

export {};
