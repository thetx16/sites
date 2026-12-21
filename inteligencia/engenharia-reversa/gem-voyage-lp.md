# GEM Voyage — landing page comercial

- Fonte: `landing-page/gem-voyage/` (árvore `349ae61d6c95348cc98259405b9b8f21c2f3ca28`, commit `7c78e7af51e083992f2681b3c5a2b0899f67b1c6`).
- Referência: `stel-energia` (árvore 40758779d0bef7f404cedafefcdffca1da529550), guia [Stel Energia](stel-energia.md). Identidade e mídia: [GEM Voyage](gem-voyage.md).
- Objetivo: pré-qualificar interessados em pacote, passagens e hospedagem, sem alterar a versão institucional.

## Modelagem de estrutura e funções

| Referência | Adaptação | Efeitos |
|---|---|---|
| Menu pill / hero em vídeo | Menu glass e hero panorâmica WebP com CTA + filtro rápido | Scroll nativo, ajuste do menu, picture responsivo |
| Faixas cruzadas | Faixas de modalidades de viagem | CSS marquee, pausa para reduced motion |
| Cards comerciais | Pacote, aéreo, hospedagem | Holofote/tilt apenas ponteiro fino; CTA pré-preenche modalidade |
| Calculadora | Planejador de orçamento e número de adultos | Range, resumo estimativo, pré-preenchimento formulário |
| Comparador | Tabs de perfis e destinos | Troca acessível e imagem responsiva sob demanda |
| Provas / bento | Benefícios verificáveis, processo de atendimento | Grid adaptativo; sem depoimentos ou estatísticas fictícias |
| Sobre e FAQ | Identidade, objeções e orientação da jornada | FAQ nativo, reveal leve |
| Captação | Formulário qualificado em três passos | Validação, dados locais, resumo e e-mail |

## Ativos e performance

`landing-page/gem-voyage/ASSETS.md` mapeia todos os slots. Hero desktop/mobile em WebP, preload condicional, marca SVG, imagens 400/640/originais com srcset e lazy; imagem final WebP. Sem vídeo, sem frameworks ou GSAP, menu e animações nativas com reduced motion. Escopo de cache CDN específico.

## Conversão e limitações

Filtros: serviço, região/destino, cidade de partida, período, número de adultos/crianças, orçamento, nome, telefone e aceite. O planejador expressa disponibilidade de orçamento, não preço de pacote. O formulário não coleta dados em servidor, prepara e-mail e permite copiar resumo. Antes de campanha real: validar política, contato e webhook/CRM, monitorar métricas e medir conversão. Não indexar a prévia. Não há comprovação de ganho de conversão sem medição.

## V2 — identidade em superfícies escuras
Os 23 paths e viewBox da logo aprovada permanecem idênticos. Variantes claras com branco, azul-céu e laranja original nas áreas escuras, sem retângulos brancos de apoio; menu claro mantém marca original. Light Trace copia o mapa anatômico efetivo do site institucional: arcos, diamante, avião/rastros, letras e Turismo, traçado e cauda reais por path, duração aproximada de 2,7 s incluindo saída, skip/Escape/reduced-motion/watchdog e armazenamento de sessão específico da LP. Replay `?intro=1`. Sem alterar a versão institucional.

## V3 — vídeo na hero
MP4 H.264 desktop 1280×720 (~1,09 MB) e mobile 540×540 (~327 kB), 10 segundos, áudio removido. Poster WebP do frame inicial, preload adaptativo e fallback. Revelação desfocada de 1,05 s com leve escala, após a abertura de marca. Autoplay silencioso/inline/loop apenas na hero visível; pausa fora da viewport, guia oculta, fallback para reduced motion/Save-Data/2G. Arquivos institucionais não alterados.