// Filters the cards already on the Browse page, by the words typed and the type
// chosen. The filter lives in the URL (?keys=&type=), so results can be shared
// and the home page's search box can link here. Without JS, every item shows.
const root = document.querySelector<HTMLElement>('[data-tl-browse]');
if (root) {
  const input = root.querySelector<HTMLInputElement>('input[name="keys"]')!;
  const pills = [...root.querySelectorAll<HTMLAnchorElement>('[data-tl-type]')];
  const cards = [...root.querySelectorAll<HTMLElement>('[data-tl-card]')];
  const count = root.querySelector<HTMLElement>('[data-tl-count]')!;
  const empty = root.querySelector<HTMLElement>('[data-tl-empty]')!;
  const params = new URLSearchParams(location.search);
  let type = params.get('type') ?? '';

  input.value = params.get('keys') ?? '';

  const apply = () => {
    const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
    let shown = 0;
    for (const card of cards) {
      const text = card.dataset.tlCard ?? '';
      const match = (!type || card.dataset.type === type) && words.every((word) => text.includes(word));
      card.hidden = !match;
      if (match) shown++;
    }
    count.textContent = `${shown} ${shown === 1 ? 'item' : 'items'}`;
    empty.hidden = shown > 0;
    for (const pill of pills) {
      if (pill.dataset.tlType === type) pill.setAttribute('aria-current', 'true');
      else pill.removeAttribute('aria-current');
    }
    const next = new URLSearchParams();
    if (input.value.trim()) next.set('keys', input.value.trim());
    if (type) next.set('type', type);
    const query = next.toString();
    history.replaceState(null, '', query ? `?${query}` : location.pathname);
  };

  input.addEventListener('input', apply);
  root.querySelector('form')!.addEventListener('submit', (event) => event.preventDefault());
  for (const pill of pills) {
    pill.addEventListener('click', (event) => {
      event.preventDefault();
      type = pill.dataset.tlType ?? '';
      apply();
    });
  }
  apply();
}

export {};
