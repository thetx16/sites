# GEM Voyage — landing page comercial

- Fonte: `landing-page/gem-voyage/` (árvore `b35a0da34be27097f4c35f8a01cd2dd0d93493b7`, commit `ae64e118bfc049ea2194fd428a3115715a48b8bd`).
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
