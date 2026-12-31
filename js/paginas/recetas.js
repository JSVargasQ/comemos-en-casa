'use strict';
/* Pantalla Recetas */

P.recetas = function () {
  const bases = { huevo: 'Huevo', pollo: 'Pollo', res: 'Res', cerdo: 'Cerdo', pescado: 'Pescado y atún', granos: 'Granos', queso: 'Queso y lácteos' };
  const chip = (a, v, t, on) => `<button data-a="${a}" data-v="${v}" aria-pressed="${on}">${t}</button>`;
  return `<section class="band cabeza corta"><h1 tabindex="-1">¿Qué hay en la nevera?</h1></section>
    <div class="buscar"><label>${icono('buscar')}<input type="search" id="q" enterkeyhint="search" autocomplete="off" aria-label="Buscar por plato o ingrediente" placeholder="Papa, atún, arepa…"></label></div>
    <section class="filtros" aria-label="Filtros">
    <div class="chips">${Object.entries(COMIDAS).map(([k, t]) => chip('fm', k, t, V.fm === k)).join('')}${chip('rapido', '', '15 minutos o menos', V.rapido)}</div>
    <div class="chips">${Object.entries(bases).map(([k, t]) => chip('fb', k, t, V.fb === k)).join('')}</div></section>
    <section class="band sin" id="res">${resultados()}</section>`;
};

function resultados() {
  const qs = limpio(V.q).split(/\s+/).filter(Boolean), filtro = V.fm || V.fb || V.rapido || qs.length;
  const xs = disponibles().filter(r => (!V.fm || r.m === V.fm) && (!V.fb || r.base === V.fb) && (!V.rapido || r.min <= 15)
    && qs.every(q => limpio([r.nombre, r.v, r.p, r.h, ...r.pasos, ...r.ing.map(i => PRODUCTOS[i[0]][0])].join(' ')).includes(q))).sort((a, b) => a.min - b.min);
  return `<p class="cuantos" role="status">${xs.length === 1 ? '1 plato' : xs.length + ' platos'}${filtro ? '<button class="enlace" data-a="limpiar">Quitar filtros</button>' : ''}</p>
    ${xs.length ? `<div class="lista">${xs.map(r => tarjeta(r, 'receta', COMIDAS[r.m])).join('')}</div>` : '<p>No hay platos con eso. Prueba con otro ingrediente.</p>'}`;
}

Object.assign(A, {
  fm(v) { V.fm = V.fm === v ? '' : v; pintar(); },
  fb(v) { V.fb = V.fb === v ? '' : v; pintar(); },
  rapido() { V.rapido = !V.rapido; pintar(); },
  limpiar() { V.fm = V.fb = V.q = ''; V.rapido = false; pintar(); }
});
