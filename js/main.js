'use strict';

const $ = selector => document.querySelector(selector);
const icon = (id, css = '') => '<svg aria-hidden="true" class="' + css + '"><use href="#i-' + id + '"/></svg>';
const standalone = document.body.dataset.piece;
const fullCatalog = document.body.hasAttribute('data-listing');
const prefix = standalone ? '../../' : fullCatalog ? '../' : '';
const photoURL = id => prefix + (id.startsWith('~') ? 'assets/reales/' + id.slice(1) + '.webp' : 'assets/piezas/' + id + '.webp');
const instagramURL = id => 'https://www.instagram.com/mirazuku.es/reel/' + id + '/';
const fold = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const byId = new Map(coleccion.map(item => [item.id, item]));
// Las colecciones con más de cuatro diseños se eligen por su foto.
const wide = item => item.models?.length > 4;
const swatch = model => (model.images.find(([file]) => !file.startsWith('~')) || model.images[0])[0].replace('~', '');
const variantName = (item, index) => item.name + (item.models ? ' · ' + item.models[index].name : '');
const address = (item, index) => '#pieza/' + item.id + (item.models ? '/' + (index + 1) : '');
function pageURL(item, index) {
  const hasOption = item.models && index !== (item.defaultModel || 0);
  return 'catalogo/' + item.id + '/' + (hasOption ? '?modelo=' + (index + 1) : '');
}
const movement = matchMedia('(prefers-reduced-motion: no-preference)');
const storageKey = 'mirazuku.guardados.v1';
const favorites = new Map();
try {
  for (const [id, index] of JSON.parse(localStorage.getItem(storageKey) || '[]')) {
    if (byId.has(id) && Number.isInteger(index) && index >= 0 && index < (byId.get(id).models?.length || 1)) {
      favorites.set(id, [...(favorites.get(id) || []), index]);
    }
  }
} catch { /* La selección sigue disponible en memoria si no hay almacenamiento. */ }

function swipe(area, onChange) {
  let start;
  area.addEventListener('touchstart', event => {
    start = event.touches.length === 1 ? event.touches[0] : null;
  }, {passive: true});
  area.addEventListener('touchend', event => {
    if (!start) return;
    const dx = event.changedTouches[0].clientX - start.clientX;
    const dy = event.changedTouches[0].clientY - start.clientY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      if (event.cancelable) event.preventDefault();
      onChange(dx < 0 ? 1 : -1);
    }
    start = null;
  }, {passive: false});
  area.addEventListener('touchcancel', () => { start = null; });
}

// Navegación y escaparate. El visitante controla cuándo cambia la pieza.
$('#year').textContent = new Date().getFullYear();
function menu(open) {
  $('#cabecera').classList.toggle('open', open);
  $('.menu').setAttribute('aria-expanded', open);
  $('.menu').setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  $('.menu').innerHTML = icon(open ? 'close' : 'menu');
}
$('.menu').onclick = () => menu(!$('#cabecera').classList.contains('open'));
document.addEventListener('click', event => {
  if (!event.composedPath().includes($('.menu')) && $('#cabecera').classList.contains('open')) menu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('#cabecera').classList.contains('open')) {
    menu(false);
    $('.menu').focus();
  }
});
$('#cabecera').addEventListener('focusout', event => {
  if (!$('#cabecera').contains(event.relatedTarget) && event.relatedTarget) menu(false);
});

const scenes = [
  ['jarrones', 'jarrones', 'Jarrones en espiral', 'Vista digital de los jarrones Brisa, Luna y Alba en turquesa, arena y coral'],
  ['soportes', 'soportes', 'Soportes de portátil', 'Vista digital de los soportes Arcos, Ola y Perlas'],
  ['te', 'torii', 'Casa de té Torii', 'Vista digital de la casa de té giratoria con sobres de infusiones']
];
let currentScene = 0;
// Con movimiento, la foto anterior se retira por capas (js/efectos.js). Sin él, el cambio es directo.
const cambiaFoto = (img, cambia) => window.mzEfectos?.imprime ? mzEfectos.imprime(img, cambia) : cambia();
function changeScene(step) {
  currentScene = (currentScene + scenes.length + step) % scenes.length;
  const [file, id, label, alt] = scenes[currentScene];
  const base = 'assets/portada/' + file;
  const img = $('#scene');
  const srcset = base + '-1440.webp 1440w, ' + base + '-2400.webp 2400w';
  const show = () => {
    img.alt = alt;
    img.srcset = srcset;
    img.src = base + '-1440.webp';
  };
  cambiaFoto(img, show);
  $('#featured').href = '#pieza/' + id;
  $('#featured span').textContent = label;
}
if ($('#scene')) {
  $('#prev').onclick = () => changeScene(-1);
  $('#next').onclick = () => changeScene(1);
  swipe($('.hero-art'), changeScene);
}

// Catálogo y guardados.
const grid = $('#products');
const search = $('#buscar');
const categories = ['Todo', 'Hogar', 'Regalos', 'Escritorio', 'Negocios', 'Celebraciones'];
let category = 'Todo';
let savedOnly = false;
let expanded = false;
let toastTimer;
const firstPage = fullCatalog ? Infinity : 8;
const searchTerms = new Map();
// Cada palabra vale también en singular y en plural: cajas encuentra caja; tulipanes, tulipán, y lápiz, lápices.
const forms = word => [word.replace(/s$/, ''), word.replace(/es$/, ''), word.replace(/ces$/, 'z'), word.replace(/z$/, 'ces')].filter(form => form.length > 2);
const has = (text, word) => text.includes(word) || text.split(/[^a-z0-9]+/).some(term => forms(word).includes(term));
const cards = new Map();
// Lo de temporada va primero. Fuera de Navidad, sus piezas pasan al final.
const hoy = new Date();
const dia = (hoy.getMonth() + 1) * 100 + hoy.getDate();
const navidad = ['uvas', 'llave', 'navidad', 'sobres', 'servilleteros'];
const temporada = dia >= 1101 || dia <= 105 ? navidad.slice(0, 3) : dia <= 214 ? ['corazones', 'flores', 'pareja', 'flores-planas'] :
  dia <= 630 ? ['tallo', 'marcasitios', 'boda', 'tarta'] : [];
const puesto = ({id}) => temporada.includes(id) ? temporada.indexOf(id) - 9 : navidad.includes(id) && !temporada.includes('uvas') ? 2 : id === 'jarrones' ? 1 : 0;
for (const item of [...coleccion].sort((a, b) => puesto(a) - puesto(b))) {
  if (!grid.querySelector('[data-id="' + item.id + '"]')) continue;
  searchTerms.set(item.id, fold([item.name, item.category, item.sub, item.tags, item.description,
    ...(item.models || []).map(model => model.name + ' ' + (model.note || ''))].join(' ')));
  const card = grid.querySelector('[data-id="' + item.id + '"]');
  card.querySelector('.save').onclick = () => toggleFavorite(item, Number(card.dataset.model));
  cards.set(item.id, card);
  grid.append(card);
}
for (const label of categories) {
  const button = document.createElement('button');
  button.textContent = label;
  button.onclick = () => {
    const step = Math.sign(categories.indexOf(label) - categories.indexOf(category));
    category = label;
    expanded = false;
    savedOnly = false;
    listProducts();
    // Si lo que había escrito no está en esta categoría, se enseña la categoría entera.
    if (search.value.trim() && !$('#empty').hidden) {
      search.value = '';
      listProducts();
    }
    // El contenido entra por el lado hacia el que se mueve la pestaña.
    if (step && movement.matches) grid.animate([{opacity: .25, transform: 'translateX(' + step * 22 + 'px)'}, {opacity: 1, transform: 'none'}],
      {duration: 280, easing: 'cubic-bezier(.23,1,.32,1)'});
  };
  $('.filters').append(button);
}
// La marca de la categoría se desliza hasta la pestaña elegida.
const box = $('.filters');
function moveMark() {
  const on = box.querySelector('[aria-pressed="true"]');
  box.classList.toggle('marked', Boolean(on));
  if (on) for (const [key, value] of [['x', on.offsetLeft], ['y', on.offsetTop], ['w', on.offsetWidth], ['h', on.offsetHeight]]) {
    box.style.setProperty('--' + key, value + 'px');
  }
}
new ResizeObserver(moveMark).observe(box);
document.fonts.ready.then(moveMark);
function setFavoriteButton(button, item, selected) {
  button.setAttribute('aria-pressed', selected);
  const label = (selected ? 'Quitar de guardados · ' : 'Guardar · ') + item.name;
  button.setAttribute('aria-label', label);
  button.title = label;
}
function listProducts() {
  const query = fold(search.value.trim());
  const words = query.split(/\s+/);
  const pageLimit = expanded || savedOnly || category !== 'Todo' || search.value.trim() ? Infinity : firstPage;
  let count = 0;
  let visible = 0;
  for (const [id, card] of cards) {
    const item = byId.get(id);
    const saved = favorites.get(id);
    const show = (!savedOnly || saved) && (category === 'Todo' || item.category === category) &&
      words.every(word => has(searchTerms.get(id), word));
    card.hidden = !show || count >= pageLimit;
    if (show) count++;
    if (!card.hidden) visible++;
    // Si se busca un diseño por su nombre, la tarjeta lleva directamente a él.
    const match = query.length > 2 && !savedOnly && item.models ? item.models.findIndex(model => words.every(word => has(fold(model.name), word))) : -1;
    const index = match >= 0 ? match : saved?.[0] ?? item.defaultModel ?? 0;
    card.dataset.model = index;
    card.querySelector('a').href = prefix + pageURL(item, index);
    card.querySelector('a').dataset.route = address(item, index);
    // Con un diseño concreto en la tarjeta, el nombre y la foto son los suyos.
    const own = show && item.models && (savedOnly || match >= 0);
    card.querySelector('p').textContent = own ? (savedOnly && saved || [index]).map(i => item.models[i].name).join(', ') : item.sub;
    const image = card.querySelector('.tile img');
    const picture = own ? photoURL(item.models[index].images[0][0]) : prefix + 'assets/mini/' + id + '.webp';
    if (image.getAttribute('src') !== picture) image.src = picture;
    setFavoriteButton(card.querySelector('.save'), item, Boolean(saved?.includes(index)));
  }
  for (const btn of $('.filters').children) btn.setAttribute('aria-pressed', !savedOnly && btn.textContent === category);
  moveMark();
  $('#seleccion').hidden = !savedOnly;
  $('#quote-saved').hidden = !favorites.size;
  $('.favorites').setAttribute('aria-pressed', savedOnly);
  const total = [...favorites.values()].flat().length;
  $('.favorites').setAttribute('aria-label', savedOnly ? 'Volver al catálogo' : 'Ver guardados (' + total + ')');
  $('#saved-count').textContent = total;
  $('#saved-count').hidden = !favorites.size;
  if ($('#total')) $('#total').textContent = count;
  $('#empty').hidden = count !== 0;
  const emptyList = savedOnly && !favorites.size;
  $('#empty h3').textContent = emptyList ? 'Aún no has guardado ninguna pieza' : 'No encontramos esa pieza';
  $('#empty p').textContent = emptyList ? 'Pulsa el corazón de una pieza para guardarla aquí.' : 'Prueba otro nombre o cuéntanos qué te gustaría fabricar.';
  $('#more').hidden = visible === count;
  $('#more').innerHTML = 'Ver catálogo completo (' + count + ') ' + icon('plus');
  $('#resultados').textContent = visible + ' de ' + count + ' resultados.';
}
function toggleFavorite(item, index) {
  const list = favorites.get(item.id) || [];
  const selected = !list.includes(index);
  const next = selected ? [...list, index] : list.filter(i => i !== index);
  if (next.length) favorites.set(item.id, next);
  else favorites.delete(item.id);
  let persistent = true;
  try { localStorage.setItem(storageKey, JSON.stringify([...favorites].flatMap(([id, list]) => list.map(i => [id, i])))); } catch { persistent = false; }
  listProducts();
  if (type.value === savedOption.value) syncSelection();
  const name = item.models?.[index].name;
  const msg = !selected ? (name ? 'Quitado: ' + name : 'Pieza eliminada de guardados') : !persistent ? 'Guardada solo durante esta visita' :
    name ? 'Guardado: ' + name : 'Pieza guardada';
  if (product.open || (standalone && active?.id === item.id)) {
    setFavoriteButton($('.bookmark'), item, Boolean(favorites.get(item.id)?.includes(modelIndex)));
    $('#share-note').textContent = msg;
  } else {
    clearTimeout(toastTimer);
    $('#toast').textContent = msg;
    toastTimer = setTimeout(() => { $('#toast').textContent = ''; }, 2000);
  }
}
function resetList(onlySaved = false, showAll = false) {
  category = 'Todo';
  expanded = showAll;
  search.value = '';
  savedOnly = onlySaved;
  listProducts();
}
function toCatalog(saved) {
  resetList(saved);
  $('#catalogo').scrollIntoView();
  history.replaceState(null, '', '#catalogo');
  $('#titulo-catalogo').focus({preventScroll: true});
}
$('#titulo-catalogo').tabIndex = -1;
$('.favorites').onclick = () => toCatalog(!savedOnly);
$('#reset').onclick = $('#leave-saved').onclick = () => toCatalog(false);
document.querySelectorAll('a[href="#catalogo"]').forEach(link => link.addEventListener('click', () => resetList(false, true)));
search.oninput = () => {
  listProducts();
  // Si no hay nada en la categoría abierta, se busca en todo el catálogo.
  if (search.value.trim() && !$('#empty').hidden && (category !== 'Todo' || savedOnly)) {
    category = 'Todo';
    savedOnly = false;
    listProducts();
  }
};
$('#more').onclick = event => {
  if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  event.preventDefault();
  expanded = true;
  listProducts();
  grid.children[firstPage].querySelector('a').focus({preventScroll: true});
};
listProducts();

// Fichas y galería. Cada modelo tiene una dirección que se puede compartir.
const product = $('#product');
const detail = $('#detail');
const thumbs = $('#thumbs');
const compare = $('#compare');
let active;
let modelIndex = 0;
let gallery = [];
let imageIndex = 0;
let trigger = null;
let spin = false;
let spinKey = '';
const turns = new Map();
const spinFile = n => prefix + 'assets/giro/' + spinKey + '/' + String(n).padStart(2, '0') + '.webp';

function rotate(n) {
  const angle = (n + 32) % 32;
  $('#rotation input').value = angle;
  $('#rotation input').setAttribute('aria-valuetext', Math.round(angle * 360 / 32) + ' grados');
  detail.src = spinFile(angle);
}
function turnOn() {
  spin = true;
  $('.photo').classList.add('spin');
  $('#rotation').hidden = false;
  $('#source').textContent = 'Vista 3D';
  detail.alt = variantName(active, modelIndex) + ' en vista giratoria. Desliza para girar la pieza.';
  rotate(0);
  if (!turns.has(spinKey)) turns.set(spinKey, Array.from({length: 32}, (_, i) => {
    const img = new Image();
    img.src = spinFile(i);
    return img;
  }));
}
function comparisonIndex() {
  const [file, , pair] = gallery[imageIndex];
  if (file === '360' || pair === false) return -1;
  if (pair) return gallery.findIndex(([key]) => key === pair);
  return file.startsWith('~') ? 0 : gallery.findIndex(([key]) => key.startsWith('~'));
}
function displayPhoto(n) {
  window.mzEfectos?.limpia();
  imageIndex = (n + gallery.length) % gallery.length;
  const [file, alt] = gallery[imageIndex];
  spin = false;
  $('.photo').classList.remove('spin');
  $('#rotation').hidden = true;
  $('.expand').hidden = file === '360';
  compare.hidden = comparisonIndex() === -1;
  if (!compare.hidden) {
    compare.innerHTML = file.startsWith('~') ? icon('cube') + 'Ver en 3D' : icon('camera') + 'Ver foto real';
  }
  if (file === '360') turnOn();
  else {
    detail.src = photoURL(file);
    detail.alt = alt;
    $('#source').textContent = file.startsWith('~') ? 'Foto real' : (active.illustration ? 'Recreación 3D' : 'Vista 3D');
  }
  for (const [i, el] of [...thumbs.children].entries()) el.setAttribute('aria-pressed', i === imageIndex);
  const current = thumbs.children[imageIndex];
  if (current) thumbs.scrollLeft = current.offsetLeft - thumbs.offsetLeft - (thumbs.clientWidth - current.offsetWidth) / 2;
}
function setModel(index, updateURL = true) {
  modelIndex = index;
  const model = active.models?.[index];
  const slug = model?.wall || active.wall;
  $('#wallapop').hidden = !slug;
  if (slug) $('#wallapop').href = 'https://es.wallapop.com/item/' + slug;
  else $('#wallapop').removeAttribute('href');
  $('#model-note').textContent = model?.note || active.note || '';
  $('#chosen').textContent = wide(active) ? model.name : '';
  $('#chosen').dataset.count = wide(active) ? (index + 1) + ' de ' + active.models.length : '';
  $('#share-note').textContent = '';
  $('#whatsapp').href = 'https://wa.me/34675504692?text=' + encodeURIComponent('Hola, me interesa esta pieza: ' + variantName(active, index) +
    '\nhttps://mirazuku.es/' + pageURL(active, index));
  setFavoriteButton($('.bookmark'), active, Boolean(favorites.get(active.id)?.includes(index)));
  for (const [i, el] of [...$('#models').children].entries()) el.setAttribute('aria-pressed', i === index);
  gallery = [...(model?.images || []), ...(active.images || [])];
  spinKey = model?.giro || active.giro || '';
  if (spinKey) gallery.splice(gallery[1]?.[0].startsWith('~') ? 2 : 1, 0, ['360', 'Vista giratoria de 360 grados']);
  const hasMore = gallery.length > 1;
  thumbs.replaceChildren();
  thumbs.hidden = !hasMore;
  thumbs.inert = false;
  $('.photo .left').hidden = $('.photo .right').hidden = !hasMore;
  if (hasMore) for (const [i, [file, alt]] of gallery.entries()) {
    const button = document.createElement('button');
    button.className = 'escena';
    button.setAttribute('aria-label', (file.startsWith('~') ? 'Foto real · ' : '') + alt);
    button.innerHTML = file === '360' ? icon('spin') + '360°' : '<img src="' + photoURL(file) + '" alt="" loading="lazy">';
    button.onclick = () => displayPhoto(i);
    thumbs.append(button);
  }
  displayPhoto(0);
  if (updateURL) {
    const url = standalone ? (location.pathname + '?modelo=' + (index + 1)) : address(active, index);
    history.replaceState(history.state, '', url);
  }
}
function openProduct(item, index) {
  active = item;
  $('#productTitle').textContent = item.name;
  $('#category').textContent = item.category;
  $('#description').textContent = item.description;
  $('#personaliza').textContent = item.personaliza || '';
  $('#instagram').hidden = !item.reel;
  if (item.reel) $('#instagram').href = instagramURL(item.reel);
  else $('#instagram').removeAttribute('href');
  $('#models').replaceChildren();
  $('#models').inert = false;
  $('#models').classList.toggle('swatches', Boolean(wide(item)));
  for (const [i, model] of (item.models || []).entries()) {
    const button = document.createElement('button');
    if (wide(item)) {
      button.title = model.name;
      button.innerHTML = '<img src="' + prefix + 'assets/muestra/' + swatch(model) + '.webp" alt="' + model.name + '" width="58" height="58" decoding="async">';
    } else button.textContent = model.name;
    button.onclick = () => setModel(i);
    $('#models').append(button);
  }
  setModel(index, false);
  if (!standalone && !product.open) product.showModal();
  product.scrollTop = 0;
  $('.product-layout').scrollTop = 0;
  $('.product-info').scrollTop = 0;
  thumbs.scrollLeft = 0;
}
function route() {
  if ($('#zoom').open) $('#zoom').close();
  if (standalone) return;
  const [, id, num] = location.hash.match(/^#pieza\/([a-z0-9-]+)(?:\/(\d+))?$/) || [];
  const item = byId.get(id);
  if (!item) {
    if (product.open) product.close();
    if (trigger && !trigger.closest('[hidden]')) trigger.focus({preventScroll: true});
    trigger = null;
    return;
  }
  const index = num && item.models?.[Number(num) - 1] ? Number(num) - 1 : item.defaultModel || 0;
  openProduct(item, index);
}
function closeProduct() {
  if (history.state?.fromSite) history.back();
  else {
    product.close();
    toCatalog(false);
  }
}
document.addEventListener('click', event => {
  if (standalone) return;
  const link = event.target.closest('a[data-route], a[href^="#pieza/"]');
  if (!link || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
  // Si el navegador no deja (Safari corta al llegar a cien cambios en diez segundos), el enlace lleva a su página.
  history.pushState({fromSite: true}, '', link.dataset.route || link.hash);
  event.preventDefault();
  trigger = link;
  // La imagen de la tarjeta crece hasta la ficha para no perder el hilo.
  const tile = link.querySelector('.tile');
  if (!tile || !document.startViewTransition || !movement.matches) return route();
  const photo = $('.photo');
  tile.style.viewTransitionName = 'pieza';
  document.startViewTransition(() => {
    tile.style.viewTransitionName = '';
    route();
    photo.style.viewTransitionName = 'pieza';
    return Promise.race([detail.decode().catch(() => {}), new Promise(done => setTimeout(done, 200))]);
  }).finished.finally(() => { photo.style.viewTransitionName = ''; });
});
window.addEventListener('hashchange', route);
product.oncancel = event => { event.preventDefault(); closeProduct(); };
if (!standalone) $('#product .close').onclick = closeProduct;
$('.bookmark').onclick = () => toggleFavorite(active, modelIndex);
$('.photo .left').onclick = () => displayPhoto(imageIndex - 1);
$('.photo .right').onclick = () => displayPhoto(imageIndex + 1);
compare.onclick = () => cambiaFoto(detail, () => displayPhoto(comparisonIndex()));
swipe($('.photo'), step => { if (!spin) displayPhoto(imageIndex + step); });
product.onkeydown = event => {
  if (event.target.matches('input') || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
  event.preventDefault();
  const step = event.key === 'ArrowLeft' ? -1 : 1;
  if (spin) rotate(Number($('#rotation input').value) + step);
  else displayPhoto(imageIndex + step);
};
$('#rotation input').oninput = event => rotate(Number(event.target.value));
let drag = null;
detail.onpointerdown = event => {
  if (!spin) return;
  detail.setPointerCapture(event.pointerId);
  drag = {x: event.clientX, start: Number($('#rotation input').value)};
};
detail.onpointermove = event => {
  if (!drag || !spin) return;
  const delta = Math.round((event.clientX - drag.x) / detail.clientWidth * 32);
  rotate((drag.start - delta) % 32);
};
detail.onlostpointercapture = () => { drag = null; };
$('#share').onclick = async () => {
  const link = 'https://mirazuku.es/' + pageURL(active, modelIndex);
  try {
    await navigator.clipboard.writeText(link);
    $('#share-note').textContent = 'Enlace copiado';
  } catch { $('#share-note').textContent = link; }
};
if (standalone) {
  const item = byId.get(standalone);
  const model = Number(new URLSearchParams(location.search).get('modelo')) - 1;
  openProduct(item, item.models?.[model] ? model : item.defaultModel || 0);
} else {
  route();
}

// Ampliación independiente de la vista giratoria. Al cerrar se conserva la foto seleccionada.
const zoom = $('#zoom');
const zoomView = $('#zoom-view');
const zoomImage = $('#zoom-image');
function enlarge(toggle, x = .5, y = .5) {
  zoomView.classList.toggle('magnified', toggle);
  $('#magnify').innerHTML = icon(toggle ? 'minus' : 'plus');
  $('#magnify').setAttribute('aria-label', toggle ? 'Ajustar imagen' : 'Ver detalle');
  zoomView.scrollTo(zoomView.scrollWidth * x - zoomView.clientWidth / 2,
    zoomView.scrollHeight * y - zoomView.clientHeight / 2);
}
function openZoom() {
  if (spin || zoom.open) return;
  zoomImage.src = detail.src;
  zoomImage.alt = detail.alt;
  zoom.showModal();
  enlarge(false);
}
$('.expand').onclick = openZoom;
detail.onclick = openZoom;
$('#zoom .close').onclick = () => zoom.close();
$('#magnify').onclick = () => enlarge(!zoomView.classList.contains('magnified'));
zoomImage.onclick = event => {
  const box = zoomImage.getBoundingClientRect();
  enlarge(!zoomView.classList.contains('magnified'), (event.clientX - box.left) / box.width, (event.clientY - box.top) / box.height);
};
zoomView.onkeydown = event => {
  if (['Enter', ' '].includes(event.key)) {
    event.preventDefault();
    $('#magnify').click();
  }
};

// El vídeo se carga únicamente cuando se abre el reproductor.
const player = $('#player');
const video = $('#video');
const clips = [
  ['taller', 'Detrás de una figura', 'Dg5TRcnKlLr', 'Probamos el encaje de una figura, corregimos el modelo y montamos su caja.'],
  ['te', 'La casa de té por dentro', 'DgUoJoqKXVF', 'Giramos la base, retiramos el tejado y rellenamos los cuatro compartimentos.'],
  ['pareja', 'Dos piezas que encajan', 'DgYVuJzqGOH', 'Abrimos la caja para juntar cada pareja de llaveros.'],
  ['jarrones', 'Tres formas en espiral', 'Dghi_BsKsLg', 'Alba, Luna y Brisa ya impresos, junto a dos ciervos a juego.']
];
const clipCovers = {taller: 'portada/figura', te: 'piezas/studio-te-interior', pareja: 'reales/helados', jarrones: 'reales/ig-luna'};
for (const [file, title, post, summary] of clips) {
  const button = document.createElement('button');
  button.className = 'clip fx';
  button.setAttribute('aria-label', 'Reproducir · ' + title);
  const base = prefix + 'assets/taller/' + file;
  const poster = prefix + 'assets/' + clipCovers[file] + '.webp';
  button.innerHTML = '<img class="fx" loading="lazy" src="' + poster + '" width="640" height="640" alt=""><span>' +
    icon('play') + '</span><strong>' + title + '</strong>';
  button.onclick = () => {
    $('#video-title').textContent = title;
    $('#video-summary').textContent = summary;
    $('#original').href = instagramURL(post);
    video.poster = poster;
    video.src = base + '.mp4';
    player.showModal();
    video.play().catch(() => { /* Los controles nativos permiten iniciarlo a mano. */ });
  };
  $('#reels')?.append(button);
}
$('#player .close').onclick = () => player.close();
player.onclose = () => {
  video.pause();
  video.removeAttribute('src');
  video.load();
};
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      if (dialog === product) closeProduct();
      else player.close();
    }
  });
}

// La portada cambia de alto mientras arranca (tarjetas, escena del giro) y, al recargar o volver atrás, el navegador
// pierde el sitio. Al salir se apunta qué parte se veía y a qué altura; al volver, la página se coloca ahí una sola vez.
if (!standalone && !fullCatalog) {
  const placeKey = 'mirazuku.sitio';
  const parts = [...document.querySelectorAll('main > section')];
  const topOf = part => part.getBoundingClientRect().top;
  let waiting = false;
  const remember = () => {
    if (waiting) return;
    const part = scrollY > 4 && parts.filter(section => topOf(section) < innerHeight / 2).pop();
    // Arriba del todo también se apunta: Safari, si no, recupera un sitio anterior. Lo lee además la entrada (index.html).
    try { sessionStorage.setItem(placeKey, part ? part.id + ' ' + topOf(part) : 'arriba'); } catch { /* Sin almacenamiento, el navegador la coloca como sepa. */ }
  };
  let place = '';
  try { place = sessionStorage.getItem(placeKey) || ''; } catch { /* Igual que arriba. */ }
  const [id, top] = place.split(' ');
  const part = parts.find(section => section.id === id);
  if ((part || id === 'arriba') && ['reload', 'back_forward'].includes(performance.getEntriesByType('navigation')[0]?.type)) {
    waiting = true;
    history.scrollRestoration = 'manual';
    // Si alguien ya está moviendo la página, manda esa persona.
    const release = () => { waiting = false; };
    const signs = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
    signs.forEach(sign => addEventListener(sign, release, {passive: true}));
    const settle = () => {
      const y = part ? scrollY + topOf(part) - top : 0;
      if (waiting && Math.abs(y - scrollY) > 1) scrollTo({top: y, behavior: 'instant'});
    };
    // Los demás guiones ya han dado a la página su alto definitivo.
    document.addEventListener('DOMContentLoaded', settle);
    // Safari, si la dirección lleva un ancla, se desliza hasta ella nada más cargar: se vigila ese momento.
    addEventListener('load', () => {
      settle();
      addEventListener('scroll', settle);
      setTimeout(() => {
        release();
        removeEventListener('scroll', settle);
        signs.forEach(sign => removeEventListener(sign, release));
        history.scrollRestoration = 'auto';
      }, 400);
    });
  }
  addEventListener('pagehide', remember);
  document.addEventListener('visibilitychange', () => { if (document.hidden) remember(); });
}

// El botón flotante se retira cuando ya se ven las vías de contacto.
new IntersectionObserver(([entry]) => $('#chat').classList.toggle('away', entry.isIntersecting), {rootMargin: '0px 0px 60px'}).observe($('#contacto'));
// Para que en el iPhone el color del pie siga por detrás de la barra de Safari.
new IntersectionObserver(([entry]) => document.documentElement.classList.toggle('final', entry.isIntersecting)).observe($('footer'));

// Consulta de una pieza concreta o de la selección de guardados.
const form = $('#form');
const type = $('#f-tipo');
const note = $('#form-note');
const selection = $('#selection-list');
const savedOption = new Option('Mis piezas guardadas');
savedOption.hidden = true;
type.add(savedOption);
for (const categoryName of categories.slice(1)) {
  const group = document.createElement('optgroup');
  group.label = categoryName;
  for (const item of coleccion.filter(item => item.category === categoryName)) {
    if (item.models && !wide(item)) {
      item.models.forEach((model, i) => group.append(new Option(variantName(item, i))));
    } else group.append(new Option(item.name));
  }
  type.append(group);
}
function showSummary() {
  selection.hidden = type.value !== savedOption.value;
  if (selection.hidden) savedOption.hidden = true;
}
type.onchange = showSummary;
function visitForm() {
  note.textContent = '';
  showSummary();
  if (product.open) {
    product.close();
    trigger = null;
    history.replaceState(null, '', '#contacto');
  } else if (location.hash !== '#contacto') location.hash = 'contacto';
  $('#contacto').scrollIntoView();
  $('#f-nombre').focus({preventScroll: true});
}
// Una colección grande ocupa una línea en el desplegable. El diseño elegido en su ficha se añade debajo.
const picked = new Option('');
$('#ask').onclick = () => {
  const name = variantName(active, modelIndex);
  if (wide(active)) {
    picked.text = picked.value = name;
    [...type.options].find(option => option.value === active.name).after(picked);
  }
  type.value = name;
  visitForm();
};
function syncSelection() {
  selection.replaceChildren();
  if (!favorites.size) {
    type.selectedIndex = 0;
    showSummary();
    return;
  }
  for (const [id, list] of favorites) for (const index of list) {
    const line = document.createElement('li');
    line.textContent = variantName(byId.get(id), index);
    selection.append(line);
  }
  savedOption.hidden = false;
  type.value = savedOption.value;
}
$('#quote-saved').onclick = () => {
  syncSelection();
  visitForm();
};
function requested() {
  if (type.value !== savedOption.value) return type.value;
  return [...selection.children].map(line => line.textContent).join('\n');
}
$('#mail').onclick = () => {
  const details = [requested(), form.elements.idea.value, form.elements.nombre.value, form.elements.email.value];
  $('#mail').href = 'mailto:ventas@mirazuku.es?subject=' + encodeURIComponent('Consulta · ' + type.value) +
    '&body=' + encodeURIComponent(details.filter(Boolean).join('\n\n'));
};
form.addEventListener('input', () => { if (!form.hasAttribute('aria-busy')) note.textContent = ''; });
// Si se cierra la página a medias, la consulta puede llegar vacía.
window.addEventListener('beforeunload', event => { if (form.hasAttribute('aria-busy')) event.preventDefault(); });
form.onsubmit = async event => {
  event.preventDefault();
  if (form.hasAttribute('aria-busy')) return;
  if (!form.elements.idea.value.trim()) {
    form.elements.idea.focus();
    note.textContent = 'Cuéntanos qué necesitas.';
    return;
  }
  const submit = form.querySelector('button[type="submit"]');
  const data = new FormData(form);
  data.set('tipo', requested());
  form.setAttribute('aria-busy', 'true');
  submit.disabled = true;
  note.textContent = 'Enviando…';
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 20000);
  try {
    const response = await fetch('https://api.web3forms.com/submit', {
      method: 'POST', headers: {Accept: 'application/json'}, body: data, signal: controller.signal
    });
    const answer = await response.json();
    if (!response.ok || String(answer.success) !== 'true') throw Error();
    // Si se ha comenzado otra consulta durante la espera, se conserva el nuevo borrador.
    if (requested() === data.get('tipo') && ['nombre', 'email', 'idea'].every(key => form.elements[key].value === data.get(key))) {
      form.reset();
      showSummary();
    }
    note.textContent = 'Consulta enviada. Te responderemos por correo.';
  } catch {
    note.textContent = 'No hemos podido confirmar el envío. Conservamos el mensaje en esta página para que puedas usar tu correo.';
  } finally {
    clearTimeout(timeout);
    form.removeAttribute('aria-busy');
    submit.disabled = false;
  }
};
