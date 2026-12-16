# Romano — marco de entrega incremental
Data: 16/12/2026
## Base congelada
- Biblioteca: thetx16/sites, branch main, sites-completos/romano/.
- Referência anterior: commit 4b784cc6a41698b26bf2423becab29af98ec0444 (V4.22).
- Entrega cliente anterior: romano-v5-lp02.zip (V5.0), com pasta lp02/, SEO/GEO, JSON-LD e configuração própria de publicação.
## Primeiro lote após o marco — V4.23 biblioteca / próxima entrega V5
- index.html: substituir apenas o rodapé minimalista pelo rodapé institucional semântico (identidade, serviços, endereço, telefone, WhatsApp, registro profissional e privacidade). Atualizar cache CSS.
- css/site.css: acrescentar bloco V4.23 com cinco etapas alinhadas em desktop, marcadores centralizados, trilha limitada aos centros, cards equivalentes e percurso vertical responsivo; rodapé em colunas.
- Fonte dos dados: seção Contato, Especialistas e conteúdo da própria LP.
## Regra para próximos ZIPs
- Não gerar ZIP automaticamente; somente sob solicitação.
- Acumular alterações desde o commit-base acima, mapear sites-completos/romano/ para lp02/ e entregar exclusivamente os arquivos de produção alterados e novos assets efetivamente utilizados.
- Aplicar alterações pontuais sobre a entrega cliente V5.0, sem substituir seu HTML pelo HTML da prévia: preservar canonical/domínio quando configurado, JSON-LD, indexação, caminhos absolutos /lp02/, configuração do formulário e páginas auxiliares. Não copiar noindex da biblioteca para produção.
- Não incluir este Markdown, catálogo ou arquivos de outras referências no ZIP cliente.
- Após uma nova entrega ZIP confirmada, atualizar o marco com a nova base e registrar os arquivos entregues.
## Estado
- Biblioteca: manter noindex/nofollow e formulário demonstrativo.
- Cliente: manter os ajustes SEO/GEO e configuração de publicação da entrega V5.0; integração real do formulário continua pendente.
- Não alterar hero, fotos, textos das etapas ou outras seções neste lote.
