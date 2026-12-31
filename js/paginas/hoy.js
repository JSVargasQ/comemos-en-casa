'use strict';
/* Pantalla Hoy */

P.hoy = function () {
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
};

Object.assign(A, {
  m(v) { V.m = v; pintar(); },
  dia(v) { V.fecha = mas(V.fecha, +v); pintar(); },
  fecha(v) { V.fecha = mas(lunes(V.fecha), +v); pintar(); },
  tab(v) { V.tab = v; const x = $('.detalle'); x.dataset.tab = v; x.querySelectorAll('[data-a=tab]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); },
  volver() { V.fecha = hoy(); V.m = momento(); pintar(); }
});
