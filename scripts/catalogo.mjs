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
const asset = key => 'assets/' + (key.startsWith('~') ? 'reales/' + key.slice(1) : 'piezas/' + key) + '.webp';
const href = p => 'catalogo/' + p.id + '/';
const listings = new Set();
const slugSet = new Set();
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
    if (v.giro) for (let i = 0; i < 32; i++) {
      assert(existsSync('assets/giro/' + v.giro + '/' + String(i).padStart(2, '0') + '.webp'), 'Falta un ángulo de ' + v.giro);
    }
    for (const [file, alt, pair] of v.images || []) {
      assert(alt && existsSync(asset(file)), 'Revisar imagen ' + file);
      if (pair) assert(v.images.some(([other]) => other === pair && file.startsWith('~') !== pair.startsWith('~')), 'Revisar comparación de ' + file);
    }
  }
  assert(existsSync('assets/mini/' + p.id + '.webp'), 'Falta miniatura ' + p.id);
  // Misma regla que js/main.js: con más de cuatro diseños, cada uno se elige por su foto.
  if (p.models?.length > 4) for (const m of p.models) {
    const key = (m.images.find(([file]) => !file.startsWith('~')) || m.images[0])[0].replace('~', '');
    assert(existsSync('assets/muestra/' + key + '.webp'), 'Falta la muestra ' + key);
  }
}
// Las tarjetas enlazan a las fichas incluso sin JavaScript. El navegador añade la interacción.
const giroDe = p => p.models?.[p.defaultModel || 0]?.giro || p.giro;
// La foto se mueve un poco dentro de su marco, salvo la que lleva importes escritos: esa se ve siempre entera.
const hondo = p => p.id === 'expositor' ? '' : 'class="fx" ';
const card = (p, heading) => [
  '        <article class="card fx" data-id="' + p.id + '">',
  '          <a class="open-card" href="' + href(p) + '">',
  '            <div class="tile"><img ' + hondo(p) + 'alt="" width="640" height="640" loading="lazy" decoding="async" src="assets/mini/' + p.id + '.webp">' + (giroDe(p) ? '<span class="gira"><svg aria-hidden="true"><use href="#i-spin"/></svg>Vista 3D</span>' : '') + '</div>',
  '            <div class="card-title"><' + heading + '>' + esc(p.name) + '</' + heading + '></div>',
  '            <p>' + esc(p.sub) + '</p>',
  '          </a>',
  '          <button type="button" class="icon-btn save" aria-label="Guardar ' + esc(p.name) + '"><svg aria-hidden="true"><use href="#i-heart"/></svg></button>',
  '        </article>'
].join('\n');
function renderGrid(source, heading = 'h3', list = products) {
  return source.replace(/<div id="products">[\s\S]*?<\/div>\s*<p class="sr" id="resultados"/,
    '<div id="products">\n' + list.map(p => card(p, heading)).join('\n') + '\n      </div>\n      <p class="sr" id="resultados"')
    .replace(/<sup id="total">\d*<\/sup>/, '<sup id="total">' + list.length + '</sup>');
}
// El aviso legal sale en cuanto scripts/titular.json tiene los tres datos.
const titular = JSON.parse(read('scripts/titular.json'));
const legal = ['nombre', 'nif', 'domicilio'].every(key => titular[key].trim());
const index = renderGrid(site).replace(/<span id="legal">[\s\S]*?<\/span>/,
  '<span id="legal">' + (legal ? ' · <a href="legal/">Aviso legal y privacidad</a>' : '') + '</span>');
assert(index.includes('class="open-card"'));
write('index.html', index);
// La entrada del robot es solo de la portada: las demás páginas no la cargan.
const sinEntrada = index.replace(/  <!-- entrada -->[\s\S]*?<!-- \/entrada -->\n/, '');
assert(sinEntrada !== index && !sinEntrada.includes('entrada.js'));
const dialog = index.match(/<dialog id="product"[\s\S]*?<\/dialog>/)[0];
const hero = index.match(/<section class="hero [\s\S]*?<\/section>/)[0];
// La escena del giro solo vive en la portada.
const escena = index.match(/    <section id="giro"[\s\S]*?<\/section>\n\n/)[0];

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
    wp.map(m => '<a class="text-link" href="https://es.wallapop.com/item/' + m.wall + '">' + esc(m.name) + '</a>').join(' · ') + '</noscript>' :
    p.models ? '<noscript><p>Diseños: ' + p.models.map(m => esc(m.name)).join(', ') + '.</p></noscript>' : '';
  // Los mismos diseños y fotos que pinta js/main.js, sin responder hasta que él los sustituya.
  const elegido = p.defaultModel || 0, muchos = p.models?.length > 4;
  const foto = m => (m.images.find(([f]) => !f.startsWith('~')) || m.images[0])[0].replace('~', '');
  const disenos = (p.models || []).map((m, i) => '<button aria-pressed="' + (i === elegido) + '">' + (muchos ? '<img src="assets/muestra/' + foto(m) + '.webp" alt="' + esc(m.name) + '" width="58" height="58" decoding="async">' : esc(m.name)) + '</button>').join('');
  const fotos = [...(p.models ? selected.images : []), ...(p.images || [])].map(([f]) => f);
  if (selected.giro || p.giro) fotos.splice(fotos[1]?.startsWith('~') ? 2 : 1, 0, '360');
  const tira = fotos.length > 1 ? fotos.map((f, i) => '<button class="escena" aria-pressed="' + !i + '">' + (f === '360' ? '<svg aria-hidden="true"><use href="#i-spin"/></svg>360°' : '<img src="' + asset(f) + '" alt="" loading="lazy">') + '</button>').join('') : '';
  const panel = dialog
    .replace(/<dialog id="product"[^>]*>\s*<button[^]*?<\/button>/, '<article id="product" aria-labelledby="productTitle">')
    .replace('</dialog>', '</article>')
    .replace('<h2 id="productTitle"></h2>', '<h1 id="productTitle">' + esc(p.name) + '</h1>')
    .replace('<p id="description"></p>', '<p id="description">' + esc(p.description) + '</p>')
    .replace('<p id="category" class="eyebrow"></p>', '<p id="category" class="eyebrow">' + esc(p.category) + '</p>')
    .replace('<dd id="model-note"></dd>', '<dd id="model-note">' + esc(selected.note || p.note || '') + '</dd>')
    .replace('<dd id="personaliza"></dd>', '<dd id="personaliza">' + esc(p.personaliza) + '</dd>')
    .replace('</dl>', '</dl>' + fallbackLinks)
    .replace(/<div id="models"([^>]*)><\/div>/, (_, a) => '<div id="models"' + (muchos ? ' class="swatches"' : '') + a + ' inert>' + disenos + '</div>')
    .replace(/<div id="thumbs"([^>]*)><\/div>/, (_, a) => '<div id="thumbs"' + a + (tira ? ' inert>' : ' hidden>') + tira + '</div>')
    .replace('<p id="chosen"></p>', muchos ? '<p id="chosen" data-count="' + (elegido + 1) + ' de ' + p.models.length + '">' + esc(selected.name) + '</p>' : '<p id="chosen"></p>')
    .replace('<img alt="" id="detail"', '<img alt="' + esc(alt) + '" src="' + asset(file) + '" id="detail" fetchpriority="high"')
    .replace('<a id="wallapop"', '<a id="wallapop" ' + (wall ? 'href="https://es.wallapop.com/item/' + wall + '"' : 'hidden'))
    .replace('<a id="instagram"', '<a id="instagram" ' + (p.reel ? 'href="https://www.instagram.com/mirazuku.es/reel/' + p.reel + '/"' : 'hidden'));
  const bread = '<div class="wrap direct" id="inicio"><a class="text-link return" href="../../catalogo/"><svg class="back"><use href="#i-arrow"/></svg>Todo el catálogo</a>' + panel + '</div>';
  const html = sinEntrada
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
    .replace(escena, '')
    .replace('class="logo" href="#inicio"', 'class="logo" href="../../"')
    .replaceAll(/(href|src)="(assets\/|css\/|js\/|favicon\.ico|site\.webmanifest|catalogo\/|negocios\/|legal\/)/g, '$1="../../$2');
  mkdirSync(href(p),{recursive:true});
  write(href(p) + 'index.html', '<!-- Generado por scripts/catalogo.mjs -->\n' + html);
}
const catalog = origin + 'catalogo/';
const itemList = {
  '@context':'https://schema.org', '@type':'ItemList', name:'Catálogo de Mirazuku',
  itemListElement:products.map((p,i) => ({'@type':'ListItem', position:i+1, name:p.name, url:origin + href(p)}))
};
const listText = 'Flores, llaveros, lapiceros, toppers para tarta, marcasitios y placas de reseñas impresos en 3D por encargo en Málaga. Elige tu diseño y pide presupuesto.';
const listing = renderGrid(sinEntrada,'h2')
  .replace('<body>', '<body data-listing id="inicio">')
  .replace(hero, '')
  .replace(escena, '')
  .replace(/<title>.*?<\/title>/, '<title>Catálogo de impresión 3D · Mirazuku</title>')
  .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="' + listText + '">')
  .replace(/<meta property="og:description"[^>]*>/, '<meta property="og:description" content="' + listText + '">')
  .replace('<h2 id="titulo-catalogo">Catálogo<sup id="total">' + products.length + '</sup></h2>', '<h1 id="titulo-catalogo">Catálogo<sup id="total">' + products.length + '</sup></h1>')
  .replace('<link rel="canonical" href="' + origin + '">', '<link rel="canonical" href="' + catalog + '">')
  .replace(/<meta property="og:url"[^>]*>/, '<meta property="og:url" content="' + catalog + '">')
  .replace(/<meta property="og:title"[^>]*>/, '<meta property="og:title" content="Catálogo de Mirazuku · Diseño e impresión 3D en Málaga">')
  .replace('https://mirazuku.es/assets/portada/estudio.jpg', catalog + 'portada.jpg')
  .replace('</head>', '  <script type="application/ld+json">' + JSON.stringify(itemList).replaceAll('<','\\u003c') + '</script>\n</head>')
  .replace('class="logo" href="#inicio"', 'class="logo" href="../"')
  .replaceAll(/(href|src)="(assets\/|css\/|js\/|favicon\.ico|site\.webmanifest|catalogo\/|negocios\/|legal\/)/g, '$1="../$2');
write('catalogo/index.html', '<!-- Generado por scripts/catalogo.mjs -->\n' + listing);
// Página para enviar a comercios: solo lo que les sirve, con su propio texto.
const trade = products.filter(p => p.category === 'Negocios');
const tradeURL = origin + 'negocios/';
const tradeText = 'Placas de reseñas, cartas de mesa con QR, tarjetas y expositores impresos en 3D con tu logo. Diseño y fabricación en Málaga.';
const tradeIntro = `<section class="wrap trade" aria-labelledby="titular">
      <div>
        <h1 id="titular">Tu negocio, a un toque</h1>
        <p class="lead">Placas, cartas y tarjetas con tu logo. Tus clientes acercan el móvil y llegan a tus reseñas, a tu carta o a tu Instagram, sin instalar nada.</p>
        <div class="intro-cta"><a href="#contacto" class="btn">Pedir presupuesto</a><a href="#catalogo" class="btn second">Ver las piezas</a></div>
      </div>
      <img src="assets/piezas/studio-mesa.webp" alt="Servilletero de mesa con dos códigos QR para la carta y las redes" width="1344" height="1344" fetchpriority="high">
    </section>`;
const steps = `<section class="wrap section steps" aria-labelledby="titulo-pasos">
      <h2 id="titulo-pasos">Cómo lo hacemos</h2>
      <ol>
        <li><h3>Nos mandas tu logo</h3><p>Y los enlaces que quieres abrir: reseñas, carta, web o redes.</p></li>
        <li><h3>Te enseñamos el diseño</h3><p>Lo ajustamos contigo hasta que lo veas claro. Antes no imprimimos nada.</p></li>
        <li><h3>Lo fabricamos y te lo llevas</h3><p>Solemos tardar de 2 a 4 días. Enviamos a toda España o quedamos en Málaga.</p></li>
      </ol>
    </section>`;
const tradePage = renderGrid(sinEntrada, 'h3', trade)
  .replace('<body>', '<body data-listing data-negocios id="inicio">')
  .replace(hero, tradeIntro)
  .replace(escena, '')
  .replace(/<section id="taller"[\s\S]*?<\/section>/, steps)
  .replace(/<title>.*?<\/title>/, '<title>Placas, cartas y tarjetas para negocios · Mirazuku</title>')
  .replace(/<meta name="description"[^>]*>/, '<meta name="description" content="' + tradeText + '">')
  .replace('<h2 id="titulo-catalogo">Catálogo<sup id="total">' + trade.length + '</sup></h2>', '<h2 id="titulo-catalogo">Piezas para tu negocio</h2>')
  .replace('<a href="#catalogo">Catálogo</a><a href="negocios/">', '<a href="catalogo/">Catálogo</a><a href="#inicio" aria-current="page">')
  .replace('<a href="#taller">En el taller</a>', '')
  .replace('<link rel="canonical" href="' + origin + '">', '<link rel="canonical" href="' + tradeURL + '">')
  .replace(/<meta property="og:url"[^>]*>/, '<meta property="og:url" content="' + tradeURL + '">')
  .replace(/<meta property="og:title"[^>]*>/, '<meta property="og:title" content="Tu negocio, a un toque · Mirazuku">')
  .replace(/<meta property="og:description"[^>]*>/, '<meta property="og:description" content="' + tradeText + '">')
  .replace('https://mirazuku.es/assets/portada/estudio.jpg', origin + 'catalogo/resenas/portada.jpg')
  .replace(/<meta property="og:image:alt"[^>]*>/, '<meta property="og:image:alt" content="Placa de reseñas de Mirazuku con código QR">')
  .replace('class="logo" href="#inicio"', 'class="logo" href="../"')
  .replaceAll(/(href|src)="(assets\/|css\/|js\/|favicon\.ico|site\.webmanifest|catalogo\/|negocios\/|legal\/)/g, '$1="../$2');
mkdirSync('negocios', {recursive: true});
write('negocios/index.html', '<!-- Generado por scripts/catalogo.mjs -->\n' + tradePage);
if (legal) {
  const mail = index.match(/mailto:([^"?]+)/)[1];
  const main = `<main id="contenido" class="wrap legal">
    <h1>Aviso legal y privacidad</h1>
    <h2>Quién está detrás de esta web</h2>
    <dl><dt>Titular</dt><dd>${esc(titular.nombre)}</dd><dt>Nombre comercial</dt><dd>Mirazuku</dd><dt>NIF</dt><dd>${esc(titular.nif)}</dd><dt>Domicilio</dt><dd>${esc(titular.domicilio)}</dd><dt>Correo</dt><dd><a href="mailto:${mail}">${mail}</a></dd><dt>WhatsApp</dt><dd><a href="https://wa.me/34675504692" target="_blank" rel="noopener">Escríbenos</a></dd></dl>
    <h2>Qué encontrarás aquí</h2>
    <p>Esta web muestra piezas que diseñamos y fabricamos por encargo. No se compra en ella: pides presupuesto y acordamos contigo el diseño, el precio, el plazo y la entrega antes de empezar.</p>
    <p>Las vistas 3D son orientativas. El color y el acabado de la pieza impresa pueden variar un poco.</p>
    <h2>Textos, diseños e imágenes</h2>
    <p>Los contenidos propios de esta web pertenecen a su titular y no pueden usarse con fines comerciales sin permiso. Las marcas de terceros pertenecen a sus dueños.</p>
    <h2>Tus datos</h2>
    <p>El responsable de tus datos es el titular indicado arriba. Los usamos solo para responder a tu consulta y, si haces un encargo, para gestionarlo. Lo hacemos porque nos lo pides al escribirnos.</p>
    <ul>
      <li><strong>Formulario.</strong> Recogemos tu nombre, tu correo y tu mensaje. Web3Forms tramita el envío y guarda una copia unos 7 días. Puede tratar los datos fuera del Espacio Económico Europeo. <a href="https://web3forms.com/privacy" target="_blank" rel="noopener">Su política de privacidad</a>.</li>
      <li><strong>Correo.</strong> Hostinger aloja nuestro buzón.</li>
      <li><strong>WhatsApp e Instagram.</strong> Si nos escribes por ahí, se aplican también las condiciones de esos servicios.</li>
    </ul>
    <p>Conservamos la consulta mientras la gestionamos. Si hay encargo, guardamos lo necesario durante los plazos que marca la ley. No vendemos tus datos ni te enviamos publicidad sin tu permiso.</p>
    <p>Puedes pedir acceder a tus datos, corregirlos, borrarlos, limitar u oponerte a su uso, o llevártelos, escribiendo a <a href="mailto:${mail}">${mail}</a>. Si no quedas conforme, puedes reclamar ante la <a href="https://www.aepd.es/" target="_blank" rel="noopener">Agencia Española de Protección de Datos</a>.</p>
    <h2>Cookies</h2>
    <p>No usamos cookies de publicidad ni de analítica. Si guardas piezas con el corazón, la lista se queda en tu navegador y no nos llega. GitHub Pages aloja la web y puede registrar datos técnicos de la visita, como la dirección IP, por seguridad.</p>
  </main>`;
  const page = sinEntrada
    .replace(/<main id="contenido">[\s\S]*?<\/main>/, main)
    .replace(/\n  <dialog[\s\S]*?<\/dialog>(?=\n  <div id="toast")/, '')
    .replace(/\n  <script src="js[^\n]*/g, '')
    .replace(/<nav id="nav"[\s\S]*?<\/nav>/, '').replace(/<button class="icon-btn (favorites|menu)"[\s\S]*?<\/button>/g, '')
    .replaceAll('href="#contacto"', 'href="../#contacto"').replaceAll('href="#inicio"', 'href="../"')
    .replace(/<a class="text-link" href="..\/">Volver arriba[\s\S]*?<\/a>/, '')
    .replace('<title>Mirazuku · Diseño e impresión 3D en Málaga</title>', '<title>Aviso legal y privacidad · Mirazuku</title>')
    .replace('<link rel="canonical" href="' + origin + '">', '<link rel="canonical" href="' + origin + 'legal/">')
    .replaceAll(/(href|src)="(assets\/|css\/|js\/|favicon\.ico|site\.webmanifest|catalogo\/|negocios\/|legal\/)/g, '$1="../$2');
  mkdirSync('legal', {recursive: true});
  write('legal/index.html', '<!-- Generado por scripts/catalogo.mjs -->\n' + page);
}
const urls = ['', 'catalogo/', 'negocios/', ...(legal ? ['legal/'] : []), ...products.map(href)];
write('sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls.map(url => '  <url><loc>' + origin + url + '</loc></url>').join('\n') + '\n</urlset>\n');
console.log(products.length + ' fichas · ' + listings.size + ' anuncios únicos · ' + urls.length + ' URL');
