'use strict';
/* Ver, cocinar y cambiar un plato */

function verPlato() {
  const { r, f, m } = D, puede = f && f >= hoy();
  abrir(r.nombre, `<div class="ficha">${dib(r)}<div><p class="tiempo">${icono('reloj')} ${COMIDAS[m]}${f ? ' del ' + fechaTexto(f) : ''}, ${r.min} minutos</p>${reparte(r)}</div></div>
    <h3>Ingredientes</h3>${ingHtml(r, m)}<h3>Cómo se hace</h3>${pasosHtml(r)}${ninaHtml(r)}${r.antes ? `<p class="nota"><b>El día anterior.</b> ${r.antes}</p>` : ''}`,
  (f ? (puede ? `<button data-a="cambiar">${icono('cambio')} Cambiar plato</button>` : '') : '<button data-a="poner" data-v="0">Hacerlo hoy</button><button data-a="poner" data-v="1">Mañana</button>') + `<button class="pri" data-a="cocinar">Cocinar</button>`);
}
function verPaso() {
  const { r, m, paso } = D, fin = paso === r.pasos.length - 1;
  abrir(r.nombre, `<div class="paso">${avanza(paso, r.pasos.length)}<p>Paso ${paso + 1} de ${r.pasos.length}</p><p class="gigante">${r.pasos[paso]}</p>${fin ? ninaHtml(r) : ''}</div><details><summary>Ingredientes</summary>${ingHtml(r, m)}</details>`,
    `<button data-a="paso" data-v="-1" ${paso ? '' : 'disabled'}>Atrás</button><button class="pri" data-a="paso" data-v="1">${fin ? 'Listo, a comer' : 'Siguiente'}</button>`, 'cocina');
}

Object.assign(A, {
  cocinar() { if (!D) D = { r: menuDe(V.fecha)[V.m], f: V.fecha, m: V.m }; D.paso = 0; verPaso(); pantallaViva(); },
  paso(v) { D.paso += +v; if (D.paso >= D.r.pasos.length) dlg.close(); else verPaso(); },
  ver(v) { const [d, m] = v.split('|'), f = mas(lunes(hoy()), +d); D = { r: menuDe(f)[m], f, m }; verPlato(); },
  receta(v) { const r = receta(v); D = { r, m: r.m }; verPlato(); },
  cerrar() { cerrar(); },
  cambiar() {
    if (!D) D = { f: V.fecha, m: V.m, r: menuDe(V.fecha)[V.m] };
    const { r: act, f, m } = D, dia = menuDe(f), tag = estilo().tag, got = S.compras[clave(lunes(f))] || {};
    const xs = disponibles().filter(r => r.m === m && r !== act).sort((a, b) => (tag ? b.tags.includes(tag) - a.tags.includes(tag) : 0) || a.min - b.min);
    const otras = Object.keys(dia).filter(x => x !== m).map(x => dia[x].base), top = [];
    const suma = (r, t) => { if (r) top.push([r, t]); }, libre = r => !top.some(t => t[0] === r);
    const tengo = r => r.ing.filter(i => got[i[0]]).length / r.ing.length;
    suma(xs.filter(r => tengo(r) >= .7).sort((a, b) => tengo(b) - tengo(a))[0], 'Ya compraron casi todo');
    suma(xs.filter(libre).sort((a, b) => a.min - b.min)[0], 'El más rápido');
    suma(xs.find(r => libre(r) && r.base !== act.base && !otras.includes(r.base)), 'Para variar');
    abrir(`Cambiar ${COMIDAS[m].toLowerCase()}`, `<div class="lista una">${top.map(([r, t]) => tarjeta(r, 'elegir', t)).join('')}</div><h3>Todos los demás</h3><div class="lista una">${xs.filter(libre).map(r => tarjeta(r, 'elegir')).join('')}</div>`);
  },
  elegir(v) { const f = D.f; dlg.close(); poner(f, receta(v)); },
  poner(v) { const r = D.r; dlg.close(); poner(mas(hoy(), +v), r); }
});
