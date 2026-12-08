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
