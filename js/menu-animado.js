(() => {
  const nav = document.querySelector('.main-nav');
  if (!nav) return;

  // los iconos ahora vienen del CSS (base.css), asi aparecen desde el primer instante
  const links = [...nav.querySelectorAll(':scope > a')];

  const indicator = document.createElement('span');
  indicator.className = 'nav-indicator';
  indicator.setAttribute('aria-hidden', 'true');
  nav.prepend(indicator);

  let active = links.find(link => link.hasAttribute('aria-current'))
    || links.find(link => link.getAttribute('href') === 'index.html#inicio')
    || links[0];
  active.classList.add('is-active');

  // mueve la pastilla; se agrupa en un solo cuadro de animacion para que no se trabe
  let target = active;
  let frame = 0;
  const place = () => {
    frame = 0;
    if (!target || !target.offsetWidth) return;
    indicator.style.width = target.offsetWidth + 'px';
    indicator.style.height = target.offsetHeight + 'px';
    indicator.style.transform = `translate3d(${target.offsetLeft}px, ${target.offsetTop}px, 0)`;
    // el texto blanco va siempre en el enlace donde esta la pastilla
    links.forEach(link => link.classList.toggle('is-target', link === target));
  };
  const moveTo = link => {
    target = link;
    if (!frame) frame = requestAnimationFrame(place);
  };

  links.forEach(link => {
    // al hacer clic, la pastilla se queda en el enlace elegido mientras carga la otra pagina
    // (antes regresaba a la pagina actual y se quedaba congelada a medio camino)
    link.addEventListener('click', () => {
      active.classList.remove('is-active');
      active = link;
      active.classList.add('is-active');
      target = link;
    });
    link.addEventListener('pointerenter', () => moveTo(link));
    link.addEventListener('focus', () => moveTo(link));
  });
  // regresa a la pagina actual solo cuando el mouse sale de todo el menu (antes brincaba entre enlaces)
  nav.addEventListener('pointerleave', () => moveTo(active));
  nav.addEventListener('focusout', event => {
    if (!nav.contains(event.relatedTarget)) moveTo(active);
  });

  // primera vez: se coloca al instante (sin animacion) y despues se activan las transiciones
  place();
  requestAnimationFrame(() => requestAnimationFrame(() => indicator.classList.add('is-ready')));
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => moveTo(target));

  window.addEventListener('resize', () => moveTo(target === active ? active : target), { passive: true });
  new MutationObserver(() => moveTo(active)).observe(nav, { attributes: true, attributeFilter: ['class'] });
})();
