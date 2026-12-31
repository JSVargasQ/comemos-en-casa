'use strict';
/* Avisos y deshacer */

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
  const { estilo, cambios, vuelta, sin } = JSON.parse(JSON.stringify(S));
  fn(); guardar(); pintar(); avisar(t, () => Object.assign(S, { estilo, cambios, vuelta, sin }));
}
/* Lo de hoy y lo que ya pasó se queda como estaba */
function congelar() { const k = clave(lunes(hoy())), menu = menuSemana(lunes(hoy())); for (let d = 0; d <= nDia(hoy()); d++) for (const m in COMIDAS) S.cambios[`${k}|${d}|${m}`] = menu[d][m].id; }
const poner = (f, r) => conDeshacer(`${r.nombre}: ${r.m === 'c' ? 'la' : 'el'} ${COMIDAS[r.m].toLowerCase()} del ${fechaTexto(f)}. Mercado actualizado.`, () => { S.cambios[llave(f, r.m)] = r.id; });
