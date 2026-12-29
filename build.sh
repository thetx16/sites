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
for d in new-moblly new-moblly-3d new-moblly-playbook stel-energia fastnet; do
  mkdir -p "portfolio/$d"
  cp -R "$src/$d/." "portfolio/$d/"
  rm -f "portfolio/$d/vercel.json" "portfolio/$d/README-referencia.md"
done

# Publish Vértice Motors without project documentation or standalone config.
mkdir -p portfolio/vertice-motors
cp "$src/vertice-motors/index.html" portfolio/vertice-motors/
for item in assets css js; do cp -R "$src/vertice-motors/$item" portfolio/vertice-motors/; done

# Remove retired original OUZE output, including stale local build artifacts.
rm -rf portfolio/ouze portfolio/sites-completos/ouze

# Publish OUZE-2 independently (V8 runtime, preserving the independent version).
mkdir -p portfolio/ouze-2
cp "$src/ouze-2/index.html" portfolio/ouze-2/
for item in assets css js; do cp -R "$src/ouze-2/$item" portfolio/ouze-2/; done

# Publish Helena Duarte V2 (runtime only).
mkdir -p portfolio/helena-duarte
cp "$src/helena-duarte/index.html" "portfolio/helena-duarte/"
for item in assets css js; do cp -R "$src/helena-duarte/$item" "portfolio/helena-duarte/"; done

# Publish C'Alma V1 (runtime only).
mkdir -p portfolio/calma-chocolates
cp "$src/calma-chocolates/index.html" "portfolio/calma-chocolates/"
mkdir -p portfolio/calma-chocolates/ab
cp "$src/calma-chocolates/ab/index.html" "portfolio/calma-chocolates/ab/"
for item in assets css js; do cp -R "$src/calma-chocolates/$item" "portfolio/calma-chocolates/"; done

# Publish Creatine Interactive (runtime only).
mkdir -p portfolio/creatine-interactive
cp "$src/creatine-interactive/index.html" portfolio/creatine-interactive/
cp -R "$src/creatine-interactive/assets" portfolio/creatine-interactive/

# Publish Romano V3 demonstrativa (runtime only).
mkdir -p portfolio/romano
cp "$src/romano/index.html" portfolio/romano/
for item in assets css js obrigado privacidade; do cp -R "$src/romano/$item" portfolio/romano/; done

# Publish GEM Voyage V01 (runtime only).
mkdir -p portfolio/gem-voyage
for file in index.html style.css script.js; do cp "$src/gem-voyage/$file" portfolio/gem-voyage/; done
cp -R "$src/gem-voyage/assets" portfolio/gem-voyage/

# Publish the single QCloud institutional site and its runtime assets.
rm -rf portfolio/qcloud portfolio/sites-completos/qcloud
mkdir -p portfolio/qcloud
cp "$src/qcloud/index.html" "$src/qcloud/404.html" portfolio/qcloud/
for d in "$src/qcloud"/*/; do
  name=${d%/}; name=${name##*/}
  case "$name" in copies) continue;; esac
  cp -R "$d" "portfolio/qcloud/$name"
done
# Reconstitute the binary hero media from the text-only repository transport.
qcloud_assets="sites-completos/qcloud/assets"
for media in hero-qcloud.mp4 hero-qcloud-mobile.mp4 hero-video-poster.webp; do
  out="portfolio/qcloud/assets/$media"
  parts=""
  for part in $(ls "$qcloud_assets"/$media.b64.* 2>/dev/null | sort -V); do
    parts="$parts $part"
  done
  if [ -n "$parts" ]; then
    cat $parts | tr -d '\r\n' | base64 -d > "$out"
  fi
done

# Publish Gigante Hidrotec (runtime only).
mkdir -p portfolio/gigante-hidrotec
cp "$src/gigante-hidrotec/index.html" portfolio/gigante-hidrotec/
cp -R "$src/gigante-hidrotec/assets" portfolio/gigante-hidrotec/

# Publish Ritmo — personal training dashboard (runtime only).
mkdir -p portfolio/ritmo-meu-treino
for file in index.html style.css app.js; do cp "$src/ritmo-meu-treino/$file" portfolio/ritmo-meu-treino/; done
node --check "$src/ritmo-meu-treino/app.js"
mkdir -p portfolio/ritmo-meu-treino/assets
for file in day1 day2 day3 day4; do
  base64 -d "$src/ritmo-meu-treino/assets/$file.webp.b64" > "portfolio/ritmo-meu-treino/assets/$file.webp"
done

# Publish TF CRM V02 (demonstration runtime only).
mkdir -p portfolio/tf-crm
cp "$src/tf-crm/index.html" "$src/tf-crm/app.js" portfolio/tf-crm/

# Publish Essência — standalone questionnaire; runtime only.
mkdir -p portfolio/essencia-arquetipos
for file in index.html style.css script.js orb-3d.js; do
  cp "$src/essencia-arquetipos/$file" "portfolio/essencia-arquetipos/$file"
done

# Pedido de Namoro — runtime only.
mkdir -p portfolio/pedido-namoro
for f in index.html styles.css script.js; do cp "$src/pedido-namoro/$f" portfolio/pedido-namoro/; done

# Publish Ateliê Lume demo (runtime only); the loop below also creates its organized URL.
mkdir -p portfolio/atelier-lume
cp sites-completos/atelier-lume/index.html sites-completos/atelier-lume/styles.css sites-completos/atelier-lume/app.js portfolio/atelier-lume/
cp -R sites-completos/atelier-lume/assets portfolio/atelier-lume/

# Publish the organized URLs from the same finished output as the legacy URLs.
# No duplicate source files are kept in Git. Keep this after image optimization.
# Forno Vivo — authorized reference, credits preserved.
mkdir -p portfolio/forno-vivo
cp "$src/forno-vivo/index.html" "$src/forno-vivo/robots.txt" "$src/forno-vivo/CREDITOS.txt" "$src/forno-vivo/LICENCA.txt" portfolio/forno-vivo/
for item in css js img; do cp -R "$src/forno-vivo/$item" portfolio/forno-vivo/; done

# BlackTech AI — complete site
mkdir -p portfolio/black-tech
cp "$src/black-tech/index.html" portfolio/black-tech/
cp -R "$src/black-tech/assets" portfolio/black-tech/

# Flutuantes Glass — standalone benefits section
mkdir -p portfolio/secoes/beneficios/flutuantes-glass
cp secoes/beneficios/flutuantes-glass/index.html portfolio/secoes/beneficios/flutuantes-glass/
cp -R secoes/beneficios/flutuantes-glass/assets portfolio/secoes/beneficios/flutuantes-glass/

mkdir -p portfolio/sites-completos
for d in portfolio/*/; do
  name=${d%/}
  name=${name##*/}
  case "$name" in sites-completos|portfolio) continue;; esac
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
# Restore the captured LP02 poster from the text-only repository transport.
if [ ! -f biblioteca/miniaturas/thais-franchesca-lp02.webp ]; then
  node -e 'const fs=require("node:fs");const source=fs.readFileSync(process.argv[1],"utf8").replace(/\s/g,"");if(source.length%4||!/^[A-Za-z0-9+/]*={0,2}$/.test(source))throw new Error("Invalid base64 thumbnail source");fs.writeFileSync(process.argv[2],Buffer.from(source,"base64"));' biblioteca/miniaturas/thais-franchesca-lp02.webp.b64 biblioteca/miniaturas/thais-franchesca-lp02.webp
fi
mkdir -p portfolio/miniaturas
cp biblioteca/miniaturas/*.webp portfolio/miniaturas/
mkdir -p portfolio/efeitos/fundos/grade-holofote
cp efeitos/fundos/grade-holofote/index.html efeitos/fundos/grade-holofote/grade.css efeitos/fundos/grade-holofote/grade.js portfolio/efeitos/fundos/grade-holofote/
# Publish Sintonia particle hero, preserving all runtime assets.
mkdir -p portfolio/secoes/hero/avatar-particulas
cp "secoes/hero/avatar-particulas/index.html" "portfolio/secoes/hero/avatar-particulas/"
cp -R "secoes/hero/avatar-particulas/assets" "portfolio/secoes/hero/avatar-particulas/"

# Publish BALY particle pilot V2 (runtime, GLB and fallback).
mkdir -p portfolio/efeitos/efeitos-3d/baly-3d-particulas
for file in index.html particle-viewer.js sample-glb.js baly-prototipo.glb preview-frente.webp; do cp "efeitos/efeitos-3d/baly-3d-particulas/$file" "portfolio/efeitos/efeitos-3d/baly-3d-particulas/"; done

# Publish independent particle avatar (self-contained runtime).
mkdir -p portfolio/secoes/hero/stitch-particulas
cp secoes/hero/stitch-particulas/index.html portfolio/secoes/hero/stitch-particulas/

# Mario — independent TFBuilder frontal avatar. Ship only runtime files.
mario_src="secoes/hero/mario-particulas"
mkdir -p "portfolio/$mario_src"
cp "$mario_src/index.html" "$mario_src/style.css" "portfolio/$mario_src/"
cp -R "$mario_src/assets" "$mario_src/js" "portfolio/$mario_src/"

# Publish independent ZIKI particle playground.
mkdir -p portfolio/secoes/hero/ziki-particle-lab
cp secoes/hero/ziki-particle-lab/index.html portfolio/secoes/hero/ziki-particle-lab/
cp secoes/hero/ziki-particle-lab/index-v3.html portfolio/secoes/hero/ziki-particle-lab/
mkdir -p portfolio/secoes/hero/ziki-particle-lab/assets
for file in ZIKI-V5-Solido.glb ZIKI-V5-Preview.jpg ZIKI-V5-Auditoria.json; do cp "secoes/hero/ziki-particle-lab/assets/$file" "portfolio/secoes/hero/ziki-particle-lab/assets/"; done

# Neural Form V4 — precomputed points and runtime assets only.
brain_src="efeitos/efeitos-3d/cerebro-3d-particulas"
mkdir -p "portfolio/$brain_src"
for file in app.js cerebro.webp cortex.bin frente.webp index.html lateral.webp posterior.webp renderer.js style.css superior.webp; do
  cp "$brain_src/$file" "portfolio/$brain_src/$file"
done

# Publish only the curated active logo openings.
for dir in efeitos/animacoes-de-logos/logo-light-trace efeitos/animacoes-de-logos/logo-particulas efeitos/animacoes-de-logos/logo-tf-motion-lab; do
  mkdir -p "portfolio/$dir"
  cp "$dir/index.html" "portfolio/$dir/"
done

# Shared anatomy-aware logo motion runtime; preserve individual paths.
for file in motion.js motion.css logo-model.json; do
  cp "efeitos/animacoes-de-logos/logo-tf-motion-lab/$file" "portfolio/efeitos/animacoes-de-logos/logo-tf-motion-lab/$file"
done

node --check biblioteca/biblioteca.js
node --check biblioteca/update-dates.cjs
node biblioteca/update-dates.cjs

# Preview standalone campaign landing page, only its runtime.
mkdir -p portfolio/lp-trasfouse
cp lp-trasfouse/index.html portfolio/lp-trasfouse/
for item in assets css js; do cp -R "lp-trasfouse/$item" portfolio/lp-trasfouse/; done


# Publish GEM Voyage commercial landing independently; keep institutional unchanged.
mkdir -p portfolio/landing-page/gem-voyage
for file in index.html style.css script.js; do cp "landing-page/gem-voyage/$file" "portfolio/landing-page/gem-voyage/$file"; done
cp -R landing-page/gem-voyage/assets portfolio/landing-page/gem-voyage/

# Independent express landing page demos (runtime only).
express_src="landing-page/prospeccao-express"
express_out="portfolio/$express_src"
mkdir -p "$express_out"
for f in index.html style.css app.js; do cp "$express_src/$f" "$express_out/$f"; done
for d in academia piscinas climatizacao assets; do cp -R "$express_src/$d" "$express_out/"; done

# Publish independent accounting landing page (runtime only).
account_src="landing-page/contabilidade"
account_out="portfolio/$account_src"
mkdir -p "$account_out"
for f in index.html style.css app.js; do cp "$account_src/$f" "$account_out/$f"; done
cp -R "$account_src/assets" "$account_out/"

# Publish landing page Direito de Familia V1 (runtime only).
thais_src="landing-page/thais-franchesca"
thais_out="portfolio/$thais_src"
mkdir -p "$thais_out"
for f in index.html style.css app.js; do cp "$thais_src/$f" "$thais_out/$f"; done
cp -R "$thais_src/assets" "$thais_out/"

# Publish the independent business LP02; shared identity and vendor assets are in the parent.
mkdir -p "$thais_out/lp02"
for f in index.html style.css app.js opening.js; do cp "$thais_src/lp02/$f" "$thais_out/lp02/$f"; done
cp -R "$thais_src/lp02/assets" "$thais_out/lp02/"

# Rose — self-contained procedural character sculpture, with both MIT notices.
rose_src="efeitos/efeitos-3d/rose-particulas"
mkdir -p "portfolio/$rose_src"
for f in index.html style.css app.mjs model.mjs LICENSE LICENSE-THREE; do cp "$rose_src/$f" "portfolio/$rose_src/"; done
node --check "$rose_src/model.mjs"
node --check "$rose_src/app.mjs"

# ROSE immersive — new LP; preserve standalone Rose experiment.
rose_lp_src="sites-completos/rose-immersive"
for rose_lp_out in "portfolio/rose-immersive" "portfolio/$rose_lp_src"; do
  mkdir -p "$rose_lp_out"
  for f in index.html style.css app.mjs model.mjs rose-poster.webp LICENSE LICENSE-THREE; do cp "$rose_lp_src/$f" "$rose_lp_out/"; done
done
node --check "$rose_lp_src/model.mjs"
node --check "$rose_lp_src/app.mjs"

# LOVE IN CODE — independent ASCII letter with particle envelope and licensed rose.
letter_src="sites-completos/love-letter-ascii"
for letter_out in "portfolio/love-letter-ascii" "portfolio/$letter_src"; do
  mkdir -p "$letter_out"
  for f in index.html style.css app.mjs model.mjs envelope-poster.webp rose-poster.webp LICENSE LICENSE-THREE; do cp "$letter_src/$f" "$letter_out/"; done
done
node --check "$letter_src/model.mjs"
node --check "$letter_src/app.mjs"

# SUNFLOWER — independent companion edition.
sun_src="sites-completos/love-letter-sunflower"
for sun_out in "portfolio/love-letter-sunflower" "portfolio/$sun_src"; do
  mkdir -p "$sun_out"
  for f in index.html style.css app.mjs model.mjs envelope-poster.webp sunflower-poster.webp LICENSE LICENSE-THREE; do cp "$sun_src/$f" "$sun_out/"; done
done
node --check "$sun_src/model.mjs"
node --check "$sun_src/app.mjs"

# Publish the editorial portfolio from the generated, filtered catalog.
node biblioteca/portfolio/render.cjs
