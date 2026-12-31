'use strict';
/* Ventana que se abre encima: platos, cocina, pasos de la guía y Familia */

/* ---------- Ventana ---------- */
const dlg = $('#dlg');
let vela = null;
const avanza = (i, n) => `<div class="avanza" aria-hidden="true">${Array.from({ length: n }, (_, k) => `<i class="${k <= i ? 'ya' : ''}"></i>`).join('')}</div>`;
const pantallaViva = async () => { try { vela = await navigator.wakeLock.request('screen'); } catch (e) { /* no disponible */ } };
/* redibuja: para las ventanas cuyo contenido cambia mientras están abiertas */
let redibuja = null, luego = null;
function abrir(titulo, cuerpo, pie = '', clase = '', alCambiar = null) {
  const misma = dlg.open && dlg.dataset.titulo === titulo, y = misma ? $('#dlg .cue').scrollTop : 0;
  const foco = misma && document.activeElement.dataset, a = foco && foco.a, v = foco && foco.v;
  const toast = $('#toast');
  redibuja = alCambiar;
  dlg.className = clase;
  dlg.dataset.titulo = titulo;
  dlg.innerHTML = `<div class="cab"><h2 id="dlgt" tabindex="-1">${titulo}</h2><button class="redondo" data-a="cerrar" aria-label="Cerrar">${icono('cerrar')}</button></div><div class="cue">${cuerpo}</div>${pie ? `<div class="pie">${pie}</div>` : ''}`;
  dlg.append(toast); /* dentro de la ventana para que "Deshacer" se pueda tocar */
  if (!dlg.open) { dlg.showModal(); try { history.pushState({ d: 1 }, ''); } catch (e) { /* sin historial */ } }
  $('#dlg .cue').scrollTop = y;
  const el = a && [...dlg.querySelectorAll(`[data-a="${a}"]`)].find(x => x.dataset.v === v);
  if (el) el.focus({ preventScroll: true }); else $('#dlgt').focus();
}
/* despues: lo que se hace cuando el historial ya quedó limpio */
function cerrar(despues) {
  if (!dlg.open) { if (despues) despues(); return; }
  luego = despues || null; dlg.close();
}
const seguir = () => { const f = luego; luego = null; if (f) f(); };
dlg.addEventListener('close', () => {
  if (dlg.open) return;
  D = null; redibuja = null; document.body.append($('#toast'));
  if (vela) { vela.release().catch(() => {}); vela = null; }
  if (history.state && history.state.d) history.back(); else seguir();
});
