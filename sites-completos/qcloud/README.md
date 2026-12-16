# Site institucional QCloud

Site estático com 15 rotas: Home, Portal QCloud, LP de conversão, Política de Privacidade, página 404, Programa de Parceiros, Integradores, Software e SaaS e sete páginas de soluções.

Origem: PDFs de copy e wireframes, manual de identidade e logos oficiais fornecidos pelo cliente, mais extração da landing page `quality-lps-v2.vercel.app/parceiros-saas`. Os assets da marca e as copies foram fornecidos para este projeto QCloud; o uso em outros clientes depende da autorização dos titulares.

## Gerar

Na raiz do projeto:

```powershell
node site/build.mjs
```

O resultado fica em `site/dist`. Publique essa pasta em um servidor estático que sirva `index.html` dentro de cada diretório e use `404.html` para páginas desconhecidas.

Para visualizar localmente, use o servidor HTTP da sua preferência apontando para `site/dist`. Os links usam caminhos absolutos a partir da raiz do domínio.

## Conteúdo e marca

- `site/pages.js`: conteúdo das páginas institucionais.
- `site/style.css`: identidade visual e layouts responsivos.
- `site/main.js`: menu e formulário de contato.
- `content/raw`: extração textual integral dos 16 PDFs, incluindo a capa/guia. Esses arquivos preservam também as notas e marcações de validação dos wireframes e não entram na publicação.
- `IDENTIDADE_VISUAL.md`: guia da marca extraído do ZIP e da capa do PDF.

O formulário prepara um e-mail no aplicativo do visitante, porque não há endpoint de envio fornecido. A política de privacidade está identificada como rascunho jurídico. Substitua os dados pendentes e valide o texto antes de publicar em produção.
