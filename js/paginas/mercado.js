'use strict';
/* Pantalla Mercado */

P.mercado = function () {
  const { faltan, listos, desde } = compras(), n = faltan.length, tot = n + listos.length;
  const fila = (o, si) => `<label><input type="checkbox" id="p-${o.x}" data-p="${o.x}" ${si ? 'checked' : ''}><span>${PRODUCTOS[o.x][0]}</span><b>${o.mas ? 'faltan ' : ''}${medida(o.x, o.q, true)}</b></label>`;
  return `<section class="band cabeza"><div><h1 tabindex="-1">${n ? (n === 1 ? 'Falta 1 producto' : `Faltan ${n} productos`) : 'Mercado completo'}</h1><p>${desde}. En libras de 500 gramos.</p></div>
    <div class="acciones">${seg('sem', { 0: 'Esta semana', 1: 'Próxima' }, V.sem)}</div></section>
    <div class="avance"><div><span>${listos.length} de ${tot}</span><progress max="${tot}" value="${listos.length}" aria-label="Productos comprados"></progress><button data-a="copiar" ${n ? '' : 'disabled'}>${icono('copiar')} Copiar</button></div></div>
    <section class="band sin"><div class="pasillos">${PASILLOS.map(([id, t]) => { const xs = faltan.filter(o => PRODUCTOS[o.x][2] === id); return xs.length ? `<section><h2>${t}</h2>${xs.map(o => fila(o)).join('')}</section>` : ''; }).join('')}
    <section class="revisar"><h2>Revisar que haya en casa</h2><p>${BASICOS.join(', ')}.</p><p class="nota">La leche, el banano y la mandarina incluyen lo que comen los niños entre comidas.</p></section></div>
    ${listos.length ? `<details class="ya" ${V.ya ? 'open' : ''}><summary>Ya está (${listos.length})</summary><div class="pasillos">${listos.map(o => fila(o, true)).join('')}</div></details>` : ''}</section>`;
};

Object.assign(A, {
  async copiar() {
    const { faltan, desde } = compras();
    const t = `Mercado. ${desde}\n` + PASILLOS.map(([id, n]) => { const xs = faltan.filter(o => PRODUCTOS[o.x][2] === id); return xs.length ? `\n${n}\n${xs.map(o => `- ${PRODUCTOS[o.x][0]}: ${medida(o.x, o.q, true)}`).join('\n')}\n` : ''; }).join('');
    try { await navigator.clipboard.writeText(t); avisar('Lista copiada. Ya la puedes pegar en WhatsApp.'); }
    catch (e) { abrir('Copia la lista', `<pre>${t}</pre>`); }
  }
});

document.addEventListener('change', e => {
  const x = e.target.dataset.p; if (!x) return;
  const c = compras(), g = S.compras[c.k] = S.compras[c.k] || {};
  if (e.target.checked) { const o = c.faltan.find(o => o.x === x); g[x] = g[x] ? { q: g[x].q + o.q, d: g[x].d } : { q: o.q, d: c.ini }; } else delete g[x];
  guardar(); pintar();
});
