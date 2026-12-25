// Menambahkan tag pratinjau tautan (WhatsApp, Facebook) ke dist/index.html setelah expo export.
// Dijalankan oleh .github/workflows/pages.yml.
const fs = require('fs');
const URL_WEB = 'https://psbalkhairaattjs-2027.github.io/psb-alkhairaat/';
const judul = 'PSB Pondok Pesantren Alkhairaat Tanjung Selor';
const ket = 'Pendaftaran santri baru Tahun Ajaran 2027–2028, jenjang SMP putra, SMP putri, dan MA. Daftar online dari HP.';
const meta = [
  `<meta name="description" content="${ket}">`,
  `<meta property="og:type" content="website">`,
  `<meta property="og:title" content="${judul}">`,
  `<meta property="og:description" content="${ket}">`,
  `<meta property="og:url" content="${URL_WEB}">`,
  `<meta property="og:image" content="${URL_WEB}logo-wa.png">`,
  `<meta property="og:image:width" content="512">`,
  `<meta property="og:image:height" content="512">`,
  `<link rel="apple-touch-icon" href="${URL_WEB}apple-touch-icon.png">`,
].join('\n    ');
const berkas = 'dist/index.html';
let html = fs.readFileSync(berkas, 'utf8');
if (!html.includes('og:image')) html = html.replace('</head>', `    ${meta}\n  </head>`);
html = html.replace(/<title>[^<]*<\/title>/, `<title>${judul}</title>`);
fs.writeFileSync(berkas, html);
console.log('Tag pratinjau ditambahkan.');
