import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: BASE_PATH (ex.: '/estetica/serena/') publica a página numa
// subpasta do projeto único da Vercel (ver ../Vercel Demonstracao/). Sem ela, '/'.
// O Vite já prefixa o base no index.html e no CSS; o plugin abaixo faz o mesmo
// com os caminhos '/images/…' escritos como texto no JS/JSX (src, srcSet).
const base = process.env.BASE_PATH || '/';
const comBase = {
  name: 'caminhos-com-base',
  transform(code, id) {
    if (base === '/' || !/\/src\/.*\.jsx?$/.test(id)) return null;
    return code.replace(/(["'`]|,\s*)\/images\//g, `$1${base}images/`);
  },
};

// No ambiente local, node_modules compartilha dependências; sem liberar essa pasta, o servidor
// de desenvolvimento recusa (403) os arquivos da fonte Manrope.
export default defineConfig({
  base,
  plugins: [react(), comBase],
  server: { fs: { allow: ['.', '../Clinica de Estetica/node_modules'] } },
});
