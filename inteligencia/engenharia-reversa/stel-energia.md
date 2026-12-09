# STEL Energia Solar — Engenharia reversa e implementação

- ID: `stel-energia`
- Fonte: [`sites-completos/stel-energia/`](https://github.com/thetx16/sites/tree/ae67e47805ee6c5a848a5f62afd22bd88b7761fa/sites-completos/stel-energia)
- [Prévia](https://sites-five-opal.vercel.app/sites-completos/stel-energia/)
- Commit analisado: `ae67e47805ee6c5a848a5f62afd22bd88b7761fa`
- Árvore da referência: `40758779d0bef7f404cedafefcdffca1da529550`
- Perfil: Imersivo
- Reutilizar para: Campanha comercial cinematográfica, vídeo adaptativo, calculadora tilt, comparador radial e scroll reversível.

Método: leitura estática do entry e arquivos de autoria/trechos de efeitos relevantes. Não implica teste visual, benchmark ou validação de integrações. A copy é decomposta por função e sequência, sem reproduzir textos comerciais integralmente. Exemplos de assets são caminhos de referência, não autorização de uso. Para adaptar, leia somente os seletores/módulos indicados; se a árvore do código mudou, revise o guia da parte afetada. Não execute scripts comerciais de origem durante análise.

## Layout e copy
index.html + style.css; DM Sans/Manrope; midnight #000914, lime #d7fa5a, branco #f8f9f2. .masthead e .shell, #inicio com filme, poster, promessa de economia e condições → #ofertas → #comparativo (custo anual/slider) → #solucoes (tabs residencial, empresarial, rural) → #projetos (obras) → #sobre → #duvidas → #cadastro e rodapé. Copy converte benefício financeiro em simulação e prova, não copiar percentual, prazo, desconto ou números sem comprovação.

## Código ativo e efeitos
- script.js: vídeo autoplay muted loop playsinline preload none; espera poster/headline/CTA pintar, escolhe uma variante até 800px, resume/pausa e micro-parallax sem pin do hero; ribbon com medidas. Arquivos hero-desktop/mobile.webm e .mp4, hero-poster.webp e hero-poster-mobile.webp.
- GSAP/ScrollTrigger/ScrollSmoother locais em vendor/; stel-motion-v10-10.js (ativo) + stel-motion-v10-5.css: proxy com progresso e scrub desktop .22/mobile .12, triggers estáveis, movimento bidirecional; plateau de texto legível, palavras preservam wrapping; glints, ribbons pausadas fora da tela; foco restaura legibilidade.
- stel-secoes-v10-1.js + stel-secoes-v04.css: #bill-range, updateBill, form/máscara telefone, anchors e refresh FAQ. Valores e integração devem ser substituídos.
- stel-solar-v08-1.js/css: .st-solar-module, tabs ARIA, .st-solar-stage, antes/depois com revelação radial sem canvas por frame; carrega par ativo perto da seção, demais por seleção; toggle desktop e fallback compacto.
- stel-calc-3d-v10-10.js/css: .st-calc-tilt-shell e .st-calc, tilt independente do transform de scroll, reset por pointer/scroll/visibilidade; efeito de perspectiva CSS, não engine 3D.
- stel-effects-v10-7.js + stel-effects-v10-4.css: dígitos com Web Animations 420ms e spotlights limitados à visibilidade; stel-aviso-v10-6.js + stel-aviso-v10-7.css: barra de aviso reversível com deadband. stel-slider-v09-1.css, stel-faq-v09-7.css e stel-mobile-v10-9.css completam a cascata. Não importar versões históricas v06/v07/v08/v09 não referenciadas pelo entry.

## Implementar
Usar pôster prioritário, vídeo horizontal e vertical da mesma narrativa, pares antes/depois perfeitamente alinhados para cada perfil, fotos reais de obra. Extrair módulo alvo preservando wrappers/proxy; se for apenas CTA, consultar componente stel-energia-pill. Validar formato e autoplay bloqueado, mobile nativo, slider e tabs por teclado, reduced-motion, contraste, reflow do FAQ. Não enviar leads ou copiar credenciais, condições, rastreadores.

## Checklist antes de entrega
- Conferir conteúdo e dados do cliente, direitos de assets, destinos de CTA e licenças.
- Abrir apenas arquivos de implementação relevantes, adaptar tokens/seletores, evitar bibliotecas duplicadas.
- Conferir desktop/mobile, altura curta, teclado, reduced-motion, fallback sem JS e console quando aplicável; não declarar teste não realizado.
- Registrar IDs e caminhos usados no projeto de destino e, após entrega efetiva, no registro de inteligência.

## Mapa de decomposição visual e produção de assets — V2

Quantidade = slots/masters da referência, não necessariamente novas gerações. Dimensões são declaradas no HTML, não medidas binárias; w indica largura de variante. Sugestões de novos recortes não são medidas originais. Inventário não confirma carregamento em navegador. Arquivos com mesmo master devem ser derivados, não gerados novamente.

| Seção/slot | Quantidade/tipo | Origem e dimensões declaradas | Direção de produção desktop/mobile |
|---|---|---|---|
| #inicio | 2 filmes × 2 codecs + 2 posters | hero-desktop/mobile.webm e .mp4; hero-poster 1920×1080 e hero-poster-mobile ≤800px | Filme horizontal e vertical reenquadrado (9:16 sugerido se hero full-screen), poster do quadro inicial. Duração/resolução a medir/definir. |
| Ofertas/calculadora | Dados e ícones | HTML/CSS/range | Tilt não exige imagem. |
| #solucoes | 3 pares (6 fotos) | residencial/empresarial/rural sem/com solar 1440×750; variantes noite existentes opcionais | Mesmo cenário e perspectiva em cada par. |
| #projetos | 3 fotos | obra-commercial/rural/gotardo 1440×1080 + 768w | Obras reais 4:3. |
| #sobre | 2 fotos | estrutura 900×1200 + 480w; obra-hero 1550×1163 + 640/1024w | Uma vertical, uma horizontal. |
| FAQ/cadastro/rodapé | Marca e dados | logo 196×240 | Sem foto obrigatória adicional. |

### Aplicação guiada
Cruzar somente as seções escolhidas com material já entregue. Solicitar primeiro identidade, dados comerciais e fotos reais/autorizadas. Gerar ilustração apenas se apropriado; aprovar master antes de derivar camadas, pares, mobile, thumbs e posters. Definir área livre de texto, enquadramento, alpha, formatos, peso e fallback. Registrar no ASSETS.md do projeto: slot, prioridade, quantidade, dimensões desktop/mobile, formato/alpha, ação solicitar/gerar/derivar/reutilizar/CSS, status, dependência e fallback. Validar dimensões reais, existência, direitos, decode e alinhamento antes de entregar; não marcar produzido sem arquivo.
