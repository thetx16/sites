# Biblioteca — carregamento de prévias

- LCP: catálogo ativo compacto incorporado no HTML durante build, preload de até quatro capturas, prioridade alta das duas primeiras; demais imagens fora da dobra lazy.
- CLS: proporção 16:9 fixa e dimensões 720×405. Imagem permanece sobre iframe até o conteúdo pronto, com fade de 200 ms.
- INP: inicialização de iframes somente após primeiras imagens pintadas, somente visíveis, 1/3 carregamentos simultâneos e 4/8 contextos conforme recursos; quadros fora da área ou filtrados liberados e restaurados para captura. Sem reconstruir frames visíveis. Scroll tem debounce curto.
- Cache de WebP versionado pelo hash de conteúdo. Fontes externas não bloqueiam renderização inicial. Build verifica sintaxe JS.
- A rotina de capturas reais foi ajustada para aguardar animações e tentar novamente imagens quase vazias. Referências recém-criadas podem não ter captura até execução do workflow.
- Não há pontuação Lighthouse medida nesta revisão; métricas precisam ser verificadas após a publicação.
