(() => {
  const header = document.querySelector('.qc-shared-header');
  if (!header) return;
  const groups = [...header.querySelectorAll('.qc-nav-group')];
  const toggle = header.querySelector('.qc-menu-toggle');
  const mobile = header.querySelector('.qc-mobile-nav');
  const desktop = matchMedia('(min-width: 1025px)');
  function setGroup(group, open) {
    group.classList.toggle('open', open);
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
    button.addEventListener('click', () => {
      const open = !group.classList.contains('open');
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
