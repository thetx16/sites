// Publish the curated portfolio using the library's own template and runtime.
const fs = require('node:fs');
const path = require('node:path');

const output = path.resolve(process.argv[2] || 'portfolio');
const catalog = JSON.parse(fs.readFileSync(path.join(output, 'catalogo.json'), 'utf8'));

// Preserve the projects already published at /portfolio/ in catalog order.
const portfolioIds = new Set([
  'arquitetura-moura',
  'buffet-confete',
  'pousada-serra-clara',
  'renascenca-wifi',
  'triwailer',
  'yellow-box',
  'new-moblly',
  'new-moblly-3d',
  'stel-energia',
  'fastnet',
  'vertice-motors',
  'ouze-2',
  'helena-duarte',
  'calma-chocolates',
  'creatine-interactive',
  'romano',
  'gem-voyage-lp',
  'qcloud',
  'gigante-hidrotec',
  'tf-crm',
  'forno-vivo',
  'black-tech',
  'thais-franchesca-lp02',
]);
const projects = catalog.references.filter(project =>
  portfolioIds.has(project.id) && project.status === 'existente' &&
  typeof project.preview === 'string' && /^\/[a-z0-9/_-]+\/$/i.test(project.preview)
);
const fields = ['id', 'title', 'category', 'path', 'preview', 'tags', 'status',
  'projectStatus', 'updatedAt', 'dateVerified', 'thumbnail', 'thumbnailVersion'];
const boot = {
  categories: catalog.categories,
  references: projects.map(project => Object.fromEntries(
    fields.filter(key => project[key] !== undefined).map(key => [key, project[key]])
  ))
};
const compact = JSON.stringify(boot).replace(/</g, '\\u003c');
const preloads = projects.slice(0, 4).filter(project => project.thumbnail).map((project, index) =>
  '<link rel="preload" as="image" href="' + project.thumbnail + '?v=' + project.thumbnailVersion +
  '" fetchpriority="' + (index < 2 ? 'high' : 'auto') + '">'
).join('');

const contact = 'https://wa.me/5549988890220?text=' + encodeURIComponent(
  'Olá, Theodoro! Conheci seu portfólio e quero conversar sobre um site para o meu negócio.'
);
const template = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');
const html = template
  .replace('<title>Portfólio — Sites criados</title>', '<title>Portfólio de projetos | Theodoro Franco</title>')
  .replace('href="https://github.com/thetx16/sites" target="_blank" rel="noopener">GitHub', 'href="' + contact + '" target="_blank" rel="noopener">Solicitar orçamento')
  .replace('</head>', '<style>.shell{grid-template-columns:minmax(0,1fr)}.shell>aside{display:none}</style></head>')
  .replace('<!-- TF_PRELOAD_POSTERS -->', preloads)
  .replace('<!-- TF_CATALOG_BOOT -->', '<script type="application/json" id="catalog-boot">' + compact + '</script>');

const destination = path.join(output, 'portfolio');
fs.mkdirSync(destination, { recursive: true });
fs.writeFileSync(path.join(destination, 'index.html'), html);
console.log('Portfolio: ' + projects.length + ' active projects.');
