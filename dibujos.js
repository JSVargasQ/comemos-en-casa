'use strict';
/* Dibuja cada plato a partir de sus ingredientes. Nada de imágenes externas. */
const { ilustrar, platoSimple, icono, escena, figura } = (() => {
  const cada = (pts, f) => pts.map(([x, y, g = 0], i) => `<g transform="translate(${x} ${y}) rotate(${g})">${f(i)}</g>`).join('');
  const c = (r, col, x = 0, y = 0) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${col}"/>`;
  const e = (a, b, col, x = 0, y = 0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${col}"/>`;
  const p = (d, col) => `<path d="${d}" fill="${col}"/>`;
  const l = (d, col, w) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const rr = (w, h, col, r = 3) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="${r}" fill="${col}"/>`;
  const TRES = [[-11, -8, 10], [11, -6, 60], [-1, 12, -30]];
  const CUATRO = [[-12, -9, 12], [9, -13, 50], [-9, 11, -25], [13, 8, 80]];
  const MONTE = [[0, 0], [-10, -7], [9, -9], [-14, 4], [13, 3], [-5, 11], [7, 12], [0, -14], [-17, -4], [18, -6], [-12, 13], [16, 11], [2, 6], [-4, -6]];
  const cubos = (a, b) => cada(CUATRO, () => rr(15, 13, b) + `<rect x="-7.5" y="-6.5" width="15" height="6" rx="3" fill="${a}"/>`);
  const palos = (a, b, w = 5) => [-14, -7, 0, 7, 14].map((y, i) => l(`M${-21 + i % 2 * 5} ${y + 3}Q0 ${y - 5} ${20 - i % 3 * 4} ${y}`, i % 2 ? a : b, w)).join('');
  const monte = (base, tono, luz, r = 3.6) => p('M-28 4Q-30-12-14-19Q0-28 16-18Q31-9 27 7Q22 22 2 22Q-22 22-28 4Z', base)
    + cada(MONTE, i => e(r + .7, r - .4, i % 3 ? tono : luz));
  const hoja = (a, b) => p('M0-20Q15-10 12 6Q8 18 0 20Q-8 18-12 6Q-15-10 0-20Z', a) + l('M0-13V17M0-2L6-8M0-2L-6-8M0 8L6 2M0 8L-6 2', b, 1.8);
  const filete = (a, b, marca) => p('M-30 6Q-32-14-10-19Q14-25 27-10Q36 4 22 15Q4 26-14 20Q-28 17-30 6Z', b)
    + p('M-30 2Q-31-16-10-20Q14-26 27-12Q35 1 22 11Q4 21-14 16Q-28 13-30 2Z', a) + l('M-17 7L-5-14M-3 10L10-15M12 7L21-8', marca, 3.4);

  const COSA = {
    tomate: () => cada(TRES, () => c(11.5, '#b92f1c') + c(9.3, '#e65a40') + l('M0-6V6M-5-3L5 3M-5 3L5-3', '#ffd2bf', 2)),
    cebolla: () => cada(TRES, () => `<circle r="9.5" fill="#f7ecf4" stroke="#a7568c" stroke-width="2.4"/><circle r="5" fill="none" stroke="#c98ab4" stroke-width="1.8"/>`),
    hogao: () => monte('#b5371f', '#e2664a', '#f6cdb4', 4.4) + cada([[-9, -3], [8, 4], [1, -12]], () => e(2.6, 1.4, '#5a9a48')),
    zanahoria: () => cada(CUATRO, () => c(8.6, '#d9661a') + c(7, '#f58a31') + c(2.8, '#fbb35f')),
    habichuela: () => palos('#4d9a45', '#2f7d3a'),
    ahuyama: () => cubos('#f7a63c', '#dc7d1c'),
    espinaca: () => cada([[-11, -3, -35], [10, -5, 30], [0, 8, 95]], () => hoja('#2f7d3a', '#7fbf70')),
    lechuga: () => cada([[-11, -3, -40], [11, -4, 35], [0, 9, 90]], () => p('M0-21Q8-19 9-13Q17-9 14-1Q18 7 10 11Q8 19 0 18Q-8 19-10 11Q-18 7-14-1Q-17-9-9-13Q-8-19 0-21Z', '#8cc95a') + l('M0-12V14M0 0L7-6M0 0L-7-6', '#d9f0b8', 2)),
    repollo: () => [-13, -6, 1, 8, 15].map((y, i) => l(`M-22 ${y}q7-9 14 0t14 0t12-2`, ['#b9dc8d', '#dff0c4', '#98c96a'][i % 3], 4)).join(''),
    pepino: () => cada(TRES, () => c(11, '#3f8a3e') + c(9, '#cfe9ad') + cada([[0, -4], [4, 2], [-4, 2]], () => e(1.2, 2.2, '#8fbd6c'))),
    brocoli: () => cada([[-10, -4, -15], [11, -5, 15], [1, 11, 0]], () => rr(5, 13, '#9ccb74') + c(6, '#2f7d3a', -5, -5) + c(6, '#2f7d3a', 5, -5) + c(7, '#479a47', 0, -9)),
    arveja: () => cada(MONTE.slice(0, 11), i => c(4.6, i % 2 ? '#67b04c' : '#4a9440') + c(1.4, '#bfe59f', -1.3, -1.5)),
    aguacate: () => cada([[-8, -4, -25], [9, 5, 15]], () => p('M0-20Q14-6 11 8Q7 18 0 18Q-7 18-11 8Q-14-6 0-20Z', '#3f7034') + p('M0-15Q10-4 8 7Q5 14 0 14Q-5 14-8 7Q-10-4 0-15Z', '#d6e58a') + c(5, '#8a5a34', 0, 5)),
    mazorca: () => c(19, '#dba51c') + c(17, '#ffd04a') + cada(Array.from({ length: 10 }, (_, i) => [13 * Math.cos(i * .628), 13 * Math.sin(i * .628), i * 36]), () => rr(6, 6, '#ffe388', 2)) + c(8, '#f8eec7'),
    papa: () => cada(TRES, () => e(13, 10.5, '#d9b45c') + e(12, 8.8, '#f6dd92', -.5, -1.3)),
    criolla: () => cada(CUATRO, () => c(9.5, '#dd9d14') + c(8, '#ffc93d', -.6, -1) + e(2.6, 1.6, '#ffe59a', -3, -4)),
    yuca: () => cada([[-8, -9, -20], [7, 0, -12], [-5, 11, -24]], () => rr(33, 11, '#ddd2b4', 5) + `<rect x="-16.5" y="-6" width="33" height="8" rx="4" fill="#fffaf0"/>`),
    platano: () => cada(TRES, () => e(16, 9, '#b86a14') + e(14.5, 7.3, '#f4b437', 0, -1) + l('M-7-1H7', '#d98a1e', 2)),
    banano: () => cada(CUATRO, () => c(9, '#e2c46a') + c(7.6, '#fff2bd') + cada([[0, -2], [2, 2], [-2, 2]], () => c(.9, '#9a7a3c'))),
    papaya: () => cubos('#ff9a5c', '#e56a2c'),
    mango: () => cubos('#ffd04a', '#efa31c'),
    mandarina: () => cada([[-9, -8, -20], [9, -3, 40], [-4, 11, 160]], () => p('M-14 0Q-12-13 0-13Q12-13 14 0Q0 7-14 0Z', '#e8780f') + p('M-11-1Q-9-10 0-10Q9-10 11-1Q0 4-11-1Z', '#ffa63d')),
    contramuslo: () => filete('#e9b568', '#b97a31', '#99601f'),
    pechuga: () => filete('#f0d09a', '#c99a5c', '#a9773c'),
    guayaba: () => cada([[-8, -5], [10, 6]], () => c(13, '#9fbf4a') + c(11, '#f28b92') + c(5, '#f9c3b8') + cada([[0, -3], [3, 2], [-3, 2]], () => c(.9, '#c9a05a'))),
    res: () => filete('#96522f', '#66301a', '#4c2111'),
    cerdo: () => cada([[-9, -11, -15], [8, -3, 10], [-7, 5, -8], [9, 14, 14]], () => rr(32, 10, '#a8613a', 5) + `<rect x="-16" y="-5" width="32" height="6.5" rx="3" fill="#dc9a70"/>`),
    muslos: () => cada([[-3, -7, -18], [4, 12, 160]], () => rr(20, 5, '#f7efdf', 2.5).replace('x="-10"', 'x="12"') + c(4, '#f7efdf', 33, -2.5) + c(4, '#f7efdf', 33, 2.5) + p('M18 0Q8 11-7 12Q-26 11-26-1Q-24-13-7-12Q8-11 18 0Z', '#b0682a') + p('M15-2Q6 6-7 7Q-23 7-23-2Q-21-11-7-10Q7-9 15-2Z', '#d8923f')),
    molida: () => monte('#7a3f22', '#a2603a', '#5c2c16', 4),
    tilapia: () => p('M-32 0Q-16-19 8-14Q18-11 23-4L35-15Q31 0 35 15L23 4Q18 13 8 15Q-16 19-32 0Z', '#d79a4b') + p('M-32-1Q-16-19 8-14Q18-11 23-4L35-15Q32-6 32-2Q0 8-32-1Z', '#f1c67c') + c(2.4, '#3a2413', -21, -3) + l('M-8-9Q-3 0-8 9M3-9Q8 0 3 9', '#b97a31', 2.4),
    huevo: h => h === 'revuelto' ? p('M-28 4Q-31-9-18-14Q-12-25 2-19Q18-25 23-11Q33-2 24 9Q19 22 3 18Q-11 26-19 15Q-28 13-28 4Z', '#efb52a') + cada([[-13, -3, 10], [5, -9, -15], [11, 6, 20], [-6, 10, 0]], () => e(11, 6.5, '#ffd95e'))
      : h === 'tortilla' ? c(27, '#d99a1c') + c(25, '#ffd35a', -.5, -1) + cada([[-10, -9, 20], [9, -12, 70], [13, 6, 0], [-12, 8, 110], [0, 14, 40]], i => e(5, 2.8, i % 2 ? '#e65a40' : '#3f8a3e')) + l('M-24 1L24-3', '#e0a42b', 1.6)
      : h === 'cocido' ? cada([[-10, -7, -20], [10, 8, 25]], () => e(13, 17, '#d8dcea') + e(12, 15.6, '#fff', -.4, -.8) + c(7, '#f4ac1f', 0, 1))
      : p('M-27 3Q-30-13-14-17Q-3-27 10-19Q26-18 26-3Q31 11 16 16Q4 27-9 19Q-25 18-27 3Z', '#d8dcea') + p('M-26 1Q-29-13-14-18Q-3-27 10-20Q25-18 25-4Q29 9 15 14Q4 24-9 17Q-24 15-26 1Z', '#fff') + c(10.5, '#ed9e15') + c(9, '#ffc02e', -.6, -.8) + e(3, 1.8, '#ffe7a6', -3.4, -4),
    queso: () => cada([[-9, -8, -12], [10, -2, 14], [-5, 12, 6]], () => rr(20, 13, '#dccb95') + `<rect x="-10" y="-6.5" width="20" height="9" rx="3" fill="#fffbe9"/>`),
    arepa: () => c(27, '#d3a24c') + c(25, '#f8e2a7', -.6, -1) + cada([[-11, -9, 20], [8, -12, 60], [12, 6, 10], [-6, 11, 130], [0, -1, 40]], () => e(5.4, 3.2, '#c98d38')),
    arepachoclo: () => c(27, '#c98a1c') + c(25, '#f6c945', -.6, -1) + cada([[-11, -9], [8, -12], [12, 6], [-6, 11], [0, -1]], () => c(3.4, '#d99a22')),
    tortilla: () => c(29, '#d9b77a') + c(27, '#f6e3b4', -.5, -.8) + cada([[-12, -8], [9, -12], [13, 7], [-7, 12], [1, 0]], () => e(3.6, 2.6, '#cf9f5c')),
    maiz: () => cada(MONTE, i => rr(7, 7, i % 3 ? '#ffd04a' : '#ffe388', 2.5)),
    papafrancesa: () => palos('#f7c853', '#e0a42b', 6),
    pan: () => p('M-29 5Q-30-17 0-18Q30-17 29 5Q28 16 0 16Q-28 16-29 5Z', '#a8641f') + p('M-28 2Q-28-18 0-19Q28-18 28 2Q20 10 0 10Q-20 10-28 2Z', '#dd9a47') + l('M-13-10L-7 2M-1-12L5 1M11-10L16 0', '#fbe0b0', 3.4),
    arroz: () => p('M-29 5Q-31-13-14-20Q0-29 16-19Q32-9 28 8Q22 24 2 24Q-23 24-29 5Z', '#d6cfb8') + p('M-28 2Q-30-14-14-21Q0-29 16-20Q31-10 27 5Q20 19 2 19Q-22 19-28 2Z', '#fffdf4') + cada(MONTE.map((q, i) => [...q, i * 53]), () => e(4.2, 1.7, '#e0d8bf')),
    pasta: () => c(27, '#d99f2b') + [23, 17, 11, 5].map((r, i) => `<circle cx="${i % 2 ? 1.5 : -1}" cy="${i - 1}" r="${r}" fill="none" stroke="${i % 2 ? '#ffe08a' : '#f7c853'}" stroke-width="5"/>`).join(''),
    avena: () => cada(MONTE.slice(0, 10).map((q, i) => [...q, i * 40]), i => e(5, 3.2, i % 2 ? '#c99a56' : '#e6c78d')),
    lenteja: () => monte('#6d4423', '#9a693a', '#b98a55'),
    frijol: () => monte('#5b1f1c', '#8f332b', '#b4574a', 4.4),
    garbanzo: () => monte('#b98235', '#e8bd6c', '#f7dba0', 5),
    atun: () => monte('#b98468', '#e0b79c', '#f3d7c4', 5),
    leche: () => p('M-15-20H15L12 21Q0 25-12 21Z', '#c9d5ee') + p('M-13-11H13L11 19Q0 22-11 19Z', '#fff') + e(13, 3, '#f1f4fb', 0, -11)
  };
  const FRUTA = ['banano', 'papaya', 'mandarina', 'mango', 'guayaba'], PROT = ['pechuga', 'contramuslo', 'muslos', 'res', 'molida', 'cerdo', 'tilapia', 'huevo', 'queso', 'lenteja', 'frijol', 'garbanzo', 'atun'];
  const en = (k, x, y, s, h) => `<g transform="translate(${x} ${y}) scale(${s})">${COSA[k](h)}</g>`;
  const loza = (r, fondo = '#f1f4fb') => e(r + .5, r, '#0c1c4218', 3, 5) + c(r, 'var(--loza)') + c(r * .945, '#fff') + c(r * .8, fondo);
  const RANURAS = { 1: [[0, 0]], 2: [[-22, -12], [22, 14]], 3: [[-24, -20], [26, -12], [-2, 27]], 4: [[-26, -22], [25, -24], [-25, 24], [27, 22]], 5: [[-30, -18], [4, -32], [32, -4], [-18, 26], [18, 30]], 6: [[-30, -22], [4, -34], [33, -12], [-30, 18], [2, 6], [22, 30]] };

  function ilustrar(r, { poca, clase = '', titulo, solo, huevo } = {}) {
    const d = huevo ? { h: huevo } : DIBUJOS[r.id] || {}, f = d.f || 'plato', ks = r.ing.filter(i => i[0] !== 'huevo' || i[1] >= .5).map(i => i[0]);
    const fruta = f === 'tazon' ? [] : ks.filter(k => FRUTA.includes(k)), leche = f === 'plato' && ks.includes('leche');
    const prot = ks.filter(k => PROT.includes(k)), har = ks.filter(k => PRODUCTOS[k][3]);
    const ver = ks.filter(k => !prot.includes(k) && !har.includes(k) && !FRUTA.includes(k) && k !== 'leche' && k !== 'yogur');
    if (solo) return marco(`<g transform="translate(100 98)">${loza(92)}${ks.map((k, i) => en(k, ...({ 1: [[0, 0]], 2: [[-26, -14], [26, 16]], 3: [[-30, -20], [30, -14], [0, 32]], 4: [[-28, -26], [30, -26], [-28, 28], [30, 28]] }[ks.length][i]), ks.length > 1 ? 1.15 : 1.9, d.h)).join('')}</g>`);
    /* tomate y cebolla juntos se sirven como hogao */
    if (ver.includes('tomate') && ver.includes('cebolla')) { ver.splice(ver.indexOf('cebolla'), 1); ver[ver.indexOf('tomate')] = 'hogao'; }
    let s = '', lado = [...fruta, ...(leche ? ['leche'] : [])];
    const reparte = (xs, esc) => { const R = RANURAS[Math.min(xs.length, 6)]; return xs.slice(0, 6).map((k, i) => en(k, R[i][0], R[i][1], esc, d.h)).join(''); };
    if (f === 'sopa') {
      const flota = d.crema ? prot : [...prot, ...ver, ...har.filter(k => k !== 'pan')];
      if (har.includes('pan')) lado.push('pan');
      s = loza(92, d.l) + `<circle r="70" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="3"/>` + (d.crema ? l('M-44 26Q-20 48 14 40T48 8', '#ffd9a0', 6) : '') + reparte(flota, d.crema ? .95 : .74) + cada([[-6, -8], [42, 34], [-46, 2]], () => e(4, 2, '#3f8a3e'));
    } else if (f === 'tazon') {
      s = loza(92, d.l) + `<circle r="70" fill="none" stroke="#00000010" stroke-width="5"/>` + reparte(ks.filter(k => k !== 'leche' && k !== 'yogur'), 1.05);
    } else if (f === 'encima') {
      const base = har[0], y = [...ver, ...prot];
      s = loza(92) + `<g transform="scale(2.5)">${base === 'pan' ? c(27, '#a8641f') + c(25.4, '#e2a653', -.4, -.8) + c(22, '#fbe6bd') : COSA[base || 'arepa']()}</g>` + reparte(y, .95);
    } else if (f === 'revuelto') {
      s = loza(92) + `<g transform="scale(2.3)">${COSA[har[0]]()}</g>` + reparte([...prot, ...ver], .78);
    } else {
      const V = { 1: [[-36, 0, 1.3]], 2: [[-34, -27, 1.05], [-34, 27, 1.05]], 3: [[-28, -42, .95], [-47, 2, .95], [-24, 42, .95]] }[Math.min(ver.length, 3)] || [];
      const Q = prot.length > 1 ? [[16, -40, .9], [46, -8, .9]] : [[32, -28, 1.15]];
      s = loza(92) + (poca ? '' : '') + ver.slice(0, 3).map((k, i) => en(k, ...V[i])).join('')
        + har.slice(0, 1).map(k => en(k, 30, 36, poca ? .8 : 1.12)).join('') + prot.slice(0, 2).map((k, i) => en(k, ...Q[i], d.h)).join('');
      if (!ver.length) s = loza(92) + har.slice(0, 1).map(k => en(k, -30, 8, 1.35)).join('') + prot.slice(0, 2).map((k, i) => en(k, 34, i * 40 - 14, 1.1, d.h)).join('');
    }
    if (lado.length) {
      const mini = (k, i) => `<g transform="translate(${i ? 34 : 164} 166)">${k === 'leche' ? `<g transform="scale(1.25)">${COSA.leche()}</g>` : loza(32) + `<g transform="scale(.82)">${COSA[k]()}</g>`}</g>`;
      s = `<g transform="translate(${lado.length > 1 ? 100 : 88} 86) scale(.88)">${s}</g>` + lado.slice(0, 2).map(mini).join('');
    } else s = `<g transform="translate(100 98)">${s}</g>`;
    return `<svg class="dib ${clase}" viewBox="0 0 200 200" ${titulo ? `role="img" aria-label="${titulo}"` : 'aria-hidden="true"'}>${s}</svg>`;
  }

  /* Escenas de la guía, una por paso */
  const marco = s => `<svg class="dib" viewBox="0 0 200 200" aria-hidden="true">${s}</svg>`;
  const disco = s => e(92, 91, '#0c1c4218', 103, 105) + c(91, '#fff', 100, 100) + s;
  const plato = (k, h, solo) => ilustrar({ id: '', ing: k.map(x => [x, 1]) }, { solo, huevo: h });
  const ESCENAS = [
    () => marco(disco(p('M58 62H108L104 146Q83 152 62 146Z', '#c9d5ee') + p('M61 84H105L102 143Q83 148 64 143Z', '#8fc1ec') + e(22, 5, '#b9dcf7', 83, 84) + `<path d="M108 74Q130 76 126 100Q122 116 105 116" fill="none" stroke="#c9d5ee" stroke-width="8"/>` + `<g transform="translate(86 104) scale(.8)">${COSA.mandarina()}</g>` + p('M122 104H154L150 148Q138 152 126 148Z', '#c9d5ee') + p('M124 118H152L149 146Q138 149 127 146Z', '#8fc1ec'))),
    () => plato(['contramuslo', 'arroz', 'tomate', 'cebolla', 'aguacate']),
    () => marco(disco(c(58, '#1d4ea3', 100, 100) + c(50, '#fff', 100, 100) + `<path d="M100 100V50A50 50 0 0 1 143.300 125Z" fill="#ffc629"/>` + [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map(g => `<path d="M100 56V62" stroke="#1a2038" stroke-width="3" stroke-linecap="round" transform="rotate(${g} 100 100)"/>`).join('') + l('M100 100V66M100 100L122 113', '#1a2038', 5) + c(5, '#1a2038', 100, 100))),
    () => ilustrar({ id: 'hamburguesa', ing: [['pan', 1], ['molida', 1], ['queso', 1], ['tomate', 1]] }),
    () => plato(['huevo', 'contramuslo', 'lenteja'], 'cocido', 1),
    () => plato(['arroz'], '', 1),
    () => ilustrar({ id: 'sopalenteja', ing: [['lenteja', 1], ['zanahoria', 1], ['papa', 1]] }),
    () => marco(disco(p('M42 118Q44 84 62 82Q72 96 90 90L122 112Q158 116 160 134V140H42Z', '#1d4ea3') + p('M40 136H162Q164 152 150 152H52Q40 152 40 136Z', '#fff') + `<path d="M40 136H162Q164 152 150 152H52Q40 152 40 136Z" fill="none" stroke="#1a2038" stroke-width="4"/>` + l('M84 100L96 90M97 108L108 98M110 116L120 107', '#fff', 5) + p('M42 118Q43 100 50 90Q62 108 60 136H42Z', '#ffc629'))),
    () => plato(['mango', 'queso'], '', 1),
    () => plato(['papaya', 'banano', 'zanahoria', 'tomate'], '', 1),
    () => marco(e(92, 91, '#0c1c4218', 103, 105) + c(91, '#1a2f66', 100, 100) + p('M118 48A54 54 0 1 0 154 122A46 46 0 0 1 118 48Z', '#ffe08a') + [[138, 66, 4], [156, 92, 3], [58, 52, 3], [44, 84, 2.5], [128, 98, 2.5]].map(([x, y, r]) => c(r, '#fff', x, y)).join('')),
    () => marco(disco(p('M46 104H154V146Q100 158 46 146Z', '#f6dd92') + p('M46 104Q100 92 154 104V120Q146 130 136 120Q126 130 118 121Q108 132 100 121Q90 132 82 121Q74 130 64 120Q54 130 46 120Z', '#e65a40') + e(54, 10, '#f07c63', 100, 104) + [76, 100, 124].map(x => `<rect x="${x - 3}" y="74" width="6" height="28" rx="2" fill="#1d4ea3"/>` + p(`M${x} 58Q${x + 7} 68 ${x} 73Q${x - 7} 68 ${x} 58Z`, '#ffb020')).join('')))
  ];
  const escena = i => ESCENAS[i]();

  /* Figuras de ejercicio: [cabeza, tronco y pierna, brazo, objeto] en normal y suave */
  const SILLA = '<path d="M52 60V128M52 98H96V128" fill="none" stroke="#7f879f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>';
  const BOTELLA = (x, y) => `<rect x="${x - 6}" y="${y - 8}" width="12" height="20" rx="4" fill="#8fc1ec"/><rect x="${x - 3}" y="${y - 14}" width="6" height="7" rx="2" fill="#1d4ea3"/>`;
  const POSES = [
    [[[122, 26], 'M112 50L88 88L128 94L112 128H124', 'M112 52L152 58'], [[96, 28], 'M90 52L80 90L118 92L116 128H128', 'M91 54L126 66', SILLA]],
    [[[168, 74], 'M146 86L92 100L34 122', 'M146 87L150 126'], [[108, 22], 'M98 46L80 86L58 128H70', 'M99 48L150 54', '<path d="M158 6V130" stroke="#7f879f" stroke-width="8" stroke-linecap="round"/>']],
    [[[152, 42], 'M130 54L82 68L100 98L88 128H100', 'M129 56L108 76L124 94', BOTELLA(125, 100)], [[98, 26], 'M92 50L80 90L118 92L116 128H128', 'M92 53L72 72L102 78', SILLA + BOTELLA(106, 78)]],
    [[[30, 116], 'M52 118L102 82L142 80L146 126H158', 'M54 121L92 126'], [[30, 116], 'M52 120L104 102L140 84L146 126H158', 'M54 121L92 126']],
    [[[162, 80], 'M140 90L88 98L30 122', 'M140 92L138 124H164'], [[136, 32], 'M122 54L84 90L46 128H58', 'M122 56L146 78', '<path d="M136 86H190M178 86V130" fill="none" stroke="#7f879f" stroke-width="8" stroke-linecap="round"/>']],
    [[[96, 28], 'M96 52L92 88L68 104L48 96M92 88L116 106L112 128H124', 'M96 54L74 72M96 54L122 66', '<circle cx="152" cy="116" r="14" fill="#c9341f"/><path d="M140 112Q152 106 164 112" fill="none" stroke="#fff" stroke-width="3"/>']]
  ];
  const figura = (i, suave) => {
    const [h, cuerpo, brazo, obj] = POSES[i][suave && POSES[i][1] ? 1 : 0];
    return `<svg class="figura" viewBox="0 0 200 140" aria-hidden="true"><path d="M14 134H186" stroke="var(--borde)" stroke-opacity=".5" stroke-width="4" stroke-linecap="round"/>${obj || ''}<path d="${cuerpo}" fill="none" stroke="var(--figura)" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${h[0]}" cy="${h[1]}" r="13" fill="#b9774a"/><path d="${brazo}" fill="none" stroke="#b9774a" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  };

  /* Plato sencillo: mitad verdura, proteína y harina */
  function platoSimple(poca, lado = 88) {
    const pt = g => [Math.cos(g * Math.PI / 180) * 72, Math.sin(g * Math.PI / 180) * 72].map(n => n.toFixed(1)).join(' ');
    const s = (a, b, col) => `<path d="M0 0L${pt(a)}A72 72 0 0 1 ${pt(b)}Z" fill="${col}" stroke="#fff" stroke-width="5"/>`, k = poca ? 32 : 0;
    return `<svg width="${lado}" height="${lado}" viewBox="-100 -100 200 200" aria-hidden="true">${loza(94)}${s(90, 270, '#3a8a45')}${s(-90, k, '#96522f')}${s(k, 90, '#f3cf7a')}</svg>`;
  }

  const TRAZO = {
    hoy: '<circle cx="12" cy="12" r="5"/><path d="M3 4v5a2 2 0 0 0 2 2v9M21 4c-2 1-3 4-3 8h2v8"/>',
    semana: '<rect x="3.5" y="5" width="17" height="15" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    mercado: '<path d="M4 10h16l-1.6 9a2 2 0 0 1-2 1.6H7.600a2 2 0 0 1-2-1.600zM8 10l3-6M16 10l-3-6"/>',
    recetas: '<path d="M5 11h14v6a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM2.500 13H5M19 13h2.500M9 7c0-2 1.500-2 1.500-4M13.500 7c0-2 1.500-2 1.500-4"/>',
    guia: '<path d="M6 21V4M6 5h11l-2.500 3.500L17 12H6"/>',
    familia: '<circle cx="8.500" cy="8" r="3.500"/><path d="M2.500 20c0-4 2.500-6 6-6s6 2 6 6M15.500 5a3.200 3.200 0 0 1 0 6.200M17.500 14.500c2.500.6 4 2.500 4 5.500"/>',
    buscar: '<circle cx="11" cy="11" r="6.500"/><path d="M16 16l4.500 4.500"/>', copiar: '<rect x="8.500" y="8.500" width="11.500" height="11.500" rx="3"/><path d="M15.500 5.500a2 2 0 0 0-2-1.500H6.500A2.500 2.500 0 0 0 4 6.500v7a2 2 0 0 0 1.500 2"/>',
    imprimir: '<path d="M7 9V4h10v5M7 17H5a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-2M7 14h10v6H7z"/>',
    auto: '<circle cx="12" cy="12" r="8.500"/><path d="M12 3.500v17a8.500 8.500 0 0 0 0-17z" fill="currentColor"/>', oscuro: '<path d="M19.500 14.500A8 8 0 0 1 9.500 4.500a8 8 0 1 0 10 10z"/>',
    claro: '<circle cx="12" cy="12" r="4"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>',
    izq: '<path d="M15 5l-7 7 7 7"/>', der: '<path d="M9 5l7 7-7 7"/>', reloj: '<circle cx="12" cy="12" r="8.500"/><path d="M12 7v5l3 2"/>',
    cambio: '<path d="M4 9h14l-4-4M20 15H6l4 4"/>', cerrar: '<path d="M6 6l12 12M18 6L6 18"/>', si: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
    ojo: '<path d="M12 4l9 16H3zM12 10v4.500M12 17.200v.1"/>'
  };
  const icono = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${TRAZO[n]}</svg>`;
  return { ilustrar, platoSimple, icono, escena, figura };
})();
