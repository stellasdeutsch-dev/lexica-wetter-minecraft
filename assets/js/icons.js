/* ============================================================
   WETTER — пиксель-графика 16×16.
   Каждая иконка рисуется кодом в canvas и отдаётся как data-URL.
   Никаких внешних картинок.
   ============================================================ */
(function (root) {
'use strict';

const P = {
  '.': null,
  k: '#17181A', // контур
  y: '#FFD83D', // солнце
  o: '#F2A03D', // оранжевый
  w: '#FFFFFF',
  l: '#E6EDF3', // светлое облако
  g: '#C2CCD6', // облако тень
  d: '#8D99A6', // облако низ
  b: '#4FA9E8', // вода
  n: '#2A6FB0', // глубокая вода
  c: '#A9E7F7', // лёд
  r: '#E2453C', // красный
  m: '#F06292', // розовый
  e: '#5DBB46', // трава
  v: '#2E7D32', // тёмная зелень
  t: '#8B5A2B', // дерево
  h: '#5B4636', // тёмное дерево
  s: '#B9C2CB', // металл
  a: '#8A8A8A', // камень
  p: '#B569D6'  // фиолет
};

/* ---------- микро-движок ---------- */
const N = 16;
const grid = () => Array.from({ length: N }, () => new Array(N).fill('.'));

function stamp(g, art, ox, oy) {
  for (let y = 0; y < art.length; y++) {
    const row = art[y];
    for (let x = 0; x < row.length; x++) {
      const ch = row[x];
      if (ch === '.') continue;
      const gy = oy + y, gx = ox + x;
      if (gy >= 0 && gy < N && gx >= 0 && gx < N) g[gy][gx] = ch;
    }
  }
}
function px(g, x, y, c) { if (y >= 0 && y < N && x >= 0 && x < N) g[y][x] = c; }
function box(g, x, y, w, h, c) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) px(g, x + i, y + j, c);
}

/* ---------- спрайты-детали ---------- */
const CLOUD = [
  '...llll......',
  '..lwwwwwl....',
  '.lwwwwwwwwl..',
  'lwwwwwwwwwwwl',
  'lwwwwwwwwwwwl',
  'lgggggggggggl',
  '.ddddddddddd.'
];
const CLOUD_S = [
  '..lll..',
  '.lwwwl.',
  'lwwwwwl',
  'lgggggl',
  '.ddddd.'
];
const CLOUD_DARK = [
  '...dddd......',
  '..dgggggd....',
  '.dggggggggd..',
  'dgggggggggggd',
  'dgggggggggggd',
  'dddddddddddda',
  '.aaaaaaaaaaa.'
];
const SUN = [
  '...oooo...',
  '..oyyyyo..',
  '.oyyyyyyo.',
  'oyyyyyyyyo',
  'oyyyyyyyyo',
  'oyyyyyyyyo',
  'oyyyyyyyyo',
  '.oyyyyyyo.',
  '..oyyyyo..',
  '...oooo...'
];
const SUN_S = [
  '.ooo.',
  'oyyyo',
  'oyyyo',
  'oyyyo',
  '.ooo.'
];
const BOLT = [
  '..yyy',
  '.yyy.',
  '.yy..',
  'yyyy.',
  'oyyy.',
  '.yy..',
  '.yy..',
  '.y...',
  'y....'
];
const DROP = ['.b.', '.b.', 'bbb', 'bbb'];
const FLAKE = ['w.w.w', '.www.', 'wwwww', '.www.', 'w.w.w'];
const FLAKE_S = ['.w.', 'www', '.w.'];

function thermo(g, fill) {
  stamp(g, [
    '.sss.',
    '.s.s.',
    '.s.s.',
    '.s.s.',
    '.s.s.',
    '.s.s.',
    '.s.s.',
    '.s.s.',
    'ss.ss',
    's...s',
    's...s',
    'ss.ss',
    '.sss.'
  ], 5, 1);
  box(g, 7, 4, 1, 6, fill);
  box(g, 7, 10, 1, 3, fill);
  box(g, 6, 11, 3, 2, fill);
  px(g, 6, 10, fill); px(g, 8, 10, fill);
}

/* ---------- иконки ---------- */
const DRAW = {

  sonne(g) {
    stamp(g, SUN, 3, 3);
    box(g, 7, 0, 2, 2, 'y'); box(g, 7, 14, 2, 2, 'y');
    box(g, 0, 7, 2, 2, 'y'); box(g, 14, 7, 2, 2, 'y');
    px(g, 2, 2, 'y'); px(g, 13, 2, 'y'); px(g, 2, 13, 'y'); px(g, 13, 13, 'y');
  },

  mond(g) {
    stamp(g, [
      '..sss...',
      '.sllls..',
      'sllllls.',
      'slll.ss.',
      'sllll...',
      'sllllls.',
      '.sllls..',
      '..sss...'
    ], 4, 4);
    box(g, 6, 6, 2, 2, 'w'); box(g, 8, 9, 1, 1, 'g');
    px(g, 13, 2, 'w'); px(g, 2, 12, 'w'); px(g, 12, 12, 'w'); px(g, 3, 3, 'w');
  },

  wolke(g) { stamp(g, CLOUD, 1, 4); },

  heiter(g) {
    stamp(g, SUN_S, 9, 1);
    stamp(g, CLOUD, 1, 6);
  },

  wolkig(g) {
    stamp(g, CLOUD_S, 8, 2);
    stamp(g, CLOUD, 1, 6);
  },

  regen(g) {
    stamp(g, CLOUD, 1, 1);
    stamp(g, DROP, 2, 9); stamp(g, DROP, 7, 10); stamp(g, DROP, 11, 9);
  },

  schauer(g) {
    stamp(g, SUN_S, 10, 0);
    stamp(g, CLOUD, 0, 3);
    stamp(g, DROP, 2, 11); stamp(g, DROP, 6, 12); stamp(g, DROP, 10, 11);
  },

  schnee(g) {
    stamp(g, CLOUD, 1, 1);
    stamp(g, FLAKE_S, 2, 10); stamp(g, FLAKE_S, 7, 12); stamp(g, FLAKE_S, 11, 10);
  },

  hagel(g) {
    stamp(g, CLOUD_DARK, 1, 1);
    box(g, 3, 10, 2, 2, 'c'); box(g, 8, 12, 2, 2, 'c'); box(g, 12, 10, 2, 2, 'c');
  },

  gewitter(g) {
    stamp(g, CLOUD_DARK, 1, 0);
    stamp(g, BOLT, 6, 7);
    stamp(g, DROP, 1, 10); stamp(g, DROP, 12, 10);
  },

  blitz(g) {
    stamp(g, [
      '...yyyy..',
      '..yyyy...',
      '.yyyy....',
      'yyyyyyy..',
      'oyyyyyyy.',
      '..yyyyy..',
      '...yyy...',
      '..yyy....',
      '.yyy.....',
      '.yy......',
      'y........'
    ], 3, 2);
  },

  nebel(g) {
    stamp(g, CLOUD_S, 4, 1);
    box(g, 1, 7, 14, 2, 'g'); box(g, 3, 10, 11, 2, 'd');
    box(g, 2, 13, 12, 2, 'g');
    px(g, 1, 10, '.'); px(g, 14, 13, '.');
  },

  wind(g) {
    box(g, 1, 4, 10, 2, 'l'); box(g, 11, 3, 2, 1, 'l'); px(g, 12, 6, 'l'); box(g, 10, 6, 3, 1, 'l');
    box(g, 2, 8, 12, 2, 'g'); box(g, 13, 7, 2, 1, 'g'); box(g, 12, 10, 3, 1, 'g');
    box(g, 1, 12, 9, 2, 'd'); box(g, 10, 11, 2, 1, 'd'); box(g, 9, 14, 3, 1, 'd');
  },

  sturm(g) {
    stamp(g, CLOUD_DARK, 1, 0);
    box(g, 1, 9, 11, 1, 'd'); box(g, 11, 8, 2, 1, 'd');
    box(g, 3, 12, 11, 1, 'g'); box(g, 3, 11, 2, 1, 'g');
    stamp(g, BOLT, 6, 7);
  },

  regenbogen(g) {
    const cols = ['r', 'o', 'y', 'e', 'b', 'p'];
    cols.forEach((c, i) => {
      const rr = 15 - i * 1.6;
      for (let a = 180; a <= 360; a += 3) {
        const rad = a * Math.PI / 180;
        px(g, Math.round(8 + Math.cos(rad) * rr / 1.15), Math.round(15 + Math.sin(rad) * rr / 1.15), c);
      }
    });
    box(g, 0, 15, 16, 1, 'e');
  },

  tropfen(g) {
    stamp(g, [
      '..bb..',
      '..bb..',
      '.bbbb.',
      '.bnbb.',
      'bbnbbb',
      'bbnbbb',
      'bbbbbb',
      '.bbbb.',
      '..bb..'
    ], 5, 3);
  },

  flocke(g) {
    stamp(g, [
      '..c.c.c..',
      '...ccc...',
      '.c.ccc.c.',
      '..ccccc..',
      'cccwwwccc',
      '..ccccc..',
      '.c.ccc.c.',
      '...ccc...',
      '..c.c.c..'
    ], 3, 3);
  },

  eis(g) {
    box(g, 2, 3, 12, 11, 'c');
    box(g, 2, 3, 12, 1, 'w'); box(g, 2, 3, 1, 11, 'w');
    box(g, 2, 13, 12, 1, 'b'); box(g, 13, 3, 1, 11, 'b');
    px(g, 5, 6, 'w'); px(g, 6, 7, 'w'); px(g, 9, 5, 'w'); px(g, 10, 10, 'w'); px(g, 6, 11, 'w');
  },

  frost(g) {
    box(g, 0, 11, 16, 5, 'h');
    box(g, 0, 10, 16, 1, 't');
    stamp(g, FLAKE, 2, 3); stamp(g, FLAKE, 9, 5);
    box(g, 0, 9, 16, 1, 'c');
    px(g, 3, 8, 'c'); px(g, 7, 8, 'c'); px(g, 12, 8, 'c');
  },

  hitze(g) {
    thermo(g, 'r');
    stamp(g, SUN_S, 0, 1);
    px(g, 12, 4, 'o'); px(g, 13, 5, 'o'); px(g, 12, 6, 'o'); px(g, 13, 7, 'o'); px(g, 12, 8, 'o');
  },

  kaelte(g) {
    thermo(g, 'b');
    stamp(g, FLAKE_S, 0, 2);
    stamp(g, FLAKE_S, 12, 6);
    px(g, 1, 10, 'c'); px(g, 13, 11, 'c');
  },

  grad(g) {
    // ° C
    box(g, 2, 2, 4, 4, 'o'); box(g, 3, 3, 2, 2, '.');
    stamp(g, [
      '.wwwwww.',
      'wwwwwwww',
      'www..www',
      'ww....ww',
      'ww......',
      'ww......',
      'ww......',
      'ww....ww',
      'www..www',
      'wwwwwwww',
      '.wwwwww.'
    ], 5, 4);
  },

  regenschirm(g) {
    stamp(g, [
      '.....rrr.....',
      '...rrrrrrr...',
      '..rrrrrrrrr..',
      '.rrrrrrrrrrr.',
      'rrrrrrrrrrrrr',
      'r.rrr.r.rrr.r',
      '......s......',
      '......s......',
      '......s......',
      '......s......',
      '....sss......',
      '....s........'
    ], 2, 2);
  },

  stiefel(g) {
    stamp(g, [
      '.yyy...yyy.',
      '.yyy...yyy.',
      '.yyy...yyy.',
      '.yyy...yyy.',
      '.yyy...yyy.',
      '.yyyy.yyyy.',
      '.yyyyyyyyyy',
      'kkkkk.kkkkk'
    ], 3, 4);
  },

  muetze(g) {
    stamp(g, [
      '....ww....',
      '...rrrr...',
      '..rrrrrr..',
      '.rrrrrrrr.',
      'rrrrrrrrrr',
      'rrrrrrrrrr',
      'wwwwwwwwww',
      'wwwwwwwwww'
    ], 3, 4);
  },

  brille(g) {
    stamp(g, [
      'kkkkk.kkkkk',
      'k...k.k...k',
      'k...kkk...k',
      'k...k.k...k',
      'kkkkk.kkkkk'
    ], 3, 6);
    box(g, 4, 7, 3, 3, 'n'); box(g, 10, 7, 3, 3, 'n');
    box(g, 1, 6, 2, 1, 'k'); box(g, 14, 6, 2, 1, 'k');
  },

  fruehling(g) {
    stamp(g, [
      '..m.m..',
      '.mmmmm.',
      'mmyymmm',
      '.mmmmm.',
      '..m.m..'
    ], 5, 1);
    box(g, 7, 6, 2, 7, 'v');
    box(g, 4, 8, 3, 2, 'e'); box(g, 9, 10, 3, 2, 'e');
    box(g, 0, 13, 16, 3, 'e');
  },

  sommer(g) {
    stamp(g, SUN_S, 2, 1);
    box(g, 0, 11, 16, 5, 'b');
    box(g, 0, 11, 16, 1, 'c');
    box(g, 9, 4, 2, 7, 't');
    box(g, 7, 3, 6, 1, 'v'); box(g, 12, 4, 2, 1, 'v'); box(g, 6, 4, 2, 1, 'v');
    px(g, 2, 13, 'c'); px(g, 11, 14, 'c');
  },

  herbst(g) {
    stamp(g, [
      '....o....',
      '...ooo...',
      '..ooooo..',
      '.orooooo.',
      'ooorooooo',
      '.oorooo..',
      '..oro....',
      '...r.....',
      '...r.....'
    ], 3, 2);
    box(g, 0, 13, 16, 3, 'h');
    px(g, 2, 12, 'o'); px(g, 13, 12, 'r');
  },

  winter(g) {
    stamp(g, [
      '..wwww..',
      '.wkwwkw.',
      '.wwoowww',
      '.wwwwww.',
      '..wwww..',
      '.wwwwww.',
      'wwwkwwww',
      'wwwwwkww',
      'wwwwwwww',
      '.wwwwww.'
    ], 4, 3);
    box(g, 0, 13, 16, 3, 'w');
  },

  tv(g) {
    box(g, 1, 2, 14, 10, 'a');
    box(g, 2, 3, 12, 8, 'n');
    stamp(g, SUN_S, 3, 4);
    stamp(g, CLOUD_S, 8, 6);
    box(g, 6, 12, 4, 2, 'a');
    box(g, 3, 14, 10, 1, 'a');
  },

  himmel(g) {
    box(g, 0, 0, 16, 12, 'b');
    stamp(g, CLOUD_S, 1, 2);
    stamp(g, CLOUD_S, 8, 6);
    box(g, 0, 12, 16, 4, 'e');
    box(g, 0, 12, 16, 1, 'v');
  },

  trocken(g) {
    box(g, 0, 6, 16, 10, 't');
    box(g, 0, 6, 16, 1, 'o');
    px(g, 3, 8, 'h'); px(g, 3, 9, 'h'); px(g, 4, 10, 'h'); px(g, 4, 11, 'h');
    px(g, 9, 8, 'h'); px(g, 10, 9, 'h'); px(g, 10, 10, 'h'); px(g, 11, 11, 'h');
    px(g, 6, 12, 'h'); px(g, 13, 13, 'h');
    stamp(g, SUN_S, 5, 0);
  },

  nass(g) {
    box(g, 0, 11, 16, 5, 'n');
    box(g, 0, 10, 16, 1, 'b');
    stamp(g, DROP, 3, 3); stamp(g, DROP, 10, 1); stamp(g, DROP, 7, 6);
    px(g, 2, 9, 'c'); px(g, 12, 9, 'c');
  },

  glatteis(g) {
    box(g, 0, 10, 16, 6, 'c');
    box(g, 0, 10, 16, 1, 'w');
    stamp(g, [
      '...r...',
      '..rrr..',
      '..rkr..',
      '.rrkrr.',
      '.rrkrr.',
      'rrrrrrr',
      'rrrkrrr'
    ], 5, 2);
  },

  jahreszeit(g) {
    box(g, 0, 0, 8, 8, 'e'); stamp(g, FLAKE_S, 2, 2);
    box(g, 8, 0, 8, 8, 'y');
    box(g, 0, 8, 8, 8, 'o');
    box(g, 8, 8, 8, 8, 'c');
    stamp(g, FLAKE_S, 11, 11);
    stamp(g, SUN_S, 10, 2);
    px(g, 3, 11, 'h'); px(g, 4, 12, 'h'); px(g, 2, 12, 'h');
  },

  grad_plus(g) { thermo(g, 'r'); box(g, 1, 6, 3, 1, 'r'); box(g, 2, 5, 1, 3, 'r'); },
  grad_minus(g) { thermo(g, 'b'); box(g, 1, 6, 3, 1, 'b'); },

  wetter(g) {
    stamp(g, SUN_S, 1, 1);
    stamp(g, CLOUD, 2, 4);
    stamp(g, DROP, 4, 12); stamp(g, DROP, 9, 12);
  }
};

/* ---------- рендер ---------- */
const cache = {};
function render(name, scale) {
  const key = name + '@' + scale;
  if (cache[key]) return cache[key];
  const fn = DRAW[name] || DRAW.wetter;
  const g = grid();
  fn(g);
  const cv = document.createElement('canvas');
  cv.width = cv.height = N * scale;
  const ctx = cv.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const c = P[g[y][x]];
    if (!c) continue;
    ctx.fillStyle = c;
    ctx.fillRect(x * scale, y * scale, scale, scale);
  }
  return (cache[key] = cv.toDataURL());
}

/* ---------- блочные текстуры фона ---------- */
function rngFactory(seed) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}
function tile(kind) {
  const key = 'tile:' + kind;
  if (cache[key]) return cache[key];
  const S = 16, px = 4;
  const cv = document.createElement('canvas');
  cv.width = cv.height = S * px;
  const ctx = cv.getContext('2d');
  const sets = {
    dirt:  ['#6B4A2E', '#7A5637', '#8B613E', '#5C3F27'],
    stone: ['#7A7A7A', '#868686', '#6E6E6E', '#919191'],
    grass: ['#4E8B3A', '#5DA344', '#427A31', '#6BB44E'],
    deep:  ['#1D2A22', '#22322A', '#192520', '#26382E']
  };
  const pal = sets[kind] || sets.stone;
  const rnd = rngFactory(kind.length * 9871 + 12345);
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    ctx.fillStyle = pal[Math.floor(rnd() * pal.length)];
    ctx.fillRect(x * px, y * px, px, px);
  }
  return (cache[key] = cv.toDataURL());
}

root.Pix = {
  url: (name, scale) => render(name, scale || 4),
  tile,
  names: Object.keys(DRAW),
  img(name, scale, alt) {
    const i = document.createElement('img');
    i.src = render(name, scale || 4);
    i.alt = alt || '';
    i.className = 'pix';
    i.draggable = false;
    return i;
  }
};

})(window);
