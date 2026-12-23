// Generate the public portfolio from the same processed catalog used by the library.
const fs = require('node:fs');
const path = require('node:path');
const output = path.resolve(process.argv[2] || 'portfolio');
const catalog = JSON.parse(fs.readFileSync(path.join(output, 'catalogo.json'), 'utf8'));
const titles = {
  'arquitetura-moura': 'Moura — Arquitetura', 'buffet-confete': 'Confete — Buffet',
  'pousada-serra-clara': 'Serra Clara — Pousada', 'renascenca-wifi': 'Renascença — Wi-Fi',
  'serena-estetica': 'Serena — Estética', 'triwailer': 'Trier Wailer — Atelier',
  'yellow-box': 'Yellow Box'
};
const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
const title = project => project.title || titles[project.id] || project.id;
const safePreview = value => typeof value === 'string' && /^\/[a-z0-9/_-]+\/$/i.test(value) ? value : null;
const projects = catalog.references.filter(project =>
  project.status === 'existente' && ['sites-completos', 'landing-page', 'apps'].includes(project.category) &&
  project.id !== 'thais-franchesca' && safePreview(project.preview)
);
const siteOrigin = 'https://sites-five-opal.vercel.app';
const whatsapp = message => 'https://wa.me/5549988890220?text=' + encodeURIComponent(message);
const contact = whatsapp('Olá, Theodoro! Conheci seu portfólio e quero conversar sobre um site para o meu negócio.');
const quote = project => whatsapp('Olá, Theodoro! Quero um site como esse.\n\nProjeto selecionado: ' + title(project) + '\nID do projeto: ' + project.id + '\nReferência: ' + siteOrigin + project.preview + '\n\nQuero conversar sobre uma versão para o meu negócio.');
const poster = project => /^\/miniaturas\/[a-z0-9_-]+\.webp$/i.test(project.thumbnail || '') ? project.thumbnail + (/^[a-f0-9]{12}$/.test(project.thumbnailVersion || '') ? '?v=' + project.thumbnailVersion : '') : null;
const arrow = '<span aria-hidden="true">↗</span>';
function image(project, eager = false) {
  const source = poster(project);
  return source ? `<img src="${escape(source)}" alt="Prévia de ${escape(title(project))}" width="720" height="405" loading="${eager ? 'eager' : 'lazy'}" decoding="async">` : '';
}
function link(project) {
  return `<a class="project-image" href="${escape(project.preview)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir projeto ${escape(title(project))}">${image(project) || `<span class="preview-fallback"><strong>${escape(title(project))}</strong><span>Ver experiência completa ${arrow}</span></span><iframe title="Prévia de ${escape(title(project))}" data-preview="${escape(project.preview)}" sandbox="allow-scripts" referrerpolicy="no-referrer" loading="lazy" tabindex="-1" aria-hidden="true"></iframe>`}<span class="image-action" aria-hidden="true">${arrow}</span></a>`;
}
function projectArticle(project) {
  const tags = (project.tags || []).slice(0, 3).map(tag => escape(tag.replace(/-/g, ' '))).join(' · ');
  const state = project.projectStatus === 'em-construcao' ? '<span class="project-state">Em construção</span>' : '';
  return `<article class="project" id="projeto-${escape(project.id)}" data-search="${escape([title(project), project.id, ...(project.tags || [])].join(' '))}">
      ${link(project)}
      <div class="project-caption"><div><p class="project-tags">${tags || 'Projeto digital'} ${state}</p><h3>${escape(title(project))}</h3></div><a class="project-open" href="${escape(project.preview)}" target="_blank" rel="noopener noreferrer" aria-label="Ver projeto ${escape(title(project))}">Ver projeto ${arrow}</a></div>
      <a class="project-quote" href="${escape(quote(project))}" target="_blank" rel="noopener noreferrer">Solicitar orçamento ${arrow}<span class="sr-only"> para ${escape(title(project))}</span></a>
    </article>`;
}
const featured = ['arquitetura-moura', 'ouze-2', 'romano'].map(id => projects.find(project => project.id === id)).filter(project => project && poster(project));
const featuredHtml = featured.map((project, index) => `<a class="showcase-shot shot-${index + 1}" href="#projeto-${escape(project.id)}" aria-label="Ver ${escape(title(project))} no portfólio">${image(project, true)}</a>`).join('');
const html = `<!doctype html>
<html lang="pt-BR">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#14111a"><meta name="description" content="Conheça os sites, landing pages e projetos digitais de Theodoro Franco. Explore o portfólio e solicite um orçamento para seu negócio.">
  <title>Portfólio de projetos | Theodoro Franco</title><link rel="icon" type="image/svg+xml" href="/logo-tf.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Oswald:wght@400;500;600&display=swap">
  <link rel="stylesheet" href="/portfolio/portfolio.css"><script src="/portfolio/portfolio.js" defer></script>
</head>
<body id="top">
  <a class="skip-link" href="#projetos">Ir para projetos</a>
  <header class="header"><div class="container header-inner"><a class="brand" href="/portfolio/" aria-label="Theodoro Franco, portfólio"><img src="/logo-tf.svg" alt="" width="42" height="33"><span>Theodoro Franco</span></a><nav aria-label="Navegação principal"><a href="#projetos">Projetos</a><a href="/">Biblioteca completa</a></nav><a class="button header-cta" href="${contact}" target="_blank" rel="noopener noreferrer">Solicitar orçamento ${arrow}</a></div></header>
  <main>
    <section class="hero container" aria-labelledby="hero-title"><div class="hero-copy"><p class="overline">Portfólio de projetos digitais</p><h1 id="hero-title">Ideias ganham<br>vida na web.</h1><p class="hero-description">Sites, landing pages e experiências digitais desenvolvidos sob medida. Explore os projetos e encontre a direção certa para o seu negócio.</p><div class="hero-actions"><a class="button" href="#projetos">Explorar projetos <span aria-hidden="true">↓</span></a><a class="text-link" href="${contact}" target="_blank" rel="noopener noreferrer">Solicitar orçamento ${arrow}</a></div></div><div class="showcase" aria-label="Projetos em destaque">${featuredHtml}</div></section>
    <section class="work container" id="projetos" aria-labelledby="work-title"><div class="work-intro"><div><p class="overline">Conheça o trabalho</p><h2 id="work-title">Projetos selecionados</h2></div><p class="work-description">Abra cada experiência para navegar pelo projeto. Se gostar de uma referência, solicite um orçamento diretamente pelo WhatsApp.</p></div><div class="toolbar"><p id="count" role="status">${projects.length} projetos</p><label class="search" hidden><span class="sr-only">Buscar projetos</span><input id="search" type="search" placeholder="Buscar nome ou segmento..." autocomplete="off"></label></div><div class="projects">${projects.map(projectArticle).join('')}</div><p class="empty" hidden>Nenhum projeto encontrado. Experimente outro termo.</p></section>
    <section class="contact"><div class="container contact-inner"><div><h2>Seu próximo projeto começa aqui.</h2><p>Me conte o que você tem em mente. Vamos conversar sobre a melhor solução para o seu negócio.</p></div><a class="button" href="${contact}" target="_blank" rel="noopener noreferrer">Solicitar orçamento ${arrow}</a></div></section>
  </main>
  <footer class="container footer"><a class="brand" href="/portfolio/"><img src="/logo-tf.svg" alt="" width="37" height="29"><span>Theodoro Franco</span></a><a href="/">Acessar biblioteca completa ${arrow}</a><a href="#top" class="back-top">Voltar ao topo ↑</a></footer>
</body>
</html>`;
const destination = path.join(output, 'portfolio');
fs.mkdirSync(destination, { recursive: true });
fs.writeFileSync(path.join(destination, 'index.html'), html);
for (const name of ['portfolio.css', 'portfolio.js']) fs.copyFileSync(path.join(__dirname, name), path.join(destination, name));
console.log(`Portfolio: ${projects.length} active full projects.`);
