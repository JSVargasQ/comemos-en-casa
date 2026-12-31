'use strict';
/* Constantes, datos guardados y estado de la pantalla */

const $ = s => document.querySelector(s);
const DIAS = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
const MESES = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const COMIDAS = { d: 'Desayuno', a: 'Almuerzo', c: 'Comida' };
const PAGINAS = { hoy: 'Hoy', semana: 'Semana', mercado: 'Mercado', recetas: 'Recetas', guia: 'Guía', familia: 'Familia' };
const FRUTAS = ['banano', 'papaya', 'mandarina', 'mango', 'guayaba'];
const lleva = (r, ...ks) => r.ing.some(i => ks.includes(i[0]));

/* Cada página agrega su vista a P y sus acciones (data-a) a A */
const P = {}, A = {};
let servido = '', pintada = ''; /* plato y pantalla que ya están a la vista */

/* ---------- Lo que se recuerda en este navegador ---------- */
const S = ALMACEN.cargar({ estilo: 'casero', ayuno: {}, cambios: {}, vuelta: {}, compras: {}, inicio: 0, repes: [], dias: {}, quien: 'entrena', sin: [] });
const guardar = () => ALMACEN.guardar(S);
const estilo = () => ESTILOS.find(e => e.id === S.estilo) || ESTILOS[0];

/* ---------- Estado de la pantalla ---------- */
let V = { pag: 'hoy', fecha: hoy(), m: momento(), sem: 0, q: '', fm: '', fb: '', rapido: false, ya: false, antes: false, tab: 'ing', parte: 'plan', siente: null, suave: null };
let D = null; /* plato abierto en la ventana: { r, f, m, paso } */
