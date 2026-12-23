(() => {
  const header = document.querySelector('.qc-shared-header');
  if (!header) return;
  const groups = [...header.querySelectorAll('.qc-nav-group')];
  const toggle = header.querySelector('.qc-menu-toggle');
  const mobile = header.querySelector('.qc-mobile-nav');
  const desktop = matchMedia('(min-width: 1025px)');
  let hoverGroup = null;
  // Match the current canonical route, without treating in-page anchors as pages.
  const canonicalPath = path => path.replace(/^\/qcloud(?=\/|$)/, '/sites-completos/qcloud')
    .replace(/\/index\.html$/, '/').replace(/\/$/, '');
  const currentPath = canonicalPath(location.pathname);
  header.querySelectorAll('nav a[href]').forEach(link => {
    const target = new URL(link.href, location.href);
    if (target.origin === location.origin && !target.hash && canonicalPath(target.pathname) === currentPath) {
      link.setAttribute('aria-current', 'page');
    }
  });
  function setGroup(group, open) {
    group.classList.toggle('open', open);
    if (!open && hoverGroup === group) hoverGroup = null;
    group.querySelector('button').setAttribute('aria-expanded', String(open));
  }
  function closeGroups(except) { groups.forEach(g => { if (g !== except) setGroup(g, false); }); }
  function setMobile(open) {
    mobile.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Fechar' : 'Menu';
    if (!open) mobile.querySelectorAll('details').forEach(d => { d.open = false; });
  }
  groups.forEach(group => {
    const button = group.querySelector('button');
    group.addEventListener('pointerenter', event => {
      if (!desktop.matches || event.pointerType !== 'mouse') return;
      if (group.classList.contains('open')) return;
      closeGroups(group);
      hoverGroup = group;
      setGroup(group, true);
    });
    group.addEventListener('pointerleave', () => {
      if (hoverGroup === group) setGroup(group, false);
    });
    button.addEventListener('click', () => {
      // Clicking a hover-open menu keeps it open for interaction by keyboard.
      const open = hoverGroup === group || !group.classList.contains('open');
      hoverGroup = null;
      closeGroups(group); setGroup(group, open);
    });
    group.addEventListener('focusout', event => {
      if (!group.contains(event.relatedTarget)) setGroup(group, false);
    });
    group.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setGroup(group,false)));
  });
  toggle.addEventListener('click', () => setMobile(!mobile.classList.contains('open')));
  mobile.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMobile(false)));
  document.addEventListener('click', event => {
    if (!header.contains(event.target)) { closeGroups(); setMobile(false); }
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (mobile.classList.contains('open')) { setMobile(false); toggle.focus(); }
    const open = groups.find(g => g.classList.contains('open'));
    if (open) { setGroup(open,false); open.querySelector('button').focus(); }
  });
  desktop.addEventListener('change', () => { closeGroups(); setMobile(false); });
})();
