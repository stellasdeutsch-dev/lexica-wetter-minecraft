/* ============================================================
   WETTER — учебные данные
   Методика: от узнавания (иконка+слово) → к модели (Es ist ...)
   → к продукции (прогноз, диалог) → к контролю (тренажёр).
   ============================================================ */

/* ---------- 1. Лексика по гнёздам ---------- */
const WORTSCHATZ = [
{
  key: 'himmel', tab: 'Himmel', title: 'Небо и общее',
  hint: 'Базовое ядро темы. Эти слова стоят в вопросе и в ответе.',
  items: [
    { art:'das', de:'Wetter',       ru:'погода',       ic:'wetter',     ex:'Wie ist das Wetter heute?',        exru:'Какая сегодня погода?' },
    { art:'der', de:'Himmel',       ru:'небо',         ic:'himmel',     ex:'Der Himmel ist blau.',              exru:'Небо голубое.' },
    { art:'die', de:'Sonne',        ru:'солнце',       ic:'sonne',      ex:'Die Sonne scheint.',                exru:'Солнце светит.' },
    { art:'der', de:'Mond',         ru:'луна',         ic:'mond',       ex:'Am Abend sieht man den Mond.',      exru:'Вечером видно луну.' },
    { art:'die', de:'Wolke',        ru:'облако, туча', ic:'wolke',      ex:'Am Himmel sind viele Wolken.',      exru:'На небе много облаков.' },
    { art:'die', de:'Luft',         ru:'воздух',       ic:'wind',       ex:'Die Luft ist frisch.',              exru:'Воздух свежий.' },
    { art:'der', de:'Regenbogen',   ru:'радуга',       ic:'regenbogen', ex:'Nach dem Regen kommt der Regenbogen.', exru:'После дождя приходит радуга.' },
    { art:'der', de:'Sonnenschein', ru:'солнечный свет', ic:'sonne',    ex:'Wir haben Sonnenschein.',           exru:'У нас солнечно.' }
  ]
},
{
  key: 'nieder', tab: 'Niederschlag', title: 'Осадки',
  hint: 'Существительное — что падает. Глагол — процесс: der Regen → es regnet.',
  items: [
    { art:'der', de:'Regen',        ru:'дождь',        ic:'regen',    ex:'Der Regen hört nicht auf.',        exru:'Дождь не прекращается.' },
    { art:'der', de:'Schnee',       ru:'снег',         ic:'schnee',   ex:'Der Schnee liegt auf der Straße.',  exru:'Снег лежит на улице.' },
    { art:'der', de:'Hagel',        ru:'град',         ic:'hagel',    ex:'Der Hagel schlägt aufs Dach.',      exru:'Град бьёт по крыше.' },
    { art:'der', de:'Nebel',        ru:'туман',        ic:'nebel',    ex:'Am Morgen liegt Nebel.',            exru:'Утром лежит туман.' },
    { art:'das', de:'Gewitter',     ru:'гроза',        ic:'gewitter', ex:'Es gibt ein Gewitter.',             exru:'Будет гроза.' },
    { art:'der', de:'Blitz',        ru:'молния',       ic:'blitz',    ex:'Ein Blitz war am Himmel.',          exru:'На небе была молния.' },
    { art:'der', de:'Donner',       ru:'гром',         ic:'gewitter', ex:'Nach dem Blitz kommt der Donner.',  exru:'После молнии приходит гром.' },
    { art:'der', de:'Schauer', ru:'короткий дождь',       ic:'schauer',  ex:'Am Nachmittag gibt es Schauer.',    exru:'Днём будут ливни.' },
    { art:'der', de:'Tropfen',      ru:'капля',        ic:'tropfen',  ex:'Die ersten Tropfen fallen.',        exru:'Падают первые капли.' },
    { art:'die', de:'Schneeflocke', ru:'снежинка',     ic:'flocke',   ex:'Eine Schneeflocke fällt langsam.',  exru:'Снежинка медленно падает.' }
  ]
},
{
  key: 'wind', tab: 'Wind', title: 'Ветер',
  hint: 'Сила по нарастанию: die Brise → der Wind → der Sturm → der Orkan.',
  items: [
    { art:'der', de:'Wind',   ru:'ветер',    ic:'wind',  ex:'Der Wind weht aus dem Norden.', exru:'Ветер дует с севера.' },
    { art:'die', de:'Brise',  ru:'бриз, лёгкий ветер', ic:'wind', ex:'Eine leichte Brise weht.', exru:'Дует лёгкий ветерок.' },
    { art:'der', de:'Sturm',  ru:'буря, шторм', ic:'sturm', ex:'Draußen tobt ein Sturm.',    exru:'На улице бушует буря.' },
    { art:'der', de:'Orkan',  ru:'ураган',   ic:'sturm', ex:'Der Orkan war sehr gefährlich.', exru:'Ураган был очень опасным.' },
    { art:'',    de:'windig', ru:'ветрено',  ic:'wind',  ex:'Heute ist es windig.',           exru:'Сегодня ветрено.' }
  ]
},
{
  key: 'temp', tab: 'Temperatur', title: 'Температура',
  hint: 'Grad не склоняется во множественном: 20 Grad, не *20 Grade.',
  items: [
    { art:'die', de:'Temperatur', ru:'температура', ic:'grad',       ex:'Die Temperatur steigt.',        exru:'Температура растёт.' },
    { art:'das', de:'Grad',       ru:'градус',      ic:'grad',       ex:'Es sind zwanzig Grad.',         exru:'Двадцать градусов.' },
    { art:'die', de:'Hitze',      ru:'жара',        ic:'hitze',      ex:'Ich mag die Hitze nicht.',      exru:'Я не люблю жару.' },
    { art:'die', de:'Kälte',      ru:'холод',       ic:'kaelte',     ex:'Die Kälte kommt aus dem Osten.', exru:'Холод идёт с востока.' },
    { art:'der', de:'Frost',      ru:'мороз',       ic:'frost',      ex:'In der Nacht gibt es Frost.',   exru:'Ночью будет мороз.' },
    { art:'das', de:'Eis',        ru:'лёд',         ic:'eis',        ex:'Auf dem See ist Eis.',          exru:'На озере лёд.' },
    { art:'das', de:'Glatteis',   ru:'гололёд',     ic:'glatteis',   ex:'Vorsicht, Glatteis!',           exru:'Осторожно, гололёд!' },
    { art:'das', de:'Thermometer',ru:'термометр',   ic:'kaelte',     ex:'Das Thermometer zeigt null Grad.', exru:'Термометр показывает ноль градусов.' }
  ]
},
{
  key: 'jahr', tab: 'Jahreszeiten', title: 'Времена года',
  hint: 'Все четыре — мужского рода. С предлогом всегда im: im Winter.',
  items: [
    { art:'die', de:'Jahreszeit', ru:'время года', ic:'jahreszeit', ex:'Welche Jahreszeit magst du?', exru:'Какое время года тебе нравится?' },
    { art:'der', de:'Frühling',   ru:'весна',      ic:'fruehling',  ex:'Im Frühling wird es wärmer.',  exru:'Весной становится теплее.' },
    { art:'der', de:'Sommer',     ru:'лето',       ic:'sommer',     ex:'Im Sommer ist es heiß.',       exru:'Летом жарко.' },
    { art:'der', de:'Herbst',     ru:'осень',      ic:'herbst',     ex:'Im Herbst regnet es oft.',     exru:'Осенью часто идёт дождь.' },
    { art:'der', de:'Winter',     ru:'зима',       ic:'winter',     ex:'Im Winter schneit es.',        exru:'Зимой идёт снег.' }
  ]
},
{
  key: 'adj', tab: 'Adjektive', title: 'Прилагательные',
  hint: 'Работают по модели Es ist + прилагательное. Форма не меняется.',
  items: [
    { art:'', de:'sonnig',     ru:'солнечно',   ic:'sonne',    ex:'Heute ist es sonnig.',        exru:'Сегодня солнечно.' },
    { art:'', de:'wolkig',     ru:'облачно',    ic:'wolkig',   ex:'Es ist wolkig.',              exru:'Облачно.' },
    { art:'', de:'bewölkt',    ru:'пасмурно',   ic:'wolke',    ex:'Der Himmel ist bewölkt.',     exru:'Небо пасмурное.' },
    { art:'', de:'regnerisch', ru:'дождливо',   ic:'regen',    ex:'Das Wetter ist regnerisch.',  exru:'Погода дождливая.' },
    { art:'', de:'neblig',     ru:'туманно',    ic:'nebel',    ex:'Morgens ist es neblig.',      exru:'По утрам туманно.' },
    { art:'', de:'stürmisch',  ru:'штормовой',  ic:'sturm',    ex:'Es ist stürmisch am Meer.',   exru:'На море штормит.' },
    { art:'', de:'heiß',       ru:'жарко',      ic:'hitze',    ex:'Im Juli ist es heiß.',        exru:'В июле жарко.' },
    { art:'', de:'warm',       ru:'тепло',      ic:'sonne',    ex:'Es ist angenehm warm.',       exru:'Приятно тепло.' },
    { art:'', de:'mild',       ru:'мягко, умеренно', ic:'heiter', ex:'Der Winter war mild.',     exru:'Зима была мягкой.' },
    { art:'', de:'kühl',       ru:'прохладно',  ic:'wolkig',   ex:'Am Abend wird es kühl.',      exru:'Вечером становится прохладно.' },
    { art:'', de:'kalt',       ru:'холодно',    ic:'kaelte',   ex:'Zieh dich an, es ist kalt.',  exru:'Одевайся, холодно.' },
    { art:'', de:'eiskalt',    ru:'ледяной, очень холодно', ic:'eis', ex:'Das Wasser ist eiskalt.', exru:'Вода ледяная.' },
    { art:'', de:'trocken',    ru:'сухо',       ic:'trocken',  ex:'Der Sommer war trocken.',     exru:'Лето было сухим.' },
    { art:'', de:'nass',       ru:'мокро',      ic:'nass',     ex:'Die Straße ist nass.',        exru:'Улица мокрая.' },
    { art:'', de:'schwül',     ru:'душно',      ic:'hitze',    ex:'Vor dem Gewitter ist es schwül.', exru:'Перед грозой душно.' },
    { art:'', de:'frostig',    ru:'морозно',    ic:'frost',    ex:'Es ist frostig draußen.',     exru:'На улице морозно.' }
  ]
},
{
  key: 'verb', tab: 'Verben', title: 'Глаголы',
  hint: 'Почти все — безличные. Подлежащее только es, другого не бывает.',
  items: [
    { art:'', de:'regnen',   ru:'идти (о дожде)', ic:'regen',    ex:'Es regnet seit zwei Stunden.',  exru:'Дождь идёт уже два часа.' },
    { art:'', de:'schneien', ru:'идти (о снеге)', ic:'schnee',   ex:'Es schneit den ganzen Tag.',    exru:'Снег идёт весь день.' },
    { art:'', de:'hageln',   ru:'идти (о граде)', ic:'hagel',    ex:'Plötzlich hagelt es.',          exru:'Внезапно пошёл град.' },
    { art:'', de:'donnern',  ru:'греметь (о громе)', ic:'gewitter', ex:'Es donnert laut.',           exru:'Громко гремит гром.' },
    { art:'', de:'blitzen',  ru:'сверкать (о молнии)', ic:'blitz', ex:'Es blitzt und donnert.',      exru:'Сверкает молния и гремит гром.' },
    { art:'', de:'scheinen', ru:'светить',        ic:'sonne',    ex:'Die Sonne scheint hell.',       exru:'Солнце светит ярко.' },
    { art:'', de:'wehen',    ru:'дуть',           ic:'wind',     ex:'Der Wind weht stark.',          exru:'Ветер дует сильно.' },
    { art:'', de:'frieren',  ru:'мёрзнуть; морозить', ic:'frost', ex:'Ich friere. Es friert draußen.', exru:'Я мёрзну. На улице мороз.' },
    { art:'', de:'tauen',    ru:'таять',          ic:'nass',     ex:'Der Schnee taut.',              exru:'Снег тает.' }
  ]
}
];

/* ---------- 2. Грамматика ---------- */
const GRAMMATIK = [
  {
    id: 'es',
    title: 'Безличное «es»',
    lead: 'В русском «идёт дождь» подлежащее — дождь. В немецком подлежащего по смыслу нет вообще, поэтому его место занимает пустое <b>es</b>. Убрать его нельзя: предложение развалится.',
    rows: [
      { de:'Es regnet.',   ru:'Идёт дождь.',      ic:'regen' },
      { de:'Es schneit.',  ru:'Идёт снег.',       ic:'schnee' },
      { de:'Es hagelt.',   ru:'Идёт град.',       ic:'hagel' },
      { de:'Es donnert.',  ru:'Гремит гром.',     ic:'gewitter' },
      { de:'Es blitzt.',   ru:'Сверкает молния.', ic:'blitz' },
      { de:'Es friert.',   ru:'Морозит.',         ic:'frost' },
      { de:'Es taut.',     ru:'Тает.',            ic:'nass' }
    ],
    warn: 'Ошибка уровня A1: <s>Der Regen geht.</s> — так не говорят никогда. Только <b>Es regnet.</b>'
  },
  {
    id: 'modelle',
    title: 'Четыре способа ответить на «Wie ist das Wetter?»',
    lead: 'Один вопрос — четыре разные грамматические модели. Выучите все четыре: носитель переключается между ними свободно.',
    rows: [
      { de:'Es ist sonnig.',        ru:'Солнечно.',        ic:'sonne',    note:'es ist + прилагательное' },
      { de:'Es regnet.',            ru:'Идёт дождь.',      ic:'regen',    note:'es + безличный глагол' },
      { de:'Es gibt ein Gewitter.', ru:'Будет гроза.',     ic:'gewitter', note:'es gibt + Akkusativ' },
      { de:'Die Sonne scheint.',    ru:'Солнце светит.',   ic:'sonne',    note:'обычное подлежащее + глагол' }
    ],
    warn: 'После <b>es gibt</b> всегда Akkusativ: es gibt <b>einen</b> Sturm, <b>ein</b> Gewitter, <b>eine</b> Wolke.'
  },
  {
    id: 'grad',
    title: 'Температура',
    lead: 'Числительное во множественном требует <b>sind</b>, а не <b>ist</b>. И слово Grad не получает окончания.',
    rows: [
      { de:'Wie viel Grad sind es?',   ru:'Сколько градусов?',        ic:'grad' },
      { de:'Es sind zwanzig Grad.',    ru:'Двадцать градусов.',       ic:'grad_plus' },
      { de:'Es sind minus fünf Grad.', ru:'Минус пять градусов.',     ic:'grad_minus' },
      { de:'Es ist ein Grad.',         ru:'Один градус.',             ic:'grad',  note:'единственное число → ist' },
      { de:'Es ist 30 Grad heiß.',     ru:'Тридцать градусов жары.',  ic:'hitze' }
    ],
    warn: 'Не говорите <s>zwanzig Grade</s>. После числа — всегда <b>Grad</b>.'
  },
  {
    id: 'praep',
    title: 'Предлоги',
    lead: 'Три предлога закрывают почти все ситуации: <b>im</b> — время года и месяц, <b>bei</b> — при какой погоде, <b>aus</b> — откуда ветер.',
    rows: [
      { de:'im Winter, im Sommer',   ru:'зимой, летом',            ic:'jahreszeit' },
      { de:'im Januar, im Juli',     ru:'в январе, в июле',        ic:'jahreszeit' },
      { de:'bei Regen, bei Schnee',  ru:'в дождь, в снег',         ic:'regen' },
      { de:'bei 30 Grad',            ru:'при тридцати градусах',   ic:'hitze' },
      { de:'in der Sonne',           ru:'на солнце',               ic:'sonne' },
      { de:'aus dem Norden',         ru:'с севера',                ic:'wind' }
    ],
    warn: 'Русское «на улице» — это <b>draußen</b>, а не *auf der Straße. Es ist kalt <b>draußen</b>.'
  },
  {
    id: 'komp',
    title: 'Сравнение: теплее — теплее всего',
    lead: 'У коротких прилагательных с гласными a/o/u в сравнительной степени часто появляется умлаут. В погоде это встречается на каждом шагу.',
    rows: [
      { de:'warm — wärmer — am wärmsten',    ru:'тёплый — теплее — самый тёплый', ic:'sonne' },
      { de:'kalt — kälter — am kältesten',   ru:'холодный — холоднее — самый холодный', ic:'kaelte' },
      { de:'heiß — heißer — am heißesten',   ru:'жаркий — жарче — самый жаркий',  ic:'hitze' },
      { de:'Heute ist es wärmer als gestern.', ru:'Сегодня теплее, чем вчера.',   ic:'grad_plus', note:'сравнение через als' }
    ],
    warn: 'Сравнение — только через <b>als</b>: wärmer <b>als</b> gestern. <b>Wie</b> используется при равенстве: so warm <b>wie</b> gestern.'
  }
];

/* ---------- 3. Ложные друзья и интерференция ---------- */
const FALLEN = [
  { wrong:'Der Regen geht.',      right:'Es regnet.',            why:'Калька с русского «идёт дождь».' },
  { wrong:'Es ist heiter warm.',  right:'Es ist heiß.',          why:'heiß — жарко, heiter — ясно. Не путайте.' },
  { wrong:'Zwanzig Grade.',       right:'Zwanzig Grad.',         why:'Grad после числа не изменяется.' },
  { wrong:'Es ist zwanzig Grad.', right:'Es sind zwanzig Grad.', why:'Множественное число требует sind.' },
  { wrong:'In Winter.',           right:'Im Winter.',            why:'in + dem = im. Все времена года с im.' },
  { wrong:'Die Wetter sind gut.', right:'Das Wetter ist gut.',   why:'das Wetter существует только в единственном числе.' }
];

/* ---------- 4. Прогноз погоды ---------- */
const BERICHT = {
  intro: 'Guten Morgen und herzlich willkommen zum Wetterbericht.',
  text: [
    'Im Norden ist es heute bewölkt, am Nachmittag gibt es Regen. Die Temperaturen liegen bei zwölf Grad.',
    'Im Osten bleibt es trocken, aber es weht ein starker Wind aus dem Norden.',
    'Im Süden scheint die Sonne den ganzen Tag. Es wird sehr warm, bis zu achtundzwanzig Grad.',
    'Im Westen ziehen am Abend Gewitter auf. Vorsicht: Es kann auch hageln.',
    'Und morgen? Morgen wird es kühler. Einen schönen Tag noch!'
  ],
  textru: [
    'На севере сегодня облачно, во второй половине дня будет дождь. Температура около двенадцати градусов.',
    'На востоке останется сухо, но дует сильный северный ветер.',
    'На юге солнце светит весь день. Будет очень тепло, до двадцати восьми градусов.',
    'На западе вечером надвигаются грозы. Осторожно: возможен град.',
    'А завтра? Завтра станет прохладнее. Хорошего дня!'
  ],
  cities: [
    { de:'Hamburg', ru:'Гамбург', ic:'regen',    t:12, w:'Regen' },
    { de:'Berlin',  ru:'Берлин',  ic:'wind',     t:14, w:'Wind' },
    { de:'München', ru:'Мюнхен',  ic:'sonne',    t:28, w:'Sonne' },
    { de:'Köln',    ru:'Кёльн',   ic:'gewitter', t:19, w:'Gewitter' }
  ]
};

/* ---------- 5. Диалог ---------- */
const DIALOG = [
  { who:'A', de:'Hallo Ben! Wie ist das Wetter bei euch?',            ru:'Привет, Бен! Какая у вас погода?' },
  { who:'B', de:'Hi! Hier regnet es schon den ganzen Tag.',           ru:'Привет! Здесь дождь идёт уже весь день.' },
  { who:'A', de:'Oh nein. Wie viel Grad sind es denn?',               ru:'О нет. А сколько градусов?' },
  { who:'B', de:'Nur elf Grad. Es ist ziemlich kühl und windig.',     ru:'Всего одиннадцать градусов. Довольно прохладно и ветрено.' },
  { who:'A', de:'Bei uns ist es sonnig und warm, fast dreißig Grad.', ru:'У нас солнечно и тепло, почти тридцать градусов.' },
  { who:'B', de:'Du hast Glück! Und wie wird das Wetter morgen?',     ru:'Тебе повезло! А какая погода будет завтра?' },
  { who:'A', de:'Morgen soll es ein Gewitter geben.',                 ru:'Завтра, говорят, будет гроза.' },
  { who:'B', de:'Dann nimm einen Regenschirm mit!',                   ru:'Тогда возьми с собой зонт!' }
];

/* ---------- 6. Термометр ---------- */
const TEMP_ZONES = [
  { max:-10, de:'Es ist eiskalt!',        ru:'Ледяной холод!',       ic:'eis',      tip:'Mütze, Schal und Handschuhe — Pflicht.', tipru:'Шапка, шарф и перчатки обязательны.' },
  { max:-1,  de:'Es friert. Es ist frostig.', ru:'Морозит.',         ic:'frost',    tip:'Vorsicht, Glatteis!',                    tipru:'Осторожно, гололёд!' },
  { max:4,   de:'Es ist kalt.',           ru:'Холодно.',             ic:'kaelte',   tip:'Zieh eine dicke Jacke an.',              tipru:'Надень тёплую куртку.' },
  { max:12,  de:'Es ist kühl.',           ru:'Прохладно.',           ic:'wolkig',   tip:'Nimm eine Jacke mit.',                   tipru:'Возьми куртку.' },
  { max:19,  de:'Es ist mild.',           ru:'Умеренно, мягко.',     ic:'heiter',   tip:'Ein Pullover reicht.',                   tipru:'Свитера достаточно.' },
  { max:26,  de:'Es ist warm.',           ru:'Тепло.',               ic:'sonne',    tip:'Perfektes Wetter zum Spazieren.',        tipru:'Идеальная погода для прогулки.' },
  { max:32,  de:'Es ist heiß.',           ru:'Жарко.',               ic:'hitze',    tip:'Trink viel Wasser!',                     tipru:'Пей много воды!' },
  { max:99,  de:'Es ist sehr heiß!',      ru:'Очень жарко!',         ic:'hitze',    tip:'Bleib im Schatten.',                     tipru:'Оставайся в тени.' }
];

/* ---------- 7. Погодная станция (3D-мир) ---------- */
const STATIONEN = [
  { id:'klar',     ic:'sonne',    de:'Es ist sonnig.',            ru:'Солнечно.',            label:'Sonne' },
  { id:'wolkig',   ic:'wolkig',   de:'Es ist bewölkt.',           ru:'Пасмурно.',            label:'Wolken' },
  { id:'regen',    ic:'regen',    de:'Es regnet.',                ru:'Идёт дождь.',          label:'Regen' },
  { id:'gewitter', ic:'gewitter', de:'Es gibt ein Gewitter.',     ru:'Гроза.',               label:'Gewitter' },
  { id:'schnee',   ic:'schnee',   de:'Es schneit.',               ru:'Идёт снег.',           label:'Schnee' },
  { id:'nebel',    ic:'nebel',    de:'Es ist neblig.',            ru:'Туманно.',             label:'Nebel' },
  { id:'wind',     ic:'wind',     de:'Der Wind weht stark.',      ru:'Сильный ветер.',       label:'Wind' },
  { id:'nacht',    ic:'mond',     de:'Es ist Nacht. Der Mond scheint.', ru:'Ночь. Светит луна.', label:'Nacht' }
];

/* ---------- 8. Достижения ---------- */
const ACHIEVEMENTS = [
  { id:'station', title:'Метеоролог',    desc:'Все виды погоды опробованы' },
  { id:'words',   title:'Собиратель',    desc:'50 слов прослушано' },
  { id:'quiz',    title:'Мастер погоды', desc:'Тест пройден без потерь' }
];
