const menuButton = document.querySelector('.menu-button');
const siteNav = document.querySelector('.site-nav');

menuButton?.addEventListener('click', () => {
  const expanded = menuButton.getAttribute('aria-expanded') === 'true';
  menuButton.setAttribute('aria-expanded', String(!expanded));
  siteNav?.classList.toggle('open', !expanded);
});

siteNav?.addEventListener('click', (event) => {
  if (!(event.target instanceof HTMLAnchorElement)) return;
  siteNav.classList.remove('open');
  menuButton?.setAttribute('aria-expanded', 'false');
});

document.querySelectorAll('.tracked-link').forEach((link) => {
  link.addEventListener('click', () => {
    const detail = {
      event: link.dataset.event || 'link_click',
      href: link.getAttribute('href'),
      timestamp: new Date().toISOString()
    };
    window.dispatchEvent(new CustomEvent('atrinit:analytics', { detail }));
    window.dataLayer?.push(detail);
  });
});
