set -eu
mkdir -p portfolio
for d in serena-estetica renascenca-wifi buffet-confete pousada-serra-clara yellow-box; do
  mkdir -p "portfolio/$d"
  cp "$d/index.html" "portfolio/$d/"
  for item in assets images img css js favicon.svg robots.txt; do
    if [ -e "$d/$item" ]; then cp -R "$d/$item" "portfolio/$d/"; fi
  done
done

(cd arquitetura-moura && npm ci --ignore-scripts --no-audit --no-fund && BASE_PATH=/arquitetura-moura/ npm run build)
mkdir -p portfolio/arquitetura-moura
cp -R arquitetura-moura/dist/. portfolio/arquitetura-moura/
