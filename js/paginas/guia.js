'use strict';
/* Pantalla Guía y sus ventanas */

/* Guía: cuenta las semanas desde que la familia tocó "Empezar" */
const semanasGuia = () => { const w = nSemana(lunes(hoy())); return S.inicio ? Math.max(0, w - S.inicio - S.repes.filter(x => x < w).length) : 0; };
const pasoGuia = () => semanasGuia() % PASOS_GUIA.length;

/* ---------- Guía: cinco partes ---------- */
const PARTES = { plan: 'Nuestro plan', hambre: 'Tengo hambre', mover: 'Moverme', fuera: 'Comida rápida', mente: 'Mentalidad' };
const quienes = q => `<div class="chips quienes" role="group" aria-label="Para quién">${FAMILIA.map(p => `<button data-a="quien" data-v="${p.id}" aria-pressed="${p === q}">${p.nombre}</button>`).join('')}</div>`;
const semanaHoy = () => nSemana(lunes(hoy()));
const logrados = w => (S.dias[w] || []).filter(Boolean).length;
const puntos = xs => `<ul class="reglas">${xs.map(x => `<li>${icono('si')}<span>${x}</span></li>`).join('')}</ul>`;
/* Los siete días de la semana: se toca el día en que se logró */
function tira() {
  const w = semanaHoy(), n = logrados(w), d = S.dias[w] || [];
  return `<div class="tira"><h3>¿Lo hicimos?</h3><div>${DIAS.map((t, i) => `<button data-a="logro" data-v="${i}" aria-pressed="${!!d[i]}" aria-label="${t}" ${i > nDia(hoy()) ? 'disabled' : ''} class="${i === nDia(hoy()) ? 'es' : ''}"><small>${t[0]}</small><i>${d[i] ? icono('si') : ''}</i></button>`).join('')}</div>
    <p>${n === 0 ? 'Toca el día en que lo logren. No tiene que ser perfecto.' : n < 4 ? `${n === 1 ? 'Va un día' : `Van ${n} días`}. Cada uno cuenta.` : n < 7 ? `Van ${n} días. Ya es una buena semana.` : 'Los siete días. Felicitaciones a todos.'}</p></div>`;
}
const G = {
  plan(q, g) {
    const n = pasoGuia(), x = PASOS_GUIA[n], fin = S.inicio && semanasGuia() >= PASOS_GUIA.length, w = semanaHoy(), tot = PASOS_GUIA.length;
    const pasada = logrados(w - 1), sugiere = S.inicio && w - 1 >= S.inicio && pasada > 0 && pasada < 4 && !S.repes.includes(w - 1) && S.sigue !== w;
    const hecho = i => fin || (S.inicio && i < n);
    return `<section class="band sin"><div class="plan"><div class="lado" aria-live="polite">
        <p class="cual">${fin ? 'Terminaron los pasos. Este es de repaso' : S.inicio ? `Esta semana, paso ${n + 1} de ${tot}` : `El primer paso de ${tot}`}</p>
        <h2>${x.t}</h2><p>${x.que}</p><p class="por">${x.por}</p>
        ${sugiere ? `<div class="sugiere"><p>La semana pasada fueron ${pasada} ${pasada === 1 ? 'día' : 'días'}. ¿Repetimos ese paso?</p><div class="fila"><button class="pri" data-a="repasar">Repetirlo</button><button class="claro" data-a="seguir">Seguir con este</button></div></div>` : ''}
        ${S.inicio ? tira() : ''}
        <div class="fila">${S.inicio ? (sugiere ? '' : `<button class="claro" data-a="repetir">${S.repes.includes(w) ? icono('si') + ' La próxima semana se repite' : 'Repetirlo la próxima semana'}</button>`) : '<button class="pri" data-a="empezar">Empezar esta semana</button>'}</div></div>
        <div class="escena">${escena(n)}</div></div>
      <div class="como"><div><h3>Cómo hacerlo fácil</h3>${puntos(x.ideas)}</div><div><h3>Si cuesta</h3><p>${x.cuesta}</p></div><div><h3>Con los niños</h3><p>${x.ninos}</p></div></div></section>
      <section class="band sin"><h2 class="gran">El camino completo</h2><p>Toca cualquiera para leerlo. No hay que esperar a su semana.</p>
        <div class="camino">${FASES.map((f, j) => `<div><h3>${f}</h3><ol>${PASOS_GUIA.slice(j * 4, j * 4 + 4).map((y, i) => { const k = j * 4 + i; return `<li class="${hecho(k) ? 'hecho' : k === n ? 'ahora' : ''}"><button data-a="paso8" data-v="${k}" aria-haspopup="dialog"><span>${hecho(k) ? icono('si') : k + 1}</span>${y.t}</button></li>`; }).join('')}</ol></div>`).join('')}</div></section>
      <section class="band suave"><h2 class="gran">Para cada uno</h2>${quienes(q)}
        <div class="persona"><div><small>${q.grupo}</small><h3>${g.meta}</h3>${puntos(g.hacer)}</div>
        <div><h3>Si le da hambre</h3><p>${g.hambre}</p><h3>Con la comida rápida</h3><p>${g.rapida}</p>${g.ojo ? `<h3>Para tener en cuenta</h3><p>${g.ojo}</p>` : ''}</div></div>
        <p class="nota"><b>Con calma.</b> ${AVISO_GUIA}</p></section>`;
  },

  hambre(q, g) {
    const r = HAMBRE[V.siente];
    return `<section class="band sin">${quienes(q)}
      ${q.ayuno ? `<div class="siente"><div><h2>¿Qué está pasando?</h2><div class="opciones">${HAMBRE.map((h, i) => `<button data-a="siente" data-v="${i}" aria-pressed="${i === V.siente}">${h.s}</button>`).join('')}</div></div>
        <div class="respuesta" aria-live="polite">${r ? `<h2>${r.t}</h2><p>${r.x}</p>` : `<h2>Toca lo que sientes</h2><p>Tener hambre no es fallar. Es una señal, y casi siempre tiene una respuesta sencilla.</p>`}<p class="tip"><b>Para ${baja(q.nombre)}.</b> ${g.hambre}</p></div></div>`
      : `<div class="respuesta sola"><h2>Si un ${baja(q.nombre)} tiene hambre, come</h2><p>${g.hambre}</p></div>`}</section>
      <section class="band suave"><h2 class="gran">Meriendas que llenan</h2><p>Listas en menos de cinco minutos.${q.id === 'nina' ? ' Para los pequeños, todo en trocitos y el queso en tajada delgada.' : ''}</p>
        <div class="meriendas">${MERIENDAS.map(m => `<div>${ilustrar({ id: m.id || '', ing: m.ing }, { solo: m.solo, huevo: m.h })}<h3>${m.n}</h3><p>${m.d}</p></div>`).join('')}</div></section>`;
  },

  mover(q, g) {
    const s = V.suave === null ? q.id === 'mayor' : V.suave;
    return `<section class="band sin">${quienes(q)}
      <div class="plan mover"><div class="lado"><p class="cual">Para ${baja(q.nombre)}</p><h2>${g.fuerza ? 'Fuerza en casa, 15 minutos' : 'Moverse es jugar'}</h2><p>${g.mover}</p>
        ${g.fuerza ? `<div class="fila"><button class="pri" data-a="rutina">Empezar la rutina</button>${seg('suave', { false: 'Normal', true: 'Más suave' }, s)}</div>` : ''}</div>
        <div class="escena">${figura(g.fuerza ? 0 : 5, s)}</div></div></section>
      ${g.fuerza ? `<section class="band sin"><h2 class="gran">Los cinco ejercicios</h2><p>Dos o tres días por semana, con un día de descanso en medio. De 8 a 12 repeticiones y dos vueltas.</p>
        <ul class="fuerza">${FUERZA.map(([a, b, c], i) => `<li>${figura(i, s)}<h3>${a}</h3><p>${s ? c : b}</p></li>`).join('')}</ul>
        <p class="nota">Cuando se vuelva fácil, un poco más de peso. Si hay dolor en el pecho, mareo o dolor fuerte, se para y se consulta.</p></section>` : ''}
      <section class="band suave"><h2 class="gran">Moverse sin hacer ejercicio</h2>${puntos(['Pararse cada hora, aunque sea a llenar el vaso de agua.', 'Parquear o bajarse un poco más lejos.', 'Hablar por teléfono caminando.', 'Subir por las escaleras cuando sean pocos pisos.', 'Un plan de fin de semana en familia que no sea sentarse a comer.'])}</section>`;
  },

  fuera(q, g) {
    return `<section class="band sin"><h2 class="gran">Comida rápida, pero en casa</h2><p>El menú trae una cada viernes. También la pueden poner otro día.</p>
        <div class="lista rapidas">${RECETAS.filter(r => r.tags.includes('r')).map(r => tarjeta(r, 'receta')).join('')}</div></section>
      <section class="band suave"><h2 class="gran">Si piden domicilio</h2><ul class="cambios">${DOMICILIO.map(([a, b]) => `<li><span>${a}</span>${icono('der')}<b>${b}</b></li>`).join('')}</ul></section>
      <section class="band"><h2 class="gran">Cuando comen por fuera</h2><div class="acordeon">${SITUACIONES.map(([t, xs], i) => `<details ${i ? '' : 'open'}><summary>${t}</summary>${puntos(xs)}</details>`).join('')}</div>
        <h3 class="antes-quien">El consejo para cada uno</h3>${quienes(q)}<p class="respuesta sola"><b>${q.nombre}.</b> ${g.rapida}</p></section>`;
  },

  mente() {
    const i = nDia(hoy()), [t, x] = MENTALIDAD[i];
    return `<section class="band sin"><div class="plan idea"><div class="lado"><p class="cual">La idea de hoy</p><h2>${t}</h2><p>${x}</p></div></div></section>
      <section class="band sin"><h2 class="gran">Lo que nos ayuda a seguir</h2><ul class="ideas">${MENTALIDAD.map((m, j) => j === i ? '' : `<li><h3>${m[0]}</h3><p>${m[1]}</p></li>`).join('')}</ul></section>
      <section class="band suave"><h2 class="gran">¿Verdad o cuento?</h2><p>Piensa la respuesta y toca para ver.</p><div class="acordeon">${MITOS.map(([a, b]) => `<details><summary>${a}</summary><p>${b}</p></details>`).join('')}</div>
        <p class="nota"><b>Con calma.</b> ${AVISO_GUIA}</p></section>`;
  }
};

P.guia = function () {
  const q = FAMILIA.find(p => p.id === S.quien) || FAMILIA[0];
  return `<section class="band cabeza corta"><h1 tabindex="-1">Comer mejor sin quedar con hambre</h1><p>Un cambio por semana, entre todos. Sin contar calorías ni prohibir nada.</p></section>
    <div class="pestanas" role="group" aria-label="Partes de la guía">${Object.entries(PARTES).map(([k, t]) => `<button data-a="parte" data-v="${k}" aria-pressed="${k === V.parte}">${t}</button>`).join('')}</div>
    <div id="parte">${G[V.parte](q, GUIA[q.id])}</div>`;
};

/* Un paso del camino, en una ventana encima de la guía */
function verPasoGuia(k) {
  const x = PASOS_GUIA[k], tot = PASOS_GUIA.length;
  const nav = (d, t, clase = '') => `<button class="${clase}" data-a="paso8" data-v="${k + d}" ${k + d < 0 || k + d >= tot ? 'disabled' : ''}>${t}</button>`;
  abrir(`Paso ${k + 1} de ${tot}`, `<div class="escena">${escena(k)}</div><h3 class="titulo-paso">${x.t}</h3><p>${x.que}</p><p class="nota">${x.por}</p>
    <h3>Cómo hacerlo fácil</h3>${puntos(x.ideas)}<h3>Si cuesta</h3><p>${x.cuesta}</p><h3>Con los niños</h3><p>${x.ninos}</p>`,
    nav(-1, 'Anterior') + nav(1, 'Siguiente', 'pri'), 'guia-paso');
}

/* Rutina guiada: dos vueltas a los cinco ejercicios, uno por pantalla */
function verEjercicio() {
  const n = FUERZA.length, i = D.paso % n, [a, b, c] = FUERZA[i], fin = D.paso === n * 2 - 1;
  abrir(a, `<div class="paso ejercicio">${avanza(D.paso, n * 2)}<p>Vuelta ${D.paso < n ? 1 : 2} de 2, ejercicio ${i + 1} de ${n}</p>${figura(i, D.suave)}<p class="gigante">${D.suave ? c : b}</p><p>${a === 'Plancha' ? 'Cuenta hasta 20 respirando normal.' : 'De 8 a 12 veces, sin afán. Descansa y sigue.'}</p></div>`,
    `<button data-a="eje" data-v="-1" ${D.paso ? '' : 'disabled'}>Atrás</button><button class="pri" data-a="eje" data-v="1">${fin ? 'Terminé' : 'Siguiente'}</button>`, 'cocina');
}

Object.assign(A, {
  paso8(v) { verPasoGuia(+v); },
  parte(v) { V.parte = v; V.siente = null; pintar(); if (scrollY > 300) scrollTo(0, 0); },
  siente(v) { V.siente = +v; pintar(); const r = $('.respuesta').getBoundingClientRect(); if (r.top > innerHeight - 220) $('.respuesta').scrollIntoView({ block: 'center' }); },
  suave(v) { V.suave = v === 'true'; pintar(); },
  logro(v) { const w = semanaHoy(), d = S.dias[w] = S.dias[w] || [0, 0, 0, 0, 0, 0, 0]; d[v] = d[v] ? 0 : 1; guardar(); pintar(); },
  repasar() { S.repes = [...S.repes, semanaHoy() - 1]; guardar(); pintar(); avisar('Repetimos el paso. Repetir también es avanzar.'); },
  seguir() { S.sigue = semanaHoy(); guardar(); pintar(); },
  rutina() { D = { paso: 0, suave: V.suave === null ? S.quien === 'mayor' : V.suave }; verEjercicio(); pantallaViva(); },
  eje(v) { D.paso += +v; if (D.paso >= FUERZA.length * 2) { dlg.close(); avisar('Rutina terminada. Mañana se descansa.'); } else verEjercicio(); },
  quien(v) { V.suave = null; S.quien = v; guardar(); pintar(); },
  empezar() { S.inicio = nSemana(lunes(hoy())); guardar(); pintar(); avisar('Listo. Cada lunes aparece el paso siguiente.'); },
  repetir() {
    const w = nSemana(lunes(hoy())), si = !S.repes.includes(w);
    S.repes = si ? [...S.repes, w] : S.repes.filter(x => x !== w); guardar(); pintar();
    avisar(si ? 'La próxima semana sigue este mismo paso.' : 'La próxima semana pasan al paso siguiente.');
  }
});
