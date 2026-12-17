# GEM Voyage — V01 demonstrativa

- ID: gem-voyage
- Árvore: 276e9f40423674eb4c573f309b192646d1f836bf
- Commit do código: 481d1e0a015c48d14cda297c31ee3ac0c34fbd34
- Prévia: /sites-completos/gem-voyage/
- Implementação própria, HTML/CSS/JS; planejamento consultou guias Serra Clara e Romano, sem copiar código de templates restritos.

## Layout e efeitos
Header sticky, hero fotográfica panorâmica com gradiente, barra de confiança sobreposta, benefícios, dez cards de serviços, quatro cards de experiências, três passos, sobre, formulário demonstrativo de três etapas, FAQ nativo, CTA final e rodapé. CTA pill com disco de seta, hover, reveal por IntersectionObserver com fallback e reduced-motion. Mobile 20 px lateral, menu recolhível, grids adaptativos. Formulário não envia dados automaticamente; prepara e-mail após validação, WhatsApp pendente.

## Mapa de assets V2
| Slot | Arquivo | Medida real | Variante |
|---|---|---|---|
| Marca | assets/logo.webp | 320×164 | Derivado do logotipo aprovado, WebP |
| Hero | assets/hero-hd.png | 1672×941 | Hero aprovada, mantida; sem troca de recorte |
| Favicon | assets/favicon.svg | 64×64 viewBox | SVG |
| Serviços | SVG inline | 24×24 viewBox | Ícones escaláveis |
| Brasil | assets/gem-01-brasil-rio.webp | 960×744 | Pão de Açúcar e Enseada de Botafogo; [foto de Robertobra, domínio público](https://commons.wikimedia.org/wiki/File:Botafogo_Rio_de_Janeiro.JPG); recorte e ajuste de cor |
| Internacional | assets/gem-02-internacional.webp | 960×744 | Paris, imagem ilustrativa, carga sob demanda |
| Viagens em família | assets/gem-03-familia.webp | 960×744 | Passeio em família, imagem ilustrativa, carga sob demanda |
| Viagens a negócios | assets/gem-04-negocios.webp | 960×744 | Terminal e viajante, imagem ilustrativa, carga sob demanda |
| CTA final | assets/gem-05-banner-final.webp | 1920×640 | Asa ao amanhecer, fundo exclusivo e recorte responsivo |

Os quatro cards preservam os textos e links originais. O degradê garante contraste na parte inferior dos cards e no centro do banner. As cinco imagens são decorativas e carregadas sob demanda.

## Limites
Análise estática; não representa teste de navegador, confirmação de contato, PageSpeed ou envio real. Noindex, política demonstrativa. Aprovação final pendente.
