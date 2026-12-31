'use strict';
/* Tema claro, oscuro o igual que el aparato. Se carga primero para que no parpadee. */
const TEMA = (() => {
  const CLAVE = 'comemos-tema', noche = matchMedia('(prefers-color-scheme: dark)');
  let elegido = 'auto';
  try { elegido = localStorage.getItem(CLAVE) || 'auto'; } catch (e) { /* sigue el del aparato */ }
  /* La barra del navegador toma el color de la parte de arriba de la app */
  const barra = () => {
    const h = document.querySelector('header'), m = document.querySelector('meta[name=theme-color]');
    if (h && m) m.content = getComputedStyle(h).backgroundColor;
  };
  const aplicar = () => {
    document.documentElement.dataset.theme = elegido === 'oscuro' || (elegido === 'auto' && noche.matches) ? 'oscuro' : 'claro';
    barra();
  };
  noche.addEventListener('change', aplicar);
  aplicar();
  return {
    barra,
    actual: () => elegido,
    poner(t) { elegido = t; try { localStorage.setItem(CLAVE, t); } catch (e) { /* solo por esta vez */ } aplicar(); }
  };
})();
