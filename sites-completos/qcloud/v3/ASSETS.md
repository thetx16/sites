# ASSETS — QCloud Enterprise / Marco 01

| Slot | Arquivo | Medidas reais | Origem |
|---|---|---|---|
| Banner desktop | assets/hero-desktop.webp | 1672×941 | Imagem gerada exclusivamente para o projeto, ilustrativa, sem texto ou marca inventada. |
| Banner mobile | assets/hero-mobile.webp | 1022×941 | Recorte do mesmo master, preservando os equipamentos e evitando upscaling. |
| Marca horizontal | assets/logo-horizontal.webp | 800×213 | Derivação WebP da logo oficial branco e azul do material institucional. |

Master real de 1672×941, não 2560×1440; nenhuma instalação da imagem é apresentada como real. Hero com HTML semântico e copy original. CTA, links e ícones de benefícios da Home V2 mantidos. Imagem desktop 135214 bytes, mobile 117860 bytes e logo 24390 bytes.

## Revisão — imagem escolhida pelo cliente
`assets/hero-corredor.webp`: original 1945×809, 157388 bytes, sem reprocessamento; substitui as duas variantes anteriores na Hero. Mobile usa recorte CSS do mesmo original. Assets anteriores mantidos no repositório para histórico, sem carregamento na V3.

## Home Editorial V8
Cinco WebP extraídos do HTML local, sem recompressão: ambiente-principal.webp, ambiente-detalhe.webp, solucao-cloud.webp, solucao-migracao.webp e solucao-firewall.webp em assets/editorial/. Artes ilustrativas decorativas, distintas de fotografias oficiais. Captura real do Portal, logos e fonte reutilizados; foto QNOC removida apenas da Home conforme pedido.

### V10 – curadoria
Os assets fotográficos de corredor e artes de ambiente/soluções da V8/V9 ficam no histórico, sem uso no HTML gerado da V10. O hero e as composições de Ambiente, Portal e produtos usam esquemas conceituais vetoriais/HTML sem dados operacionais. A captura de templates já existente fica na seção explicativa da página do Portal. As referências privadas recebidas nesta rodada não foram incorporadas ao repositório.

### V11 – imagens provisórias geradas
Doze imagens geradas exclusivamente para a QCloud substituem os esquemas conceituais da Home (hero e Ambiente) e das páginas de produto: ambiente dimensionado (módulos de vidro sob medida), Backup, Servidor de Arquivos, Migração, WAF, VPS, Parceiros, Integradores e Software/SaaS. Não mostram racks, corredores de data center, interface de software nem pessoas identificáveis. A equipe QNOC aparece em duas cenas de operação sem rostos (Home #atendimento, Cloud Privada, Backup QCloud, Servidor de Arquivos e Portal). O Portal mantém o esquema conceitual até chegarem as capturas reais autorizadas.
Hospedagem provisória: Paperclip Site Publisher, `https://d434b1f8.kloh-relatorios.pages.dev/qcloud-imagens/v11/` (constante `IMG` em `editorial-review.cjs`). Para internalizar, copie os WebP para `v3/assets/v11/` e troque `IMG` por `/sites-completos/qcloud/v3/assets/v11/`. Estilos em `editorial-visuals.css`.
