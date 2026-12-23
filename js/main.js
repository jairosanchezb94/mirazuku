// Mirazuku · landing
// Datos de contacto: cámbialos aquí antes de publicar (se usan en toda la página).
const CONTACT = {
  email: "ventas@mirazuku.es",
  instagram: "mirazuku.es",                       // Vacío = no se muestra. Pon el usuario sin @ cuando exista la cuenta
};

// Hide the Instagram row until there is an account
if (!CONTACT.instagram) {
  document.querySelectorAll('[data-contact="instagram"]').forEach((a) => a.closest("li")?.remove());
}

// Contact links
document.querySelectorAll('[data-contact="email"]').forEach((a) => {
  a.href = `mailto:${CONTACT.email}`;
  a.textContent = CONTACT.email;
});
document.querySelectorAll('[data-contact="instagram"]').forEach((a) => {
  a.href = `https://instagram.com/${CONTACT.instagram}`;
  a.textContent = `@${CONTACT.instagram}`;
});

// Header border once the page scrolls
const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 8);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

// Year in footer
document.getElementById("year").textContent = new Date().getFullYear();

const items = [
  ["01_placa","Placa de reseñas","Negocios","Adaptamos la placa a tu marca. Con QR y NFC, tus clientes pueden abrir el enlace a tus reseñas desde el móvil."],
  ["02_soporte","Soporte de portátil","Escritorio","Guarda el portátil en vertical y libera espacio en la mesa. Indícanos el grosor del equipo cerrado."],
  ["03_te","Organizador de té","Hogar","Una pequeña casa giratoria para ordenar las infusiones. Podemos adaptar la altura a tus bolsitas."],
  ["daruma","Llavero Daruma","Regalos","Un amuleto japonés en formato de bolsillo. Cuéntanos qué colores te gustan."],
  ["kitsune","Llavero Kitsune","Regalos","Un zorro japonés para llevar en las llaves o colgar en la mochila."],
  ["maneki","Llavero Maneki","Regalos","El gato de la suerte en miniatura. También preparamos varias unidades para regalar."],
  ["04_servilleteros","Servilleteros de Navidad","Hogar","Viste la mesa con un reno y una galleta de jengibre. Dinos cuántos necesitas."],
  ["05_colgador","Colgador personalizado","Regalos","Elige el nombre, la frase y los colores para tu colgador."],
  ["08_cartel","Cartel para boda","Regalos","Una dedicatoria en relieve para el día de la boda. Envíanos el texto que quieres incluir."],
  ["07_pastillero","Pastillero de bolsillo","Regalos","Una caja compacta con un motivo en color en la tapa. Consúltanos las medidas."],
  ["alba-150-v2","Jarrón Alba","Hogar","Diseño digital de la colección de jarrones. Consulta tamaño y acabado para flores secas."],
  ["luna-210-v2","Jarrón Luna","Hogar","Diseño digital de cuerpo redondeado y relieve en espiral para decorar una mesa o estantería."],
  ["brisa-240-v2","Jarrón Brisa","Hogar","Diseño digital de silueta estilizada para ramas y flores secas."]
];
const select = document.querySelector('#f-tipo');
const modal = document.querySelector('dialog');
const products = document.querySelector('#products');
for (const [file,title,category,description] of items) {
  select.add(new Option(title,title));
  const card = document.createElement('button');
  card.dataset.category = category;
  card.innerHTML = '<img loading="lazy" alt="" src="assets/catalogo/'+file+'.webp"><small>'+category+(file.endsWith('-v2')?' · Diseño digital':'')+'</small><strong>'+title+' ↗</strong>';
  card.onclick = () => {
    document.querySelector('#detail').src = card.querySelector('img').src;
    document.querySelector('#productTitle').textContent = title;
    document.querySelector('#description').textContent = description;
    document.querySelector('#ask').onclick = () => {
      select.value = title;
      modal.close();
    };
    modal.showModal();
  };
  products.append(card);
}
document.querySelector('#close').onclick = () => modal.close();
document.querySelector('#figura a[href="#contacto"]').onclick = () => select.value='Figura o personaje';
const filters = document.querySelector('#filters');
for (const label of ['Todo',...new Set(items.map(item => item[2]))]) {
  const button = document.createElement('button');
  button.textContent = label;
  button.setAttribute('aria-pressed',label==='Todo');
  button.onclick = () => {
    for(const b of filters.children) b.setAttribute('aria-pressed',b===button);
    for(const card of products.children) card.hidden = label!=='Todo' && card.dataset.category!==label;
  };
  filters.append(button);
}
const form = document.querySelector('#form');
const alternative = document.createElement('a');
alternative.textContent='Enviar desde mi correo';
alternative.style.cssText='font-size:1rem;text-underline-offset:4px';
alternative.href='mailto:ventas@mirazuku.es';
alternative.onclick=()=>{
  const subject = 'Consulta · '+select.value;
  const body = form.elements.idea.value+'\n\n'+form.elements.nombre.value+'\n'+form.elements.email.value;
  alternative.href='mailto:ventas@mirazuku.es?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
};
form.append(alternative);
const note = document.querySelector('#form-note');
form.onsubmit = async event => {
  event.preventDefault();
  const idea = form.elements.idea;
  if (!idea.value.trim()) { idea.focus(); note.textContent='Cuéntanos qué necesitas.'; return; }
  const submit = form.querySelector('button');
  submit.disabled = true;
  note.textContent='Enviando…';
  form.setAttribute('aria-busy','true');
  const controller = new AbortController();
  const timeout = setTimeout(()=>controller.abort(), 150000);
  const reminder = setTimeout(()=>{
    note.textContent='Esperamos la confirmación del envío. Puede tardar hasta dos minutos. Mantén esta página abierta.';
  },5000);
  try {
    const response = await fetch('https://formsubmit.co/ajax/ventas@mirazuku.es',{
      method:'POST', headers:{Accept:'application/json'}, body:new FormData(form),
      signal:controller.signal
    });
    const data = await response.json();
    if (!response.ok || String(data.success)!=='true' || /activat/i.test(data.message)) throw Error();
    form.reset();
    note.textContent='Consulta enviada. Te responderemos por correo.';
  } catch {
    note.textContent='No hemos podido confirmar el envío. Puedes escribirnos a ventas@mirazuku.es.';
  } finally {
    clearTimeout(timeout);
    clearTimeout(reminder);
    form.removeAttribute('aria-busy');
    submit.disabled=false;
  }
};
