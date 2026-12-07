set -eu
mkdir -p portfolio
for d in serena-estetica renascenca-wifi buffet-confete pousada-serra-clara yellow-box triwailer; do
  mkdir -p "portfolio/$d"
  cp "$d/index.html" "portfolio/$d/"
  for item in assets images img css js favicon.svg robots.txt; do
    if [ -e "$d/$item" ]; then cp -R "$d/$item" "portfolio/$d/"; fi
  done
done

# Include the Trier Wailer thank-you page and its relative assets.
mkdir -p portfolio/triwailer/obrigado
cp -R triwailer/obrigado/. portfolio/triwailer/obrigado/
mkdir -p portfolio/triwailer/privacidade
cp -R triwailer/privacidade/. portfolio/triwailer/privacidade/

(cd arquitetura-moura && npm ci --ignore-scripts --no-audit --no-fund && BASE_PATH=/arquitetura-moura/ npm run build)
node triwailer/optimize-images.cjs
mkdir -p portfolio/arquitetura-moura
cp -R arquitetura-moura/dist/. portfolio/arquitetura-moura/
