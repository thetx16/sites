# Gigante Hidrotec — mapa de implementação V2

Origem: revisão de 31/08/2026, commit `a84df361198eb98b693b9bfc2a57fceaac6066c3`. Árvore importada: `180b2c016a7bb91388ba350e7e31a3b9434a4a46`. Perfil estrutural, conversão local por contato direto. Inspeção estática, não teste de navegador.

| Seção | Estrutura e função | Assets / comportamento |
|---|---|---|
| Cabeçalho | Marca, navegação por âncoras e CTA | logo-topo-gigante-hidrotec.webp; navegação responsiva |
| Hero | Headline curta, subheadline, CTA; fundo fotográfico com gradiente | hero-gigante-hidrotec.webp desktop; hero-mobile.webp mobile; composição adaptativa |
| Qualificações | Faixa de benefícios com ícones | SVG inline |
| Serviços | Seis cards; ícones, títulos, descrição e contato específico | SVG inline; grid responsivo |
| Sobre | Apresentação local e fotos | carro-gigante.webp, equipe-gigante.webp, equipamentos-gigante.webp; lazy loading |
| Processo | Três etapas do contato ao atendimento | Cards HTML/CSS |
| CTA / rodapé | Contato direto e dados comerciais | logo-branca.webp; whatsapp.svg flutuante |

## Padrões reutilizáveis
Hero fotográfica com cantos arredondados e gradiente responsivo, faixa de qualificações, cards de serviços em grid, CTA direto, fotos institucionais WebP. Paleta azul-marinho, azul, branco e grafite; Sora; CSS inline; sem formulário. Não reutilizar logo, fotos, dados comerciais ou links de contato em outro negócio.

## V4 — revisão de motion e performance
Código: `sites-completos/gigante-hidrotec/index.html`, bloco `gh-motion-v4` e IIFE final. Árvore `b0f0a4a35763abe3a86dfd9e20e2f9d76b5ae2d0`; commit `f4309e5aba866e7e507fb782cb74cb892c0e8a33`.
- GSAP 3.13.0 + ScrollTrigger: entradas leves e únicas abaixo da dobra; conteúdo inicial visível sem JS. Dependências CDN após load/idle, fallback estático. Lenis 1.3.11: suavização de roda em desktop, integrado ao ticker GSAP; toque nativo e reduced-motion. Âncoras respeitam altura do header e navegação de teclado.
- Hero: picture responsivo e preload por media, fetchpriority high, dimensões intrínsecas. QuickTo suaviza translação pequena da foto somente com ponteiro fino. Sem recorte de personagem, sem alterar assets. Referência conceitual `triwailer` (tracking e motion progressivo), sem copiar seu código nem stack de camadas.
- Cards: iluminação radial azul localizada por coordenadas do ponteiro, adaptada de `cards-holofote` sem ticker ambiente contínuo; requestAnimationFrame por movimento; foco e alternativa touch. SVG de seta oficial da biblioteca.
- Mobile: ajustes de altura e padding, grid de serviços e passos, WhatsApp reduzido e safe area, menu com aria-expanded, fechamento ao navegar e Escape. Carrossel com pausa, visibilidade e reduced-motion; imagens tardias com lazy/async.
- Assets medidos no Git: hero desktop 1915×821 (~142 KiB), mobile 737×1217 (~96 KiB), fotos institucionais 1200×900 (~211/176/160 KiB), logo 909×308 (~10 KiB). Nenhum asset substituído. As dimensões foram lidas do cabeçalho WebP; tamanhos aproximados.
- Validação estática: 11 URLs WhatsApp preservadas exatamente, IDs de âncoras presentes, picture e controles presentes. Sem inspeção visual ou medição PSI; CDN e comportamento real requerem teste em navegador.

## V5 — estabilidade no carregamento
Commit `eb548943009f5886359c4cdeb880d180a45a72b6`; árvore `bee49b4489a435b972f594f398280c9d1fe23140`. A escala de segurança para tracking desktop é definida no CSS desde a primeira pintura, sem ativação tardia. Removidos estados iniciais de opacidade/translação dos blocos; ScrollTrigger mantém apenas acentos decorativos discretos sem alterar layout. Fonte Sora com `display=optional` (fallback sem troca tardia); hero com decoding auto e preload preservado. Lenis preserva a posição de scroll ao iniciar. Carrossel inicia somente após decode das fotografias, permanece estático se houver falha. Validação estática; teste visual ainda pendente.

### Ajuste V5 — carrossel sem botão
Removido controle visual de pausa e respectivos handlers. Mantidos autoplay após decode, pausa fora da viewport, em aba oculta, no hover e movimento reduzido. Commit `942e2c2fe209c710f4061dfe3f7bf21317ab53c1`.
