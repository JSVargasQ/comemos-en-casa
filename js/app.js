'use strict';
/* Pintar, navegar y arrancar */

const ESTADO = () => ({ v: { ...V, fecha: +V.fecha } });

/* Navegación */
Object.assign(A, {
  ir(v) {
    if (v === 'familia') return verFamilia();
    cerrar(() => { V.pag = v; V.siente = null; if (v === 'hoy') { V.fecha = hoy(); V.m = momento(); } navegar(); });
  }
});

function pintar() {
  const foco = document.activeElement && document.activeElement.dataset, a = foco && foco.a, v = foco && foco.v;
  $('#nav').innerHTML = Object.entries(PAGINAS).map(([k, t]) => `<button data-a="ir" data-v="${k}" ${k === V.pag ? 'aria-current="page"' : k === 'familia' ? 'aria-haspopup="dialog"' : ''}>${icono(k)}<span>${t}</span></button>`).join('');
  $('#extra').innerHTML = `<button class="casa" data-a="ir" data-v="familia" aria-haspopup="dialog">${icono('familia')}Familia</button><button class="redondo" data-a="tema" aria-label="Apariencia: claro u oscuro">${icono(TEMA.actual())}</button>`;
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
  if (dlg.open && redibuja) redibuja();
  TEMA.barra();
  document.title = `${PAGINAS[V.pag]} · Comemos en casa`;
  if (V.pag === 'recetas') { $('#q').value = V.q; $('#q').oninput = e => { V.q = e.target.value; $('#res').innerHTML = resultados(); }; }
  const ya = $('.ya'); if (ya) ya.ontoggle = () => { V.ya = ya.open; };
  try { if (!(history.state && history.state.d)) history.replaceState(ESTADO(), ''); } catch (e) { /* sin historial */ }
  if (a && !dlg.open) { const el = [...document.querySelectorAll(`[data-a="${a}"]`)].find(x => x.dataset.v === v); if (el) el.focus({ preventScroll: true }); }
}
function navegar() { try { history.pushState(ESTADO(), ''); } catch (e) { /* sin historial */ } pintar(); scrollTo(0, 0); $('#main h1').focus({ preventScroll: true }); }

addEventListener('popstate', e => {
  if (dlg.open) return dlg.close();
  if (luego) return seguir();
  const v = e.state && e.state.v;
  if (v && v.pag !== V.pag) { V = { ...V, pag: v.pag, fecha: new Date(v.fecha), m: v.m, sem: v.sem }; pintar(); }
});
document.addEventListener('click', e => {
  if (e.target === dlg) return dlg.close();
  const b = e.target.closest('[data-a]'); if (b) A[b.dataset.a](b.dataset.v);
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
