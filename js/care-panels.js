(() => {
  const row = document.querySelector('.care-panels-row');
  if (!row) return;
  const section = row.closest('.care-panels');
  const heading = section?.querySelector('.care-panels-heading');
  const index = section?.querySelector('.care-panels-index');
  const panels = [...row.querySelectorAll('.care-panel')];
  // al tocar una tarjeta se voltea; si tocas otra, la anterior regresa
  const activate = panel => {
    const open = !panel.classList.contains('is-active');
    panels.forEach(item => {
      const active = item === panel && open;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
  };
  panels.forEach(panel => panel.addEventListener('click', () => activate(panel)));

  // Decoracion: cinta, notas escritas a mano, stickers, palabra de fondo y boton
  const notes = ['all about them ♡', 'health at a glance', 'help them get home', 'find places nearby'];
  panels.forEach((panel, i) => {
    const clip = document.createElement('span');
    clip.className = 'cp-tape';
    clip.setAttribute('aria-hidden', 'true');
    const note = document.createElement('span');
    note.className = 'cp-note';
    note.setAttribute('aria-hidden', 'true');
    note.textContent = notes[i] || '';
    panel.append(clip, note);
  });
  const doodle = document.createElement('p');
  doodle.className = 'cp-doodle';
  doodle.setAttribute('aria-hidden', 'true');
  doodle.innerHTML = '<span class="cp-doodle-hover">hover a photo to flip it!</span><span class="cp-doodle-tap">tap a photo to flip it!</span><svg viewBox="0 0 80 60"><path d="M6 8 C 40 0, 70 18, 56 40 S 30 52, 40 34"/><path d="M60 46 L 54 38 M60 46 L 66 37"/></svg>';
  const stickers = ['paw', 'heart', 'bone', 'paw', 'star'].map((type, i) => {
    const el = document.createElement('span');
    el.className = 'cp-sticker cp-sticker--' + type + ' cp-s' + (i + 1);
    el.setAttribute('aria-hidden', 'true');
    return el;
  });
  const word = document.createElement('span');
  word.className = 'cp-bigword';
  word.setAttribute('aria-hidden', 'true');
  word.textContent = 'petnova';
  row.append(word, doodle, ...stickers);
  if (section && !section.querySelector('.cp-more')) {
    const more = document.createElement('a');
    more.className = 'cp-more';
    more.href = 'functions.html';
    more.innerHTML = 'See all functions <span aria-hidden="true">&rarr;</span>';
    section.append(more);
  }

  if (!section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  let frame = 0;
  const updateScrollEffect = () => {
    frame = 0;
    const bounds = section.getBoundingClientRect();
    const progress = Math.max(0, Math.min(1, (window.innerHeight - bounds.top) / Math.max(window.innerHeight, bounds.height)));
    const isMobile = window.innerWidth <= 768;
    const startScale = isMobile ? 0.92 : 1.05;
    const endScale = isMobile ? 1 : 1;
    const scale = startScale + (endScale - startScale) * progress;

    row.style.transform = `perspective(1000px) translateY(${-100 * progress}px) rotateX(${20 * (1 - progress)}deg) scale(${scale})`;
    if (index) index.style.transform = `translateY(${-100 * progress}px) scale(${scale})`;
    if (heading) heading.style.translate = `0 ${-100 * progress}px`;
  };
  const requestUpdate = () => {
    if (!frame) frame = window.requestAnimationFrame(updateScrollEffect);
  };
  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate, { passive: true });
  updateScrollEffect();
})();
