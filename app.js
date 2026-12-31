'use strict';
{
const $ = s => document.querySelector(s);
const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const COMIDAS = { d: 'Desayuno', a: 'Almuerzo', c: 'Comida' };
const PAGINAS = { hoy: 'Hoy', semana: 'Semana', mercado: 'Mercado', recetas: 'Recetas', guia: 'Guía', familia: 'Familia' };
const FRUTAS = ['banano', 'papaya', 'mandarina', 'mango'];
const receta = id => RECETAS.find(r => r.id === id);
const lleva = (r, ...ks) => r.ing.some(i => ks.includes(i[0]));

/* ---------- Lo que se recuerda en este navegador ---------- */
const S = ALMACEN.cargar({ estilo: 'casero', ayuno: {}, cambios: {}, vuelta: {}, compras: {}, inicio: 0, repes: [], dias: {}, quien: 'entrena' });
const guardar = () => ALMACEN.guardar(S);
const estilo = () => ESTILOS.find(e => e.id === S.estilo) || ESTILOS[0];

/* ---------- Fechas ---------- */
const hoy = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
const mas = (f, n) => new Date(f.getFullYear(), f.getMonth(), f.getDate() + n);
const nDia = f => (f.getDay() + 6) % 7;
const lunes = f => mas(f, -nDia(f));
const clave = f => [f.getFullYear(), f.getMonth() + 1, f.getDate()].join('-');
const nSemana = f => Math.round(Date.UTC(f.getFullYear(), f.getMonth(), f.getDate()) / 6048e5 - 4 / 7);
const fechaTexto = f => `${DIAS[nDia(f)].toLowerCase()} ${f.getDate()} de ${MESES[f.getMonth()]}`;
const momento = () => { const h = new Date().getHours(); return h < 10 ? 'd' : h < 15 ? 'a' : 'c'; };
const llave = (f, m) => `${clave(lunes(f))}|${nDia(f)}|${m}`;

/* ---------- Menú ----------
   Se arman varias semanas posibles y se escoge la más equilibrada. Siempre sale
   la misma para la misma semana, y los cambios a mano no mueven los demás platos. */
const azar = txt => { let h = 2166136261; for (let i = 0; i < txt.length; i++) h = Math.imul(h ^ txt.charCodeAt(i), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; return (h >>> 0) / 4294967296; };
const cuenta = (r, g) => g === 'rapida' ? r.tags.includes('r') :g === 'atun' || g === 'tilapia' ? lleva(r, g) : g === 'res' ? lleva(r, 'res', 'molida', 'cerdo') : r.base === g;
function armar(semilla, est) {
  const metas = EQUILIBRIO[est.id], n = {}, usos = {}, menu = [];
  for (const g in metas) n[g] = 0;
  for (let d = 0; d < 7; d++) {
    const dia = {}, ayer = menu[d - 1];
    for (const m of ['a', 'c', 'd']) {
      let mejor, min = Infinity;
      for (const r of RECETAS) {
        if (r.m !== m) continue;
        const u = usos[r.id] || 0;
        let p = azar(`${semilla}|${d}|${r.id}`) * 6 + u * 12 + (u > 1 ? 60 : 0);
        if (est.tag && !r.tags.includes(est.tag)) p += 20;
        if (ayer && ayer[m].id === r.id) p += 80;
        if (Object.values(dia).some(x => x.base === r.base)) p += 6;
        if (ayer && ayer[m].base === r.base) p += 3;
        if (r.tags.includes('f')) p += d < 5 ? 25 : -5;
        /* la comida rápida de la casa es el viernes */
        if (r.tags.includes('r')) p += d === 4 ? -60 : 150;
        /* sobras solo si el día anterior se cocinó con qué */
        if (r.id === 'calentado' && !(ayer && (lleva(ayer.a, 'lenteja') || lleva(ayer.c, 'lenteja')))) p += 90;
        if (r.id === 'arrozhuevo' && !(ayer && (lleva(ayer.a, 'arroz') || lleva(ayer.c, 'arroz')))) p += 90;
        if (m !== 'd') for (const g in metas) if (cuenta(r, g)) { if (n[g] >= metas[g][1]) p += 100; else if (n[g] < metas[g][0]) p -= 7 + d * 4; }
        if (p < min) { min = p; mejor = r; }
      }
      dia[m] = mejor; usos[mejor.id] = (usos[mejor.id] || 0) + 1;
      if (m !== 'd') for (const g in metas) if (cuenta(mejor, g)) n[g]++;
    }
    menu.push(dia);
  }
  let falta = 0;
  for (const g in metas) falta += 5 * Math.max(0, metas[g][0] - n[g], n[g] - metas[g][1]);
  for (const id in usos) falta += Math.max(0, usos[id] - 2) * 3 + (usos[id] > 1 ? .3 : 0);
  falta += Math.max(0, 5 - menu.filter(x => Object.values(x).some(r => lleva(r, 'leche', 'yogur', 'queso'))).length);
  if (est.tag) for (const x of menu) for (const r of Object.values(x)) if (!r.tags.includes(est.tag)) falta += .4;
  return { menu, falta };
}
const memo = {};
/* El menú de una semana se guarda la primera vez: agregar o cambiar recetas no mueve lo ya armado */
function base(lun) {
  const k = `${clave(lun)}|${S.vuelta[clave(lun)] || 0}`, mk = `${k}|${S.estilo}`;
  if (!memo[mk]) {
    const fijo = S.menus[mk], sirve = fijo && fijo.every(d => Object.keys(COMIDAS).every(m => receta(d[m])));
    if (sirve) memo[mk] = fijo.map(d => { const o = {}; for (const m in COMIDAS) o[m] = receta(d[m]); return o; });
    else {
      let mejor; for (let i = 0; i < 24; i++) { const x = armar(`${k}|${i}`, estilo()); if (!mejor || x.falta < mejor.falta) mejor = x; }
      /* si se quitó una receta, solo se reemplaza ese plato */
      memo[mk] = mejor.menu.map((dia, n) => { const o = {}; for (const m in COMIDAS) o[m] = (fijo && receta(fijo[n][m])) || dia[m]; return o; });
      S.menus[mk] = memo[mk].map(d => { const o = {}; for (const m in COMIDAS) o[m] = d[m].id; return o; });
      guardar();
    }
  }
  return memo[mk];
}
const menuSemana = lun => base(lun).map((dia, d) => { const o = {}; for (const m in COMIDAS) o[m] = receta(S.cambios[`${clave(lun)}|${d}|${m}`]) || dia[m]; return o; });
const menuDe = f => menuSemana(lunes(f))[nDia(f)];

/* ---------- Cantidades ---------- */
const comen = m => FAMILIA.filter(p => !(m === 'd' && p.ayuno && S.ayuno[p.id]));
const PROTEINA = ['contramuslo', 'muslos', 'res', 'molida', 'cerdo', 'tilapia', 'atun', 'huevo', 'queso', 'yogur', 'lenteja', 'frijol', 'garbanzo'];
const porciones = (m, k) => comen(m).reduce((t, p) => t + p.porcion * (PRODUCTOS[k][3] && p.ayuno ? estilo().harina : PROTEINA.includes(k) ? p.proteina || 1 : 1), 0);
const cantidades = (r, m) => r.ing.map(([k, q]) => [k, q * porciones(m, k)]);
/* Qué apartar hoy para el almuerzo que se lleva mañana: lo que mejor se guarda y recalienta */
function paraLlevar(menu) {
  const sopa = r => (DIBUJOS[r.id] || {}).f === 'sopa';
  if (!sopa(menu.a) && menu.a.base !== 'pescado') return menu.a;
  return !sopa(menu.c) && !menu.c.antes && !['pescado', 'huevo'].includes(menu.c.base) ? menu.c : menu.a;
}
const fr = n => { const e = Math.floor(n), f = { 0.25: '¼', 0.5: '½', 0.75: '¾' }[n - e] || ''; return (e || '') + f; };
/* Para comprar se redondea hacia arriba; para cocinar, a lo más cercano. */
function medida(k, q, comprar) {
  const u = PRODUCTOS[k][1];
  if (u === 'u') return String(Math.max(1, Math.ceil(q - 0.15)));
  const n = q / (u === 'g' ? 500 : 1000), t = comprar ? Math.max(0.5, Math.ceil(n * 2 - 0.15) / 2) : Math.max(0.25, Math.round(n * 4) / 4);
  return `${fr(t)} ${u === 'g' ? 'libra' : 'litro'}${t > 1 ? 's' : ''}`;
}

/* ---------- Mercado ----------
   Lo comprado guarda cuánto se compró y desde qué día: así no reaparece al pasar
   la semana, y si el menú cambia solo se pide lo que falta. */
function compras() {
  const lun = mas(lunes(hoy()), V.sem * 7), k = clave(lun), menu = menuSemana(lun), ini = V.sem ? 0 : nDia(hoy()), got = S.compras[k] || {};
  const pide = (x, d0) => { let q = 0; for (let d = d0; d < 7; d++) { q += EXTRAS[x] || 0; for (const m in COMIDAS) for (const [y, n] of cantidades(menu[d][m], m)) if (y === x) q += n; } return q; };
  const faltan = [], listos = [];
  for (const x in PRODUCTOS) {
    const q = pide(x, ini), g = got[x];
    if (!g) { if (q > 0) faltan.push({ x, q }); continue; }
    const resto = pide(x, g.d) - g.q;
    if (resto > g.q * .04 + 1e-6 && q > 0) faltan.push({ x, q: Math.min(resto, q), mas: true }); else listos.push({ x, q: g.q });
  }
  return { faltan, listos, k, ini, desde: V.sem ? 'De lunes a domingo' : ini === 6 ? 'Solo para hoy, domingo' : 'De hoy al domingo' };
}

/* ---------- Estado de la pantalla ---------- */
let V = { pag: 'hoy', fecha: hoy(), m: momento(), sem: 0, q: '', fm: '', fb: '', rapido: false, ya: false, antes: false, tab: 'ing', paso: null, parte: 'plan', siente: null, suave: null };
let D = null; /* plato abierto en la ventana: { r, f, m, paso } */

/* ---------- Piezas ---------- */
const poca = () => estilo().harina < 1;
const dib = (r, o) => ilustrar(r, { poca: poca(), ...o });
const pasosHtml = r => `<ol class="pasos">${r.pasos.map(p => `<li><span>${p}</span></li>`).join('')}</ol>`;
const ingHtml = (r, m) => `<ul class="ing">${cantidades(r, m).map(([k, q]) => `<li>${PRODUCTOS[k][0]}<b>${medida(k, q)}</b></li>`).join('')}</ul>`;
const baja = t => t[0].toLowerCase() + t.slice(1);
const ninaHtml = r => `<p class="nina"><b>Para los más pequeños.</b> ${r.nina}</p>`;
const verdura = r => { const f = lleva(r, ...FRUTAS), v = r.ing.some(([k]) => !FRUTAS.includes(k) && PRODUCTOS[k][2] === 'plaza' && !PRODUCTOS[k][3]); return f && v ? 'Verdura y fruta' : f ? 'Fruta' : 'Verdura'; };
const reparte = r => `<ul class="reparte"><li><i class="v"></i><span>${verdura(r)}</span><b>${r.v}</b></li><li><i class="p"></i><span>Proteína</span><b>${r.p}</b></li><li><i class="h"></i><span>${poca() ? 'Harina, poca' : 'Harina'}</span><b>${r.h}</b></li></ul>`;
const seg = (a, op, v) => `<div class="seg" role="group">${Object.entries(op).map(([k, t]) => `<button data-a="${a}" data-v="${k}" aria-pressed="${String(v) === k}">${t}</button>`).join('')}</div>`;
const llaveAyuno = p => `<button class="llave" role="switch" aria-checked="${!S.ayuno[p.id]}" data-a="ayuno" data-v="${p.id}"><span>Desayuna</span><i></i></button>`;
const AVISO_AYUNO = 'Es opcional, no es mejor que desayunar. No ayunar sin hablar antes con el médico si hay diabetes, medicinas diarias, embarazo, lactancia, bajo peso o antecedentes de trastornos de la alimentación. Si hay mareo o debilidad, se come.';

const lista = xs => xs.slice(0, -1).join(', ') + ' y ' + xs[xs.length - 1];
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
    const n = pasoGuia(), ve = V.paso === null ? n : V.paso, x = PASOS_GUIA[ve], fin = S.inicio && semanasGuia() >= PASOS_GUIA.length, w = semanaHoy(), tot = PASOS_GUIA.length;
    const pasada = logrados(w - 1), sugiere = S.inicio && w - 1 >= S.inicio && pasada > 0 && pasada < 4 && !S.repes.includes(w - 1) && S.sigue !== w && ve === n;
    const hecho = i => fin || (S.inicio && i < n);
    return `<section class="band sin"><div class="plan"><div class="lado" aria-live="polite">
        <p class="cual">${ve !== n ? `Paso ${ve + 1} de ${tot}` : fin ? 'Terminaron los pasos. Este es de repaso' : S.inicio ? `Esta semana, paso ${n + 1} de ${tot}` : `El primer paso de ${tot}`}</p>
        <h2>${x.t}</h2><p>${x.que}</p><p class="por">${x.por}</p>
        ${sugiere ? `<div class="sugiere"><p>La semana pasada fueron ${pasada} ${pasada === 1 ? 'día' : 'días'}. ¿Repetimos ese paso?</p><div class="fila"><button class="pri" data-a="repasar">Repetirlo</button><button class="claro" data-a="seguir">Seguir con este</button></div></div>` : ''}
        ${ve === n && S.inicio ? tira() : ''}
        <div class="fila">${ve !== n ? `<button class="claro" data-a="paso8" data-v="${n}">${S.inicio ? 'Volver al de esta semana' : 'Volver al primer paso'}</button>` : S.inicio ? (sugiere ? '' : `<button class="claro" data-a="repetir">${S.repes.includes(w) ? icono('si') + ' La próxima semana se repite' : 'Repetirlo la próxima semana'}</button>`) : '<button class="pri" data-a="empezar">Empezar esta semana</button>'}</div></div>
        <div class="escena">${escena(ve)}</div></div>
      <div class="como"><div><h3>Cómo hacerlo fácil</h3>${puntos(x.ideas)}</div><div><h3>Si cuesta</h3><p>${x.cuesta}</p></div><div><h3>Con los niños</h3><p>${x.ninos}</p></div></div></section>
      <section class="band sin"><h2 class="gran">El camino completo</h2><p>Toca cualquiera para leerlo. No hay que esperar a su semana.</p>
        <div class="camino">${FASES.map((f, j) => `<div><h3>${f}</h3><ol>${PASOS_GUIA.slice(j * 4, j * 4 + 4).map((y, i) => { const k = j * 4 + i; return `<li class="${hecho(k) ? 'hecho' : k === n ? 'ahora' : ''}"><button data-a="paso8" data-v="${k}" aria-pressed="${k === ve}"><span>${hecho(k) ? icono('si') : k + 1}</span>${y.t}</button></li>`; }).join('')}</ol></div>`).join('')}</div></section>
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
/* Rutina guiada: dos vueltas a los cinco ejercicios, uno por pantalla */
function verEjercicio() {
  const n = FUERZA.length, i = D.paso % n, [a, b, c] = FUERZA[i], fin = D.paso === n * 2 - 1;
  abrir(a, `<div class="paso ejercicio">${avanza(D.paso, n * 2)}<p>Vuelta ${D.paso < n ? 1 : 2} de 2, ejercicio ${i + 1} de ${n}</p>${figura(i, D.suave)}<p class="gigante">${D.suave ? c : b}</p><p>${a === 'Plancha' ? 'Cuenta hasta 20 respirando normal.' : 'De 8 a 12 veces, sin afán. Descansa y sigue.'}</p></div>`,
    `<button data-a="eje" data-v="-1" ${D.paso ? '' : 'disabled'}>Atrás</button><button class="pri" data-a="eje" data-v="1">${fin ? 'Terminé' : 'Siguiente'}</button>`, 'cocina');
}

/* ---------- Pantallas ---------- */
let servido = '', pintada = ''; /* plato y pantalla que ya están a la vista */
const P = {
  hoy() {
    const menu = menuDe(V.fecha), r = menu[V.m], man = menuDe(mas(V.fecha, 1)), esHoy = +V.fecha === +hoy(), fue = V.fecha < hoy();
    const antes = Object.keys(man).filter(m => man[m].antes).map(m => `<li><b>${man[m].nombre}</b> ${man[m].antes}</li>`);
    const ay = V.m === 'd', d = nDia(V.fecha), laboral = d < 5;
    if (d === 6 || d < 4) for (const p of FAMILIA) if (p.lleva) antes.unshift(`<li><b>Almuerzo de ${baja(p.nombre)}</b> Aparta una porción de ${paraLlevar(menu).nombre.toLowerCase()} antes de servir y guárdala en la nevera antes de una hora.${d === 6 ? ' Hoy cocina una porción de más.' : ''}</li>`);
    const lun = lunes(V.fecha), nuevo = r.id !== servido; servido = r.id;
    return `<section class="hoy">
        <div class="tope">
          <div class="cuando"><p><b>${esHoy ? 'Hoy' : DIAS[d]}</b><small>${esHoy ? fechaTexto(V.fecha) : `${V.fecha.getDate()} de ${MESES[V.fecha.getMonth()]}`}</small></p>${esHoy ? '' : '<button class="volver" data-a="volver" aria-label="Volver a hoy">Hoy</button>'}<button class="redondo" data-a="dia" data-v="-1" aria-label="Día anterior">${icono('izq')}</button><button class="redondo" data-a="dia" data-v="1" aria-label="Día siguiente">${icono('der')}</button></div>
          <div class="dias" role="group" aria-label="Día de la semana">${DIAS.map((t, i) => { const f = mas(lun, i); return `<button data-a="fecha" data-v="${i}" aria-pressed="${i === d}" aria-label="${fechaTexto(f)}${+f === +hoy() ? ', hoy' : ''}" class="${+f === +hoy() ? 'es' : ''}"><small>${t[0]}</small>${f.getDate()}</button>`; }).join('')}</div>
          ${seg('m', COMIDAS, V.m)}
        </div>
        <div class="foto">${dib(r, { clase: 'grande' + (nuevo ? ' entra' : ''), titulo: r.nombre })}</div>
        <div class="texto"><h1 tabindex="-1">${r.nombre}</h1><p class="tiempo">${icono('reloj')} ${r.min} minutos</p>
          <div class="fila"><button class="pri" data-a="cocinar">${icono('recetas')} Cocinar</button>${fue ? '' : `<button data-a="cambiar">${icono('cambio')} Cambiar plato</button>`}</div>
          ${reparte(r)}</div>
      </section>
      <div class="avisos">
      ${S.inicio && esHoy ? `<section class="meta-hoy"><small>Esta semana</small><h2>${PASOS_GUIA[pasoGuia()].t}</h2><div class="fila"><button data-a="logro" data-v="${d}" aria-pressed="${!!(S.dias[semanaHoy()] || [])[d]}">${(S.dias[semanaHoy()] || [])[d] ? icono('si') + ' Hoy lo hicimos' : 'Hoy lo hicimos'}</button><button class="enlace" data-a="ir" data-v="guia">Ver ideas</button></div></section>` : ''}
      ${antes.length && !fue ? `<section class="manana"><h2>${esHoy ? 'Deja listo para mañana' : 'Para dejar listo ese día'}</h2><ul>${antes.join('')}</ul></section>` : ''}
      </div>
      <section class="band detalle" data-tab="${V.tab}">
        ${seg('tab', { ing: 'Ingredientes', pasos: 'Preparar', gente: ay ? 'Quiénes' : 'Servir' }, V.tab)}
        <div data-p="ing"><h2>Ingredientes</h2>${ingHtml(r, V.m)}<p class="nota">Aproximado para ${comen(V.m).length} personas. Sal, ajo, cebolla larga y aceite, los de la casa.</p></div>
        <div data-p="pasos"><h2>Cómo se hace</h2>${pasosHtml(r)}${ninaHtml(r)}</div>
        <div data-p="gente"><h2>${ay ? 'Quiénes desayunan' : 'Cuánto servir'}</h2><ul class="gente">${FAMILIA.map(p => {
          const no = ay && p.ayuno && S.ayuno[p.id];
          return `<li class="${no ? 'salta' : ''}"><span class="edad">${p.edad}</span><span>${p.nombre}<small>${no ? 'Empieza en el almuerzo' : (p.lleva && laboral && V.m === 'a' ? 'Lleva la porción de ayer' : p.porcion < 1 ? 'Unas cucharadas' : p.proteina ? 'Plato normal, más proteína' : 'Plato normal') + (p.ayuno && poca() ? ', poca harina' : '')}</small></span>${ay ? (p.ayuno ? llaveAyuno(p) : '<small>Siempre</small>') : ''}</li>`;
        }).join('')}</ul>${ay ? `<p class="nota">Apaga a quien haga ayuno; queda guardado para todos los días. ${AVISO_AYUNO}</p>` : ''}</div>
      </section>`;
  },

  semana() {
    const lun = mas(lunes(hoy()), V.sem * 7), menu = menuSemana(lun), fueron = V.sem ? 0 : nDia(hoy());
    return `<section class="band cabeza"><div><h1 tabindex="-1">${V.sem ? 'Próxima semana' : 'Esta semana'}</h1><p>Del ${lun.getDate()} de ${MESES[lun.getMonth()]} al ${mas(lun, 6).getDate()} de ${MESES[mas(lun, 6).getMonth()]}</p></div>
      <div class="acciones no-print">${seg('sem', { 0: 'Esta', 1: 'Próxima' }, V.sem)}<button data-a="otra">${icono('cambio')} ${V.sem ? 'Armar otro menú' : 'Cambiar los días que faltan'}</button><button data-a="imprimir" aria-label="Imprimir">${icono('imprimir')}</button></div></section>
      <section class="band sin">${fueron ? `<button class="enlace ver-antes no-print" data-a="antes" aria-expanded="${V.antes}">${V.antes ? 'Ocultar' : 'Ver'} los días que ya pasaron</button>` : ''}<div class="semana ${V.antes ? 'todos' : ''}">${menu.map((dia, i) => {
        const f = mas(lun, i), es = +f === +hoy();
        return `<section class="dia ${es ? 'es' : f < hoy() ? 'fue' : ''}"><h2 aria-label="${es ? 'Hoy, ' : ''}${fechaTexto(f)}"><small>${es ? 'Hoy' : DIAS[i].slice(0, 3)}</small><b>${f.getDate()}</b></h2><div class="comidas">${Object.keys(COMIDAS).map(m => `<button data-a="ver" data-v="${V.sem * 7 + i}|${m}">${dib(dia[m])}<span><small>${COMIDAS[m]}</small>${dia[m].nombre}</span></button>`).join('')}</div></section>`;
      }).join('')}</div><p class="nota no-print">Estilo: ${estilo().nombre.toLowerCase()}. <button class="enlace" data-a="ir" data-v="familia">Cambiar estilo</button></p></section>`;
  },

  mercado() {
    const { faltan, listos, desde } = compras(), n = faltan.length, tot = n + listos.length;
    const fila = (o, si) => `<label><input type="checkbox" id="p-${o.x}" data-p="${o.x}" ${si ? 'checked' : ''}><span>${PRODUCTOS[o.x][0]}</span><b>${o.mas ? 'faltan ' : ''}${medida(o.x, o.q, true)}</b></label>`;
    return `<section class="band cabeza"><div><h1 tabindex="-1">${n ? (n === 1 ? 'Falta 1 producto' : `Faltan ${n} productos`) : 'Mercado completo'}</h1><p>${desde}. En libras de 500 gramos.</p></div>
      <div class="acciones">${seg('sem', { 0: 'Esta semana', 1: 'Próxima' }, V.sem)}</div></section>
      <div class="avance"><div><span>${listos.length} de ${tot}</span><progress max="${tot}" value="${listos.length}" aria-label="Productos comprados"></progress><button data-a="copiar" ${n ? '' : 'disabled'}>${icono('copiar')} Copiar</button></div></div>
      <section class="band sin"><div class="pasillos">${PASILLOS.map(([id, t]) => { const xs = faltan.filter(o => PRODUCTOS[o.x][2] === id); return xs.length ? `<section><h2>${t}</h2>${xs.map(o => fila(o)).join('')}</section>` : ''; }).join('')}
      <section class="revisar"><h2>Revisar que haya en casa</h2><p>${BASICOS.join(', ')}.</p><p class="nota">La leche, el banano y la mandarina incluyen lo que comen los niños entre comidas.</p></section></div>
      ${listos.length ? `<details class="ya" ${V.ya ? 'open' : ''}><summary>Ya está (${listos.length})</summary><div class="pasillos">${listos.map(o => fila(o, true)).join('')}</div></details>` : ''}</section>`;
  },

  recetas() {
    const bases = { huevo: 'Huevo', pollo: 'Pollo', res: 'Res', cerdo: 'Cerdo', pescado: 'Pescado y atún', granos: 'Granos', queso: 'Queso y lácteos' };
    const chip = (a, v, t, on) => `<button data-a="${a}" data-v="${v}" aria-pressed="${on}">${t}</button>`;
    return `<section class="band cabeza corta"><h1 tabindex="-1">¿Qué hay en la nevera?</h1></section>
      <div class="buscar"><label>${icono('buscar')}<input type="search" id="q" enterkeyhint="search" autocomplete="off" aria-label="Buscar por plato o ingrediente" placeholder="Papa, atún, arepa…"></label></div>
      <section class="filtros" aria-label="Filtros">
      <div class="chips">${Object.entries(COMIDAS).map(([k, t]) => chip('fm', k, t, V.fm === k)).join('')}${chip('rapido', '', '15 minutos o menos', V.rapido)}</div>
      <div class="chips">${Object.entries(bases).map(([k, t]) => chip('fb', k, t, V.fb === k)).join('')}</div></section>
      <section class="band sin" id="res">${resultados()}</section>`;
  },

  guia() {
    const q = FAMILIA.find(p => p.id === S.quien) || FAMILIA[0];
    return `<section class="band cabeza corta"><h1 tabindex="-1">Comer mejor sin quedar con hambre</h1><p>Un cambio por semana, entre todos. Sin contar calorías ni prohibir nada.</p></section>
      <div class="pestanas" role="group" aria-label="Partes de la guía">${Object.entries(PARTES).map(([k, t]) => `<button data-a="parte" data-v="${k}" aria-pressed="${k === V.parte}">${t}</button>`).join('')}</div>
      <div id="parte">${G[V.parte](q, GUIA[q.id])}</div>`;
  },

  familia() {
    const e = estilo(), n = pasoGuia();
    return `<section class="band cabeza corta"><h1 tabindex="-1">Cómo queremos comer</h1><p>Elijan un estilo. El menú y el mercado cambian solos desde mañana.</p></section>
      <section class="band sin">
      <div class="estilos">${ESTILOS.map(x => `<button data-a="estilo" data-v="${x.id}" aria-pressed="${x === e}">${platoSimple(x.harina < 1, 76)}<span><b>${x.nombre}</b>${x.resumen}</span>${icono('si')}</button>`).join('')}</div>
      <div class="dos"><div><h2>Las reglas</h2><ul class="reglas">${e.reglas.map(x => `<li>${icono('si')}<span>${x}</span></li>`).join('')}</ul></div>
      <div class="reto"><h2>El cambio de esta semana</h2><h3>${PASOS_GUIA[n].t}</h3><p>${PASOS_GUIA[n].que}</p><button class="enlace" data-a="ir" data-v="guia">Ver la guía</button></div></div></section>
      <section class="band suave"><h2 class="gran">Una olla, siete platos</h2><p>Se cocina lo mismo para todos. Cambia cuánto se sirve y cómo se corta.</p>
      <div class="familia">${FAMILIA.map(p => `<article><div class="quien"><span class="tam">${platoSimple(p.ayuno && poca(), Math.round(92 * Math.sqrt(p.porcion)))}</span><div><h3>${p.nombre}</h3><small>${p.grupo}</small></div></div><p>${p.plato}</p>
        ${p.cuidado ? `<p class="cuidado">${icono('ojo')}<span>${p.cuidado}</span></p>` : ''}${p.ayuno ? llaveAyuno(p) : ''}
        <details><summary>Consejos</summary><ul>${p.consejos.map(c => `<li>${c}</li>`).join('')}</ul></details></article>`).join('')}</div>
      <p class="nota"><b>Sobre saltarse el desayuno.</b> ${AVISO_AYUNO} Los niños siempre desayunan.</p></section>
      <section class="band"><h2 class="gran">Cambios fáciles</h2><ul class="cambios">${CAMBIOS.map(([a, b]) => `<li><span>${a}</span>${icono('der')}<b>${b}</b></li>`).join('')}</ul>
      <p class="nota">Son recomendaciones generales. Si alguien tiene diabetes, tensión alta, alergias u otra condición, su plato lo define el médico o nutricionista.</p></section>`;
  }
};

const limpio = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const tarjeta = (r, a, extra) => `<button class="tarjeta" data-a="${a}" data-v="${r.id}">${dib(r)}<span><b>${r.nombre}</b><small>${extra ? extra + '. ' : ''}${r.min} minutos</small></span></button>`;
function resultados() {
  const qs = limpio(V.q).split(/\s+/).filter(Boolean), filtro = V.fm || V.fb || V.rapido || qs.length;
  const xs = RECETAS.filter(r => (!V.fm || r.m === V.fm) && (!V.fb || r.base === V.fb) && (!V.rapido || r.min <= 15)
    && qs.every(q => limpio([r.nombre, r.v, r.p, r.h, ...r.pasos, ...r.ing.map(i => PRODUCTOS[i[0]][0])].join(' ')).includes(q))).sort((a, b) => a.min - b.min);
  return `<p class="cuantos" role="status">${xs.length === 1 ? '1 plato' : xs.length + ' platos'}${filtro ? '<button class="enlace" data-a="limpiar">Quitar filtros</button>' : ''}</p>
    ${xs.length ? `<div class="lista">${xs.map(r => tarjeta(r, 'receta', COMIDAS[r.m])).join('')}</div>` : '<p>No hay platos con eso. Prueba con otro ingrediente.</p>'}`;
}

/* ---------- Ventana ---------- */
const dlg = $('#dlg');
let vela = null;
const avanza = (i, n) => `<div class="avanza" aria-hidden="true">${Array.from({ length: n }, (_, k) => `<i class="${k <= i ? 'ya' : ''}"></i>`).join('')}</div>`;
const pantallaViva = async () => { try { vela = await navigator.wakeLock.request('screen'); } catch (e) { /* no disponible */ } };
function abrir(titulo, cuerpo, pie = '', clase = '') {
  dlg.className = clase;
  dlg.innerHTML = `<div class="cab"><h2 id="dlgt" tabindex="-1">${titulo}</h2><button class="redondo" data-a="cerrar" aria-label="Cerrar">${icono('cerrar')}</button></div><div class="cue">${cuerpo}</div>${pie ? `<div class="pie">${pie}</div>` : ''}`;
  if (!dlg.open) { dlg.showModal(); try { history.pushState({ d: 1 }, ''); } catch (e) { /* sin historial */ } }
  $('#dlgt').focus();
}
dlg.addEventListener('close', () => { D = null; if (vela) { vela.release().catch(() => {}); vela = null; } if (history.state && history.state.d) history.back(); });

function verPlato() {
  const { r, f, m } = D, puede = f && f >= hoy();
  abrir(r.nombre, `<div class="ficha">${dib(r)}<div><p class="tiempo">${icono('reloj')} ${COMIDAS[m]}${f ? ' del ' + fechaTexto(f) : ''}, ${r.min} minutos</p>${reparte(r)}</div></div>
    <h3>Ingredientes</h3>${ingHtml(r, m)}<h3>Cómo se hace</h3>${pasosHtml(r)}${ninaHtml(r)}${r.antes ? `<p class="nota"><b>El día anterior.</b> ${r.antes}</p>` : ''}`,
  (f ? (puede ? `<button data-a="cambiar">${icono('cambio')} Cambiar plato</button>` : '') : '<button data-a="poner" data-v="0">Hacerlo hoy</button><button data-a="poner" data-v="1">Mañana</button>') + `<button class="pri" data-a="cocinar">Cocinar</button>`);
}
function verPaso() {
  const { r, m, paso } = D, fin = paso === r.pasos.length - 1;
  abrir(r.nombre, `<div class="paso">${avanza(paso, r.pasos.length)}<p>Paso ${paso + 1} de ${r.pasos.length}</p><p class="gigante">${r.pasos[paso]}</p>${fin ? ninaHtml(r) : ''}</div><details><summary>Ingredientes</summary>${ingHtml(r, m)}</details>`,
    `<button data-a="paso" data-v="-1" ${paso ? '' : 'disabled'}>Atrás</button><button class="pri" data-a="paso" data-v="1">${fin ? 'Listo, a comer' : 'Siguiente'}</button>`, 'cocina');
}

const TEMAS = { auto: ['Automático', 'Igual que el celular o computador'], claro: ['Claro', 'Fondo blanco'], oscuro: ['Oscuro', 'Descansa la vista de noche'] };
function verTema() {
  abrir('Apariencia', Object.entries(TEMAS).map(([k, [t, x]]) => `<button class="opcion" data-a="ponTema" data-v="${k}" aria-pressed="${k === TEMA.actual()}">${icono(k)}<span><b>${t}</b><small>${x}</small></span>${icono('si')}</button>`).join(''));
}

/* ---------- Avisos y deshacer ---------- */
let reloj;
function avisar(t, deshacer) {
  const el = $('#toast'); clearTimeout(reloj);
  el.textContent = t; el.classList.add('on');
  if (deshacer) { const b = document.createElement('button'); b.textContent = 'Deshacer'; b.onclick = () => { deshacer(); guardar(); pintar(); el.classList.remove('on'); }; el.append(b); }
  reloj = setTimeout(() => el.classList.remove('on'), deshacer ? 8000 : 3500);
}
/* Deshace solo el menú: nunca toca lo comprado ni el ayuno */
function conDeshacer(t, fn) {
  const { estilo, cambios, vuelta } = JSON.parse(JSON.stringify(S));
  fn(); guardar(); pintar(); avisar(t, () => Object.assign(S, { estilo, cambios, vuelta }));
}
/* Lo de hoy y lo que ya pasó se queda como estaba */
function congelar() { const k = clave(lunes(hoy())), menu = menuSemana(lunes(hoy())); for (let d = 0; d <= nDia(hoy()); d++) for (const m in COMIDAS) S.cambios[`${k}|${d}|${m}`] = menu[d][m].id; }
const poner = (f, r) => conDeshacer(`${r.nombre}: ${r.m === 'c' ? 'la' : 'el'} ${COMIDAS[r.m].toLowerCase()} del ${fechaTexto(f)}. Mercado actualizado.`, () => { S.cambios[llave(f, r.m)] = r.id; });

const ESTADO = () => ({ v: { ...V, fecha: +V.fecha } });
const A = {
  ir(v) { V.pag = v; V.paso = V.siente = null; if (v === 'hoy') { V.fecha = hoy(); V.m = momento(); } navegar(); },
  m(v) { V.m = v; pintar(); },
  dia(v) { V.fecha = mas(V.fecha, +v); pintar(); },
  fecha(v) { V.fecha = mas(lunes(V.fecha), +v); pintar(); },
  tab(v) { V.tab = v; const x = $('.detalle'); x.dataset.tab = v; x.querySelectorAll('[data-a=tab]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); },
  tema() { verTema(); },
  ponTema(v) { TEMA.poner(v); pintar(); verTema(); $(`.opcion[data-v=${v}]`).focus(); },
  volver() { V.fecha = hoy(); V.m = momento(); pintar(); },
  sem(v) { V.sem = +v; pintar(); },
  antes() { V.antes = !V.antes; pintar(); },
  ver(v) { const [d, m] = v.split('|'), f = mas(lunes(hoy()), +d); D = { r: menuDe(f)[m], f, m }; verPlato(); },
  receta(v) { const r = receta(v); D = { r, m: r.m }; verPlato(); },
  cocinar() { if (!D) D = { r: menuDe(V.fecha)[V.m], f: V.fecha, m: V.m }; D.paso = 0; verPaso(); pantallaViva(); },
  paso(v) { D.paso += +v; if (D.paso >= D.r.pasos.length) dlg.close(); else verPaso(); },
  ayuno(v) {
    S.ayuno[v] = !S.ayuno[v]; guardar(); pintar();
    avisar(`${FAMILIA.find(p => p.id === v).nombre} ${S.ayuno[v] ? 'no desayuna' : 'desayuna'}. Mercado actualizado.`);
  },
  otra() {
    const k = clave(mas(lunes(hoy()), V.sem * 7)), ini = V.sem ? 0 : nDia(hoy()) + 1;
    if (ini > 6) return avisar('Esta semana ya termina hoy. Pasa a la próxima.');
    conDeshacer(V.sem ? 'Menú nuevo listo.' : 'Cambiaron los días que faltan. Hoy sigue igual.', () => {
      if (!V.sem) congelar();
      S.vuelta[k] = (S.vuelta[k] || 0) + 1;
      for (let d = ini; d < 7; d++) for (const m in COMIDAS) delete S.cambios[`${k}|${d}|${m}`];
    });
  },
  imprimir() { print(); },
  paso8(v) { V.paso = +v === pasoGuia() ? null : +v; pintar(); const c = $('.plan'); if (c.getBoundingClientRect().top < 0) c.scrollIntoView({ block: 'start' }); },
  parte(v) { V.parte = v; V.paso = V.siente = null; pintar(); if (scrollY > 300) scrollTo(0, 0); },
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
  },
  estilo(v) { if (v !== S.estilo) conDeshacer('Menú y mercado actualizados desde mañana.', () => { congelar(); S.estilo = v; }); },
  fm(v) { V.fm = V.fm === v ? '' : v; pintar(); },
  fb(v) { V.fb = V.fb === v ? '' : v; pintar(); },
  rapido() { V.rapido = !V.rapido; pintar(); },
  limpiar() { V.fm = V.fb = V.q = ''; V.rapido = false; pintar(); },
  cerrar() { dlg.close(); },
  cambiar() {
    if (!D) D = { f: V.fecha, m: V.m, r: menuDe(V.fecha)[V.m] };
    const { r: act, f, m } = D, dia = menuDe(f), tag = estilo().tag, got = S.compras[clave(lunes(f))] || {};
    const xs = RECETAS.filter(r => r.m === m && r !== act).sort((a, b) => (tag ? b.tags.includes(tag) - a.tags.includes(tag) : 0) || a.min - b.min);
    const otras = Object.keys(dia).filter(x => x !== m).map(x => dia[x].base), top = [];
    const suma = (r, t) => { if (r) top.push([r, t]); }, libre = r => !top.some(t => t[0] === r);
    const tengo = r => r.ing.filter(i => got[i[0]]).length / r.ing.length;
    suma(xs.filter(r => tengo(r) >= .7).sort((a, b) => tengo(b) - tengo(a))[0], 'Ya compraron casi todo');
    suma(xs.filter(libre).sort((a, b) => a.min - b.min)[0], 'El más rápido');
    suma(xs.find(r => libre(r) && r.base !== act.base && !otras.includes(r.base)), 'Para variar');
    abrir(`Cambiar ${COMIDAS[m].toLowerCase()}`, `<div class="lista una">${top.map(([r, t]) => tarjeta(r, 'elegir', t)).join('')}</div><h3>Todos los demás</h3><div class="lista una">${xs.filter(libre).map(r => tarjeta(r, 'elegir')).join('')}</div>`);
  },
  elegir(v) { const f = D.f; dlg.close(); poner(f, receta(v)); },
  poner(v) { const r = D.r; dlg.close(); poner(mas(hoy(), +v), r); },
  async copiar() {
    const { faltan, desde } = compras();
    const t = `Mercado. ${desde}\n` + PASILLOS.map(([id, n]) => { const xs = faltan.filter(o => PRODUCTOS[o.x][2] === id); return xs.length ? `\n${n}\n${xs.map(o => `- ${PRODUCTOS[o.x][0]}: ${medida(o.x, o.q, true)}`).join('\n')}\n` : ''; }).join('');
    try { await navigator.clipboard.writeText(t); avisar('Lista copiada. Ya la puedes pegar en WhatsApp.'); }
    catch (e) { abrir('Copia la lista', `<pre>${t}</pre>`); }
  }
};

function pintar() {
  const foco = document.activeElement && document.activeElement.dataset, a = foco && foco.a, v = foco && foco.v;
  $('#nav').innerHTML = Object.entries(PAGINAS).map(([k, t]) => `<button data-a="ir" data-v="${k}" ${k === V.pag ? 'aria-current="page"' : ''}>${icono(k)}<span>${t}</span></button>`).join('');
  $('#extra').innerHTML = `<button class="casa" data-a="ir" data-v="familia" ${V.pag === 'familia' ? 'aria-current="page"' : ''}>${icono('familia')}Familia</button><button class="redondo" data-a="tema" aria-label="Apariencia: claro u oscuro">${icono(TEMA.actual())}</button>`;
  const DESLIZAN = '.chips,.pestanas', misma = pintada === V.pag, corre = misma ? [...document.querySelectorAll(DESLIZAN)].map(x => x.scrollLeft) : [];
  pintada = V.pag; document.body.className = 'pag-' + V.pag;
  $('#main').innerHTML = P[V.pag]();
  /* Las filas que se deslizan vuelven a donde estaban y dejan a la vista lo elegido */
  document.querySelectorAll(DESLIZAN).forEach((x, i) => {
    x.scrollLeft = corre[i] || 0;
    const el = x.querySelector('[aria-pressed=true]'); if (!el) return;
    const c = x.getBoundingClientRect(), b = el.getBoundingClientRect();
    if (b.left < c.left + 20) x.scrollLeft += b.left - c.left - 40; else if (b.right > c.right - 20) x.scrollLeft += b.right - c.right + 40;
  });
  TEMA.barra();
  document.title = `${PAGINAS[V.pag]} · Comemos en casa`;
  if (V.pag === 'recetas') { $('#q').value = V.q; $('#q').oninput = e => { V.q = e.target.value; $('#res').innerHTML = resultados(); }; }
  const ya = $('.ya'); if (ya) ya.ontoggle = () => { V.ya = ya.open; };
  try { if (!(history.state && history.state.d)) history.replaceState(ESTADO(), ''); } catch (e) { /* sin historial */ }
  if (a) { const el = [...document.querySelectorAll(`[data-a="${a}"]`)].find(x => x.dataset.v === v); if (el) el.focus({ preventScroll: true }); }
}
function navegar() { try { history.pushState(ESTADO(), ''); } catch (e) { /* sin historial */ } pintar(); scrollTo(0, 0); $('#main h1').focus({ preventScroll: true }); }

addEventListener('popstate', e => {
  if (dlg.open) return dlg.close();
  const v = e.state && e.state.v;
  if (v && v.pag !== V.pag) { V = { ...V, pag: v.pag, fecha: new Date(v.fecha), m: v.m, sem: v.sem }; pintar(); }
});
document.addEventListener('click', e => {
  if (e.target === dlg) return dlg.close();
  const b = e.target.closest('[data-a]'); if (b) A[b.dataset.a](b.dataset.v);
});
document.addEventListener('change', e => {
  const x = e.target.dataset.p; if (!x) return;
  const c = compras(), g = S.compras[c.k] = S.compras[c.k] || {};
  if (e.target.checked) { const o = c.faltan.find(o => o.x === x); g[x] = g[x] ? { q: g[x].q + o.q, d: g[x].d } : { q: o.q, d: c.ini }; } else delete g[x];
  guardar(); pintar();
});
/* Si queda abierta, pasa sola al día y a la comida que toca */
let visto = hoy(), mVisto = momento();
function alDia() {
  if (+hoy() === +visto && momento() === mVisto) return;
  const seguia = +V.fecha === +visto && V.m === mVisto, otroDia = +hoy() !== +visto;
  visto = hoy(); mVisto = momento();
  if (dlg.open || (V.pag === 'recetas' && V.q)) return;
  if (seguia || otroDia) { V.fecha = visto; V.m = mVisto; }
  pintar();
}
setInterval(alDia, 60000);
document.addEventListener('visibilitychange', () => { if (document.hidden) return; alDia(); if (D && D.paso !== undefined) pantallaViva(); });
pintar();
}
