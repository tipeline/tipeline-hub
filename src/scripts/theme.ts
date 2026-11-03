// Light/dark toggle. The inline script in Base.astro applies a stored choice
// before first paint; with none, the page follows the system setting.
const root = document.documentElement;
const media = window.matchMedia('(prefers-color-scheme: dark)');
const isDark = () => (root.dataset.theme || (media.matches ? 'dark' : 'light')) === 'dark';

const button = document.querySelector<HTMLButtonElement>('[data-tl-theme-toggle]');
if (button) {
  const sync = () => button.setAttribute('aria-pressed', String(isDark()));
  sync();
  button.hidden = false;
  media.addEventListener('change', sync);
  button.addEventListener('click', () => {
    const theme = isDark() ? 'light' : 'dark';
    root.dataset.theme = theme;
    try {
      localStorage.setItem('tl-theme', theme);
    } catch {
      // Storage blocked: the choice lasts for this page only.
    }
    sync();
  });
}

export {};
