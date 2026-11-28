// Количества за коктейлите. data.js идва от таблицата без мерки, затова те стоят тук.
// Ключ: id на коктейла. Стойност: по едно количество за всяка съставка, в реда от ingredients.
// Число = мл. "d:2" капки, "p" щипка, "t" доливане, "r" за ръба, "l:6" листа, "s:2" топки,
// "c:1" ч. л., "x:½" брой, "sl:3" резена, "" без количество.
window.MIXMASTER_QTY = {
  1:  [40, 15, 15, 30],                       // Cosmopolitan
  2:  [45, 120, 'x:½'],                       // Moscow Mule
  3:  [45, 90, 15, 'd:2', 'd:2', 'p', 'p'],   // Bloody Mary
  4:  [50, 20],                               // Black Russian
  5:  [50, 20, 30],                           // White Russian
  6:  [50, 15, 30, 10],                       // Espresso Martini
  7:  [40, 20, 40, 40],                       // Sex on the Beach
  8:  [45, 120],                              // Greyhound
  9:  [45, 120, 'r'],                         // Salty Dog
  10: [40, 20, 20, 't'],                      // Blue Lagoon
  11: [40, 15, 10, 15],                       // Lychee Martini
  12: [45, 90, 15, 'l:6', 't'],               // Watermelon Cooler
  13: [40, 20, 60, 'c:1'],                    // Midnight Sun
  14: [30, 30, 30, 's:2'],                    // Frozen Mudslide
  15: [35, 35],                               // Godmother
  16: [45, 15, 15, 'x:½', 60],                // Pornstar Martini
  17: [60, 10],                               // Vodka Martini
  18: [50, 15, 15, 'sl:3'],                   // Cucumber Martini
  19: [60, 10, 15],                           // Dirty Martini
  20: [45, 15, 45],                           // French Martini
  49: [50, 20, 15, 30],                       // Clover Club
};

// Поправки в текста. Cosmopolitan: на снимката е лайм, не лимонова кора.
window.MIXMASTER_TEXT_FIX = {
  1: {
    recipe:    '<p>Разклатете всички съставки с лед. Прецедете в охладена чаша мартини. Украсете с резен лайм.</p>',
    recipe_en: '<p>Shake all ingredients with ice. Strain into a chilled martini glass. Garnish with a lime wheel.</p>',
    recipe_de: '<p>Alle Zutaten mit Eis schütteln. In ein gekühltes Martiniglas abseihen. Mit einer Limettenscheibe garnieren.</p>',
    recipe_es: '<p>Agitar todos los ingredientes con hielo. Colar en una copa de martini fría. Decorar con una rodaja de lima.</p>',
    recipe_ru: '<p>Встряхните все ингредиенты со льдом. Процедите в охлаждённый бокал для мартини. Украсьте долькой лайма.</p>',
  },
};

window.MIXMASTER_QTY_WORDS = {
  bg: { ml: 'мл', d: 'капки', p: 'щипка', t: 'за доливане', r: 'за ръба', l: 'листа', s: 'топки', c: 'ч. л.', sl: 'резена' },
  en: { ml: 'ml', d: 'dashes', p: 'pinch', t: 'to top up', r: 'for the rim', l: 'leaves', s: 'scoops', c: 'tsp', sl: 'slices' },
  de: { ml: 'ml', d: 'Spritzer', p: 'Prise', t: 'zum Auffüllen', r: 'für den Rand', l: 'Blätter', s: 'Kugeln', c: 'TL', sl: 'Scheiben' },
  es: { ml: 'ml', d: 'gotas', p: 'pizca', t: 'para completar', r: 'para el borde', l: 'hojas', s: 'bolas', c: 'cdta.', sl: 'rodajas' },
  ru: { ml: 'ml', d: 'капли', p: 'щепотка', t: 'долить', r: 'для края', l: 'листьев', s: 'шарика', c: 'ч. л.', sl: 'ломтика' },
};
