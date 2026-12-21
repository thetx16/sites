# GEM Voyage — V01 demonstrativa

Referências de planejamento: pousada-serra-clara (mapa de hospitalidade) e romano (hero panorâmica, FAQ e formulário). Implementação original, sem cópia de template restrito. Copy V01 com dez serviços e quatro categorias de viagem. HTML/CSS/JS nativos; CTA pill, header sticky, reveal com IntersectionObserver, reduced-motion, grid responsivo e formulário de três etapas. Formulário local prepara mailto sob ação explícita, sem webhook nem coleta; noindex. WhatsApp e política definitiva pendentes. Logo aprovado derivado 320x164 WebP e hero gerado derivado 480x270 WebP, comprimidos para a prévia devido à limitação de transferência. Versão mobile por enquadramento CSS; imagens de destinos são ilustrações CSS provisórias. Fotos reais, masters HD e validação comercial pendentes. Nenhum teste real de envio.

## V01.1 — correção do banner
Hero original gerado: `assets/hero-hd.png`, 1672×941 px, 2.240.110 bytes, SHA Git b4088f50945bc7e4166662d255e88761fa36094c, idêntico ao master. Substitui o derivado 480×270 no desktop, no mobile, no CTA final e no OG. Preload no HTML. Mantidos layout e recorte responsivo existentes. PNG original sem recompressão; otimização WebP HD poderá ser realizada posteriormente. Logo e demais pendências permanecem inalterados.

## Otimização de desempenho — 21/12/2026
- Master PNG preservado no repositório, sem requisição na página. Hero WebP desktop 1672×941 (158.476 bytes) e mobile 960×540 (63.592 bytes), com preload condicionado à largura e enquadramento CSS original. OG usa WebP desktop.
- Cards ilustrativos com srcset 400w/640w/960w, sizes conforme grid, dimensões originais, lazy loading e decoding assíncrono; banner final já otimizado e mantido. Logo preservado.
- Menos pesos Poppins externos, script deferido, cache de assets dedicado às duas rotas públicas e animação reveal desativada até 740 px para poupar processamento em celulares.
- Design, textos, fluxo do formulário, noindex e URLs preservados. Medidas são de arquivos (não pontuação oficial do PageSpeed).