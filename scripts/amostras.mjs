// =============================================================================
// amostras.mjs · recorta as amostras de material da foto "materiais"
// -----------------------------------------------------------------------------
//   npm run amostras
//
// assets/source/materiais.jpg (2528×1696): amostras sobre linho, vistas de cima.
// Cada recorte pega o miolo de uma amostra (sem as bordas/sombras) e grava
// src/assets/img/amostra-<nome>-<largura>.webp em 240 e 480px (quadrado).
// =============================================================================
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ORIGEM = path.join(RAIZ, 'assets/source/materiais.jpg');
const DESTINO = path.join(RAIZ, 'src/assets/img');
await mkdir(DESTINO, { recursive: true });

// [left, top, lado] em pixels da foto original
const AMOSTRAS = {
  travertino: [520, 470, 250],
  'travertino-bruto': [930, 480, 230],
  cumaru: [1285, 440, 175],
  freijo: [1530, 650, 250],
  concreto: [520, 1130, 260],
  terracota: [970, 1100, 270],
  latao: [1480, 1080, 190],
  'linho-oliva': [2140, 980, 330],
  'linho-cru': [840, 1470, 200],
};

for (const [nome, [left, top, lado]] of Object.entries(AMOSTRAS)) {
  for (const l of [240, 480]) {
    await sharp(ORIGEM)
      .extract({ left, top, width: lado, height: lado })
      .resize({ width: l, height: l })
      .webp({ quality: 80, effort: 6 })
      .toFile(path.join(DESTINO, `amostra-${nome}-${l}.webp`));
  }
  console.log(`amostra-${nome}`);
}
