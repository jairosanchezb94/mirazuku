// Ejecutar con node scripts/catalogo.mjs al editar el catálogo o la plantilla.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { runInNewContext } from 'node:vm';
import { strict as assert } from 'node:assert';
import { createHash } from 'node:crypto';

process.chdir(fileURLToPath(new URL('../', import.meta.url)));
const read = file => readFileSync(file, 'utf8');
const write = (file, data) => writeFileSync(file, data.replace(/[ \t]+$/gm, ''));
const products = runInNewContext(read('js/catalogo.js') + ';coleccion');
const origin = 'https://mirazuku.es/';
const esc = s => s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const asset = key => 'assets/' + (key.startsWith('~') ? 'fotografias/' + key.slice(1) : 'piezas/' + key) + '.webp';
const href = p => 'catalogo/' + p.id + '/';
const listings = new Set();
const slugSet = new Set();
const photoStyles = read('css/fotografias.css');
const site = read('index.html').replace(/(href|src)="((?:css|js)\/[\w-]+\.(?:css|js))(?:\?v=[a-f0-9]+)?"/g, (_, attr, url) => {
  const version = createHash('sha256').update(read(url)).digest('hex').slice(0, 10);
  return attr + '="' + url + '?v=' + version + '"';
});
for (const p of products) {
  assert(/^[a-z0-9-]+$/.test(p.id) && !slugSet.has(p.id), p.id);
  slugSet.add(p.id);
  const variants = [p, ...(p.models || [])];
  for (const v of variants) {
    if (v.wall) {
      assert(!listings.has(v.wall), 'Anuncio duplicado ' + v.wall);
      listings.add(v.wall);
    }
    if (v.images) assert(v.images[0]?.[0].startsWith('studio-'), 'La portada debe ser una vista 3D de ' + p.id);
    for (const [file, alt, pair] of v.images || []) {
      assert(alt && existsSync(asset(file)), 'Revisar imagen ' + file);
      if (file.startsWith('~')) assert(photoStyles.includes('/' + file.slice(1) + '.webp"'), 'Falta el marco para ' + file);
      if (pair) assert(v.images.some(([other]) => other === pair && file.startsWith('~') !== pair.startsWith('~')), 'Revisar comparación de ' + file);
    }
  }
  assert(existsSync('assets/mini/' + p.id + '.webp'), 'Falta miniatura ' + p.id);
}
// Las tarjetas enlazan a las fichas incluso sin JavaScript. El navegador añade la interacción.
const card = (p, heading) => [
  '        <article class="card" data-id="' + p.id + '">',
  '          <a class="open-card" href="' + href(p) + '">',
  '            <div class="tile"><img alt="" width="640" height="640" loading="lazy" decoding="async" src="assets/mini/' + p.id + '.webp"></div>',
  '            <div class="card-title"><' + heading + '>' + esc(p.name) + '</' + heading + '><svg aria-hidden="true"><use href="#i-out"/></svg></div>',
  '            <p>' + esc(p.sub) + '</p>',
  '          </a>',
  '          <button type="button" class="icon-btn save" aria-label="Guardar ' + esc(p.name) + '"><svg aria-hidden="true"><use href="#i-heart"/></svg></button>',
  '        </article>'
].join('\n');
function renderGrid(source, heading = 'h3') {
  return source.replace(/<div id="products">[\s\S]*?<\/div>\s*<p class="sr" id="resultados"/,
    '<div id="products">\n' + products.map(p => card(p, heading)).join('\n') + '\n      </div>\n      <p class="sr" id="resultados"')
    .replace(/<sup id="total">\d*<\/sup>/, '<sup id="total">' + products.length + '</sup>');
}
const index = renderGrid(site);
assert(index.includes('class="open-card"'));
write('index.html', index);
const dialog = index.match(/<dialog id="product"[\s\S]*?<\/dialog>/)[0];
const hero = index.match(/<section class="hero"[\s\S]*?<\/section>/)[0];

for (const p of products) {
  const title = esc(p.name) + ' · Mirazuku';
  const canonical = origin + href(p);
  const selected = p.models?.[p.defaultModel || 0] || p;
  const [file, alt] = selected.images[0];
  const wall = selected.wall || p.wall;
  const schema = {
    '@context':'https://schema.org', '@type':'Product', name:p.name,
    description:p.description, category:p.category, url:canonical,
    image:canonical + 'portada.jpg', brand:{'@type':'Brand',name:'Mirazuku'}
  };
  const wp = p.models?.filter(m => m.wall) || [];
  const fallbackLinks = wp.length > 1 ? '<noscript><p>Modelos en Wallapop</p>' +
    wp.map(m => '<a class="text-link" href="https://es.wallapop.com/item/' + m.wall + '">' + esc(m.name) + '</a>').join(' · ') + '</noscript>' : '';
  const panel = dialog
    .replace(/<dialog id="product"[^>]*>\s*<button[^]*?<\/button>/, '<article id="product" aria-labelledby="productTitle">')
    .replace('</dialog>', '</article>')
    .replace('<h2 id="productTitle"></h2>', '<h1 id="productTitle">' + esc(p.name) + '</h1>')
    .replace('<p id="description"></p>', '<p id="description">' + esc(p.description) + '</p>')
    .replace('<p id="category" class="eyebrow"></p>', '<p id="category" class="eyebrow">' + esc(p.category) + '</p>')
    .replace('<p id="model-note"></p>', '<p id="model-note">' + esc(selected.note || '') + '</p>' + fallbackLinks)
    .replace('<img alt="" id="detail"', '<img alt="' + esc(alt) + '" src="' + asset(file) + '" id="detail" fetchpriority="high"')
    .replace('<a id="wallapop"', '<a id="wallapop" ' + (wall ? 'href="https://es.wallapop.com/item/' + wall + '"' : 'hidden'))
    .replace('<a id="instagram"', '<a id="instagram" ' + (p.reel ? 'href="https://www.instagram.com/mirazuku.es/reel/' + p.reel + '/"' : 'hidden'));
  const bread = '<div class="wrap direct" id="inicio"><a class="text-link return" href="../../catalogo/"><svg class="back"><use href="#i-arrow"/></svg>Todo el catálogo</a>' + panel + '</div>';
  const html = index
    .replace('<body>', '<body data-piece="' + p.id + '">')
    .replace('<title>Mirazuku · Diseño e impresión 3D en Málaga</title>', '<title>' + title + '</title>')
    .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="' + esc(p.description) + '">')
    .replace('<link rel="canonical" href="' + origin + '">', '<link rel="canonical" href="' + canonical + '">')
    .replace(/<meta property="og:url"[^>]*>/, '<meta property="og:url" content="' + canonical + '">')
    .replace(/<meta property="og:title"[^>]*>/, '<meta property="og:title" content="' + title + '">')
    .replace(/<meta property="og:description"[^>]*>/, '<meta property="og:description" content="' + esc(p.description) + '">')
    .replace('https://mirazuku.es/assets/portada/estudio.jpg', canonical + 'portada.jpg')
    .replace(/<meta property="og:image:alt"[^>]*>/, '<meta property="og:image:alt" content="' + title + '">')
    .replace('</head>', '  <script type="application/ld+json">' + JSON.stringify(schema).replaceAll('<','\\u003c') + '</script>\n</head>')
    .replace(dialog, '')
    .replace(hero, bread)
    .replace('class="logo" href="#inicio"', 'class="logo" href="../../"')
    .replaceAll(/(href|src)="(assets\/|css\/|js\/|favicon\.ico|site\.webmanifest|catalogo\/)/g, '$1="../../$2');
  mkdirSync(href(p),{recursive:true});
  write(href(p) + 'index.html', '<!-- Generado por scripts/catalogo.mjs -->\n' + html);
}
const catalog = origin + 'catalogo/';
const itemList = {
  '@context':'https://schema.org', '@type':'ItemList', name:'Catálogo de Mirazuku',
  itemListElement:products.map((p,i) => ({'@type':'ListItem', position:i+1, name:p.name, url:origin + href(p)}))
};
const listing = renderGrid(index,'h2')
  .replace('<body>', '<body data-listing id="inicio">')
  .replace(hero, '')
  .replace(/<title>.*?<\/title>/, '<title>Catálogo de impresión 3D · Mirazuku</title>')
  .replace('<h2 id="titulo-catalogo">Catálogo<sup id="total">' + products.length + '</sup></h2>', '<h1 id="titulo-catalogo">Catálogo<sup id="total">' + products.length + '</sup></h1>')
  .replace('<link rel="canonical" href="' + origin + '">', '<link rel="canonical" href="' + catalog + '">')
  .replace(/<meta property="og:url"[^>]*>/, '<meta property="og:url" content="' + catalog + '">')
  .replace(/<meta property="og:title"[^>]*>/, '<meta property="og:title" content="Catálogo de Mirazuku · Diseño e impresión 3D en Málaga">')
  .replace('https://mirazuku.es/assets/portada/estudio.jpg', catalog + 'portada.jpg')
  .replace('</head>', '  <script type="application/ld+json">' + JSON.stringify(itemList).replaceAll('<','\\u003c') + '</script>\n</head>')
  .replace('class="logo" href="#inicio"', 'class="logo" href="../"')
  .replaceAll(/(href|src)="(assets\/|css\/|js\/|favicon\.ico|site\.webmanifest|catalogo\/)/g, '$1="../$2');
write('catalogo/index.html', '<!-- Generado por scripts/catalogo.mjs -->\n' + listing);
const urls = ['', 'catalogo/', ...products.map(href)];
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(url => '  <url><loc>' + origin + url + '</loc></url>').join('\n') + '\n</urlset>\n');
console.log(products.length + ' fichas · ' + listings.size + ' anuncios únicos · ' + urls.length + ' URL');
