'use strict';
/* Pantalla Semana */

P.semana = function () {
  const lun = mas(lunes(hoy()), V.sem * 7), menu = menuSemana(lun), fueron = V.sem ? 0 : nDia(hoy());
  return `<section class="band cabeza"><div><h1 tabindex="-1">${V.sem ? 'Próxima semana' : 'Esta semana'}</h1><p>Del ${lun.getDate()} de ${MESES[lun.getMonth()]} al ${mas(lun, 6).getDate()} de ${MESES[mas(lun, 6).getMonth()]}</p></div>
    <div class="acciones no-print">${seg('sem', { 0: 'Esta', 1: 'Próxima' }, V.sem)}<button data-a="otra">${icono('cambio')} ${V.sem ? 'Armar otro menú' : 'Cambiar los días que faltan'}</button><button data-a="imprimir" aria-label="Imprimir">${icono('imprimir')}</button></div></section>
    <section class="band sin">${fueron ? `<button class="enlace ver-antes no-print" data-a="antes" aria-expanded="${V.antes}">${V.antes ? 'Ocultar' : 'Ver'} los días que ya pasaron</button>` : ''}<div class="semana ${V.antes ? 'todos' : ''}">${menu.map((dia, i) => {
      const f = mas(lun, i), es = +f === +hoy();
      return `<section class="dia ${es ? 'es' : f < hoy() ? 'fue' : ''}"><h2 aria-label="${es ? 'Hoy, ' : ''}${fechaTexto(f)}"><small>${es ? 'Hoy' : DIAS[i].slice(0, 3)}</small><b>${f.getDate()}</b></h2><div class="comidas">${Object.keys(COMIDAS).map(m => `<button data-a="ver" data-v="${V.sem * 7 + i}|${m}">${dib(dia[m])}<span><small>${COMIDAS[m]}</small>${dia[m].nombre}</span></button>`).join('')}</div></section>`;
    }).join('')}</div><p class="nota no-print">Estilo: ${estilo().nombre.toLowerCase()}. <button class="enlace" data-a="ir" data-v="familia">Cambiar estilo</button></p></section>`;
};

Object.assign(A, {
  antes() { V.antes = !V.antes; pintar(); },
  otra() {
    const k = clave(mas(lunes(hoy()), V.sem * 7)), ini = V.sem ? 0 : nDia(hoy()) + 1;
    if (ini > 6) return avisar('Esta semana ya termina hoy. Pasa a la próxima.');
    conDeshacer(V.sem ? 'Menú nuevo listo.' : 'Cambiaron los días que faltan. Hoy sigue igual.', () => {
      if (!V.sem) congelar();
      S.vuelta[k] = (S.vuelta[k] || 0) + 1;
      for (let d = ini; d < 7; d++) for (const m in COMIDAS) delete S.cambios[`${k}|${d}|${m}`];
    });
  },
  imprimir() { print(); }
});
