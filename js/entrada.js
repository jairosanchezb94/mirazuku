/* Mirazuku · la entrada: el robot del logo despierta, el destello le dibuja el
   anillo y salta a la cabecera. Solo transform y opacity, y todo con la misma
   hora de salida: lo mueve la gráfica aunque la página siga cargando. */
{ const funcion = () => {
  const raiz = document.documentElement, foto = document.querySelector('#scene'), logo = document.querySelector('.mz-logo');
  if (!raiz.classList.contains('entra')) return;
  // Si se llega tarde o con la página ya bajada, no hay función.
  if (scrollY > 4 || performance.now() - mzSale > 1500) return raiz.classList.remove('entra');

  /* Las piezas, sacadas del propio logo */
  const crea = (clase, ...hijos) => { const d = document.createElement('div'); d.className = clase; d.append(...hijos); return d; };
  const pieza = (cuales, x, y, w, h) => {
    const s = logo.cloneNode();
    s.removeAttribute('class');
    s.setAttribute('viewBox', [x, y, w, h].join(' '));
    s.style.cssText = `left:${x / 2.4}%;top:${y / 2.36}%;width:${w / 2.4}%;height:${h / 2.36}%`;
    for (const c of cuales.split(' ')) s.append(logo.querySelector('.mz-' + c).cloneNode());
    s.childNodes.forEach(p => p.removeAttribute('class'));
    return crea('', s);
  };
  const ojos = () => pieza('eye-l eye-r', 151, 114, 36, 36);
  const mirada = ojos(), parpado = crea('e-parpado', mirada), casco = pieza('helmet', 60, 70, 110, 115), cuerpo = pieza('body', 80, 183, 92, 41);
  const cabeza = crea('e-cabeza', casco, pieza('visor', 104, 84, 94, 92), parpado);
  const chispa = pieza('spark', 189, 30, 27, 32), orbita = crea('e-orbita', chispa);
  const medias = [-131.5, 48.5].map(a => {
    const fijo = crea('e-fijo', pieza('ring ring-tail', -.53, -.33, 240, 240)), gira = crea('e-gira', fijo), media = crea('e-media', gira);
    media.style.transform = `rotate(${a}deg)`;
    return [media, gira, fijo, a];
  });
  const pose = crea('e-pose', crea('e-anillo', ...medias.map(m => m[0])), cuerpo, cabeza, orbita);
  const sombra = crea('e-sombra'), atras = crea('e-peana'), delante = crea('e-peana');
  const jarrones = [1, 2, 3].map(n => crea('e-jarron e-j' + n));
  const set = crea('e-set', crea('e-prota', atras, sombra, pose, delante), ...jarrones), escena = crea('e-escena', set);
  // El que vuela es el logo entero, fuera de la portada para poder salir de ella.
  const ojosVuelo = ojos(), gesto = crea('', pieza('ring ring-tail body helmet visor spark', 0, 0, 240, 236), ojosVuelo), alto = crea('', gesto), vuelo = crea('e-vuelo', alto);
  jarrones.forEach(j => { j.style.backgroundImage = `url("${foto.currentSrc}")`; });
  foto.after(escena);
  document.body.append(vuelo);

  /* Medidas: una sola lectura, antes de empezar */
  const u = set.offsetWidth / 1440, a = pose.getBoundingClientRect(), b = logo.getBoundingClientRect(), anchoVentana = innerWidth;
  const ancho = a.width * .625, largo = ancho * 236 / 240, cx = a.left + a.width / 2, cy = a.top + a.height / 2;
  const dx = b.left + b.width / 2 - cx, dy = b.top + b.height / 2 - cy, mini = Math.min(b.width, b.height * 240 / 236) / ancho;
  vuelo.style.cssText = `width:${ancho}px;height:${largo}px;left:${cx - ancho / 2}px;top:${cy - largo / 2}px`;

  /* La coreografía: cada paso es [ms, valor, curva hasta el siguiente] */
  const VUELTA = 750, DURA = 630, SALTA = 1520, LLEGA = 2060, FIN = LLEGA + 180;
  const sale = 'cubic-bezier(.2,.8,.3,1)', va = 'cubic-bezier(.45,.05,.3,1)', cae = 'cubic-bezier(.5,0,.8,.5)';
  const vivas = [], t = 'transform', o = 'opacity';
  const mueve = (el, prop, pasos, extra) => {
    const cero = pasos[0][0], duration = pasos.at(-1)[0] - cero;
    const an = el.animate(pasos.map(([ms, v, easing = 'linear']) => ({ offset: (ms - cero) / duration, [prop]: v, easing })), { delay: cero, duration, fill: 'both', ...extra });
    an.pause();
    vivas.push(an);
  };
  const en = (x, y, sx, sy = sx) => `translate(${x * u}px,${y * u}px) scale(${sx},${sy})`;
  const ojo = (sy, sx = 1) => `scale(${sx},${sy})`, gira = g => `rotate(${g.toFixed(2)}deg)`;
  const mira = (x, y) => `translate(${x / 2.4}%,${y / 2.36}%)`, corte = (el, ms, antes) => mueve(el, o, [[ms, antes], [ms + 1, 1 - antes]]);
  // Lo que depende del destello: se calcula con los grados que lleva dados, con el retraso que se pida.
  const limita = v => Math.min(1, Math.max(0, v));
  const sigue = (tarda, valor, desde = VUELTA, hasta = VUELTA + DURA) => Array.from({ length: 25 }, (_, i) => {
    const ms = desde + (hasta - desde) * i / 24, g = 180 - 180 * Math.cos(Math.PI * limita((ms - tarda - VUELTA) / DURA)), r = (-41.5 - g) * Math.PI / 180;
    return [ms, valor(g, Math.cos(r), Math.sin(r), ms)];
  });

  try {
    // Asoma tras la peana, mira, brinca al ver el destello y se planta encima.
    mueve(pose, t, [[0, en(-76, 160, .6), sale], [370, en(-76, 26, 1.02), va], [490, en(-76, 34, 1), va], [640, en(-80, 32, 1), va], [710, en(-74, 44, .98), 'cubic-bezier(.2,.6,.4,1)'], [890, en(-36, -9, .7), va],
      [1110, en(0, 6, .625), sale], [1220, en(0, 0, .625), va], [1400, en(0, 0, .625), va], [SALTA - 30, en(0, 18, .665, .565), cae], [SALTA + 20, en(0, -4, .6, .68)]]);
    corte(pose, SALTA + 20, 1);
    corte(delante, 890, 1);
    mueve(cabeza, t, [[30, gira(9), va], [410, gira(-2), va], [550, gira(-7), va], [660, gira(-7), va], ...sigue(110, (g, c) => gira(1 + 8 * c * limita((450 - g) / 90)), 760, SALTA)]);

    // Los ojos se encienden, parpadean, leen el titular y siguen al destello.
    mueve(parpado, o, [[210, 0], [270, 1]]);
    mueve(parpado, t, [[210, ojo(.06, 1.2), sale], [330, ojo(1.12), va], [400, ojo(1), va], [445, ojo(.08, 1.1), va], [520, ojo(1), va], [660, ojo(.92), sale], [750, ojo(1.24, 1.06), va], [950, ojo(1), va], [1400, ojo(1), va], [1445, ojo(.08, 1.1), va], [SALTA, ojo(1)]]);
    mueve(mirada, t, [[430, mira(-4, 1), va], [560, mira(-25, -4), va], [670, mira(-25, -2), sale], [770, mira(-.5, -8.3)], ...sigue(50, (g, c, s) => mira(-11 + 14 * c, -1 + 11 * s), 790, 1450)]);

    // El destello da la vuelta y deja el anillo detrás: dos medias ventanas que giran.
    corte(chispa, 630, 0);
    mueve(chispa, t, sigue(0, (g, c, s, ms) => `${gira(g)} scale(${1.7 * (1 - (1 - limita((ms - 630) / 150)) ** 3) - .7 * limita((ms - 1340) / 90)})`, 630, 1450));
    mueve(orbita, t, sigue(0, g => gira(-g)));
    medias.forEach(([media, ventana, fijo, grados], i) => {
      const tramo = g => 180 * limita(g / 180 - i);
      corte(media, VUELTA + DURA / 2 * i, 0);
      mueve(ventana, t, sigue(0, g => gira(180 - tramo(g))));
      mueve(fijo, t, sigue(0, g => gira(tramo(g) - 180 - grados)));
    });

    // Casco y cuerpo encajan.
    corte(casco, 1060, 0);
    mueve(casco, t, [[1060, 'translate(-16%,-9%) rotate(-24deg)', sale], [1210, 'translate(1.2%,.6%) rotate(3deg)', va], [1310, 'none']]);
    corte(cuerpo, 1150, 0);
    mueve(cuerpo, t, [[1150, 'translateY(13%)', sale], [1290, 'translateY(-1.6%)', va], [1380, 'none']]);
    mueve(sombra, o, [[940, 0, va], [1140, 1], [SALTA, 1, sale], [SALTA + 160, 0]]);

    // El salto: x, y y el gesto van cada uno a su ritmo, y juntos hacen el arco.
    corte(vuelo, SALTA + 20, 0);
    mueve(vuelo, t, [[SALTA + 20, 'none', 'cubic-bezier(.5,.05,.55,.95)'], [LLEGA, `translateX(${dx}px)`]]);
    mueve(alto, t, [[SALTA + 20, en(0, -4, 1), 'cubic-bezier(.35,.35,.5,1)'], [LLEGA - 90, `translateY(${dy - 13}px)`, cae], [LLEGA, `translateY(${dy}px)`]]);
    mueve(gesto, t, [[SALTA + 20, 'rotate(0deg) scale(.96,1.088)', sale], [SALTA + 170, 'rotate(-13deg) scale(.72,.76)', 'cubic-bezier(.3,.3,.4,1)'], [LLEGA, `rotate(0deg) scale(${mini})`]]);
    mueve(ojosVuelo, t, [[SALTA + 20, mira(-.5, -8.3), va], [SALTA + 220, mira(-22, -9)]]);

    // Aterriza el logo de verdad, que ya estaba en su sitio, aún mirando alrededor.
    corte(alto, LLEGA, 1);
    corte(logo, LLEGA, 0);
    mueve(logo, t, [[LLEGA, 'none', sale], [LLEGA + 50, 'translateY(3px) scale(1.09,.88)', va], [LLEGA + 120, 'translateY(-3px) scale(.97,1.05)', va], [FIN, 'none']], { fill: 'none' });
    mueve(logo.querySelector('.mz-ojos'), t, [[LLEGA, 'translate(-22px,-9px)', va], [LLEGA + 90, 'translate(-20px,8px)', va], [FIN, 'none']], { fill: 'none' });

    // La peana se hunde con el impulso y los jarrones brotan del suelo.
    mueve(atras, t, [[SALTA - 60, 'none', va], [SALTA + 50, 'scale(1.03,.9)', cae], [SALTA + 210, 'scale(.9,0)']]);
    jarrones.forEach((j, n) => {
      const i = SALTA + 140 - 65 * n;
      mueve(j, t, [[i, 'scale(.5,0)', sale], [i + 220, 'scale(.95,1.06)', va], [i + 310, 'scale(1.02,.98)', va], [i + 390, 'none']]);
    });
    mueve(foto.parentNode, o, [[LLEGA - 50, 1], [FIN - 10, 0]], { pseudoElement: '::before' });
    raiz.classList.add('e-va');
  } catch {
    // Si a este navegador le falta algo, no hay función y la portada queda como siempre.
    vivas.forEach(an => an.cancel());
    escena.remove();
    vuelo.remove();
    return raiz.classList.remove('entra');
  }

  /* Final, o salida rápida si alguien toca algo */
  let fin = 0;
  const avisos = ['wheel', 'touchmove', 'keydown', 'pointerdown', 'scroll', 'resize'];
  const recoge = () => {
    raiz.classList.remove('entra', 'e-va');
    escena.remove();
    vuelo.remove();
    vivas.forEach(an => an.cancel());
    avisos.forEach(n => removeEventListener(n, prisa));
  };
  const prisa = ({ type }) => {
    // La barra del navegador del móvil cambia el alto: eso no cuenta.
    if (type === 'resize' && innerWidth === anchoVentana || type === 'scroll' && scrollY < 5) return;
    avisos.forEach(n => removeEventListener(n, prisa));
    clearTimeout(fin);
    const ya = vivas[0].currentTime;
    if (ya > SALTA) vivas.forEach(an => an.updatePlaybackRate(Math.max(1, (FIN - ya) / 230)));
    else {
      // El robot se queda quieto mientras se funde.
      vivas.forEach(an => an.pause());
      [[escena, 0], [logo, 1], [foto.parentNode, 0, '::before']].forEach(([el, opacity, pseudoElement]) => vivas.push(el.animate({ opacity }, { duration: 220, fill: 'forwards', pseudoElement })));
    }
    fin = setTimeout(recoge, 240);
  };
  avisos.forEach(n => addEventListener(n, prisa, { passive: true }));
  // El reloj arranca con el primer pintado de verdad.
  const arranca = () => {
    if (fin) return;
    const cero = document.timeline.currentTime;
    vivas.forEach(an => { an.startTime = cero; });
    fin = setTimeout(recoge, FIN + 40);
  };
  setTimeout(arranca, 700);
  try { new PerformanceObserver(arranca).observe({ type: 'paint', buffered: true }); } catch { /* Apagado a mano en algún navegador: arranca el reloj de arriba. */ }
};
// En una pestaña abierta en segundo plano, espera a que haya alguien mirando.
document.hidden ? document.addEventListener('visibilitychange', funcion, { once: true }) : funcion(); }
