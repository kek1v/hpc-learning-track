(() => {
  const menu = document.querySelector('.menu');
  const page = document.querySelector('#page');
  const sidebar = document.querySelector('#sidebar');
  const mobile = matchMedia('(max-width:760px)');
  function setMenu(open) {
    document.body.classList.toggle('navopen', open);
    menu.setAttribute('aria-expanded', String(open));
    sidebar.inert = mobile.matches && !open;
  }
  menu.addEventListener('click', () => setMenu(!document.body.classList.contains('navopen')));
  mobile.addEventListener('change', () => setMenu(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !document.querySelector('dialog[open]') && document.body.classList.contains('navopen')) {
      setMenu(false);
      menu.focus();
    }
  });
  setMenu(false);

  let hero, dock, frame;
  const header = document.querySelector('header');
  function update() {
    frame = 0;
    if (!hero || !dock) return;
    dock.classList.toggle('pinned', hero.getBoundingClientRect().bottom <= header.getBoundingClientRect().bottom);
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  function bind() {
    hero = page.querySelector('.hero');
    dock = page.querySelector('.overview-dock');
    update();
  }
  new MutationObserver(bind).observe(page, {childList:true});
  addEventListener('scroll', schedule, {passive:true});
  addEventListener('resize', schedule);
  bind();
})();
