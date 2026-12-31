'use strict';
/* Fechas y semanas */

/* ---------- Fechas ---------- */
const hoy = () => { const d = new Date(); return new Date(d.getFullYear(), d.getMonth(), d.getDate()); };
const mas = (f, n) => new Date(f.getFullYear(), f.getMonth(), f.getDate() + n);
const nDia = f => (f.getDay() + 6) % 7;
const lunes = f => mas(f, -nDia(f));
const clave = f => [f.getFullYear(), f.getMonth() + 1, f.getDate()].join('-');
const nSemana = f => Math.round(Date.UTC(f.getFullYear(), f.getMonth(), f.getDate()) / 6048e5 - 4 / 7);
const fechaTexto = f => `${DIAS[nDia(f)].toLowerCase()} ${f.getDate()} de ${MESES[f.getMonth()]}`;
const momento = () => { const h = new Date().getHours(); return h < 10 ? 'd' : h < 15 ? 'a' : 'c'; };
const llave = (f, m) => `${clave(lunes(f))}|${nDia(f)}|${m}`;
