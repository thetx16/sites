# Romano — V3 demonstrativa

Referência Fastnet (`fastnet`, árvore `2ddae4a4023de66635d358665eb6c7988fb167ec`). HTML/CSS/JS nativos; imagens WebP e fontes locais. Os formulários simulam a navegação para `obrigado/`, sem transmissão de dados. Não indexar nem utilizar para campanha ativa. Os links de WhatsApp exigem clique voluntário. Avaliações reais, fotos institucionais complementares, política de privacidade, integração comercial e revisão clínica das ilustrações continuam pendentes.

## Preparação comercial — V3.1
Localização conferida no site institucional e contato preservado conforme solicitação anterior. Horário de sexta-feira divergente entre materiais: não inserido até confirmação. Link de política institucional localizado, conteúdo indisponível na consulta: pendente de validação. Formulários permanecem demonstrativos; produção exige endpoint autorizado, contrato de campos e resposta, tratamento de falhas e teste de recebimento com equipe responsável. Não expor segredos em código público. Não ativar indexação ou transmissão de dados na biblioteca.

## V4 — Escopo de desenvolvimento concluído
V4 aprovada: galeria oficial sob demanda com fallback, nota pública consultada em 15/12/2026, rascunho de privacidade em rota própria. Por decisão do solicitante, CRM, n8n, webhook, rastreamento e automações estão fora do escopo. Formulários demonstrativos validam os campos e redirecionam localmente para obrigado/; não armazenam nem transmitem dados. Biblioteca mantém noindex. Site concluído como entrega front-end, não como operação de captação. Horário de sexta-feira omitido, fotos externas sujeitas a disponibilidade e política identificada como rascunho.

## V4.1 — Estabilidade no carregamento
Removida a animação tardia de entrada da hero. Reveals abaixo da dobra só após scroll e sem variação de opacidade. Fontes locais pré-carregadas com font-display optional para evitar troca tardia; em conexão muito lenta pode permanecer a fonte de fallback até nova visita. Fundo de carregamento coerente, imagem prioritária e versionamento dos arquivos CSS/JS. Formulários, conteúdo, assets e demais interações preservados.

## V4.2 — Acervo institucional
Quatro JPEGs fornecidos pelo banco de fotos da clínica, selecionados visualmente: equipe na hero, retrato profissional, recepção e fachada. Arquivos locais, dimensões declaradas, preload da hero e lazy loading nas demais. A copy comercial permanece inalterada; somente as mídias e o controle de galeria foram ajustados. Casos clínicos e fotos com informação de pacientes não foram incluídos. Vídeos indisponíveis no Drive conectado. As fotos anteriores permanecem no acervo do projeto, sem uso na hero/retrato. Não foi adicionada integração.

## V4.3
Hero original desktop/mobile e gradientes anteriores restaurados. Três cards usam fotos institucionais contextualizadas do banco oficial, não imagens de resultados de tratamentos: retrato profissional, planejamento digital e foto da equipe. Imagens de casos clínicos aguardam autorização expressa do responsável técnico. Copy, galeria institucional e correção de carregamento preservadas.

## V4.5
Imagem ilustrativa do almoço em família substituída pela revisão aprovada pelo solicitante, com tons naturais e correção visual das mãos. WebP 1440 × 732, 146340 bytes, lazy loading; mantém o recorte 4:3 do card sem alterar layout, copy ou demais imagens.

## V4.6
Terceiro card atualizado por solicitação explícita do solicitante: caso de protocolo do acervo, versão ampliada não generativa, WebP 1600×1600, sem reconstrução dos dentes e sem recorte da comparação. Os outros cards e a copy permanecem inalterados. A autorização documental do paciente e a validação do responsável técnico não foram verificadas nesta etapa; a biblioteca continua demonstrativa.

## V4.7 — Google Maps reviews
Integração opt-in, sem scraper, com Place Details (New), endpoint fixo `/api/romano-reviews/`, atribuição e link de origem, sem persistência dos resultados. O perfil da V4 é identificado pelo Place ID anteriormente utilizado; o link curto fornecido não foi resolvido no ambiente de consulta. Para ativar, o responsável configura `ROMANO_GOOGLE_PLACES_API_KEY` e `ROMANO_GOOGLE_REVIEWS_ENABLED=true` na Vercel após habilitar Places API (New), billing, restringir a chave à API, estabelecer quotas e proteção contra abuso. Até lá o endpoint retorna 503 e a seção mantém o link existente. Sem cobrança ativada. A consulta ocorre somente mediante clique.

## V4.8 — prova social disponível sem credenciais
Cinco trechos transcritos das capturas fornecidas pelo cliente em `Avaliações Google` (03/09/2026), com autores e estrelas preservados; sem retratos nem detalhes clínicos. Identificação explícita da seleção e da data. Link curto fornecido pelo solicitante aplicado ao CTA de consulta. A consulta Places existente continua opt-in, desativada por falta de credenciais; erro preserva os cards estáticos. Referências estudadas: https://github.com/common-repository/wp-reviews-plugin-for-google e https://github.com/GenieTim/wp-google-reviews-plugin; implementação própria, não usa backend Trustindex. Sem nova cobrança ou coleta de leads.

## V4.9 — Avaliações
Removido o box de nota agregada e os botões de consulta. Mantidos os cinco depoimentos do acervo, estrelas, autores, data e atribuição com link ao Google Maps. O endpoint permanece inativo; script de consulta não carregado na LP. Nenhuma outra seção alterada.

## V4.11 — Conversão sem distrações
Mantido o chevron SVG fornecido pelo cliente nos 12 CTAs (inclusive obrigado). Removidos os links de galeria externa, Google Maps e localização; telefone e atribuição Google permanecem como texto. Somente CTAs WhatsApp são links externos. Navegação e política de privacidade internas preservadas. Cinco avaliações mantidas.

## V4.12 — Correção de imagens
Duas ilustrações didáticas regeneradas em WebP 1120×840, acabamento mais natural; não são fotografias de procedimentos reais e exigem revisão clínica. Comparação fotográfica expandida lateralmente a 1200×900 com continuação do fundo e vestuário pelas bordas; região central redimensionada sem alteração de conteúdo, WebP lossless, pixels centrais conferidos. Não foi utilizada a reconstrução generativa dos rostos. Retrato original mantido, enquadramento square cover com posição superior para preservar a cabeça. Mantidos 12 chevrons SVG, cinco avaliações e somente WhatsApp como destino externo. Copy comercial intacta.

## V4.14 — Hero com Dr. Roberto
Fotografia profissional original do acervo (WhatsApp Image 2026-08-24 at 14.46.32.jpeg), recortada por máscara de fundo de estúdio; RGB do retrato não reconstruído por IA. Cenário clínico ilustrativo gerado separadamente, composto atrás do retrato. WebP desktop 1920×1080 (70.460 bytes) e mobile 1080×1920 (49.768 bytes), com fade inferior abaixo do busto; preload por media query, picture responsivo, posição superior para preservar cabeça e fundos estáveis. Art direction mobile/tablet até 900px. Copy, CTAs, demais assets e formulário único no final preservados. Não representa fotografia das instalações reais.

## V4.15 — Hero DSC_6989
Substituída a composição com recorte de silhueta por fotografia original enviada pelo solicitante, com cenário de estúdio azul estendido lateralmente no desktop (somente a área de fundo gerada é utilizada); retrato original redimensionado, sem reconstrução facial/corporal. Mobile mantém a foto original e prolonga a parte inferior por degradê até o fundo da seção. WebP desktop 1920×1080, 57.432 bytes; mobile 1080×1920, 59.188 bytes. Preload responsivo, ajustes CSS, copy e demais seções mantidos. A compressão WebP e o enquadramento não significam identidade de pixels no arquivo final.

## V4.16 — Hero desktop com enquadramento amplo
Banner original DSC_6989 recomposto a partir da fotografia enviada, retirando somente espaço superior do cenário e preservando o corpo até a extremidade inferior original, com suave transição na borda esquerda inferior. Nenhuma reconstrução do rosto ou da pose. WebP 1920×1080. Desktop com altura proporcional 16:9 e contain ancorado à direita, sem corte vertical adicional; copy limitada à área livre esquerda. Mobile V4.15 mantido. Nenhuma outra seção alterada.

## V4.17 — Enquadramento compacto
Hero desktop desvinculada da proporção 16:9, altura mínima responsiva 570–740px, sem camada de cor sobre o médico. Banner V4.16 preservado; cover ancorado à direita e próximo ao topo, com corte inferior permitido. Em telas largas, largura da camada fotográfica dimensionada pela altura da hero, com transição apenas na borda vazia esquerda. Mobile inalterado. Teste local de enquadramento em 320, 390, 768, 1024, 1440 e 1920px, sem overflow horizontal; teste realizado com prévia local e regras novas, não com deploy final.

## V4.19 — composição da hero aprovada para produção
Desktop 1920×800: fotografia DSC_6989 enviada pelo solicitante recortada proporcionalmente e preservada integralmente na região inserida (comparação de pixels antes da compressão WebP); somente fundo azul à esquerda expandido, com transição limitada à área nova. Mobile 1080×1920 obtido por recorte proporcional da foto original. Sem reconstrução do rosto, máscaras ou sobreposições sobre o especialista. Desktop 560–760px de altura mínima, alinhamento superior direito, copy reduzida à zona livre. Mobile foto e copy em blocos separados. Prévia local derivada da V4 e regras da revisão testada em 320, 390, 768, 1024, 1440 e 1920px sem overflow. WebP 57.796 e 112.980 bytes. Nenhuma outra seção alterada.

## V4.20 — Composição de especialista sentado
Expansão generativa Adobe Firefly aplicada à fotografia DSC_6989 redimensionada, adicionando 2300 px à esquerda e 500 px à direita; corte apenas de 131 px do cenário superior e reamostragem final a 1920×800. A área central original é mantida pelo fluxo de expansão, sem reconstrução intencional do rosto e sem máscaras CSS. JPEG de alta qualidade (~182 KiB). A prévia da fotografia expandida confirma cabeça, mãos, relógio, pernas e cadeira visíveis. Hero desktop compacta, background centralizado e copy limitada a 49% da largura útil. Mobile mantém o asset V4.19 e aumenta o espaço fotográfico para mostrar mais da pose. Copy e demais seções intactas. Validação visual do asset realizada; renderização final da página não certificada neste passo.

## V4.21 — Hero mobile editorial
Referência: triwailer (sites-completos/triwailer/index.html e css/hero-3d.css, commit 9d91757cb61c9ec1c79d03cc996c8a98c594faae). Adaptadas as variáveis independentes de altura da fotografia e reserva superior do conteúdo, sobreposição de copy centralizada e degradê inferior integrado à cor da seção. Sem tracking, parallax, 3D, máscaras laterais ou JS adicional. Foto original mobile V4.19 reutilizada; desktop, copy, CTAs SVG e demais seções preservados. Teste local em prévia derivada com as regras novas nas larguras 320, 390, 768, 1024, 1440, 1920px, sem overflow horizontal; não equivale a auditoria visual do deploy final.

## V4.22 — Foto de benefícios
Substituída a imagem de almoço pela fotografia de três gerações enviada pelo solicitante. WebP original 2000×1333, 260486 bytes, preservado byte a byte, sem IA ou recompressão. Proporção CSS correspondente e lazy loading mantido. Alt descritivo atualizado; copy e demais seções intactas.
