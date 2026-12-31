/* Todo lo que la app sabe de la familia y de la comida vive en este archivo.
   Para cambiar algo (una receta, un consejo, una cantidad) se edita aquí. */

/* ---------- Familia ----------
   porcion: tamaño del plato frente a un adulto (1 = plato normal)
   proteina: cuánta más proteína se le sirve (1.3 = un 30 % más)
   lleva:   true si lleva el almuerzo de lunes a viernes
   ayuno:   true si puede saltarse el desayuno */
const FAMILIA = [
  { id: 'nina', edad: '1-5', grupo: '1 a 5 años', nombre: 'Niño pequeño', porcion: 0.5, ayuno: false,
    plato: 'Unas cucharadas de cada cosa, y que repita si quiere.',
    cuidado: 'Para que no se atore: come en la mesa y con un adulto al lado, en trozos de menos de un centímetro. Uvas y tomates cherry en cuatro, a lo largo. Nada de maní entero, crispetas, dulces duros, salchicha en rodajas, zanahoria cruda en trozos ni cubos de queso.',
    consejos: [
      'Todo blando. Carne desmechada o molida.',
      'Un vaso pequeño de leche o yogur al día, además de las comidas. Máximo dos vasos de leche.',
      'Desayuna siempre, y entre comidas una fruta.',
      'Poca sal, sin picante y sin gaseosa. Sirve su parte antes de salar la olla.'
    ] },
  { id: 'nino', edad: '6-12', grupo: '6 a 12 años', nombre: 'Niño en edad escolar', porcion: 1, ayuno: false,
    plato: 'Plato completo. Está creciendo y le va a dar más hambre.',
    consejos: [
      'Desayuna siempre: tiene que crecer y rendir en el colegio.',
      'Huevo, carne, pollo o granos en cada comida.',
      'Dos o tres veces al día: vaso de leche, yogur o tajada de queso, para los huesos.',
      'Para la lonchera: fruta, arepa con queso o huevo cocido en vez de paquetes.'
    ] },
  { id: 'entrena', edad: '18+', grupo: 'Adulto', nombre: 'Quien entrena', porcion: 1, proteina: 1.3, ayuno: true,
    plato: 'Plato normal, con un poco más de pollo, carne, huevo o granos.',
    consejos: [
      'Si queda con hambre, que repita proteína o granos antes que arroz.',
      'Agua en lugar de gaseosa o jugo de caja.',
      'Para ganar músculo le conviene desayunar: así reparte la proteína en tres comidas.'
    ] },
  { id: 'oficina', edad: '18+', grupo: 'Adulto', nombre: 'Quien va a la oficina', porcion: 1, lleva: true, ayuno: true,
    plato: 'Plato normal, con una sola harina.',
    consejos: [
      'Llevar el almuerzo de la casa ya es media tarea hecha.',
      'En la nevera de la oficina, y se calienta hasta que bote vapor.',
      'Comida temprano, ojalá dos horas antes de dormir.'
    ] },
  { id: 'casa', edad: '18+', grupo: 'Adulto', nombre: 'Quien cuida la casa', porcion: 1, ayuno: true,
    plato: 'Plato normal, servido y sentado a la mesa con los niños.',
    consejos: [
      'Una sola harina por plato: arroz, papa, plátano o yuca.',
      'Lo que dejan los niños va a la nevera, no a su plato.',
      'Fruta entera en vez de jugo: llena más y tiene fibra.'
    ] },
  { id: 'viaja', edad: '40+', grupo: 'Mayor de 40 años', nombre: 'Quien viaja por trabajo', porcion: 1, ayuno: true,
    plato: 'Plato normal, con bastante hogao o guiso y su fruta.',
    consejos: [
      'Menos sal y menos cubo de caldo. Ajo, cebolla, cilantro y limón dan sabor.',
      'Plancha, horno o guiso en lugar de fritura.',
      'Buena porción de proteína en almuerzo y comida, más aún si no desayuna.',
      'Antes de saltarse el desayuno, consultarlo con el médico si toma medicinas.'
    ] },
  { id: 'mayor', edad: '60+', grupo: 'Adulto mayor', nombre: 'Mayor de 60', porcion: 1, ayuno: true,
    plato: 'Plato normal, con poca sal y proteína fácil de masticar.',
    consejos: [
      'Huevo, pollo, pescado o granos en cada comida para mantener la fuerza, más aún si no desayuna.',
      'Tomar agua aunque no haya sed.',
      'Granos, fruta y sopas ayudan a la digestión.',
      'Antes de saltarse el desayuno, consultarlo con el médico si toma medicinas.'
    ] }
];

/* ---------- Estilos ----------
   tag: recetas que prefiere; harina: cuánta harina se sirve a los adultos */
const ESTILOS = [
  { id: 'casero', nombre: 'Casero de siempre', tag: '', harina: 1,
    resumen: 'La comida de siempre, mejor servida y con la verdura en el guiso.',
    reglas: ['Algo de verdura o fruta en cada comida, aunque sea poco', 'Una sola harina por plato', 'Fritos, máximo una vez por semana'] },
  { id: 'liviano', nombre: 'Menos harina', tag: 'l', harina: 0.6,
    resumen: 'Los mismos platos con menos arroz, papa y arepa para los adultos.',
    reglas: ['Los adultos sirven poco más de media porción de harina', 'Los niños siguen con su porción normal', 'Si hay hambre, se repite proteína, granos o fruta'] },
  { id: 'granos', nombre: 'Más granos', tag: 'g', harina: 1,
    resumen: 'Menos carne. Más lentejas y huevo.',
    reglas: ['Varios almuerzos con granos en la semana', 'La carne deja de ser de todos los días', 'Limón o fruta con los granos ayuda a aprovechar el hierro'] },
  { id: 'economico', nombre: 'Rendir la plata', tag: 'e', harina: 1,
    resumen: 'Huevo, pollo, granos y atún. Lo que más rinde para siete.',
    reglas: ['Comprar la fruta y verdura en cosecha', 'Cocinar granos una vez y usarlos dos', 'Las sobras van rápido a la nevera y se comen al día siguiente, bien calientes'] }
];

/* ---------- Granos que se pueden quitar ----------
   La arveja es un acompañante: la receta se queda sin ella (SIN_ARVEJA).
   Los demás son el plato principal: la receta sale del menú. */
const GRANOS = { lenteja: 'Lentejas', arveja: 'Arveja' };
const SIN_ARVEJA = {
  arrozpollo: { v: 'Zanahoria y tomate', nina: 'Pollo desmechado.',
    pasos: ['Sofríe pollo picado con cebolla, ajo y color.', 'Agrega arroz, zanahoria rallada y el doble de agua.', 'Tapa a fuego bajo 20 minutos.'] },
  atunarroz: { v: 'Zanahoria y tomate', nina: 'Tomate sin cáscara.',
    pasos: ['Cocina el arroz con zanahoria.', 'Escurre el atún y revuélvelo al final.', 'Sirve con tomate y limón.'] },
  arrozhuevo: { v: 'Zanahoria y banano', nina: 'Banano en trocitos.',
    pasos: ['Saltea la zanahoria rallada 5 minutos.', 'Agrega el arroz de ayer y caliéntalo hasta que bote vapor.', 'Abre un hueco, revuelve los huevos y mezcla. Banano al lado.'] }
};

/* Equilibrio de cada semana, contando almuerzos y comidas: [mínimo, máximo]. */
const EQUILIBRIO = {
  casero:    { granos: [2, 5], pescado: [1, 3], atun: [0, 2], tilapia: [1, 2], res: [1, 3], huevo: [0, 3], pollo: [0, 5], rapida: [1, 1] },
  liviano:   { granos: [2, 4], pescado: [1, 3], atun: [0, 2], tilapia: [1, 2], res: [1, 3], huevo: [0, 3], pollo: [0, 5], rapida: [1, 1] },
  granos:    { granos: [4, 6], pescado: [1, 2], atun: [0, 2], tilapia: [1, 2], res: [1, 2], huevo: [0, 4], pollo: [0, 5], rapida: [1, 1] },
  economico: { granos: [2, 5], pescado: [1, 2], atun: [0, 2], tilapia: [0, 1], res: [1, 2], huevo: [0, 3], pollo: [0, 5], rapida: [1, 1] }
};

const CAMBIOS = [
  ['Arroz con papa y plátano', 'Una de las tres'],
  ['Pollo o carne fritos', 'A la plancha o sudados'],
  ['Jugo con azúcar', 'Fruta entera y agua'],
  ['Cubo de caldo', 'Ajo, cebolla, comino y cilantro'],
  ['Salchicha o jamón', 'Huevo, pollo desmechado o atún'],
  ['Paquetes entre comidas', 'Fruta, queso o huevo cocido'],
  ['Ensalada que nadie se come', 'Hogao, sopa espesa o verdura licuada en la salsa'],
  ['Pechuga seca', 'Contramuslo asado o en salsa'],
  ['Hogao con mucho aceite', 'Hogao con una cucharada y un poco de agua']
];

/* ---------- Productos ----------
   [nombre, unidad, pasillo, ¿es harina?]
   g = se compra por libras, ml = por litros, u = por unidades */
const PRODUCTOS = {
  tomate: ['Tomate', 'g', 'plaza'], cebolla: ['Cebolla cabezona', 'g', 'plaza'],
  zanahoria: ['Zanahoria', 'g', 'plaza'], habichuela: ['Habichuela', 'g', 'plaza'],
  ahuyama: ['Ahuyama', 'g', 'plaza'],
  arveja: ['Arveja', 'g', 'plaza'], pepino: ['Pepino', 'g', 'plaza'], espinaca: ['Espinaca', 'g', 'plaza'], aguacate: ['Aguacate', 'u', 'plaza'],
  mazorca: ['Mazorca', 'u', 'plaza'],
  papa: ['Papa', 'g', 'plaza', 1], criolla: ['Papa criolla', 'g', 'plaza', 1],
  yuca: ['Yuca', 'g', 'plaza', 1], platano: ['Plátano maduro', 'u', 'plaza', 1],
  banano: ['Banano', 'u', 'fruta'], papaya: ['Papaya', 'g', 'fruta'],
  mandarina: ['Mandarina o naranja', 'u', 'fruta'], guayaba: ['Guayaba', 'u', 'fruta'], mango: ['Mango', 'g', 'fruta'],
  contramuslo: ['Contramuslo de pollo sin hueso', 'g', 'carnes'], muslos: ['Muslos de pollo con hueso', 'g', 'carnes'],
  pechuga: ['Pechuga de pollo sin hueso', 'g', 'carnes'],
  res: ['Carne de res para asar', 'g', 'carnes'], molida: ['Carne molida', 'g', 'carnes'],
  cerdo: ['Lomo de cerdo', 'g', 'carnes'], tilapia: ['Filete de tilapia', 'g', 'carnes'],
  huevo: ['Huevos', 'u', 'nevera'], queso: ['Queso campesino pasteurizado', 'g', 'nevera'],
  leche: ['Leche', 'ml', 'nevera'], yogur: ['Yogur natural', 'ml', 'nevera'],
  arepa: ['Arepas', 'u', 'nevera', 1], arepachoclo: ['Arepas de choclo', 'u', 'nevera', 1],
  maiz: ['Maíz dulce congelado', 'g', 'congelados'], papafrancesa: ['Papas a la francesa congeladas', 'g', 'congelados', 1],
  tortilla: ['Tortillas de harina', 'u', 'granero', 1],
  arroz: ['Arroz', 'g', 'granero', 1], pasta: ['Pasta', 'g', 'granero', 1],
  avena: ['Avena en hojuelas', 'g', 'granero', 1], pan: ['Panes', 'u', 'granero', 1],
  lenteja: ['Lentejas', 'g', 'granero'],
  atun: ['Latas de atún en agua', 'u', 'granero']
};
/* Leche y fruta de los niños entre comidas, por día. Se suman al mercado. */
const EXTRAS = { leche: 570, banano: 1, mandarina: 1 };
const PASILLOS = [
  ['plaza', 'Verduras y plaza'], ['fruta', 'Frutas'], ['carnes', 'Carnes'],
  ['nevera', 'Huevos, lácteos y arepas'], ['granero', 'Granos y despensa'], ['congelados', 'Congelados']
];
const BASICOS = ['Sal', 'Aceite', 'Ajo', 'Cebolla larga', 'Cilantro', 'Limones', 'Comino', 'Color', 'Café o chocolate'];

/* ---------- Recetas ----------
   m:    d desayuno, a almuerzo, c comida
   tags: l menos harina, g granos, e económico, f fin de semana, r viernes en casa
   base: proteína principal, para no repetirla el mismo día
   v/p/h: qué va en la parte de verdura o fruta, proteína y harina del plato
   ing:  cantidad cruda por adulto */
const R = (id, m, nombre, min, tags, base, v, p, h, ing, pasos, nina, antes) => ({
  id, m, nombre, min, tags, base, v, p, h,
  ing: ing.split(' ').map(x => { const [k, q] = x.split(':'); return [k, +q]; }),
  pasos: pasos.split('|'), nina, antes: antes || ''
});

const RECETAS = [
  /* Desayunos */
  R('pericos', 'd', 'Huevos pericos con arepa', 12, 'e', 'huevo', 'Tomate, cebolla y papaya', 'Huevo', 'Arepa',
    'huevo:1.5 tomate:60 cebolla:20 papaya:120 arepa:1',
    'Sofríe tomate y cebolla picados 3 minutos.|Agrega los huevos y revuelve hasta que cuajen.|Sirve con arepa asada y papaya.',
    'Huevo bien cocido y arepa en trocitos.'),
  R('arepaqueso', 'd', 'Arepa con queso y mandarina', 10, 'e', 'queso', 'Mandarina', 'Queso campesino', 'Arepa',
    'arepa:1 queso:50 mandarina:1',
    'Asa las arepas por los dos lados.|Pon el queso encima y tapa un minuto.|Sirve con la mandarina.',
    'Queso en tajada muy delgada. Mandarina sin pepas, sin pellejo y en trocitos.'),
  R('avena', 'd', 'Avena caliente con banano', 10, 'eg', 'queso', 'Banano', 'Leche y queso', 'Avena',
    'avena:40 leche:200 banano:1 queso:30',
    'Cocina la avena en la leche con canela, 7 minutos.|Endulza con el banano picado, sin azúcar.|Sirve con una tajada de queso.',
    'Déjala entibiar y machaca el banano.'),
  R('calentado', 'd', 'Calentado de lentejas con huevo', 12, 'eg', 'granos', 'Hogao y papaya', 'Lentejas y huevo', 'Arroz',
    'arroz:40 lenteja:35 huevo:1 tomate:60 papaya:100',
    'Calienta arroz y lentejas de ayer hasta que boten vapor. Solo se recalientan una vez.|Haz un hogao rápido con tomate y cebolla.|Sirve con un huevo encima y fruta.',
    'Huevo con la yema bien cocida.',
    'Cocina arroz y lentejas de más. Guárdalos en recipiente bajo, en la nevera, antes de una hora.'),
  R('changua', 'd', 'Changua sencilla', 12, 'e', 'huevo', 'Cebolla, cilantro y banano', 'Huevo y leche', 'Pan',
    'leche:200 huevo:1 pan:1 banano:1',
    'Hierve leche con un poco de agua, sal y cebolla larga.|Echa los huevos enteros y cocina 6 minutos, hasta que la yema esté firme.|Sirve con cilantro y pan. Banano aparte.',
    'Huevo bien cocido y caldo tibio.'),
  R('caldo', 'd', 'Caldo de papa con huevo', 20, 'e', 'huevo', 'Cilantro, cebolla y mandarina', 'Huevo', 'Papa',
    'papa:150 huevo:1.5 mandarina:1',
    'Cocina la papa en rodajas con ajo y cebolla larga, 15 minutos.|Agrega los huevos y espera a que cuajen.|Termina con cilantro. Fruta aparte.',
    'Papa aplastada y poco caldo.'),
  R('sanduche', 'd', 'Sánduche de huevo y tomate', 10, 'e', 'huevo', 'Tomate y papaya', 'Huevo', 'Pan',
    'pan:1.5 huevo:1.5 tomate:80 papaya:100',
    'Haz los huevos en tortilla.|Arma el pan con tomate en rodajas.|Sirve con papaya.',
    'Dáselo abierto y en cuadritos.'),
  R('yogur', 'd', 'Yogur con mango y avena', 5, 'lg', 'queso', 'Mango y banano', 'Yogur', 'Avena',
    'yogur:200 mango:120 banano:0.5 avena:25',
    'Sirve el yogur en pocillos.|Agrega la fruta picada.|Termina con avena por encima.',
    'Fruta madura y en trozos pequeños.'),
  R('tortiesp', 'd', 'Tortilla de queso y tomate', 12, 'lg', 'huevo', 'Tomate y mandarina', 'Huevo y queso', 'Media arepa',
    'huevo:1.5 tomate:60 queso:30 arepa:0.5 mandarina:1',
    'Sofríe el tomate picado 2 minutos.|Agrega huevos batidos y queso, y tapa.|Voltea y sirve con media arepa y la mandarina.',
    'En cuadritos, con la mandarina sin pepas ni pellejo.'),
  R('arepaguacate', 'd', 'Huevo, aguacate y arepa', 10, 'l', 'huevo', 'Aguacate, tomate y papaya', 'Huevo', 'Arepa',
    'arepa:1 aguacate:0.25 huevo:1.5 tomate:80 papaya:100',
    'Cocina los huevos 10 minutos en agua.|Machaca el aguacate con limón y sal.|Unta la arepa y pon huevo y tomate. Papaya aparte.',
    'Aguacate untado y huevo picado.'),
  R('maduro', 'd', 'Huevos revueltos con maduro', 15, 'e', 'huevo', 'Tomate y papaya', 'Huevo', 'Plátano maduro',
    'huevo:1.5 platano:0.35 tomate:60 papaya:100',
    'Dora el plátano en tajadas con muy poco aceite.|Revuelve los huevos con tomate.|Sirve con papaya.',
    'El maduro blando y en trocitos.'),

  /* Almuerzos */
  R('polloplancha', 'a', 'Contramuslo a la plancha con arroz', 30, 'el', 'pollo', 'Hogao y mango', 'Pollo', 'Arroz',
    'contramuslo:150 arroz:70 tomate:90 cebolla:30 mango:100',
    'Pon el arroz. Adoba el pollo con ajo, limón y comino.|Ásalo 7 minutos por lado, sin partes rosadas.|Haz un hogao de tomate y cebolla para ponerle encima. Mango de postre.',
    'Pollo desmechado con hogao y mango en trocitos.'),
  R('lentejas', 'a', 'Lentejas guisadas con arroz', 45, 'leg', 'granos', 'Zanahoria, tomate y mandarina', 'Lentejas', 'Arroz',
    'lenteja:70 arroz:70 zanahoria:60 tomate:60 mandarina:1',
    'Cocina las lentejas con zanahoria rallada, 35 minutos. Se deshace y espesa.|Agrega un hogao de tomate y cebolla.|Sirve con arroz. Mandarina de postre.',
    'Lentejas machacadas con arroz. Mandarina sin pepas ni pellejo.'),
  R('carnepapa', 'a', 'Carne asada con papa y hogao', 30, 'l', 'res', 'Hogao, aguacate y papaya', 'Carne de res', 'Papa',
    'res:130 papa:200 tomate:90 cebolla:30 aguacate:0.2 papaya:100',
    'Cocina las papas en mitades, 20 minutos.|Asa la carne con sal y ajo a fuego alto.|Sirve con hogao y aguacate. Papaya de postre.',
    'Carne muy picada con hogao y papa en puré.'),
  R('molida', 'a', 'Carne molida con habichuela y arroz', 25, 'lg', 'res', 'Habichuela, zanahoria y tomate', 'Carne molida', 'Arroz',
    'molida:110 arroz:70 habichuela:80 zanahoria:50 tomate:60',
    'Pon el arroz. Sofríe cebolla, tomate y ajo.|Agrega la carne y dórala 8 minutos.|Echa habichuela y zanahoria picadas y tapa 10 minutos.',
    'Plato ideal para los pequeños: solo pica más la habichuela.'),
  R('arrozpollo', 'a', 'Arroz con pollo en una olla', 35, 'e', 'pollo', 'Zanahoria, arveja y tomate', 'Pollo', 'Arroz',
    'contramuslo:130 arroz:70 zanahoria:60 arveja:40 tomate:50',
    'Sofríe pollo picado con cebolla, ajo y color.|Agrega arroz, arveja, zanahoria rallada y el doble de agua.|Tapa a fuego bajo 20 minutos.',
    'Pollo desmechado y arvejas aplastadas.'),
  R('sudado', 'a', 'Sudado de pollo con papa', 40, 'e', 'pollo', 'Tomate, zanahoria y habichuela', 'Pollo', 'Papa',
    'muslos:220 papa:200 zanahoria:70 habichuela:50 tomate:80',
    'Pon en la olla tomate, cebolla, ajo y el pollo.|Agrega papa, zanahoria y un pocillo de agua.|Tapa 30 minutos. No hay que cuidarlo.',
    'Quita el hueso y la piel, y desmecha.'),
  R('tilapia', 'a', 'Tilapia a la plancha con arroz', 25, 'lg', 'pescado', 'Tomate, aguacate y mango', 'Tilapia', 'Arroz',
    'tilapia:150 arroz:70 tomate:80 aguacate:0.25 mango:100',
    'Pon el arroz. Seca el pescado y ponle sal, ajo y limón.|Ásalo 4 minutos por lado sin moverlo.|Sirve con aguacate y tomate picados con limón. Mango de postre.',
    'Revisa con los dedos que no tenga espinas.'),
  R('cerdo', 'a', 'Cerdo asado con arroz y mazorca', 30, 'l', 'cerdo', 'Mazorca, hogao y papaya', 'Cerdo', 'Arroz',
    'cerdo:130 arroz:70 mazorca:0.5 tomate:80 cebolla:30 papaya:100',
    'Pon el arroz y cocina la mazorca 20 minutos.|Dora el cerdo en tiras 8 minutos con ajo, sin partes rosadas.|Agrega tomate y cebolla y tapa 5 minutos. Papaya de postre.',
    'Cerdo bien picado con hogao. Mazorca desgranada y aplastada.'),
  R('pastacarne', 'a', 'Pasta con carne y tomate', 25, '', 'res', 'Salsa de tomate y zanahoria', 'Carne molida', 'Pasta',
    'pasta:80 molida:100 tomate:150 zanahoria:60',
    'Cocina la pasta.|Dora la carne con cebolla. Agrega tomate y zanahoria licuados y cocina 12 minutos.|Mezcla y sirve. La zanahoria no se nota.',
    'Pasta cortada. La zanahoria va escondida en la salsa.'),
  R('atunarroz', 'a', 'Arroz con atún', 25, 'e', 'pescado', 'Zanahoria, arveja y tomate', 'Atún', 'Arroz',
    'arroz:70 atun:0.6 zanahoria:60 arveja:40 tomate:80',
    'Cocina el arroz con zanahoria y arveja.|Escurre el atún y revuélvelo al final.|Sirve con tomate y limón.',
    'Arvejas aplastadas y tomate sin cáscara.'),
  R('bistec', 'a', 'Bistec en hogao con arroz', 25, '', 'res', 'Hogao y habichuela', 'Carne de res', 'Arroz',
    'res:130 arroz:70 tomate:120 cebolla:40 habichuela:70',
    'Pon el arroz y cocina la habichuela 8 minutos.|Dora la carne delgada 2 minutos por lado.|Agrega tomate y cebolla en rodajas y tapa 8 minutos.',
    'Carne muy picada, mezclada con el hogao.'),
  R('pollohorno', 'a', 'Pollo al horno con papa y zanahoria', 60, 'l', 'pollo', 'Zanahoria, cebolla y tomate', 'Pollo', 'Papa',
    'muslos:220 papa:200 zanahoria:90 cebolla:40 tomate:80',
    'Pon todo picado en una lata con ajo, comino y aceite.|Hornea 45 minutos a 200 grados.|Sirve con tomate fresco. Se ensucia una sola lata.',
    'Sin piel ni hueso, y zanahoria blandita.'),
  R('huevohogao', 'a', 'Huevos en hogao con arroz', 25, 'eg', 'huevo', 'Hogao, habichuela y zanahoria', 'Huevo', 'Arroz',
    'huevo:2 arroz:70 tomate:140 cebolla:30 habichuela:60 zanahoria:40',
    'Pon el arroz. Haz bastante hogao en una sartén grande.|Abre huecos, echa los huevos y tapa 8 minutos, hasta que la yema esté firme.|Sirve con habichuela y zanahoria cocidas.',
    'Yema bien cocida y todo picado.'),
  R('sancocho', 'a', 'Sancocho sencillo de pollo', 50, 'f', 'pollo', 'Mazorca, zanahoria y tomate', 'Pollo', 'Papa',
    'muslos:220 papa:180 mazorca:0.5 zanahoria:60 tomate:60',
    'Pon a hervir pollo, mazorca, ajo y cebolla larga, 20 minutos.|Agrega papa y zanahoria por 25 minutos más.|Termina con cilantro y tomate picado.',
    'Desgrana y pica la mazorca, y quita los huesos.'),
  R('ajiaco', 'a', 'Ajiaco simple', 50, 'f', 'pollo', 'Mazorca y aguacate', 'Pollo', 'Papas',
    'contramuslo:140 papa:130 criolla:100 mazorca:0.5 aguacate:0.25',
    'Hierve contramuslo, papa y mazorca, 25 minutos.|Desmecha el pollo y agrega la papa criolla.|Cocina 20 minutos hasta espesar. Guascas si hay.',
    'Papa del caldo, pollo desmechado y aguacate.'),

  /* Comidas (noche) */
  R('arepapollo', 'c', 'Arepa con pollo desmechado', 25, 'e', 'pollo', 'Hogao y aguacate', 'Pollo desmechado', 'Arepa',
    'arepa:1 contramuslo:110 tomate:90 cebolla:30 aguacate:0.2',
    'Cocina el contramuslo 20 minutos y desmecha. Si sobró pollo, caliéntalo bien.|Mézclalo con hogao para que quede jugoso.|Sirve sobre la arepa con aguacate.',
    'Pollo bien desmechado sobre arepa en trocitos.'),
  R('tortipapa', 'c', 'Tortilla de papa', 20, 'eg', 'huevo', 'Tomate, cebolla y banano', 'Huevo', 'Papa',
    'huevo:2 papa:120 tomate:70 cebolla:30 banano:0.5',
    'Cocina la papa en cubitos pequeños, 8 minutos.|Mezcla con huevos batidos, tomate y cebolla sofritos.|Tapa a fuego bajo y voltea. Banano de postre.',
    'En cubitos se la puede comer con la mano.'),
  R('ahuyama', 'c', 'Crema de ahuyama con queso y huevo', 25, 'elg', 'huevo', 'Ahuyama y zanahoria', 'Queso y huevo cocido', 'Pan',
    'ahuyama:220 zanahoria:40 queso:40 huevo:1.5 pan:0.5',
    'Cocina ahuyama y zanahoria con ajo, 15 minutos.|Licúa con un poco del agua.|Sirve con queso, huevo cocido y pan.',
    'Tibia y espesa, con el huevo picadito.'),
  R('ensatun', 'c', 'Papa con atún y mazorca', 25, 'el', 'pescado', 'Mazorca, tomate y aguacate', 'Atún', 'Papa',
    'atun:0.6 papa:130 mazorca:0.35 tomate:70 aguacate:0.2',
    'Cocina papa en cubos y mazorca juntas, 20 minutos.|Desgrana la mazorca y mezcla con atún y tomate.|Aliña con limón y pon aguacate encima.',
    'Papa aplastada con atún y mazorca bien picada.'),
  R('huevoesp', 'c', 'Huevos con hogao y arepa', 12, 'elg', 'huevo', 'Hogao y papaya', 'Huevo', 'Arepa',
    'huevo:2 tomate:90 cebolla:30 arepa:0.75 papaya:100',
    'Haz un hogao de tomate y cebolla, 5 minutos.|Agrega los huevos y revuelve hasta que cuajen.|Sirve con arepa asada. Papaya de postre.',
    'Todo picado y el huevo bien cocido.'),
  R('sopapollo', 'c', 'Sopa de pollo con papa y ahuyama', 35, 'elg', 'pollo', 'Ahuyama y zanahoria', 'Pollo', 'Papa',
    'contramuslo:100 ahuyama:100 zanahoria:40 papa:110',
    'Pon pollo, papa, ahuyama y zanahoria rallada en la olla con ajo y cebolla larga.|Cocina 25 minutos y aplasta la ahuyama para espesar.|Desmecha el pollo y termina con cilantro.',
    'Sirve más papa y pollo que caldo, y aplástala.'),
  R('arrozhuevo', 'c', 'Arroz salteado con huevo', 15, 'eg', 'huevo', 'Zanahoria, arveja y banano', 'Huevo', 'Arroz',
    'arroz:50 huevo:2 zanahoria:50 arveja:30 banano:0.5',
    'Saltea arveja y zanahoria rallada 5 minutos.|Agrega el arroz de ayer y caliéntalo hasta que bote vapor.|Abre un hueco, revuelve los huevos y mezcla. Banano al lado.',
    'Arvejas aplastadas y banano en trocitos.',
    'Cocina arroz de más hoy y guárdalo en la nevera antes de una hora.'),
  R('carnecriolla', 'c', 'Carne en tiras con papa criolla', 20, 'l', 'res', 'Tomate, cebolla y aguacate', 'Carne de res', 'Papa criolla',
    'res:100 criolla:130 tomate:90 cebolla:30 aguacate:0.2',
    'Cocina las papas criollas 12 minutos.|Saltea la carne en tiras 4 minutos.|Agrega tomate y cebolla 3 minutos. Aguacate al lado.',
    'Carne picada muy pequeña con papa aplastada.'),
  R('sandatun', 'c', 'Sánduche de atún', 10, 'e', 'pescado', 'Tomate, zanahoria y mandarina', 'Atún', 'Pan',
    'pan:1.5 atun:0.5 tomate:70 zanahoria:30 mandarina:1',
    'Mezcla el atún con limón y zanahoria rallada fina.|Arma el pan con tomate.|Caliéntalo en la sartén si quieres. Mandarina de postre.',
    'En cuadritos. Mandarina sin pepas ni pellejo.'),
  R('pollobrocoli', 'c', 'Pollo en salsa criolla con arroz', 25, 'l', 'pollo', 'Tomate, cebolla y mango', 'Pollo', 'Arroz',
    'contramuslo:120 tomate:110 cebolla:30 arroz:45 mango:80',
    'Dora el contramuslo en cubos con ajo, 9 minutos, sin partes rosadas.|Agrega tomate y cebolla licuados y tapa 8 minutos.|Sirve con poco arroz. Mango de postre.',
    'Pollo picado con bastante salsa.'),
  R('sopalenteja', 'c', 'Sopa de lentejas', 40, 'leg', 'granos', 'Zanahoria y tomate', 'Lentejas y queso', 'Papa',
    'lenteja:60 zanahoria:60 tomate:60 papa:80 queso:30',
    'Cocina las lentejas con ajo, 15 minutos.|Agrega papa y zanahoria rallada por 20 minutos más.|Echa hogao de tomate. Sirve con queso y limón.',
    'Machácala un poco y déjala entibiar.'),
  R('pastatun', 'c', 'Pasta con atún y tomate', 20, 'e', 'pescado', 'Tomate, cebolla y zanahoria', 'Atún', 'Pasta',
    'pasta:60 atun:0.5 tomate:130 cebolla:25 zanahoria:40',
    'Cocina la pasta.|Cocina tomate, cebolla y zanahoria rallada 8 minutos.|Agrega atún y mezcla.',
    'Pasta corta y bien blanda.'),
  R('maduroqueso', 'c', 'Maduro asado con queso', 20, 'g', 'queso', 'Hogao y papaya', 'Queso', 'Plátano maduro',
    'platano:0.5 queso:80 tomate:80 cebolla:20 papaya:100',
    'Asa los maduros en sartén tapada u horno.|Ábrelos y rellénalos de queso y hogao.|Sirve con papaya de postre.',
    'Maduro blando en trozos y queso en tajada muy delgada.'),

  /* Agregados con la revisión de nutrición */
  R('arepaleche', 'd', 'Arepa con huevo, leche y papaya', 12, 'leg', 'huevo', 'Papaya', 'Huevo y leche', 'Arepa',
    'arepa:0.75 huevo:1 leche:200 papaya:120',
    'Asa la arepa.|Haz el huevo bien cocido.|Sirve con un vaso de leche y papaya.',
    'Todo en trocitos y la leche en vaso pequeño.'),
  R('tilapiasudada', 'a', 'Tilapia sudada con papa', 30, 'lg', 'pescado', 'Tomate, cebolla y zanahoria', 'Tilapia', 'Papa',
    'tilapia:150 papa:180 tomate:120 cebolla:40 zanahoria:60',
    'Cocina papa y zanahoria en rodajas, 15 minutos.|Agrega tomate, cebolla, ajo y el pescado.|Tapa 10 minutos, hasta que se deshaga fácil.',
    'Revisa que no tenga espinas y aplasta la papa.'),
  R('lentejacarne', 'a', 'Lentejas con carne molida', 45, 'leg', 'granos', 'Zanahoria, tomate y papaya', 'Lentejas y carne', 'Arroz',
    'lenteja:50 molida:50 arroz:60 zanahoria:60 tomate:80 papaya:100',
    'Cocina las lentejas con zanahoria rallada, 35 minutos.|Dora la carne con tomate y cebolla, 10 minutos.|Mezcla y sirve con arroz. Papaya de postre.',
    'Todo machacado y la papaya en trocitos.'),
  R('tilapiaarepa', 'c', 'Arepa con tilapia y aguacate', 20, 'l', 'pescado', 'Tomate y aguacate', 'Tilapia', 'Arepa',
    'tilapia:120 arepa:0.75 tomate:80 aguacate:0.25',
    'Asa el pescado, 4 minutos por lado.|Desmenúzalo con limón y tomate picado.|Sirve sobre la arepa con aguacate.',
    'Revisa las espinas; aguacate machacado.'),
  R('ensalenteja', 'c', 'Lentejas tibias con huevo', 15, 'leg', 'granos', 'Hogao y mandarina', 'Lentejas y huevo', 'Papa',
    'lenteja:45 huevo:1 papa:100 tomate:90 cebolla:30 mandarina:1',
    'Cocina la papa en cubitos, 10 minutos.|Calienta las lentejas ya cocidas con hogao hasta que boten vapor.|Sirve con huevo cocido y limón. Mandarina de postre.',
    'Lentejas y papa machacadas con huevo.',
    'Cocina las lentejas hoy y guárdalas en la nevera.'),

  /* Pechuga, pepino, espinaca, guayaba y yuca frita */
  R('arepaguayaba', 'd', 'Arepa con queso y guayaba', 10, 'e', 'queso', 'Guayaba', 'Queso campesino', 'Arepa',
    'arepa:1 queso:50 guayaba:1',
    'Asa las arepas por los dos lados.|Pon el queso encima y tapa un minuto.|Sirve con la guayaba en tajadas.',
    'Guayaba sin las semillas duras y en trocitos. Queso en tajada delgada.'),
  R('tortiespinaca', 'd', 'Tortilla de espinaca y queso', 12, 'l', 'huevo', 'Espinaca y mandarina', 'Huevo y queso', 'Media arepa',
    'huevo:1.5 espinaca:40 queso:30 arepa:0.5 mandarina:1',
    'Saltea la espinaca picada 2 minutos.|Agrega huevos batidos y queso, y tapa.|Voltea y sirve con media arepa y la mandarina.',
    'En cuadritos, con la mandarina sin pepas ni pellejo.'),
  R('pechugapepino', 'a', 'Pechuga a la plancha con arroz y pepino', 25, 'l', 'pollo', 'Pepino y tomate', 'Pechuga', 'Arroz',
    'pechuga:130 arroz:70 pepino:80 tomate:80',
    'Pon el arroz. Adoba la pechuga en filetes delgados con ajo y limón.|Ásala 5 minutos por lado, sin partes rosadas y sin pasarte para que no se seque.|Pica pepino y tomate, y aliña con limón.',
    'Pollo desmechado y pepino sin cáscara, rallado o en tiritas muy delgadas.'),
  R('pastaespinaca', 'c', 'Pasta con pechuga y espinaca', 25, '', 'pollo', 'Espinaca y tomate', 'Pechuga', 'Pasta',
    'pechuga:110 pasta:60 espinaca:50 tomate:100 cebolla:20',
    'Cocina la pasta.|Dora la pechuga en cubos 8 minutos, sin partes rosadas.|Agrega tomate, cebolla y espinaca, y tapa 5 minutos. Mezcla con la pasta.',
    'Pollo, espinaca y pasta bien picados.'),
  R('yucafrita', 'c', 'Yuca frita con carne', 40, 'r', 'res', 'Hogao y pepino', 'Carne de res', 'Yuca frita',
    'yuca:160 res:110 tomate:80 cebolla:30 pepino:60',
    'Cocina la yuca pelada en agua con sal hasta que ablande, 20 minutos. Quítale la fibra del centro.|Sécala muy bien y fríela en poco aceite hasta que dore. Un adulto cuida la sartén.|Saltea la carne en tiras, agrega hogao y sirve con pepino.',
    'Yuca sin la fibra y por dentro blanda, sin la costra dura. Carne muy picada.'),

  /* Ampliación: maíz, choclo, tortillas y más con pechuga */
  R('choclo', 'd', 'Arepa de choclo con queso y papaya', 10, 'e', 'queso', 'Papaya', 'Queso campesino', 'Arepa de choclo',
    'arepachoclo:1 queso:50 papaya:120',
    'Dora las arepas de choclo por los dos lados.|Pon el queso encima y tapa un minuto.|Sirve con papaya.',
    'En trocitos y el queso en tajada delgada.'),
  R('pericosmaiz', 'd', 'Huevos con maíz y arepa', 12, 'e', 'huevo', 'Maíz, tomate y mandarina', 'Huevo', 'Arepa',
    'huevo:1.5 maiz:40 tomate:60 arepa:1 mandarina:1',
    'Sofríe el tomate con el maíz 5 minutos.|Agrega los huevos y revuelve hasta que cuajen.|Sirve con arepa. Mandarina aparte.',
    'Maíz aplastado y mandarina sin pepas ni pellejo.'),
  R('huevotortilla', 'd', 'Burrito de huevo y queso', 12, '', 'huevo', 'Tomate y banano', 'Huevo y queso', 'Tortilla',
    'tortilla:1 huevo:1.5 queso:30 tomate:60 banano:1',
    'Revuelve los huevos con el tomate picado.|Rellena la tortilla con huevo y queso.|Dóralo un minuto por lado. Banano aparte.',
    'Abierto y en cuadritos.'),
  R('sandpechuga', 'd', 'Sánduche de pechuga y queso', 12, '', 'pollo', 'Tomate y papaya', 'Pechuga y queso', 'Pan',
    'pan:1.5 pechuga:60 queso:30 tomate:60 papaya:100',
    'Usa pechuga ya cocida y desmechada.|Arma el pan con pechuga, queso y tomate.|Dora en la sartén y sirve con papaya.',
    'Abierto y en cuadritos.',
    'Cocina pechuga de más y guárdala en la nevera antes de una hora.'),
  R('arrozmaiz', 'a', 'Arroz con pollo y maíz', 35, 'e', 'pollo', 'Maíz, zanahoria y tomate', 'Pechuga', 'Arroz',
    'pechuga:120 arroz:70 maiz:50 zanahoria:50 tomate:60',
    'Sofríe la pechuga en cubos con cebolla, ajo y color.|Agrega arroz, maíz, zanahoria rallada y el doble de agua.|Tapa a fuego bajo 20 minutos.',
    'Pollo desmechado y maíz aplastado.'),
  R('molidamaiz', 'a', 'Carne molida con maíz y arroz', 25, 'e', 'res', 'Maíz, tomate y papaya', 'Carne molida', 'Arroz',
    'molida:110 arroz:70 maiz:50 tomate:80 cebolla:20 papaya:100',
    'Pon el arroz.|Dora la carne con tomate y cebolla 10 minutos.|Agrega el maíz y tapa 5 minutos. Papaya de postre.',
    'Maíz aplastado y papaya en trocitos.'),
  R('cremaespinaca', 'a', 'Pechuga en salsa de espinaca con arroz', 30, 'l', 'pollo', 'Espinaca y zanahoria', 'Pechuga', 'Arroz',
    'pechuga:130 arroz:60 espinaca:60 leche:60 zanahoria:60',
    'Pon el arroz y cocina la zanahoria 10 minutos.|Dora la pechuga 5 minutos por lado, sin partes rosadas.|Licúa la espinaca con la leche, viértela sobre el pollo y cocina 6 minutos.',
    'Pollo desmechado con la salsa.'),
  R('pastapollomaiz', 'a', 'Pasta con pechuga y maíz', 25, 'e', 'pollo', 'Maíz y tomate', 'Pechuga', 'Pasta',
    'pechuga:110 pasta:70 maiz:40 tomate:100 cebolla:20',
    'Cocina la pasta.|Dora la pechuga en cubos 8 minutos.|Agrega tomate, cebolla y maíz, tapa 5 minutos y mezcla.',
    'Todo bien picado y el maíz aplastado.'),
  R('tortapapa', 'a', 'Torta de huevo y papa con pepino', 30, 'el', 'huevo', 'Pepino y tomate', 'Huevo', 'Papa',
    'huevo:2 papa:150 cebolla:30 pepino:80 tomate:60',
    'Cocina la papa en rodajas delgadas, 10 minutos.|Mezcla con huevo y cebolla sofrita.|Cuaja en sartén tapada 8 minutos por lado. Sirve con pepino y tomate.',
    'En cuadritos, con el huevo bien cocido.'),
  R('wrappollo', 'c', 'Wrap de pechuga y pepino', 20, 'l', 'pollo', 'Pepino y tomate', 'Pechuga', 'Tortilla',
    'tortilla:1 pechuga:100 pepino:60 tomate:60 yogur:30',
    'Dora la pechuga en tiras 8 minutos.|Mezcla yogur con limón y sal para la salsa.|Rellena la tortilla con pollo, pepino y tomate.',
    'Sirve el relleno picado y la tortilla en pedacitos.'),
  R('quesadilla', 'c', 'Quesadillas de queso y maíz', 15, 'e', 'queso', 'Maíz y tomate', 'Queso', 'Tortilla',
    'tortilla:1.5 queso:60 maiz:40 tomate:60',
    'Rellena las tortillas con queso y maíz.|Dóralas 2 minutos por lado hasta que el queso ablande.|Sirve con tomate picado.',
    'En triángulos pequeños y el maíz aplastado.'),
  R('choclopollo', 'c', 'Arepa de choclo con pechuga', 20, '', 'pollo', 'Hogao y pepino', 'Pechuga', 'Arepa de choclo',
    'arepachoclo:1 pechuga:90 tomate:80 cebolla:20 pepino:50',
    'Cocina la pechuga y desméchala.|Mézclala con hogao.|Sirve sobre la arepa dorada, con pepino al lado.',
    'Pollo bien desmechado y la arepa en trocitos.'),
  R('cremamaiz', 'c', 'Crema de maíz con pollo', 30, 'e', 'pollo', 'Maíz y zanahoria', 'Pechuga', 'Papa',
    'maiz:80 papa:100 zanahoria:50 leche:100 pechuga:70',
    'Cocina papa, zanahoria, maíz y pechuga, 20 minutos.|Saca el pollo y licúa lo demás con la leche.|Devuelve el pollo desmechado y calienta.',
    'Déjala entibiar.'),
  R('salchipechuga', 'c', 'Papas con pechuga en tiras', 35, 'r', 'pollo', 'Hogao y pepino', 'Pechuga y queso', 'Papas a la francesa',
    'papafrancesa:150 pechuga:100 queso:20 tomate:80 pepino:60',
    'Lleva las papas al horno o freidora de aire según el paquete.|Saltea la pechuga en tiras 8 minutos y agrega hogao.|Sirve sobre las papas con queso y pepino.',
    'Papas blandas en trocitos y pollo picado.'),
  R('tacos', 'c', 'Tacos de carne y maíz', 30, 'r', 'res', 'Maíz, tomate y aguacate', 'Carne molida', 'Tortilla',
    'tortilla:2 molida:100 maiz:30 tomate:80 aguacate:0.2',
    'Dora la carne con ajo y comino 10 minutos.|Calienta las tortillas en la sartén.|Cada uno arma el suyo con carne, maíz, tomate y aguacate.',
    'Todo picado y aparte en el plato.'),

  /* Comida rápida hecha en casa: una por semana, los viernes (r) */
  R('hamburguesa', 'c', 'Hamburguesa de la casa', 25, 'r', 'res', 'Tomate, cebolla y mango', 'Carne y queso', 'Pan',
    'pan:1 molida:110 queso:20 tomate:70 cebolla:20 mango:80',
    'Mezcla la carne con ajo, sal y comino y arma tortas delgadas.|Ásalas 5 minutos por lado, sin partes rosadas. Pon el queso al final.|Arma el pan con tomate y cebolla. Mango de postre.',
    'La carne desmenuzada con pan en trocitos, no la hamburguesa entera.'),
  R('arepizza', 'c', 'Arepizza de pollo', 25, 're', 'pollo', 'Salsa de tomate y mandarina', 'Pollo y queso', 'Arepa',
    'arepa:1 tomate:100 contramuslo:80 queso:40 mandarina:1',
    'Cocina tomate licuado con ajo 8 minutos, hasta que espese. Dora el pollo picado 9 minutos.|Unta la arepa con la salsa y pon pollo y queso.|Tapa en la sartén 4 minutos. Mandarina de postre.',
    'En cuadritos, con el pollo bien desmechado.'),
  R('pollocrocante', 'c', 'Pollo crocante al horno', 45, 're', 'pollo', 'Hogao y papaya', 'Pollo', 'Papa al horno',
    'contramuslo:140 papa:150 avena:20 huevo:0.2 tomate:80 cebolla:20 papaya:100',
    'Pasa tiras de pollo por huevo y luego por avena molida con ajo y color.|Hornea con la papa en cascos y poco aceite, 35 minutos a 200 grados. Voltea a la mitad.|Revisa que no tenga partes rosadas. Sirve con hogao y papaya.',
    'Pollo sin la parte dura, en trocitos, y papa aplastada.'),
  R('papascarne', 'c', 'Papas al horno con carne', 45, 'r', 'res', 'Hogao y mandarina', 'Carne y queso', 'Papa al horno',
    'papa:170 res:100 queso:20 tomate:90 cebolla:30 mandarina:1',
    'Hornea la papa en bastones con poco aceite, 35 minutos a 200 grados.|Saltea la carne en tiras 4 minutos y agrega hogao.|Sirve la carne sobre las papas con queso. Es la salchipapa, sin salchicha.',
    'Carne muy picada con papa aplastada.')
];

/* ---------- Dibujos ----------
   f: forma de servir (si falta, en plato); l: color de la sopa o del tazón;
   h: cómo va el huevo (si falta, frito) */
const DIBUJOS = {
  pericos: { h: 'revuelto' }, arepaqueso: { f: 'encima' }, avena: { f: 'tazon', l: '#ead7ae' },
  changua: { f: 'sopa', l: '#fbf1d8' }, caldo: { f: 'sopa', l: '#f2d98c' }, sanduche: { f: 'encima', h: 'tortilla' },
  yogur: { f: 'tazon', l: '#ffffff' }, tortiesp: { h: 'tortilla' }, arepaguacate: { f: 'encima', h: 'cocido' },
  maduro: { h: 'revuelto' }, arrozpollo: { f: 'revuelto' }, atunarroz: { f: 'revuelto' }, pastacarne: { f: 'revuelto' },
  sancocho: { f: 'sopa', l: '#ecd17c' }, ajiaco: { f: 'sopa', l: '#ebcb58' }, arepapollo: { f: 'encima' },
  tortipapa: { h: 'tortilla' }, ahuyama: { f: 'sopa', l: '#ee9430', h: 'cocido', crema: 1 }, huevoesp: { h: 'revuelto' },
  sopapollo: { f: 'sopa', l: '#f0cf72' }, arrozhuevo: { f: 'revuelto', h: 'revuelto' }, arepaguayaba: { f: 'encima' }, choclo: { f: 'encima' }, choclopollo: { f: 'encima' }, huevotortilla: { f: 'encima', h: 'revuelto' }, sandpechuga: { f: 'encima' }, wrappollo: { f: 'encima' }, quesadilla: { f: 'encima' }, cremamaiz: { f: 'sopa', l: '#f5d76e' }, tortapapa: { h: 'tortilla' }, tortiespinaca: { h: 'tortilla' },
  sandatun: { f: 'encima' }, sopalenteja: { f: 'sopa', l: '#a5632f' }, pastatun: { f: 'revuelto' },
  tilapiaarepa: { f: 'encima' }, ensalenteja: { h: 'cocido' },
  hamburguesa: { f: 'encima' }, arepizza: { f: 'encima' }
};

