'use strict';
/* Recetas disponibles, menú de la semana y cantidades */

/* ---------- Granos que la familia no quiere ---------- */
const sinArveja = Object.fromEntries(RECETAS.filter(r => SIN_ARVEJA[r.id]).map(r => [r.id, { ...r, ...SIN_ARVEJA[r.id], ing: r.ing.filter(i => i[0] !== 'arveja') }]));
const ver = r => (r && S.sin.includes('arveja') && sinArveja[r.id]) || r;
const receta = id => ver(RECETAS.find(r => r.id === id));
const excluida = r => lleva(r, ...S.sin.filter(g => g !== 'arveja'));
const disponibles = () => RECETAS.filter(r => !excluida(r)).map(ver);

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
      for (const r of disponibles()) {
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
  const k = `${clave(lun)}|${S.vuelta[clave(lun)] || 0}`, mk = `${k}|${S.estilo}${S.sin.length ? '|' + [...S.sin].sort() : ''}`;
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
const PROTEINA = ['pechuga', 'contramuslo', 'muslos', 'res', 'molida', 'cerdo', 'tilapia', 'atun', 'huevo', 'queso', 'yogur', 'lenteja', 'frijol', 'garbanzo'];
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
