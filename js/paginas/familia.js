'use strict';
/* Familia: panel que se abre encima de cualquier pantalla */

const cuerpoFamilia = () => {
  const e = estilo(), n = pasoGuia();
  return `<section class="band cabeza corta"><p>Elijan un estilo. El menú y el mercado cambian solos desde mañana.</p></section>
    <section class="band sin">
    <div class="estilos">${ESTILOS.map(x => `<button data-a="estilo" data-v="${x.id}" aria-pressed="${x === e}">${platoSimple(x.harina < 1, 76)}<span><b>${x.nombre}</b>${x.resumen}</span>${icono('si')}</button>`).join('')}</div>
    <div class="dos"><div><h2>Las reglas</h2><ul class="reglas">${e.reglas.map(x => `<li>${icono('si')}<span>${x}</span></li>`).join('')}</ul></div>
    <div class="reto"><h2>El cambio de esta semana</h2><h3>${PASOS_GUIA[n].t}</h3><p>${PASOS_GUIA[n].que}</p><button class="enlace" data-a="ir" data-v="guia">Ver la guía</button></div></div></section>
    <section class="band"><h2 class="gran">Lo que no queremos comer</h2><p>Toca un grano para quitarlo del menú y del mercado.</p>
    <div class="chips" style="flex-wrap:wrap">${Object.entries(GRANOS).map(([k, t]) => `<button data-a="grano" data-v="${k}" aria-pressed="${S.sin.includes(k)}">${S.sin.includes(k) ? 'Sin ' + t.toLowerCase() : t}</button>`).join('')}</div>
    ${e.id === 'granos' && ['lenteja', 'frijol', 'garbanzo'].every(g => S.sin.includes(g)) ? '<p class="nota">El estilo "Más granos" no tiene efecto sin lentejas, fríjol ni garbanzo. Escoge otro.</p>' : ''}</section>
    <section class="band suave"><h2 class="gran">Una olla, siete platos</h2><p>Se cocina lo mismo para todos. Cambia cuánto se sirve y cómo se corta.</p>
    <div class="familia">${FAMILIA.map(p => `<article><div class="quien"><span class="tam">${platoSimple(p.ayuno && poca(), Math.round(92 * Math.sqrt(p.porcion)))}</span><div><h3>${p.nombre}</h3><small>${p.grupo}</small></div></div><p>${p.plato}</p>
      ${p.cuidado ? `<p class="cuidado">${icono('ojo')}<span>${p.cuidado}</span></p>` : ''}${p.ayuno ? llaveAyuno(p) : ''}
      <details><summary>Consejos</summary><ul>${p.consejos.map(c => `<li>${c}</li>`).join('')}</ul></details></article>`).join('')}</div>
    <p class="nota"><b>Sobre saltarse el desayuno.</b> ${AVISO_AYUNO} Los niños siempre desayunan.</p></section>
    <section class="band"><h2 class="gran">Cambios fáciles</h2><ul class="cambios">${CAMBIOS.map(([a, b]) => `<li><span>${a}</span>${icono('der')}<b>${b}</b></li>`).join('')}</ul>
    <p class="nota">Son recomendaciones generales. Si alguien tiene diabetes, tensión alta, alergias u otra condición, su plato lo define el médico o nutricionista.</p><p class="nota">Versión ${VERSION_APP.numero}, ${VERSION_APP.fecha.split('-').reverse().join('/')}</p></section>`;
};

function verFamilia() {
  abrir('Cómo queremos comer', cuerpoFamilia(), '', 'pantalla', () => verFamilia());
}

Object.assign(A, {
  estilo(v) { if (v !== S.estilo) conDeshacer('Menú y mercado actualizados desde mañana.', () => { congelar(); S.estilo = v; }); },
  grano(v) {
    conDeshacer('Menú y mercado actualizados desde mañana.', () => {
      congelar();
      S.sin = S.sin.includes(v) ? S.sin.filter(g => g !== v) : [...S.sin, v];
      /* los cambios a mano de días futuros con ese grano se descartan */
      for (const k in S.cambios) {
        const [lun, d] = k.split('|'), [a, me, di] = lun.split('-');
        if (mas(new Date(+a, me - 1, +di), +d) > hoy() && excluida(receta(S.cambios[k]))) delete S.cambios[k];
      }
    });
  },
  ayuno(v) {
    S.ayuno[v] = !S.ayuno[v]; guardar(); pintar();
    avisar(`${FAMILIA.find(p => p.id === v).nombre} ${S.ayuno[v] ? 'no desayuna' : 'desayuna'}. Mercado actualizado.`);
  }
});
