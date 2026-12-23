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
// Mount the real site only near the viewport. The original poster stays behind it.
const previews = document.querySelectorAll('.project-image[data-preview]');
const activePreviews = new Map();
const previewWidth = 1440;

function resizePreview(preview) {
  preview.style.setProperty('--preview-scale', preview.clientWidth / previewWidth);
}

function stopPreview(preview) {
  const active = activePreviews.get(preview);
  if (!active) return;
  activePreviews.delete(preview);
  active.controller.abort();
  clearTimeout(active.timeout);
  active.frame?.remove();
}

async function startPreview(preview) {
  if (activePreviews.has(preview)) return;
  const controller = new AbortController();
  const active = { controller, frame: null, timeout: null };
  activePreviews.set(preview, active);
  const fail = () => {
    if (activePreviews.get(preview) !== active) return;
    stopPreview(preview);
  };
  active.timeout = setTimeout(fail, 20000);
  try {
    const url = new URL(preview.dataset.preview, location.origin);
    if (url.origin !== location.origin) return fail();
    const response = await fetch(url, { method: 'HEAD', signal: controller.signal });
    if (activePreviews.get(preview) !== active) return;
    if (!response.ok || !response.headers.get('content-type')?.includes('text/html')) return fail();

    const frame = document.createElement('iframe');
    active.frame = frame;
    frame.title = preview.getAttribute('aria-label');
    frame.setAttribute('sandbox', 'allow-scripts allow-same-origin');
    frame.setAttribute('allow', 'autoplay');
    frame.setAttribute('referrerpolicy', 'no-referrer');
    frame.setAttribute('aria-hidden', 'true');
    frame.setAttribute('inert', '');
    frame.tabIndex = -1;
    frame.addEventListener('load', () => {
      if (activePreviews.get(preview) !== active) return;
      try {
        // All catalog previews are same-origin; blocked or failed documents stay hidden.
        if (!frame.contentDocument?.body || frame.contentWindow.location.origin !== location.origin) return fail();
        clearTimeout(active.timeout);
        frame.classList.add('ready');
      } catch {
        fail();
      }
    });
    frame.addEventListener('error', fail);
    resizePreview(preview);
    frame.src = url.href;
    preview.append(frame);
  } catch {
    fail();
  }
}

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) startPreview(entry.target);
      else stopPreview(entry.target);
    }
  }, { rootMargin: '180px 0px' });
  for (const preview of previews) observer.observe(preview);
}

if ('ResizeObserver' in window) {
  const resize = new ResizeObserver(entries => {
    for (const entry of entries) resizePreview(entry.target);
  });
  for (const preview of previews) resize.observe(preview);
} else {
  window.addEventListener('resize', () => previews.forEach(resizePreview));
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
