'use strict';
/* Fragmentos que se repiten en varias pantallas */

/* ---------- Piezas ---------- */
const poca = () => estilo().harina < 1;
const dib = (r, o) => ilustrar(r, { poca: poca(), ...o });
const pasosHtml = r => `<ol class="pasos">${r.pasos.map(p => `<li><span>${p}</span></li>`).join('')}</ol>`;
const ingHtml = (r, m) => `<ul class="ing">${cantidades(r, m).map(([k, q]) => `<li>${PRODUCTOS[k][0]}<b>${medida(k, q)}</b></li>`).join('')}</ul>`;
const baja = t => t[0].toLowerCase() + t.slice(1);
const ninaHtml = r => `<p class="nina"><b>Para los más pequeños.</b> ${r.nina}</p>`;
const verdura = r => { const f = lleva(r, ...FRUTAS), v = r.ing.some(([k]) => !FRUTAS.includes(k) && PRODUCTOS[k][2] === 'plaza' && !PRODUCTOS[k][3]); return f && v ? 'Verdura y fruta' : f ? 'Fruta' : 'Verdura'; };
const reparte = r => `<ul class="reparte"><li><i class="v"></i><span>${verdura(r)}</span><b>${r.v}</b></li><li><i class="p"></i><span>Proteína</span><b>${r.p}</b></li><li><i class="h"></i><span>${poca() ? 'Harina, poca' : 'Harina'}</span><b>${r.h}</b></li></ul>`;
const seg = (a, op, v) => `<div class="seg" role="group">${Object.entries(op).map(([k, t]) => `<button data-a="${a}" data-v="${k}" aria-pressed="${String(v) === k}">${t}</button>`).join('')}</div>`;
const llaveAyuno = p => `<button class="llave" role="switch" aria-checked="${!S.ayuno[p.id]}" data-a="ayuno" data-v="${p.id}"><span>Desayuna</span><i></i></button>`;
const AVISO_AYUNO = 'Es opcional, no es mejor que desayunar. No ayunar sin hablar antes con el médico si hay diabetes, medicinas diarias, embarazo, lactancia, bajo peso o antecedentes de trastornos de la alimentación. Si hay mareo o debilidad, se come.';

const lista = xs => xs.slice(0, -1).join(', ') + ' y ' + xs[xs.length - 1];

const limpio = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const tarjeta = (r, a, extra) => `<button class="tarjeta" data-a="${a}" data-v="${r.id}">${dib(r)}<span><b>${r.nombre}</b><small>${extra ? extra + '. ' : ''}${r.min} minutos</small></span></button>`;
