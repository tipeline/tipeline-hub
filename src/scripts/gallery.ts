// Thumbnails swap the main screenshot instead of opening the file.
document.querySelectorAll<HTMLElement>('[data-tl-gallery]').forEach((gallery) => {
  const hero = gallery.querySelector<HTMLImageElement>('[data-tl-gallery-hero]')!;
  const caption = gallery.querySelector<HTMLElement>('[data-tl-gallery-caption]')!;
  const thumbs = gallery.querySelectorAll<HTMLAnchorElement>('.tl-gallery__thumbs a');
  thumbs.forEach((thumb) => {
    thumb.addEventListener('click', (event) => {
      event.preventDefault();
      hero.src = thumb.href;
      caption.textContent = thumb.dataset.caption ?? '';
      caption.hidden = !thumb.dataset.caption;
      thumbs.forEach((other) => other.removeAttribute('aria-current'));
      thumb.setAttribute('aria-current', 'true');
    });
  });
});

export {};
