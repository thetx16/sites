const search = document.querySelector('#search');
const projects = Array.from(document.querySelectorAll('.project'));
const count = document.querySelector('#count');
const empty = document.querySelector('.empty');
const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
search.closest('label').hidden = false;
search.addEventListener('input', () => {
  const terms = normalize(search.value).split(/\s+/);
  let visible = 0;
  for (const project of projects) {
    const content = normalize(project.dataset.search);
    project.hidden = !terms.every(term => content.includes(term));
    if (!project.hidden) visible++;
  }
  count.textContent = `${visible} ${visible === 1 ? 'projeto' : 'projetos'}`;
  empty.hidden = visible !== 0;
});
// Only the projects without a catalog poster use a live, noninteractive preview.
const frames = document.querySelectorAll('iframe[data-preview]');
if ('IntersectionObserver' in window && 'ResizeObserver' in window) {
  const resize = new ResizeObserver(entries => {
    for (const entry of entries) entry.target.style.setProperty('--preview-scale', entry.contentRect.width / 1440);
  });
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const frame = entry.target;
      frame.addEventListener('load', () => frame.classList.add('ready'), { once: true });
      frame.src = frame.dataset.preview;
      observer.unobserve(frame);
    }
  }, { rootMargin: '180px' });
  for (const frame of frames) {
    resize.observe(frame.parentElement);
    observer.observe(frame);
  }
}

// A featured link always reveals its destination, even during a filtered search.
for (const link of document.querySelectorAll('.showcase-shot')) {
  link.addEventListener('click', () => {
    const target = document.getElementById(link.hash.slice(1));
    if (target?.hidden) {
      search.value = '';
      search.dispatchEvent(new Event('input'));
    }
  });
}
// Keep in-page destinations clear of the wrapped sticky header on small screens.
if ('ResizeObserver' in window) {
  const header = document.querySelector('.header');
  new ResizeObserver(() => {
    document.documentElement.style.scrollPaddingTop = `${header.offsetHeight + 18}px`;
  }).observe(header);
}
