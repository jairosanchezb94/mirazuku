/* Mirazuku · movimiento (la explicación está en css/efectos.css).
   Sin este archivo la página se ve entera y quieta. Lo que hace:
   1. Un solo reloj para todo lo que sigue al scroll.
   2. Da inercia a la rueda del ratón para que la página se deslice.
   3. El «pintor»: el repuesto para los navegadores que no saben atar una
      animación de CSS al scroll. La deja en pausa y le pone el instante que toca.
   4. Avisa de lo que entra en pantalla para que se imprima «capa a capa».
   5. Retira por capas la foto anterior al cambiar de una a otra (portada y ficha).
   6. Enseña piezas girando foto a foto sin frenar la página.
   7. Con eso mueve la escena que va del boceto a la pieza impresa y la figura
      del logo en 3D, que se vuelve hacia quien pasa. */
(() => {
  'use strict';
  const raiz = document.documentElement;
  const $ = s => document.querySelector(s);
  const pide = new URLSearchParams(location.search).get('motor');
  const quieto = pide === 'quieto' || (!pide && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const sabe = !!window.CSS && CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  const api = window.mzEfectos = { motor: 'quieto', refresca() {}, limpia() {} };
  if (quieto || !window.IntersectionObserver || !document.getAnimations) { raiz.classList.add('quieto'); return; }

  const raton = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const limita = v => v < 0 ? 0 : v > 1 ? 1 : v;
  // Se acerca a la meta frenando: en «freno» milisegundos recorre dos tercios de lo que falta.
  const acerca = (de, a, pasa, freno) => de + (a - de) * (1 - Math.exp(-pasa / freno));
  const crea = (etiqueta, clase) => Object.assign(document.createElement(etiqueta), { className: clase });
  const boquilla = () => {
    const linea = crea('i', 'boquilla');
    linea.append(document.createElement('i'));
    return linea;
  };
  // En el móvil la barra del navegador cambia el alto a cada rato: solo cuenta que cambie el ancho.
  const alCambiarAncho = fn => {
    let ancho = innerWidth;
    addEventListener('resize', () => { if (raton || innerWidth !== ancho) { ancho = innerWidth; fn(); } });
  };
  raiz.classList.add('mov');
  api.motor = sabe && pide !== 'pintor' ? 'nativo' : 'pintor';

  /* ── 1. El reloj ────────────────────────────────────────────────────────── */
  // La posición se lee una vez por fotograma y después se escribe: el navegador
  // nunca tiene que recolocar la página dos veces para el mismo fotograma.
  const siguen = [];
  let pedido = 0, ultima = -1, movida = 0, antes = 0;
  const avisa = ahora => {
    cancelAnimationFrame(pedido);
    pedido = 0;
    const y = scrollY, pasa = ahora - antes > 100 ? 16 : Math.max(0, ahora - antes);
    antes = ahora;
    if (y !== ultima) { ultima = y; movida = ahora; }
    for (const fn of siguen) fn(y, pasa, ahora - movida > 90); // posición, ms desde la vez anterior y si está quieta
  };
  const pideCuadro = () => { if (!pedido) pedido = requestAnimationFrame(avisa); };
  addEventListener('scroll', pideCuadro, { passive: true });

  /* ── 2. La rueda del ratón se desliza ───────────────────────────────────── */
  // Una rueda avanza a golpes: aquí cada golpe empuja la página y ella llega con
  // inercia. Los móviles y los paneles táctiles ya lo hacen solos: no se tocan.
  if (raton) {
    const INERCIA = 110; // ms que tarda en recorrer dos tercios de lo que falta
    let destino = 0, sitio = 0, puesto = 0, previa = 0, rueda = 0;
    let panel = false, ultimo = -1e4, sobre = null, ajena = false;
    const para = () => { cancelAnimationFrame(rueda); rueda = 0; };
    const fondo = () => raiz.scrollHeight - innerHeight;
    // Una ventana abierta o una caja con scroll propio se mueven como siempre. Firefox no declara el del cuadro de texto.
    const esAjena = el => {
      if (document.querySelector('dialog[open]')) return true;
      for (; el instanceof Element && el !== document.body; el = el.parentElement) {
        if (el.scrollHeight > el.clientHeight + 1 && (el.tagName === 'TEXTAREA' || /auto|scroll/.test(getComputedStyle(el).overflowY))) return true;
      }
      return false;
    };
    const desliza = ahora => {
      // Si otra cosa ha movido la página (un enlace, la barra), se le deja a ella.
      if (Math.abs(scrollY - puesto) > 2) return para();
      const pasa = Math.min(40, Math.max(1, ahora - previa));
      previa = ahora;
      destino = Math.min(destino, fondo());
      sitio = acerca(sitio, destino, pasa, INERCIA);
      const llega = Math.abs(destino - sitio) < .5;
      if (llega) sitio = destino;
      scrollTo({ top: sitio, behavior: 'instant' });
      puesto = scrollY;
      rueda = llega ? 0 : requestAnimationFrame(desliza);
      avisa(ahora);
    };
    addEventListener('wheel', e => {
      if (e.defaultPrevented || !e.cancelable || e.ctrlKey || e.metaKey || e.shiftKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      // Ampliada con un pellizco, solo el navegador sabe mover la ventana dentro de la página.
      if (window.visualViewport?.scale > 1.01) return para();
      // El panel táctil da el recorrido exacto, sin redondear a pasos de rueda. Se decide al empezar cada gesto.
      const exacto = e.deltaMode === 0 && (e.wheelDeltaY === -3 * e.deltaY || e.wheelDeltaY === -e.deltaY);
      const empieza = e.timeStamp - ultimo > 300;
      ultimo = e.timeStamp;
      if (empieza) panel = exacto; else if (!exacto) panel = false;
      if (panel) return;
      if (empieza || e.target !== sobre) { sobre = e.target; ajena = esAjena(sobre); }
      if (ajena) return;
      e.preventDefault();
      const paso = e.deltaMode === 1 ? e.deltaY * 38 : e.deltaMode === 2 ? e.deltaY * innerHeight * .9 : e.deltaY;
      if (!rueda) { sitio = destino = puesto = scrollY; previa = performance.now(); }
      destino = Math.max(0, Math.min(fondo(), destino + paso));
      if (!rueda && destino !== sitio) rueda = requestAnimationFrame(desliza);
    }, { passive: false });
    for (const suceso of ['keydown', 'pointerdown', 'hashchange', 'blur']) addEventListener(suceso, para);
  }

  /* ── 3. El pintor ───────────────────────────────────────────────────────── */
  if (api.motor === 'pintor') {
    raiz.classList.add('pintor');
    const regla = document.body.appendChild(crea('i', 'fx-regla'));
    const piezas = new Map();
    let alto = 0, tope = 0, medir = 0;
    const arriba = el => { let y = 0; for (let e = el; e; e = e.offsetParent) y += e.offsetTop; return y; };
    // Tramo de scroll (en píxeles de página) que ocupa cada nombre de rango para una caja.
    const tramo = (nombre, t, h) => {
      const dentro = h <= alto ? [t + h - alto, t] : [t, t + h - alto];
      return nombre === 'cover' ? [t - alto, t + h]
        : nombre === 'contain' ? dentro
        : nombre === 'entry' ? [t - alto, dentro[0]]
        : [dentro[1], t + h];
    };
    const RANGO = /^(cover|contain|entry|exit)\s+(-?[\d.]+)%\s+(cover|contain|entry|exit)\s+(-?[\d.]+)%$/;
    const LARGO = /^(-?[\d.]+)(px|%)\s+(-?[\d.]+)(px|%)$/;

    const pinta = y => {
      for (const p of piezas.values()) {
        const t = p.hasta > p.desde ? limita((y - p.desde) / (p.hasta - p.desde)) : (y >= p.desde ? 1 : 0);
        if (t !== p.t) { p.t = t; p.an.currentTime = t * p.dur; }
      }
    };
    const mide = () => {
      alto = regla.offsetHeight || innerHeight;
      tope = Math.max(1, raiz.scrollHeight - alto);
      // Primero se lee todo y después se escribe: la página se recoloca una sola vez.
      for (const p of piezas.values()) {
        const rango = getComputedStyle(p.el, p.pseudo || null).getPropertyValue('--rango').trim() || 'entry 0% cover 30%';
        p.dur = p.an.effect.getComputedTiming().duration || 1000;
        if (p.el.classList.contains('en-pagina')) {
          const m = LARGO.exec(rango) || [0, 0, '%', 100, '%'];
          const punto = (n, u) => u === 'px' ? +n : n / 100 * tope;
          p.desde = punto(m[1], m[2]); p.hasta = punto(m[3], m[4]);
        } else {
          const t = arriba(p.el), h = p.el.offsetHeight;
          const m = RANGO.exec(rango) || [0, 'entry', 0, 'cover', 30];
          const a = tramo(m[1], t, h), b = tramo(m[3], t, h);
          p.desde = a[0] + (a[1] - a[0]) * m[2] / 100;
          p.hasta = b[0] + (b[1] - b[0]) * m[4] / 100;
        }
        p.t = -1;
      }
      pinta(scrollY);
    };
    const recoge = () => {
      medir = 0;
      const vivas = new Set();
      for (const an of document.getAnimations()) {
        const el = an.effect && an.effect.target;
        if (!el || !an.animationName || !el.classList.contains('fx')) continue;
        vivas.add(an);
        if (!piezas.has(an)) { an.pause(); piezas.set(an, { an, el, pseudo: an.effect.pseudoElement, t: -1 }); }
      }
      for (const an of [...piezas.keys()]) if (!vivas.has(an)) piezas.delete(an);
      mide();
    };
    const pideMedir = () => { if (!medir) medir = requestAnimationFrame(recoge); };
    siguen.push(pinta);
    alCambiarAncho(pideMedir);
    addEventListener('load', pideMedir);
    addEventListener('pageshow', pideMedir);
    if (window.ResizeObserver) new ResizeObserver(pideMedir).observe(document.body);
    new MutationObserver(pideMedir).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'open'] });
    document.fonts.ready.then(pideMedir);
    recoge();
    api.refresca = pideMedir;
    Object.defineProperty(api, 'piezas', { get: () => piezas.size });
  }

  /* ── 4. Lo que entra en pantalla se imprime ─────────────────────────────── */
  const vistos = new IntersectionObserver(entradas => {
    for (const e of entradas) {
      // También cuenta lo que ya quedó por encima al llegar con un enlace a media página.
      if (!e.isIntersecting && e.boundingClientRect.bottom > 0) continue;
      vistos.unobserve(e.target);
      // Espera a su foto: con datos móviles llegaba tarde y se imprimía el hueco.
      const foto = e.target.querySelector('.capa img'), ya = () => e.target.classList.add('visto');
      if (!foto || foto.complete && foto.naturalWidth) { ya(); continue; }
      foto.loading = 'eager';
      foto.decode().then(ya, ya);
    }
  }, { threshold: .3 });
  for (const el of document.querySelectorAll('.imprime')) {
    const capa = el.querySelector('.capa'), foto = capa.querySelector('img');
    if (foto) {
      // Debajo, la misma peana con la pieza solo a línea: lo que se imprime es la pieza sobre su boceto.
      const boceto = Object.assign(crea('img', 'boceto'), { alt: '', loading: 'lazy', decoding: 'async' });
      boceto.src = foto.getAttribute('src').replace(/\.webp$/, '-boceto.webp');
      capa.before(boceto);
      el.append(boquilla());
    }
    vistos.observe(el);
  }

  /* ── 5. Una foto releva a otra ──────────────────────────────────────────── */
  // La página cambia al momento. Encima queda un calco de la foto anterior, que
  // se retira por capas de abajo arriba cuando la nueva ya está lista.
  let retira = null;
  api.limpia = () => { if (retira) retira(); };
  api.imprime = (foto, cambia) => {
    api.limpia();
    if (!foto.complete || !foto.naturalWidth) return cambia();
    const tinta = crea('div', 'tinta'), capa = crea('div', 'capa'), calco = new Image();
    const { objectFit, objectPosition } = getComputedStyle(foto);
    // El calco es la misma foto que ya está en pantalla: el navegador no tiene que volver a descomprimirla.
    Object.assign(calco, { alt: '', decoding: 'sync', src: foto.currentSrc || foto.src });
    if (!calco.complete) return cambia();
    Object.assign(calco.style, { objectFit, objectPosition });
    capa.style.background = getComputedStyle(foto.parentNode).backgroundColor;
    capa.append(calco);
    tinta.append(capa, boquilla());
    foto.after(tinta);
    cambia();
    const quita = retira = () => { tinta.remove(); if (retira === quita) retira = null; };
    capa.addEventListener('animationend', e => { if (e.target === capa) quita(); });
    const empieza = () => { if (retira === quita) { tinta.classList.add('va'); setTimeout(quita, 1500); } };
    Promise.race([foto.decode(), new Promise(ya => setTimeout(ya, 1500))]).then(empieza, empieza);
  };

  /* ── 6. Piezas que giran foto a foto ────────────────────────────────────── */
  // Las fotos llegan comprimidas y se quedan así. Un obrero las descomprime en su propio
  // hilo, y solo las que rodean a la que se ve: ni frenan el scroll ni llenan la memoria.
  let obrero = null, turno = 0;
  const encargos = new Map();
  const descomprime = datos => {
    if (obrero === null) {
      try {
        obrero = new Worker(URL.createObjectURL(new Blob(['onmessage=({data:[n,b]})=>createImageBitmap(b).then(m=>postMessage([n,m],[m]),()=>postMessage([n]))'], { type: 'text/javascript' })));
        obrero.onmessage = ({ data: [n, mapa] }) => { encargos.get(n)(mapa); encargos.delete(n); };
        // Si el navegador no deja tener obrero, se hace aquí mismo.
        obrero.onerror = () => { obrero = false; for (const listo of encargos.values()) listo(); encargos.clear(); };
      } catch { obrero = false; }
    }
    if (!obrero) return createImageBitmap(datos).catch(() => null);
    return new Promise(listo => { encargos.set(++turno, listo); obrero.postMessage([turno, datos]); });
  };
  const rollo = ({ serie, cuantas, marco, vuelta, freno }) => {
    const ALREDEDOR = 7;
    let datos = null, mapas = [], tela = null, una = null, otra = null, dibujada = 0, va = 0;
    const en = n => vuelta ? (n + cuantas) % cuantas : n; // en una vuelta entera, tras la última viene la primera
    const cerca = (n, k) => k ? [en(n + k), en(n - k)] : [en(n)];
    const lejos = (i, n) => { const d = Math.abs(i - n); return vuelta ? Math.min(d, cuantas - d) : d; };
    // Libera las que quedan lejos de «n»; sin «n», todas.
    const suelta = n => mapas.forEach((m, i) => { if (m && m.close && !(lejos(i, n) <= ALREDEDOR + 3)) { m.close(); mapas[i] = null; } });
    const prepara = n => {
      for (let k = 0; k <= ALREDEDOR; k++) for (const i of cerca(n, k)) {
        if (!datos || !datos[i] || mapas[i]) continue;
        mapas[i] = 'viene';
        descomprime(datos[i]).then(m => { mapas[i] = m || null; if (yo.activo) pideCuadro(); else suelta(); });
      }
      suelta(n);
    };
    // La foto pedida o, si aún no está, la más cercana de las que ya hay.
    const lista = n => { for (let k = 0; k < 4; k++) for (const i of cerca(n, k)) if (mapas[i] && mapas[i].close) return mapas[i]; };
    const yo = {
      activo: false,
      async carga() {
        if (datos || !window.createImageBitmap || (navigator.connection && navigator.connection.saveData)) return;
        datos = [];
        const de = serie(); // la misma medida para todas: mezcladas, el giro daba saltos
        // Primero una de cada cuatro: con mala cobertura ya hay giro, y se va afinando.
        for (const salto of [4, 2, 1]) {
          await Promise.all(Array.from({ length: Math.ceil(cuantas / salto) }, async (_, k) => {
            const i = k * salto;
            if (datos[i]) return;
            try {
              const r = await fetch(de + String(i).padStart(2, '0') + '.webp', { priority: 'low' });
              if (r.ok) datos[i] = await r.blob();
            } catch { /* Sin esa foto se enseña la más cercana. */ }
          }));
          // Sin conexión (o si se cambia de página a media carga) no insiste: lo intentará la próxima vez.
          if (!datos.some(Boolean)) { datos = null; return; }
          if (yo.activo) pideCuadro();
        }
      },
      prepara,
      // Lleva la pieza hacia la posición «v». Devuelve si todavía le queda camino.
      gira(v, pasa, quieta) {
        const meta = quieta ? Math.round(v) : v, falta = Math.abs(meta - va); // parada se queda en una foto entera: nítida
        va = falta < .03 || (vuelta && falta > cuantas / 2) ? meta : acerca(va, meta, pasa, freno);
        const x = Math.round(va * 16) / 16, n = Math.floor(x);
        prepara(en(n));
        if (x || tela) {
          // Entre dos posiciones se funden las dos: el giro no va a pasos.
          const mezcla = limita((x - n - .2) / .6), a = lista(n), b = mezcla ? lista(n + 1) : null;
          if (a && (x !== dibujada || a !== una || b !== otra)) {
            if (!tela) {
              const lienzo = document.createElement('canvas');
              lienzo.width = lienzo.height = a.width;
              lienzo.setAttribute('aria-hidden', 'true');
              tela = lienzo.getContext('2d', { alpha: false });
              marco.append(lienzo);
            }
            dibujada = x; una = a; otra = b;
            const lado = tela.canvas.width;
            tela.globalAlpha = 1;
            tela.drawImage(a, 0, 0, lado, lado);
            if (b && b !== a) { tela.globalAlpha = mezcla; tela.drawImage(b, 0, 0, lado, lado); }
          }
        }
        return va !== meta;
      },
      apaga() { yo.activo = false; suelta(); una = otra = null; }
    };
    return yo;
  };
  // Dos medidas de cada foto: para móvil y para pantalla grande.
  const talla = () => matchMedia('(max-width: 840px)').matches ? 'm/' : 'g/';

  /* ── 7. De la idea a la pieza ───────────────────────────────────────────── */
  const giro = $('#giro');
  if (giro) {
    const fija = giro.querySelector('.giro-fija');
    const caja = giro.querySelector('.giro-caja');
    const pieza = giro.querySelector('.giro-pieza');
    const boceto = pieza.querySelector('.giro-boceto');
    const papel = boceto.querySelector('.papel');
    const trazos = [...boceto.querySelectorAll('g path')];
    const capa = pieza.querySelector('.capa');
    const dentro = capa.firstElementChild;
    const foto = dentro.querySelector('img');
    // Solo se cambian las letras del rótulo, no el elemento: el pintor vigila los elementos nuevos.
    const estado = giro.querySelector('.giro-estado').appendChild(document.createTextNode(''));
    const pasos = [...giro.querySelectorAll('.giro-pasos li')];
    const marcas = [...giro.querySelectorAll('.giro-marcas i')];
    const linea = boquilla(), destello = linea.firstElementChild;
    capa.after(linea);
    // Ancho de la pieza en cada capa, de abajo arriba, en % de la imagen: por ahí pasa la boquilla.
    const silueta = pieza.dataset.silueta.split(' ').map(par => par.split(',').map(Number));
    const CAPAS = silueta.length, SUELO = 85.5, CIMA = 16.6, PASADAS = 8;
    // El boceto se dibuja al entrar. Ya fija, la escena tiene tres tramos: ajustar el tamaño, imprimir y girar.
    const AJUSTA = .26, ACABA = .64, MENOR = .8;
    // A media vuelta la pieza se ve igual: las fotos de 180° pasadas dos veces dan los 360°.
    const FOTOS = +pieza.dataset.fotos, VUELTAS = 2;
    const pase = rollo({ cuantas: FOTOS, marco: dentro, vuelta: true, freno: 45, serie: () => (foto.currentSrc || foto.src).replace(/\d\d\.webp$/, '') });
    // La escena persigue al scroll unos milisegundos por detrás: así se come los tirones de la mano.
    const SUAVE = 60;

    let vivo = false, hay = foto.complete && foto.naturalWidth > 0; // «hay»: la foto ya ha llegado
    let origen = 0, largo = 1, tope = 0, centro = 0, sitio = null;
    let trazado = -1, impreso = -1, paso = -1, rotulo = ''; // lo último que se pintó

    siguen.push((y, pasa, quieta) => {
      if (!vivo || !pase.activo) return;
      const meta = origen - y, falta = sitio === null ? 1e6 : Math.abs(meta - sitio);
      sitio = falta < .5 || falta > innerHeight ? meta : acerca(sitio, meta, pasa, SUAVE);
      const sigue = pase.gira(pinta(sitio), pasa, quieta);
      if (sigue || !quieta || sitio !== meta) pideCuadro();
    });
    // «arriba» es la distancia de la escena al borde superior de la pantalla.
    const pinta = arriba => {
      const p = (tope - arriba) / largo;

      // 1. Los trazos del boceto, uno detrás de otro, hasta que la escena se queda fija.
      const entra = innerHeight - centro;
      const d = limita((entra - arriba) / (entra - tope));
      if (d !== trazado) {
        trazado = d;
        papel.style.opacity = d;
        trazos.forEach((t, i) => { t.style.strokeDashoffset = 1.02 * (1 - limita(d * 1.7 - i / trazos.length * .7)); });
      }
      // 2. El boceto crece hasta su tamaño.
      const a = limita(p / AJUSTA);
      boceto.style.transform = a < 1 ? 'scale(' + (MENOR + (1 - MENOR) * a).toFixed(4) + ')' : '';

      // 3. Se imprime de la peana hacia arriba. Sin la foto todavía, se queda en el boceto.
      const f = hay ? limita((p - AJUSTA) / (ACABA - AJUSTA)) : 0, imprimiendo = f > 0 && f < 1;
      if (f !== impreso) {
        impreso = f;
        const y = f === 1 ? 0 : f ? SUELO - (SUELO - CIMA) * f : 100;
        capa.style.transform = y ? 'translateY(' + y.toFixed(3) + '%)' : '';
        dentro.style.transform = y ? 'translateY(' + (-y).toFixed(3) + '%)' : '';
        linea.style.opacity = imprimiendo ? 1 : 0;
        if (imprimiendo) {
          const k = f * (CAPAS - 1), n = Math.floor(k), sig = silueta[Math.min(CAPAS - 1, n + 1)];
          const izq = silueta[n][0] + (sig[0] - silueta[n][0]) * (k - n), der = silueta[n][1] + (sig[1] - silueta[n][1]) * (k - n);
          // La boquilla va y viene frenando en cada borde.
          const v = (1 - Math.cos(f * PASADAS * Math.PI)) / 2;
          linea.style.transform = 'translateY(' + y.toFixed(3) + '%)';
          linea.style.setProperty('--izq', (izq / 100).toFixed(4));
          linea.style.setProperty('--ancho', ((der - izq) / 100).toFixed(4));
          destello.style.transform = 'translateX(calc(' + (izq + (der - izq) * v).toFixed(2) + '% - 17px))';
        }
      }

      // 4. Ya impresa, da una vuelta entera.
      const g = limita((p - ACABA - .02) / (.98 - ACABA));
      const r = f === 1 ? Math.round(g * 72) * 5 + '°' : f ? 'Capa ' + Math.ceil(f * CAPAS) + '/' + CAPAS
        : a > 0 ? 'Tamaño ' + Math.round((MENOR + (1 - MENOR) * a) * 100) + ' %' : 'Boceto';
      if (r !== rotulo) { rotulo = r; estado.data = r; }
      const s = p < .04 ? 0 : p < AJUSTA + .03 ? 1 : 2;
      if (s !== paso) {
        paso = s;
        pasos.forEach((li, i) => li.classList.toggle('ahora', i === s));
        marcas.forEach((m, i) => m.classList.toggle('ahora', i === s));
      }
      return g * FOTOS * VUELTAS;
    };
    const situa = () => { origen = giro.getBoundingClientRect().top + scrollY; };
    const mide = () => {
      // Solo se queda fija si todo su contenido cabe en la pantalla (letra muy grande, móvil tumbado...).
      giro.classList.add('vivo');
      vivo = caja.offsetHeight + (parseFloat(getComputedStyle(fija).paddingTop) || 0) <= fija.clientHeight + 1;
      if (!vivo) {
        giro.classList.remove('vivo');
        capa.style.transform = dentro.style.transform = '';
        linea.style.opacity = 0;
      }
      trazado = impreso = paso = -1;
      largo = Math.max(1, giro.offsetHeight - fija.offsetHeight);
      tope = parseFloat(getComputedStyle(fija).top) || 0;
      const hueco = pieza.getBoundingClientRect();
      centro = hueco.top - fija.getBoundingClientRect().top + hueco.height / 2;
      sitio = null;
      situa();
      if (vivo) { pinta(origen - scrollY); pideCuadro(); }
    };
    // Al girar el móvil, la escena cambia de alto: lo que se estaba leyendo más abajo vuelve a su altura.
    const lineas = [...document.querySelectorAll('main > section')].filter(s => giro.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_FOLLOWING)
      .flatMap(s => [...s.querySelectorAll('h2, h3, p, li, summary, label, .clip')]);
    const cabecera = $('#cabecera');
    let leyendo = null, reposo = 0;
    addEventListener('scroll', () => {
      clearTimeout(reposo);
      reposo = setTimeout(() => {
        const linea = giro.getBoundingClientRect().bottom < innerHeight / 2 && lineas.find(e => e.getBoundingClientRect().top > cabecera.offsetHeight);
        leyendo = linea ? [linea, linea.getBoundingClientRect().top] : null;
      }, 160);
    }, { passive: true });
    alCambiarAncho(() => {
      mide();
      if (leyendo) scrollBy({ top: leyendo[0].getBoundingClientRect().top - Math.min(leyendo[1], innerHeight / 2), behavior: 'instant' });
    });
    addEventListener('load', mide);
    document.fonts.ready.then(mide);
    // Si algo de arriba crece (el catálogo completo, un filtro), la escena se ha movido de sitio.
    if (window.ResizeObserver) new ResizeObserver(() => { situa(); pideCuadro(); }).observe(document.body);
    // La capa que la imprime recorta la foto, y el navegador, creyendo que no se ve, no la pediría a tiempo.
    new IntersectionObserver(([e]) => { if (e.isIntersecting) foto.loading = 'eager'; }, { rootMargin: '200% 0px' }).observe(giro);
    foto.addEventListener('load', () => { hay = true; pideCuadro(); });
    // Chrome no dice qué medida ha elegido hasta que pide la foto: primero ella y después las demás, de la misma medida.
    new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      foto.loading = 'eager';
      const ya = () => pase.carga();
      foto.decode().then(ya, ya);
    }, { rootMargin: '60% 0px' }).observe(giro);
    new IntersectionObserver(([e]) => {
      giro.classList.toggle('cerca', e.isIntersecting);
      sitio = null;
      if (e.isIntersecting) { pase.activo = true; pideCuadro(); } else pase.apaga();
    }, { rootMargin: '30% 0px' }).observe(giro);
    mide();
    // Si se llegó con un ancla, la página acaba de crecer por encima: se vuelve a su sitio.
    // Al recargar o volver atrás no: ahí manda el punto donde se estaba (js/main.js).
    const vuelve = /reload|back/.test((performance.getEntriesByType('navigation')[0] || {}).type);
    const ancla = !vuelve && /^#[a-z][\w-]*$/.test(location.hash) && $(location.hash);
    if (ancla && giro.compareDocumentPosition(ancla) & Node.DOCUMENT_POSITION_FOLLOWING) ancla.scrollIntoView({ behavior: 'instant', block: 'start' });
  }

  /* ── 8. El logo en 3D se vuelve hacia quien pasa ────────────────────────── */
  // Se imprime en la misma pose que su boceto y entonces cobra vida: con el scroll
  // gira hasta mirar de frente y sigue hacia el texto.
  const figura = $('#figura');
  if (figura && figura.dataset.fotos) {
    const FOTOS = +figura.dataset.fotos, foto = figura.querySelector('.capa img');
    const pase = rollo({ cuantas: FOTOS, marco: figura, freno: 120, serie: () => foto.src.replace(/portada\/marca\.webp$/, 'giro/figura/' + talla()) });
    let origen = 0, recorre = 1, despierta = false;
    const mide = () => { const r = figura.getBoundingClientRect(); recorre = innerHeight + r.height; origen = r.top + scrollY - innerHeight; pideCuadro(); };
    siguen.push((y, pasa, quieta) => {
      if (!pase.activo || !despierta) return;
      const p = (y - origen) / recorre;
      if (pase.gira(limita((p - .3) / .62) * (FOTOS - 1), pasa, quieta) || !quieta) pideCuadro();
    });
    figura.addEventListener('animationend', e => { if (e.target.matches('.capa')) { despierta = true; pideCuadro(); } });
    if (window.ResizeObserver) new ResizeObserver(mide).observe(document.body);
    alCambiarAncho(mide);
    mide();
    new IntersectionObserver(([e]) => { if (e.isIntersecting) { foto.loading = 'eager'; pase.carga(); } }, { rootMargin: '90% 0px' }).observe(figura);
    new IntersectionObserver(([e]) => { if (e.isIntersecting) { pase.activo = true; pase.prepara(0); pideCuadro(); } else pase.apaga(); }, { rootMargin: '10% 0px' }).observe(figura);
  }

  /* ── El corazón late al guardar y el de la cabecera contesta ────────────── */
  const late = el => { if (el) el.animate([{ scale: 1 }, { scale: 1.34, offset: .35 }, { scale: .92, offset: .7 }, { scale: 1 }], { duration: 420, easing: 'ease-out' }); };
  document.addEventListener('click', e => {
    const boton = e.target.closest('.save, .bookmark');
    if (!boton || boton.getAttribute('aria-pressed') !== 'true') return;
    late(boton.querySelector('svg'));
    setTimeout(() => late($('.favorites svg')), 160);
  });
})();
