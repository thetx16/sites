# QCloud — site institucional

Versão principal aprovada para sincronização. Site estático com 18 páginas e 65 arquivos de runtime, incluindo assets locais. URL preferencial: `/sites-completos/qcloud/`. O alias histórico `/qcloud/` utiliza os mesmos arquivos.

Os arquivos de contexto, identidade e copy ficam no repositório; o build publica apenas o runtime.

A hero usa o vídeo fornecido em versões H.264 desktop e mobile, sem faixa de áudio. Os arquivos `assets/hero-*.b64.*` armazenam os binários em partes de texto; `build.sh` recompõe os MP4 e o poster WebP na saída publicada. O GSAP local é compartilhado entre as páginas para as microinterações.
