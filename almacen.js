'use strict';
/* Lo que se guarda en este navegador. Volver a desplegar no lo borra.
   Si cambia la forma de los datos: subir VERSION y agregar el paso en MIGRACIONES.
   Nunca cambiar CLAVE ni reutilizar el id de una receta o de una persona. */
const ALMACEN = (() => {
  const CLAVE = 'comemos-en-casa', VERSION = 1;
  /* Lo parametrizable de cada persona. Los textos (consejos, cuidados) siguen en datos.js. */
  const CAMPOS = ['id', 'nombre', 'porcion', 'proteina', 'lleva', 'ayuno'];
  const BASE = FAMILIA.map(p => ({ ...p }));
  const familiaInicial = () => BASE.map(p => Object.fromEntries(CAMPOS.filter(c => p[c] !== undefined).map(c => [c, p[c]])));

  /* MIGRACIONES[n] convierte los datos de la versión n a la n + 1 */
  const MIGRACIONES = [
    d => ({ ...d, familia: familiaInicial(), menus: {} })
  ];

  const guardar = d => { try { localStorage.setItem(CLAVE, JSON.stringify(d)); } catch (e) { /* sigue sin guardar */ } };

  function cargar(inicial) {
    let texto = null, d = null;
    try { texto = localStorage.getItem(CLAVE); d = JSON.parse(texto); } catch (e) { /* ilegible o sin acceso */ }
    if (!d || typeof d !== 'object') d = null;
    const v = d ? d.v || 0 : 0;
    /* Antes de migrar, o si no se entiende lo guardado, queda una copia */
    if (texto && (!d || v < VERSION)) try { localStorage.setItem(`${CLAVE}:copia`, texto); } catch (e) { /* sin copia */ }
    d = { ...inicial, ...d };
    for (let i = v; i < VERSION; i++) d = { ...MIGRACIONES[i](d), v: i + 1 };
    if (!Array.isArray(d.familia) || !d.familia.length) d.familia = familiaInicial();
    /* La familia guardada manda sobre la del código */
    FAMILIA.splice(0, FAMILIA.length, ...d.familia.map(p => ({ ...BASE.find(b => b.id === p.id), ...p })));
    guardar(d);
    return d;
  }

  return { cargar, guardar };
})();
