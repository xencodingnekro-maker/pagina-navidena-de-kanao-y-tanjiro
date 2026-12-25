// Une src/page.html, las fuentes y las fotos en un solo archivo: index.html
// Uso: node src/build.js
const fs = require('fs'), path = require('path');
const aqui = f => path.join(__dirname, f);
const fuente = (nombre, peso, archivo) => `@font-face{font-family:"${nombre}";font-weight:${peso};font-display:swap;src:url(data:font/woff2;base64,${fs.readFileSync(aqui('fuentes/' + archivo)).toString('base64')}) format("woff2")}`;
const css = [
  fuente('Great Vibes', 400, 'great-vibes-latin-400-normal.woff2'),
  fuente('Zen Maru Gothic', 400, 'zen-maru-gothic-latin-400-normal.woff2'),
  fuente('Zen Maru Gothic', 700, 'zen-maru-gothic-latin-700-normal.woff2'),
].join('\n');
const html = fs.readFileSync(aqui('page.html'), 'utf8')
  .replace('/*FONTS*/', () => css)
  .replace('"fotos":{}', () => '"fotos":' + fs.readFileSync(aqui('fotos.json'), 'utf8'));
fs.writeFileSync(aqui('../index.html'), html);
