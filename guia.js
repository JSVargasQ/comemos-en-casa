/* Guía para comer mejor sin quedar con hambre. Se edita aquí. */

/* Un paso por semana, en orden.
   t título, que qué hacer, por por qué, ideas cómo hacerlo fácil, cuesta si no sale, ninos cómo lo viven los niños */
const FASES = ['Arrancar', 'Llenarse mejor', 'Que se quede'];
const PASOS_GUIA = [
  { t: 'Agua en lugar de gaseosa', que: 'Jarra de agua en la mesa. Gaseosa y jugo con azúcar, solo en ocasiones.', por: 'Es el cambio más fácil: las bebidas dulces casi no llenan.',
    ideas: ['Dejar una jarra fría lista en la nevera.', 'Ponerle limón, mandarina en rodajas o hierbabuena.', 'No comprar gaseosa en el mercado: si no está, no se antoja.'],
    cuesta: 'Bajen a un vaso al día esta semana, y a uno cada dos días la siguiente.', ninos: 'Agua y leche. Que los más grandes preparen la jarra.' },
  { t: 'Servir una sola vez', que: 'Sirvan los platos en la cocina y dejen la olla allá, no en la mesa.', por: 'Si la olla está al frente, se repite sin darse cuenta.',
    ideas: ['Usar platos medianos, no bandejas.', 'Guardar lo que sobra antes de sentarse.', 'Servir primero el pollo, la carne o los granos, y de último el arroz.'],
    cuesta: 'Si alguien repite, que sea proteína, granos o fruta.', ninos: 'Ellos sí pueden repetir si tienen hambre.' },
  { t: 'Comer despacio', que: 'Unos 20 minutos por comida, sin celular ni televisor. Esperen 10 minutos antes de repetir.', por: 'La llenura se demora un poco en sentirse.',
    ideas: ['Dejar los celulares en otro lado.', 'Soltar el tenedor entre bocados.', 'Que cada uno cuente algo de su día.'],
    cuesta: 'Empiecen con una sola comida al día sin pantallas.', ninos: 'Los pequeños pueden levantarse cuando terminen. No hay que obligarlos a esperar.' },
  { t: 'Comida rápida una vez por semana', que: 'Los viernes ya está en el menú, hecha en casa. Los demás días, comida normal.', por: 'No se prohíbe: se vuelve un plan y no una costumbre.',
    ideas: ['Escoger entre todos la del viernes.', 'Tener siempre huevos, arepas y atún para una noche sin ganas de cocinar.', 'Quitar las aplicaciones de domicilio de la primera pantalla del celular.'],
    cuesta: 'Si hoy piden cuatro veces, bajen a dos. También es avanzar.', ninos: 'Que armen su propia hamburguesa o arepizza.' },
  { t: 'Proteína en las tres comidas', que: 'Huevo, pollo, carne, pescado, queso o granos en cada plato.', por: 'Ayuda a llegar tranquilos a la comida siguiente.',
    ideas: ['Cocinar seis huevos y dejarlos en la nevera para la semana.', 'Desmechar pollo de más y usarlo al día siguiente.', 'Ponerle queso a la arepa del desayuno.'],
    cuesta: 'Empiecen por el desayuno, que es donde más falta.', ninos: 'Huevo, queso, carne molida o granos blandos.' },
  { t: 'Una sola harina', que: 'Arroz, papa, plátano, pan o arepa: escojan una por plato.', por: 'Se come lo mismo de siempre, en menor cantidad.',
    ideas: ['Preguntar antes de cocinar: ¿hoy arroz o papa?', 'Si hay sopa con papa, no hace falta arroz.', 'Llenar ese espacio con más guiso, granos o aguacate.'],
    cuesta: 'Dejen las dos, pero la mitad de cada una.', ninos: 'Esta regla es para los adultos. Ellos comen su harina completa.' },
  { t: 'Sopa o granos para llenar', que: 'Empiecen con un pocillo de sopa, o pongan lentejas, fríjoles o garbanzos.', por: 'Tienen agua y fibra, que son lo que más llena.',
    ideas: ['Hacer una olla de sopa y guardar para dos días en la nevera.', 'Poner los granos en remojo desde la noche.', 'Aplastar parte de la ahuyama o los granos: queda espesa sin crema.'],
    cuesta: 'Si los granos caen pesados, empiecen con media porción y aumenten poco a poco.', ninos: 'Granos bien aplastados para los pequeños.' },
  { t: 'Caminar después de comer', que: 'Entre 10 y 15 minutos, juntos, después del almuerzo o la comida.', por: 'Suma movimiento y corta las ganas de picar.',
    ideas: ['Salir antes de sentarse en el sofá.', 'Dejar los tenis cerca de la puerta.', 'Si llueve, caminar en la casa durante tres canciones.'],
    cuesta: 'Cinco minutos también cuentan.', ninos: 'Es un buen rato para jugar afuera.' },
  { t: 'Merienda con plan', que: 'Decidan antes qué van a comer entre comidas, en vez de buscar cuando ya hay hambre.', por: 'Con hambre se escoge lo primero que aparece.',
    ideas: ['Poner la fruta lavada a la vista y los paquetes lejos.', 'Servir en un pocillo, no comer de la bolsa.', 'Juntar fruta con queso, yogur o huevo: aguanta más.'],
    cuesta: 'Cambien solo la merienda de la tarde. La otra, después.', ninos: 'Una merienda en la mañana y otra en la tarde, a la misma hora.' },
  { t: 'Algo de fruta o verdura siempre', que: 'Un poco en cada comida, como más les guste. El hogao y la sopa también cuentan.', por: 'Da volumen al plato y ayuda a la digestión.',
    ideas: ['Licuar zanahoria o ahuyama en la salsa.', 'Dejar la fruta picada de postre.', 'Probar una verdura nueva al mes, en poquita cantidad.'],
    cuesta: 'Quédense con las tres que sí les gustan y repítanlas.', ninos: 'Ofrecer sin obligar. A veces hay que verla muchas veces antes de probarla.' },
  { t: 'Dormir mejor', que: 'Acostarse a la misma hora, con la comida terminada unas dos horas antes.', por: 'Cuando se duerme mal, da más hambre y más antojo.',
    ideas: ['Dejar el celular lejos de la cama.', 'Café solo hasta el mediodía.', 'Cerrar la cocina después de comer: luz apagada y todo guardado.'],
    cuesta: 'Adelanten la hora 15 minutos por semana.', ninos: 'Ellos necesitan dormir más que los adultos. La rutina les ayuda.' },
  { t: 'Fiestas y fines de semana', que: 'Coman lo que les gusta, servido una vez, y en la comida siguiente vuelven a lo normal.', por: 'Lo que cuenta es la costumbre, no un día.',
    ideas: ['No llegar con hambre: una fruta o un huevo antes.', 'Escoger lo que de verdad se antoja y dejar lo demás.', 'Intercalar cada trago o gaseosa con un vaso de agua.'],
    cuesta: 'Si se pasaron, no hay que compensar dejando de comer. Solo sigan.', ninos: 'Que disfruten la fiesta sin comentarios sobre lo que comen.' }
];

/* Lo que se siente y qué hacer. Solo para adultos: los niños comen cuando tienen hambre. */
const HAMBRE = [
  { s: 'Comí hace menos de dos horas', t: 'Agua y diez minutos', x: 'Muchas veces era sed o costumbre. Si después sigue el hambre, es de verdad: come algo de la lista.' },
  { s: 'Falta poco para la comida', t: 'Come ya', x: 'Adelantar la comida es mejor que llegar con mucha hambre y comer doble.' },
  { s: 'Falta más de una hora', t: 'Una merienda que llene', x: 'Escoge una de abajo, sírvela y cómela sentado. No es fallar: es evitar el atracón.' },
  { s: 'Tengo ganas de dulce', t: 'Primero fruta, y si no, un dulce pequeño', x: 'Mandarina, banano o mango con yogur. Si lo que quieres es chocolate, sirve un pedazo, cómelo despacio y guarda el resto.' },
  { s: 'Estoy aburrido o con estrés', t: 'Cambia de sitio cinco minutos', x: 'Sal, llama a alguien o toma algo caliente. Si vuelves y tienes hambre, come. Si esto pasa casi todos los días, vale la pena hablarlo con un profesional.' },
  { s: 'Acabé de comer y quiero más', t: 'Espera diez minutos en la mesa', x: 'Si sigue el hambre, repite pollo, huevo, granos o sopa antes que arroz o pan.' }
];
const MERIENDAS = [
  { n: 'Fruta con queso', d: 'La que haya, con una tajada', ing: [['mandarina', 1], ['queso', 1]], solo: 1 },
  { n: 'Huevo cocido', d: 'Déjalos listos en la nevera', ing: [['huevo', 1]], solo: 1, h: 'cocido' },
  { n: 'Yogur con avena', d: 'Natural, con banano', id: 'yogur', ing: [['yogur', 1], ['banano', 1], ['avena', 1]] },
  { n: 'Media arepa con queso', d: 'Asada, sin mantequilla', id: 'arepaqueso', ing: [['arepa', 1], ['queso', 1]] },
  { n: 'Pocillo de sopa', d: 'De ahuyama o de granos', id: 'ahuyama', ing: [['ahuyama', 1]] },
  { n: 'Atún con aguacate', d: 'Media lata, con limón', ing: [['atun', 1], ['aguacate', 1]], solo: 1 }
];

const DOMICILIO = [
  ['Combo agrandado', 'Tamaño normal'],
  ['Gaseosa', 'Agua'],
  ['Hamburguesa y papas para cada uno', 'Hamburguesa para cada uno y papas para compartir'],
  ['Pollo frito con todo', 'Pollo asado, sin repetir papa ni arepa'],
  ['Pizza hasta acabarla', 'Dos porciones, despacio, y antes una fruta o sopa'],
  ['Pedir con mucha hambre', 'Comer una fruta antes de pedir']
];
const SITUACIONES = [
  ['Almuerzo corriente', ['Pide la sopa: llena y casi siempre es casera.', 'Escoge una sola harina y pide más granos o carne.', 'Cambia el jugo por agua, o pídelo sin azúcar.']],
  ['En la oficina', ['Almuerzo de la casa y una merienda en el bolso.', 'Si hay ponqué, un pedazo está bien. Sírvelo y come sentado.', 'Botella de agua a la vista.']],
  ['En carretera o en campo', ['Lleva agua, fruta y un sánduche o arepa con queso en nevera pequeña.', 'Para comer, para el carro. Comer manejando distrae y no llena.', 'En la tienda: yogur, banano o queso antes que paquete.']],
  ['Asado o fiesta', ['Carne o pollo primero, y luego escoge entre papa, yuca o arepa.', 'Sírvete una vez y aléjate de la mesa de picar.', 'Al día siguiente, desayuno normal.']],
  ['No hay ganas de cocinar', ['Huevos con hogao y arepa: 12 minutos.', 'Sánduche de atún: 10 minutos.', 'Es más rápido que esperar el domicilio.']]
];

const MENTALIDAD = [
  ['La próxima comida', 'No hay que esperar al lunes. Si algo no salió, la siguiente comida ya es un nuevo comienzo.'],
  ['Agregar antes que quitar', 'Más agua, más proteína, más sopa. Lo demás baja casi solo.'],
  ['Nada está prohibido', 'Lo que se prohíbe se antoja más. Mejor decidir cuándo, cuánto y con quién.'],
  ['La casa ayuda', 'Se come lo que está a la vista. Fruta en la mesa, paquetes arriba y atrás.'],
  ['Cuatro días de siete', 'No hace falta hacerlo perfecto. La mayoría de los días es suficiente.'],
  ['Más que la pesa', 'Dormir mejor, subir escaleras sin cansarse o que la ropa quede cómoda también son resultados.'],
  ['En equipo', 'Nadie vigila el plato del otro. Se invita con el ejemplo, sin comentarios sobre el cuerpo.']
];
const MITOS = [
  ['¿Comer arroz en la noche engorda?', 'No por la hora. Importa cuánto se come en todo el día. Comer temprano y liviano sí ayuda a dormir mejor.'],
  ['¿El agua con limón quema grasa?', 'No. Es una buena forma de tomar agua sin azúcar, y por eso ayuda.'],
  ['¿Sudar más es bajar más?', 'No. Se pierde agua, que vuelve al tomar líquido. Las fajas y el plástico no queman grasa.'],
  ['¿Hay que dejar el pan y la arepa?', 'No. Una porción por comida cabe sin problema.'],
  ['¿Las pesas vuelven muy grande a una mujer?', 'No con esta rutina. Ayuda a verse más firme y a cuidar los huesos.'],
  ['¿Los tés para adelgazar sirven?', 'No los necesitan. Muchos son laxantes o hacen perder agua, y algunos chocan con medicinas.'],
  ['¿Si me salto una comida bajo más rápido?', 'No necesariamente. A muchos les da más hambre después y terminan comiendo igual o más.']
];

/* fuerza: true si le sirve la rutina de fuerza de abajo */
const GUIA = {
  nina: {
    mover: 'Correr, saltar, bailar y trepar varias veces al día, siempre con un adulto cerca. No necesita ejercicios: necesita espacio y alguien con quien jugar.',
    meta: 'Crecer con salud. A esta edad no se hace dieta ni se le quita comida.',
    hacer: ['Ustedes deciden qué se sirve y a qué hora. El niño o la niña decide cuánto come.', 'No obligar a terminar el plato.', 'No usar dulces ni comida rápida como premio.', 'Come lo mismo que todos, blando y en trozos pequeños.'],
    hambre: 'Darle de comer. Entre comidas: fruta en trocitos, yogur o una tajada delgada de queso.',
    rapida: 'La versión de la casa, en porción pequeña y sin gaseosa.'
  },
  nino: {
    mover: 'Cerca de una hora al día de algo que le guste: fútbol, bicicleta, bailar o jugar afuera. Que sea por diversión, nunca para bajar de peso.',
    meta: 'Crecer fuerte. No es edad para hacer dieta ni saltarse comidas.',
    hacer: ['Desayunar antes de estudiar, almorzar y comer todos los días.', 'Al llegar de estudiar, fruta con queso o yogur en vez de paquetes.', 'Que ayude a cocinar y juegue o haga deporte cerca de una hora al día.', 'En la casa, hablar de energía y salud, no de su peso ni de su cuerpo.'],
    hambre: 'Es normal, está creciendo. Que repita proteína, granos o fruta. Si preocupa su peso, se consulta con el pediatra.',
    rapida: 'Armar su hamburguesa o arepizza en la casa los viernes. Con agua.'
  },
  entrena: {
    mover: 'Lunes, miércoles y viernes, antes de sentarse a trabajar. Cuando haga 12 repeticiones sin esfuerzo, agregue peso: así crece el músculo.',
    meta: 'Bajar grasa, ganar músculo y verse más definido.',
    hacer: ['Rutina de fuerza tres días por semana. Sin eso, se baja de peso pero no se define.', 'Proteína en las tres comidas. En la app ya se le sirve un poco más.', 'Desayunar: ayuda a repartir la proteína en el día.', 'Trabajando en casa: comer en la mesa, no frente al computador, y pararse cada hora.'],
    hambre: 'Huevo cocido, yogur con avena o arepa con queso. Después de entrenar, eso mismo sirve.',
    rapida: 'La de la casa, con más pollo o carne. Si piden, escoger una cosa: hamburguesa o papas.',
    ojo: 'Las dos cosas a la vez van despacio. Que la ropa quede mejor dice más que la pesa.', fuerza: true
  },
  oficina: {
    mover: 'Dos días por semana, por ejemplo martes al llegar y sábado en la mañana. Los demás días, 10 minutos caminando después de almorzar.',
    meta: 'Bajar de peso aprovechando que lleva almuerzo.',
    hacer: ['Llevar el almuerzo de la casa. La pantalla Hoy dice qué apartar desde el día anterior.', 'Llevar también algo para media tarde: fruta con queso o yogur.', 'Agua en el escritorio. El café, con poca azúcar o sin ella.', 'Pararse cada hora y caminar 10 minutos después de almorzar.'],
    hambre: 'Si llega a la casa con mucha hambre, le faltó la merienda. Una fruta antes de servir la comida ayuda.',
    rapida: 'Dejarla para el viernes en familia. Si hay salida de la oficina, una porción y agua.', fuerza: true
  },
  casa: {
    mover: 'Dos días por semana, mientras los niños estudian. Ya se mueve bastante, así que basta con esto.',
    meta: 'Bajar de peso sin quedarse sin energía para los niños.',
    hacer: ['Servirse su plato y comer sentado, a la misma hora que los niños.', 'No terminar lo que ellos dejan: eso suma sin darse cuenta.', 'No picar mientras cocina. Si hay hambre, una fruta o un huevo.', 'Ya se mueve bastante. Lo que falta es hacer fuerza dos veces por semana.'],
    hambre: 'Más proteína o granos en el almuerzo. Si se mueve mucho ese día, una fruta con queso en la tarde.',
    rapida: 'Hacer la de la casa con los niños. Comer la suya, no la suya y las sobras.', fuerza: true
  },
  viaja: {
    mover: 'Dos o tres días por semana, los que trabaje en casa. En los días por fuera, una caminata corta al bajar del carro.',
    meta: 'Bajar de peso, ganar firmeza y cuidar la fuerza.',
    hacer: ['Rutina de fuerza dos o tres días por semana. A esta edad es lo que más ayuda a definirse.', 'Proteína en cada comida, también en el desayuno.', 'Los días por fuera: llevar agua, mandarina o banano, y un sánduche o arepa con queso en nevera pequeña.', 'Como anda en carro, caminar 10 o 15 minutos después de almorzar o al volver.'],
    hambre: 'Un pocillo de sopa, yogur natural o fruta con queso.',
    rapida: 'En carretera, almuerzo corriente con una sola harina, o pollo asado, antes que frito.',
    ojo: 'Buen momento para un control de tensión, azúcar y colesterol, y para preguntar por el ejercicio.', fuerza: true
  },
  mayor: {
    mover: 'Dos días por semana, empezando por la versión suave y con una silla cerca. Primero, el visto bueno del médico. Los demás días, caminar.',
    meta: 'Mejorar su físico bajando algo de peso, sin perder músculo.',
    hacer: ['Fuerza dos días por semana, en la versión suave, y caminar casi todos los días.', 'Huevo, pollo, pescado o granos en las tres comidas.', 'Horas fijas para comer. Estando en casa es fácil picar sin hambre.', 'Bajar poco y despacio, sin dietas estrictas.'],
    hambre: 'Comer. Mejor yogur, huevo, queso o sopa de granos que pan o galletas.',
    rapida: 'De vez en cuando y en porción normal. Cuidado con la sal.',
    ojo: 'Antes de empezar los ejercicios o bajar de peso, contarle al médico. Si baja sin proponérselo, consultar pronto.', fuerza: true
  }
};

/* Fuerza en casa: [ejercicio, cómo, versión suave] */
const FUERZA = [
  ['Sentadilla', 'Bajar como si fuera a sentarse y subir.', 'Pararse y sentarse en una silla firme.'],
  ['Flexión de brazos', 'En el piso o apoyado en una mesa firme.', 'De pie, contra la pared.'],
  ['Remo', 'Inclinado, subir dos botellas de agua hacia la cintura.', 'Sentado, con botellas pequeñas.'],
  ['Puente', 'Acostado boca arriba, subir la cadera y bajar lento.', 'Igual, subiendo menos.'],
  ['Plancha', 'Sostenerse en los antebrazos 20 segundos.', 'Con las manos en una mesa firme.']
];

const AVISO_GUIA = 'Para los adultos, cerca de medio kilo por semana es un buen ritmo; más rápido suele devolverse. No hace falta pesarse a diario. Antes de empezar, hablen con el médico si hay diabetes, medicinas diarias, embarazo, lactancia o antecedentes de trastornos de la alimentación. Si hay mareo o debilidad, se come.';
