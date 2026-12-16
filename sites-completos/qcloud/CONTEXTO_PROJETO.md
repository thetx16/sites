# QCloud · contexto para continuidade

## Objetivo

Construir um site institucional navegável da QCloud, marca da Quality Technology, a partir das 15 páginas de copy em PDFs e da identidade visual presente na landing page de referência. Este projeto contém uma **prévia editorial e visual**: as rotas e os componentes estão funcionais, mas a redação completa dos PDFs ainda precisa de conferência página a página antes de ser considerada final.

## Fontes recebidas

- `COPY PÁGINAS/`: 15 PDFs de páginas em wireframe e `Capa e guia · Site QCloud.pdf`.
- `Manual de Identidade QCloud.pdf`: brand book QCloud, junho de 2025, 20 páginas.
- `Logo/`: arquivos oficiais de logotipo e variações em PNG, PDF, AI e EPS.
- `quality-lps-v2.vercel.app_parceiros-saas.zip`: extração da landing page de referência, com HTML, CSS embutido, fonte Exo 2, foto do QNOC, capa do template SaaS e logos de clientes.
- `reference/`: extração local desse ZIP, preservada para consulta.
- `content/raw/`: texto integral extraído dos 16 PDFs de páginas. A extração contém anotações de wireframe e alguns espaços artificiais entre letras causados pelo PDF; ela é material de revisão, não copy aprovada para publicação direta.

Referências: [Figma](https://www.figma.com/design/PVpvUUXydE2hs1BTfgBtre/Quality-Tecnology?node-id=3-14&p=f) e [LP QCloud](https://quality-lps-v2.vercel.app/parceiros-saas). O acesso ao Figma pela conexão não estava disponível nesta sessão; os PDFs fornecidos pelo usuário foram a fonte de copy.

## Site criado

O código-fonte fica em `site/`; `node site/build.mjs` gera `site/dist/`. O diretório `site/dist/` é a raiz pronta para hospedagem estática. Há um `index.html` em cada rota, `404.html`, CSS, JavaScript, fonte, imagens e favicon. `node site/validate.mjs` confere arquivos e links internos. O formulário abre o aplicativo de e-mail do visitante com uma mensagem preenchida; não existe API de envio.

| PDF | Rota | Estado |
|---|---|---|
| 01 Home | `/` | Prévia criada |
| 02 Portal QCloud | `/portal-qcloud/` | Prévia criada |
| 03 LP software houses e SaaS | `/lp/software-houses/` | Prévia criada |
| 04 Política de Privacidade | `/politica-de-privacidade/` | Rascunho jurídico identificado |
| 05 Página 404 | `404.html` | Criada |
| 06 Programa de Parceiros | `/parceiros/` | Prévia criada |
| 07 Parceiros Integradores | `/parceiros/integradores/` | Prévia criada |
| 08 Parceiros Software e SaaS | `/parceiros/software-saas/` | Prévia criada; `/parceiros-saas/` redireciona para ela |
| 09 Cloud Privada | `/cloud-privada/` | Prévia criada |
| 10 Backup e Bucket S3 | `/bucket-s3/` | Prévia criada |
| 11 WAF Gerenciado | `/waf-gerenciado/` | Prévia criada |
| 12 Migração Cloud | `/migracao-cloud/` | Prévia criada |
| 13 Backup Gerenciado | `/backup-gerenciado/` | Prévia criada |
| 14 Firewall Dedicado Gerenciado | `/firewall-gerenciado/` | Prévia criada |
| 15 VPS Gerenciada | `/vps-gerenciada/` | Prévia criada |

## Identidade visual

O guia operacional está em `IDENTIDADE_VISUAL.md`. A marca usa Exo 2 em títulos e destaques, Helvetica para texto corrido, ciano `#02DDFE`, grafite `#505151`, turquesa `#038C8C`, cinza claro `#F2F2F2` e branco. A landing page também usa fundo escuro `#0B0D10`, painéis `#15181D`, linhas `#2B3038`, brilho ciano discreto, botões cianos e molduras arredondadas. O manual exige respiro ao redor do logo e largura digital mínima de 180 px para o logo primário.

## Decisões de implementação

- Site estático, sem dependências de produção. Navegação compartilhada e responsiva.
- Imagens reais presentes no ZIP foram usadas; espaços sem foto real usam composição CSS.
- Claims comerciais marcados `a confirmar` nos PDFs precisam de validação antes de divulgação definitiva. A política de privacidade segue como rascunho jurídico.
- O conteúdo atual organiza e resume as mensagens principais de cada PDF. **Ainda não transpõe literalmente toda a copy para o HTML.** Para completar essa etapa, compare cada página com seu PDF e use `content/raw/` como apoio, preservando as partes já aprovadas.
- A origem do ZIP aponta para a página de parceiros SaaS; a estrutura de 15 páginas veio do guia de copy.

## Próximas ações de conteúdo

1. Conferir cada uma das 15 páginas com o PDF correspondente, trazendo para o HTML seções, perguntas, tabelas e textos ainda ausentes.
2. Validar com a Quality todas as marcações `a confirmar`, preços, promessas de serviço, números e estudos de caso.
3. Substituir as representações esquemáticas por fotos reais, telas do Portal e outros assets oficiais adequados a cada espaço.
4. Aprovar a Política de Privacidade com o jurídico e configurar o canal real de contato e eventual API de formulário.
5. Fazer revisão visual no navegador em desktop e mobile, acessibilidade, SEO e desempenho antes de tratar a prévia como site final.

## Entrega e publicação

O ZIP de entrega contém `public/` para subir ao servidor, `source/` para continuar o código, `copies/` com os PDFs e textos extraídos, `brand/` com brand book e logos, `reference/` com a extração da LP, o ZIP original, este contexto e o guia visual. Para um servidor simples, publique **o conteúdo de `public/` na raiz do domínio**. A versão cadastrada na biblioteca `thetx16/sites` usa o prefixo `/sites-completos/qcloud/` e precisa preservar esse prefixo nos links e assets.

- Site publicado: https://sites-five-opal.vercel.app/sites-completos/qcloud/
- Pasta do projeto no GitHub: https://github.com/thetx16/sites/tree/main/sites-completos/qcloud
- Catálogo da biblioteca: `catalogo.json`, entrada `qcloud`.
- A hospedagem da biblioteca usa o Vercel e pode solicitar autenticação da conta conectada.
