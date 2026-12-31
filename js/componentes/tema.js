'use strict';
/* Ventana de apariencia */

const TEMAS = { auto: ['Automático', 'Igual que el celular o computador'], claro: ['Claro', 'Fondo blanco'], oscuro: ['Oscuro', 'Descansa la vista de noche'] };
function verTema() {
  abrir('Apariencia', Object.entries(TEMAS).map(([k, [t, x]]) => `<button class="opcion" data-a="ponTema" data-v="${k}" aria-pressed="${k === TEMA.actual()}">${icono(k)}<span><b>${t}</b><small>${x}</small></span>${icono('si')}</button>`).join(''));
}


Object.assign(A, {
  tema() { verTema(); },
  ponTema(v) { TEMA.poner(v); pintar(); verTema(); $(`.opcion[data-v=${v}]`).focus(); }
});
