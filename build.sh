set -eu
mkdir -p portfolio
src=sites-completos
for d in serena-estetica renascenca-wifi buffet-confete pousada-serra-clara yellow-box triwailer; do
  mkdir -p "portfolio/$d"
  cp "$src/$d/index.html" "portfolio/$d/"
  for item in assets images img css js favicon.svg robots.txt logo-restaurada.svg; do
    if [ -e "$src/$d/$item" ]; then cp -R "$src/$d/$item" "portfolio/$d/"; fi
  done
done

mkdir -p portfolio/triwailer/obrigado
cp -R "$src/triwailer/obrigado/." portfolio/triwailer/obrigado/
mkdir -p portfolio/triwailer/privacidade
cp -R "$src/triwailer/privacidade/." portfolio/triwailer/privacidade/

(cd "$src/arquitetura-moura" && npm ci --ignore-scripts --no-audit --no-fund && BASE_PATH=/arquitetura-moura/ npm run build)
node "$src/triwailer/optimize-images.cjs"
mkdir -p portfolio/arquitetura-moura
cp -R "$src/arquitetura-moura/dist/." portfolio/arquitetura-moura/

# Import self-contained static portfolio projects (without publishing documentation or configs).
for d in new-moblly new-moblly-3d stel-energia fastnet; do
  mkdir -p "portfolio/$d"
  cp -R "$src/$d/." "portfolio/$d/"
  rm -f "portfolio/$d/vercel.json" "portfolio/$d/README-referencia.md"
done

# Publish the organized URLs from the same finished output as the legacy URLs.
# No duplicate source files are kept in Git. Keep this after image optimization.
mkdir -p portfolio/sites-completos
for d in portfolio/*/; do
  name=${d%/}
  name=${name##*/}
  [ "$name" = sites-completos ] && continue
  [ -f "$d/index.html" ] || continue
  mkdir -p "portfolio/sites-completos/$name"
  cp -R "$d/." "portfolio/sites-completos/$name/"
  node -e 'const fs=require("node:fs"); if(!fs.readFileSync(process.argv[1]).equals(fs.readFileSync(process.argv[2]))) process.exit(1)' "$d/index.html" "portfolio/sites-completos/$name/index.html"
done

# Publish independent button demos after legacy site copies.
mkdir -p portfolio/componentes/botoes
cp componentes/botoes/index.html portfolio/componentes/botoes/
for d in componentes/botoes/*/; do
  [ -f "$d/index.html" ] || continue
  name=${d%/}; name=${name##*/}
  mkdir -p "portfolio/componentes/botoes/$name"
  cp "$d/index.html" "$d/button.css" "portfolio/componentes/botoes/$name/"
done

# Visual catalog at root, generated from the same reference manifest.
cp biblioteca/index.html portfolio/index.html
cp biblioteca/biblioteca.css biblioteca/biblioteca.js biblioteca/logo-tf.svg portfolio/
# Publish the standalone spotlight reference.
mkdir -p portfolio/efeitos/hover/cards-holofote
cp efeitos/hover/cards-holofote/index.html efeitos/hover/cards-holofote/spotlight.css efeitos/hover/cards-holofote/spotlight.js portfolio/efeitos/hover/cards-holofote/
mkdir -p portfolio/miniaturas
cp "sites-completos/arquitetura-moura/src/assets/img/fachada-800.webp" "portfolio/miniaturas/arquitetura-moura.webp"
cp "sites-completos/buffet-confete/img/hero-800.webp" "portfolio/miniaturas/buffet-confete.webp"
cp "sites-completos/pousada-serra-clara/img/serra-800.webp" "portfolio/miniaturas/pousada-serra-clara.webp"
cp "sites-completos/renascenca-wifi/assets/leonardo-capa-800-CPSycEU5.webp" "portfolio/miniaturas/renascenca-wifi.webp"
cp "sites-completos/serena-estetica/images/serena/clara-640.webp" "portfolio/miniaturas/serena-estetica.webp"
cp "sites-completos/triwailer/assets/hero.webp" "portfolio/miniaturas/triwailer.webp"
cp "sites-completos/yellow-box/logo-restaurada.svg" "portfolio/miniaturas/yellow-box.svg"
cp "sites-completos/new-moblly/assets/models-v30/canelado.webp" "portfolio/miniaturas/new-moblly.webp"
cp "sites-completos/new-moblly/assets/models-v30/horizontal.webp" "portfolio/miniaturas/new-moblly-3d.webp"
cp "sites-completos/stel-energia/assets/obra-hero-640-d9cc707578.webp" "portfolio/miniaturas/stel-energia.webp"
cp "sites-completos/fastnet/assets/fastnet-hero.webp" "portfolio/miniaturas/fastnet.webp"
mkdir -p portfolio/efeitos/fundos/grade-holofote
cp efeitos/fundos/grade-holofote/index.html efeitos/fundos/grade-holofote/grade.css efeitos/fundos/grade-holofote/grade.js portfolio/efeitos/fundos/grade-holofote/
node biblioteca/update-dates.cjs
