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
Hero fotográfica com cantos arredondados e gradiente responsivo, faixa de qualificações, cards de serviços em grid, CTA direto, fotos institucionais WebP. Paleta azul-marinho, azul, branco e grafite; Sora; CSS inline; JS apenas ano do rodapé. Sem GSAP, sem formulário. Não reutilizar logo, fotos, dados comerciais ou links de contato em outro negócio. Dimensões binárias e performance não medidas neste import.
