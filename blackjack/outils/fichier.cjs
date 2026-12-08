// Fabrique Blackjack-Olympe.html : tout le jeu dans un seul fichier (3D, polices, icône), qui marche hors ligne.
// Usage : node outils/fichier.cjs   (depuis le dossier blackjack)
const fs = require('fs'), path = require('path');
const D = path.join(__dirname, '..'), rd = f => fs.readFileSync(path.join(D, f));
const b64 = f => rd(f).toString('base64');
let h = rd('index.html').toString();
const put = (a, b) => { if (!h.includes(a)) throw new Error('introuvable : ' + a.slice(0, 60)); h = h.split(a).join(b); };
// liens qui n'ont pas de sens dans un fichier
put('<link rel="artifact-thumbnail" href="thumb.png">\n', '');
put('<link rel="manifest" href="manifest.webmanifest">\n', '');
put('<link rel="preconnect" href="https://fonts.googleapis.com">\n', '');
put('<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n', '');
put('href="icon.svg"', `href="data:image/svg+xml;base64,${b64('icon.svg')}"`);
put('href="apple-touch-icon.png"', `href="data:image/png;base64,${b64('apple-touch-icon.png')}"`);
// polices incluses
const font = (fam, w, f) => `@font-face{font-family:'${fam}';font-style:normal;font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${b64(f)}) format('woff2')}`;
put('<link href="https://fonts.googleapis.com/css2?family=Limelight&family=Outfit:wght@400;600;800&display=swap" rel="stylesheet">',
  `<style>${font('Limelight', 400, 'polices/limelight-latin.woff2')}${font('Outfit', '100 900', 'polices/outfit-latin.woff2')}</style>`);
// la 3D, avant le jeu (le jeu ne recharge pas ce qui est déjà là)
const i = h.indexOf('<script>');
h = h.slice(0, i) + `<script>${rd('three.min.js')}</script>\n<script>${rd('royaume.js')}</script>\n` + h.slice(i);
fs.writeFileSync(path.join(D, 'Blackjack-Olympe.html'), h);
console.log('Blackjack-Olympe.html', (h.length / 1024 / 1024).toFixed(2), 'Mo');
