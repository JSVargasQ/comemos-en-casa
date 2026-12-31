'use strict';
/* Lista de compras */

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
