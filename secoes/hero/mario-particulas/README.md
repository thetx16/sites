# Mario em partículas

[Ver a página](https://sites-five-opal.vercel.app/secoes/hero/mario-particulas/) · [Perfil e validação](../../../inteligencia/engenharia-reversa/mario-particulas.md) · [Assets](ASSETS.md)

Estudo interativo independente a partir do WebP frontal fornecido para este projeto. As cores vêm da imagem. A profundidade, o verso e as regiões ocultas são estimados para giros parciais da cabeça. O corpo permanece parado. A ilustração e o personagem pertencem aos respectivos titulares. Estudo não oficial, sem concessão de licença sobre a arte.

## Uso

Servir por HTTP(S) com a marca da biblioteca em /logo-tf.svg. O build da raiz copia apenas os arquivos de execução. Mova o ponteiro ou deslize sobre a página. O teclado permite orientar a cabeça pelas setas e centralizar com Esc. Desligar o acompanhamento preserva a luz. Remontar usa a mesma nuvem. Com movimento reduzido, a montagem é instantânea. Na ausência de WebGL, a imagem recortada fica visível.

## Referências e dependências

- TFBuilder 9.1, [stitch-particulas](../stitch-particulas/), HTML 47c17041c8d199be400950eba0ab4913b9b57067. Referência de comportamento e fechamento, sem reutilizar a arte.
- [Módulos avatar-frontal](../../../skills/tf-web-builder/templates/avatar-frontal/) do acervo em 056c2cc6acae673907c501d435823fdc7549d37e. Adaptações locais em js/avatar.mjs e js/nuvem.mjs.
- WebGL 1, GLSL, Canvas 2D, SVG e módulos ES nativos. Sem CDN, vídeo, fontes remotas ou modelo externo.
