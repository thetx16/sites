set -eu
mkdir -p portfolio
for d in serena-estetica renascenca-wifi buffet-confete pousada-serra-clara; do
  mkdir -p "portfolio/$d"
  cp "$d/index.html" "portfolio/$d/"
  for item in assets images img css js favicon.svg robots.txt; do
    if [ -e "$d/$item" ]; then cp -R "$d/$item" "portfolio/$d/"; fi
  done
done
