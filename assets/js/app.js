/* ============================================================
   DAS WETTER — логика: озвучка, словарь, грамматика,
   термометр, прогноз, тренажёр, достижения.
   ============================================================ */
(function () {
'use strict';

const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

/* ---------- фон из блочных текстур ---------- */
document.documentElement.style.setProperty('--tile-deep', 'url(' + Pix.tile('deep') + ')');
$('#brandCube').style.backgroundImage = 'url(' + Pix.tile('grass') + ')';

/* ---------- тосты ---------- */
const toastEl = $('#toast');
let toastT;
function toast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('on');
  clearTimeout(toastT);
  toastT = setTimeout(() => toastEl.classList.remove('on'), 3200);
}

/* ---------- озвучка ---------- */
const Speech = (function () {
  const synth = window.speechSynthesis;
  let voice = null, warned = false;
  function pick() {
    if (!synth) return;
    const vs = synth.getVoices();
    if (!vs.length) return;
    voice = vs.find(v => /de[-_]DE/i.test(v.lang) && /google|anna|petra|markus|helena|yannick/i.test(v.name))
         || vs.find(v => /de[-_]DE/i.test(v.lang))
         || vs.find(v => /^de/i.test(v.lang)) || null;
  }
  if (synth) { pick(); synth.addEventListener('voiceschanged', pick); }
  return {
    say(text, onStart, onEnd) {
      if (!synth) { if (!warned) { warned = true; toast('Браузер не умеет озвучивать. Попробуй Chrome или Safari.'); } onEnd && onEnd(); return; }
      synth.cancel();
      if (!voice) pick();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'de-DE'; u.rate = 0.88;
      if (voice) u.voice = voice;
      else if (!warned) { warned = true; toast('Немецкий голос в системе не найден — звучит приблизительно.'); }
      u.onstart = () => onStart && onStart();
      u.onend = u.onerror = () => onEnd && onEnd();
      synth.speak(u);
    },
    stop() { synth && synth.cancel(); }
  };
})();

document.addEventListener('click', e => {
  const b = e.target.closest('[data-say]');
  if (!b) return;
  const txt = b.getAttribute('data-say');
  if (!txt) return;
  $$('.say.on').forEach(x => x.classList.remove('on'));
  Speech.say(txt, () => b.classList.add('on'), () => b.classList.remove('on'));
});

/* ---------- немецкие числительные ---------- */
const UNITS = ['null','eins','zwei','drei','vier','fünf','sechs','sieben','acht','neun','zehn',
  'elf','zwölf','dreizehn','vierzehn','fünfzehn','sechzehn','siebzehn','achtzehn','neunzehn'];
const TENS = { 20:'zwanzig', 30:'dreißig', 40:'vierzig' };
function numToDe(n) {
  const neg = n < 0; n = Math.abs(n);
  let w;
  if (n < 20) w = UNITS[n];
  else {
    const t = Math.floor(n / 10) * 10, u = n % 10;
    w = u === 0 ? TENS[t] : (u === 1 ? 'ein' : UNITS[u]) + 'und' + TENS[t];
  }
  return (neg ? 'minus ' : '') + w;
}

/* ---------- появление блоков ---------- */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
}), { threshold: .1 });
const watch = el => io.observe(el);

/* ---------- XP-бар ---------- */
const xpFill = $('#xpfill'), xpLvl = $('#xplvl');
let tick = false;
addEventListener('scroll', () => {
  if (tick) return; tick = true;
  requestAnimationFrame(() => {
    const h = document.documentElement.scrollHeight - innerHeight;
    const p = h > 0 ? scrollY / h : 0;
    xpFill.style.width = (p * 100) + '%';
    xpLvl.textContent = Math.round(p * 30);
    tick = false;
  });
}, { passive: true });

/* ---------- достижения ---------- */
const got = {};
function unlock(id) {
  if (got[id]) return;
  const a = ACHIEVEMENTS.find(x => x.id === id);
  if (!a) return;
  got[id] = true;
  $('#achIcon').src = Pix.url({ station:'sonne', words:'wetter', quiz:'blitz' }[id] || 'sonne');
  $('#achTitle').textContent = 'Достижение: ' + a.title;
  $('#achDesc').textContent = a.desc;
  const el = $('#ach');
  el.classList.add('show');
  setTimeout(() => el.classList.remove('show'), 4200);
  renderAch();
}
function renderAch() {
  const box = $('#achList');
  box.innerHTML = '';
  ACHIEVEMENTS.forEach(a => {
    const d = document.createElement('div');
    d.className = 'achbox' + (got[a.id] ? ' got' : '');
    d.innerHTML = '<b>' + a.title + '</b><span>' + a.desc + '</span>';
    box.appendChild(d);
  });
}
renderAch();

/* ============================================================
   1. МИРЫ
   ============================================================ */
const heroWorld = World.mount($('#heroCanvas'));
const stWorld = World.mount($('#stationCanvas'));

// в шапке погода меняется сама
(function autoWeather() {
  const cycle = ['klar', 'wolkig', 'regen', 'gewitter', 'schnee', 'nebel', 'wind', 'nacht'];
  let i = 0;
  heroWorld.set(cycle[0]);
  setInterval(() => { i = (i + 1) % cycle.length; heroWorld.set(cycle[i]); }, 6000);
})();

/* ---------- станция ---------- */
(function station() {
  const bar = $('#hotbar');
  const seen = new Set();
  STATIONEN.forEach((s, i) => {
    const b = document.createElement('button');
    b.className = 'slot' + (i === 0 ? ' on' : '');
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.title = s.label;
    b.appendChild(Pix.img(s.ic, 4, s.label));
    const n = document.createElement('i');
    n.textContent = i + 1;
    b.appendChild(n);
    b.addEventListener('click', () => choose(s, b));
    bar.appendChild(b);
  });

  function choose(s, btn) {
    $$('.slot', bar).forEach(x => x.classList.remove('on'));
    btn.classList.add('on');
    stWorld.set(s.id);
    $('#stationIcon').src = Pix.url(s.ic);
    $('#stationDe').textContent = s.de;
    $('#stationRu').textContent = s.ru;
    const say = $('#stationSay');
    say.setAttribute('data-say', s.de);
    Speech.say(s.de, () => say.classList.add('on'), () => say.classList.remove('on'));
    seen.add(s.id);
    if (seen.size === STATIONEN.length) unlock('station');
  }

  stWorld.set('klar');
  $('#stationIcon').src = Pix.url('sonne');
})();

/* ============================================================
   2. СЛОВАРЬ
   ============================================================ */
let heard = 0;
(function wortschatz() {
  const tabs = $('#tabs'), box = $('#items'), hint = $('#tabhint');
  let cur = WORTSCHATZ[0].key;

  WORTSCHATZ.forEach(g => {
    const b = document.createElement('button');
    b.className = 'tab' + (g.key === cur ? ' on' : '');
    b.textContent = g.tab;
    b.dataset.k = g.key;
    b.addEventListener('click', () => { cur = g.key; sync(); });
    tabs.appendChild(b);
  });

  function sync() {
    $$('.tab', tabs).forEach(t => t.classList.toggle('on', t.dataset.k === cur));
    const g = WORTSCHATZ.find(x => x.key === cur);
    hint.textContent = g.hint;
    box.innerHTML = '';
    g.items.forEach((it, i) => {
      const el = document.createElement('article');
      el.className = 'item';
      el.style.transitionDelay = (i % 6) * 0.04 + 's';
      const art = it.art ? '<span class="item__art tag--' + it.art + '">' + it.art + '</span>' : '';
      el.innerHTML =
        '<div class="item__box"></div>' +
        '<div class="item__b">' +
          '<div class="item__top">' + art + '<span class="item__de">' + it.de + '</span></div>' +
          '<p class="item__ru">' + it.ru + '</p>' +
          '<p class="item__ex"><b>' + it.ex + '</b>' + it.exru + '</p>' +
        '</div>';
      $('.item__box', el).appendChild(Pix.img(it.ic, 4, it.de));
      el.addEventListener('click', () => {
        $$('.item.open', box).forEach(o => { if (o !== el) o.classList.remove('open'); });
        el.classList.add('open');
        Speech.say((it.art ? it.art + ' ' : '') + it.de);
        heard++;
        if (heard >= 50) unlock('words');
      });
      box.appendChild(el);
      watch(el);
    });
  }
  sync();
})();

/* ============================================================
   3. ГРАММАТИКА
   ============================================================ */
(function grammatik() {
  const box = $('#gram');
  GRAMMATIK.forEach(g => {
    const card = document.createElement('article');
    card.className = 'gcard panel';
    let rows = '';
    g.rows.forEach(r => {
      rows += '<div class="grow" data-say="' + r.de.replace(/"/g, '') + '">' +
        '<img class="pix pix--sm" src="' + Pix.url(r.ic) + '" alt="">' +
        '<div class="grow__b"><p class="grow__de">' + r.de + '</p><p class="grow__ru">' + r.ru + '</p></div>' +
        (r.note ? '<span class="grow__note">' + r.note + '</span>' : '') +
        '</div>';
    });
    card.innerHTML =
      '<h3 class="gcard__t">' + g.title + '</h3>' +
      '<p class="gcard__l">' + g.lead + '</p>' + rows +
      '<p class="gwarn">' + g.warn + '</p>';
    box.appendChild(card);
  });

  const f = $('#fallen');
  FALLEN.forEach(x => {
    const d = document.createElement('div');
    d.className = 'fall';
    d.innerHTML = '<p class="fall__w">' + x.wrong + '</p>' +
                  '<p class="fall__r" data-say="' + x.right + '">' + x.right + '</p>' +
                  '<p class="fall__y">' + x.why + '</p>';
    f.appendChild(d);
  });
})();

/* ============================================================
   4. ТЕРМОМЕТР
   ============================================================ */
(function thermometer() {
  const range = $('#thermoRange');
  function zone(t) { return TEMP_ZONES.find(z => t <= z.max) || TEMP_ZONES[TEMP_ZONES.length - 1]; }

  function phrase(t) {
    const w = numToDe(t);
    const one = Math.abs(t) === 1;
    return (one ? 'Es ist ' : 'Es sind ') + w + ' Grad.';
  }
  function phraseRu(t) {
    return (t > 0 ? '+' : '') + t + ' градус' + (Math.abs(t) % 10 === 1 && Math.abs(t) % 100 !== 11 ? '' :
      ([2,3,4].includes(Math.abs(t) % 10) && !(Math.abs(t) % 100 >= 12 && Math.abs(t) % 100 <= 14) ? 'а' : 'ов'));
  }

  function draw() {
    const t = +range.value;
    const z = zone(t);
    $('#thermoNum').textContent = (t > 0 ? '+' : '') + t + ' °C';
    $('#thermoWord').textContent = numToDe(t) + ' Grad';
    $('#thermoDe').textContent = phrase(t);
    $('#thermoRu').textContent = phraseRu(t);
    $('#thermoState').textContent = z.de + ' — ' + z.ru;
    $('#thermoTip').innerHTML = '<b style="color:var(--aqua)">' + z.tip + '</b> ' + z.tipru;
    $('#thermoIcon').src = Pix.url(z.ic);
    const fill = $('#tubeFill');
    fill.style.width = ((t + 20) / 60 * 100) + '%';
    fill.style.background = t <= -1 ? '#4FA9E8' : (t <= 12 ? '#7EC8B0' : (t <= 19 ? '#9FD44C' : (t <= 26 ? '#FFD83D' : '#E2453C')));
    $('#thermoSay').dataset.say = phrase(t) + ' ' + z.de;
  }
  range.addEventListener('input', draw);
  draw();
})();

/* ============================================================
   5. ПРОГНОЗ И ДИАЛОГ
   ============================================================ */
(function bericht() {
  const cbox = $('#cities');
  BERICHT.cities.forEach(c => {
    const d = document.createElement('button');
    d.className = 'city';
    d.type = 'button';
    d.appendChild(Pix.img(c.ic, 4, c.w));
    d.insertAdjacentHTML('beforeend',
      '<p class="city__de">' + c.de + '</p><p class="city__ru">' + c.ru + '</p>' +
      '<p class="city__t">' + c.t + '°</p>');
    d.addEventListener('click', () => Speech.say('In ' + c.de + ' sind es ' + numToDe(c.t) + ' Grad. ' + ({ Wind: 'Es ist windig', Sonne: 'Es ist sonnig' }[c.w] || 'Es gibt ' + c.w) + '.'));
    cbox.appendChild(d);
  });

  function build(host, lines, mapper) {
    const els = [];
    lines.forEach((l, i) => {
      const d = document.createElement('div');
      d.className = 'rline';
      d.innerHTML = mapper(l, i);
      d.addEventListener('click', () => { stopAll(); one(i); });
      host.appendChild(d);
      els.push(d);
    });
    let chain = false;
    function one(i, cont) {
      if (i >= lines.length) { chain = false; return; }
      els[i].classList.add('on');
      Speech.say(mapper.de(lines[i]), null, () => {
        els[i].classList.remove('on');
        if (cont && chain) setTimeout(() => one(i + 1, true), 320);
      });
    }
    function stopAll() { chain = false; Speech.stop(); els.forEach(e => e.classList.remove('on')); }
    return { play() { stopAll(); chain = true; one(0, true); }, stop: stopAll };
  }

  const rMap = (l, i) => '<p class="rline__de">' + l + '</p><p class="rline__ru">' + BERICHT.textru[i] + '</p>';
  rMap.de = l => l;
  const report = build($('#reportLines'), BERICHT.text, rMap);
  $('#playReport').addEventListener('click', report.play);
  $('#stopReport').addEventListener('click', report.stop);

  const dMap = l => '<span class="rline__who' + (l.who === 'B' ? ' b' : '') + '">' +
    (l.who === 'A' ? 'Anna' : 'Ben') + '</span>' +
    '<p class="rline__de">' + l.de + '</p><p class="rline__ru">' + l.ru + '</p>';
  dMap.de = l => l.de;
  const dlg = build($('#dialogLines'), DIALOG, dMap);
  $('#playDialog').addEventListener('click', dlg.play);
  $('#stopDialog').addEventListener('click', dlg.stop);
})();

/* ============================================================
   6. ТРЕНАЖЁР
   ============================================================ */
(function quiz() {
  const TOTAL = 10;
  const NOUNS = [], ALL = [];
  WORTSCHATZ.forEach(g => g.items.forEach(it => {
    ALL.push(it);
    if (it.art) NOUNS.push(it);
  }));
  const IMPERS = [
    { ru:'Идёт дождь.',      right:'regnet',  opts:['regnet','schneit','hagelt','donnert'] },
    { ru:'Идёт снег.',       right:'schneit', opts:['schneit','regnet','blitzt','taut'] },
    { ru:'Идёт град.',       right:'hagelt',  opts:['hagelt','regnet','weht','friert'] },
    { ru:'Гремит гром.',     right:'donnert', opts:['donnert','blitzt','schneit','taut'] },
    { ru:'Сверкает молния.', right:'blitzt',  opts:['blitzt','donnert','regnet','hagelt'] },
    { ru:'Морозит.',         right:'friert',  opts:['friert','taut','regnet','weht'] },
    { ru:'Тает.',            right:'taut',    opts:['taut','friert','hagelt','blitzt'] }
  ];

  const shuffle = a => a.map(v => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map(v => v[1]);

  function build() {
    const pool = shuffle(ALL.slice());
    const imp = shuffle(IMPERS.slice());
    const list = [];
    for (let i = 0; i < TOTAL; i++) {
      const kind = i % 4;
      if (kind === 3) {
        const q = imp[i % imp.length];
        list.push({
          type:'gap', icon:null,
          q:'«' + q.ru + '» → Es <em>___</em>',
          right:q.right,
          opts:shuffle(q.opts).map(o => ({ l:o })),
          say:'Es ' + q.right + '.'
        });
      } else if (kind === 2) {
        const w = NOUNS[(i * 7 + 3) % NOUNS.length];
        list.push({
          type:'art', icon:w.ic,
          q:'Какой артикль? <em>___ ' + w.de + '</em>',
          right:w.art,
          opts:shuffle(['der','die','das']).map(o => ({ l:o })),
          say:w.art + ' ' + w.de
        });
      } else if (kind === 1) {
        const w = pool[i];
        const wrong = shuffle(ALL.filter(x => x.ru !== w.ru)).slice(0, 3);
        list.push({
          type:'ru', icon:null,
          q:'Что значит <em>' + (w.art ? w.art + ' ' : '') + w.de + '</em>?',
          right:w.ru,
          opts:shuffle([w].concat(wrong)).map(o => ({ l:o.ru })),
          say:(w.art ? w.art + ' ' : '') + w.de
        });
      } else {
        // по картинке спрашиваем только существительные, и дистракторы
        // не должны использовать ту же иконку — иначе задание некорректно
        const w = NOUNS[(i * 5 + 2) % NOUNS.length];
        const wrong = shuffle(ALL.filter(x => x.de !== w.de && x.ic !== w.ic)).slice(0, 3);
        list.push({
          type:'icon', icon:w.ic,
          q:'Что на картинке?',
          right:w.de,
          opts:shuffle([w].concat(wrong)).map(o => ({ l:o.de, s:o.art })),
          say:(w.art ? w.art + ' ' : '') + w.de
        });
      }
    }
    return list;
  }

  let qs = [], i = 0, score = 0, lives = 3;
  const startBox = $('#quizStart'), playBox = $('#quizPlay'), endBox = $('#quizEnd');
  $('#quizStartIcon').src = Pix.url('blitz');

  function hearts() {
    const h = $('#hearts');
    h.innerHTML = '';
    for (let k = 0; k < 3; k++) {
      const s = document.createElement('span');
      s.className = 'heart' + (k < lives ? '' : ' off');
      h.appendChild(s);
    }
  }

  function render() {
    const q = qs[i];
    hearts();
    $('#quizCount').textContent = (i + 1) + '/' + TOTAL;
    $('#quizQ').innerHTML = q.q;
    $('#quizFb').textContent = '';
    const ic = $('#quizIcon');
    if (q.icon) { ic.src = Pix.url(q.icon); ic.hidden = false; } else ic.hidden = true;
    const box = $('#quizOpts');
    box.innerHTML = '';
    q.opts.forEach(o => {
      const b = document.createElement('button');
      b.className = 'opt';
      b.type = 'button';
      b.innerHTML = '<span>' + o.l + '</span>' + (o.s ? '<small>' + o.s + '</small>' : '');
      b.addEventListener('click', () => answer(b, o.l, q));
      box.appendChild(b);
    });
  }

  function answer(btn, val, q) {
    const opts = $$('.opt', $('#quizOpts'));
    opts.forEach(b => b.disabled = true);
    const ok = val === q.right;
    btn.classList.add(ok ? 'ok' : 'no');
    if (!ok) {
      opts.forEach(b => { if (b.querySelector('span').textContent === q.right) b.classList.add('ok'); });
      lives--;
      $('#quizFb').textContent = 'Правильно: ' + q.right;
    } else {
      score++;
      $('#quizFb').textContent = 'Richtig!';
    }
    hearts();
    Speech.say(q.say);
    setTimeout(() => {
      i++;
      if (lives <= 0 || i >= TOTAL) finish(); else render();
    }, ok ? 950 : 1700);
  }

  function finish() {
    playBox.hidden = true; endBox.hidden = false;
    $('#quizScore').textContent = score + '/' + TOTAL;
    let v;
    if (lives <= 0) v = 'Сердца кончились. Пройди словарь ещё раз — и возвращайся, тема простая.';
    else if (score === TOTAL) { v = 'Идеально. Ты можешь вести прогноз погоды на ARD.'; unlock('quiz'); }
    else if (score >= 8) v = 'Отличный результат. Осталось закрепить артикли — они здесь главная ловушка.';
    else if (score >= 5) v = 'Половина есть. Вернись к разделу «Словарь» и прослушай гнёзда целиком.';
    else v = 'Пока слабо. Начни со станции погоды: восемь фраз — это уже рабочий минимум.';
    $('#quizVerdict').textContent = v;
  }

  function start() {
    qs = build(); i = 0; score = 0; lives = 3;
    startBox.hidden = true; endBox.hidden = true; playBox.hidden = false;
    render();
  }
  $('#quizGo').addEventListener('click', start);
  $('#quizAgain').addEventListener('click', start);
})();

/* ============================================================
   7. НИЖНИЙ ХОТБАР
   ============================================================ */
(function mobilebar() {
  const items = [
    { href:'#station',    ic:'sonne',  t:'Станция' },
    { href:'#wortschatz', ic:'wetter', t:'Слова' },
    { href:'#grammatik',  ic:'grad',   t:'Грамм.' },
    { href:'#thermo',     ic:'kaelte', t:'Термо' },
    { href:'#bericht',    ic:'tv',     t:'Прогноз' },
    { href:'#test',       ic:'blitz',  t:'Тест' }
  ];
  const bar = $('#mobilebar');
  items.forEach(x => {
    const a = document.createElement('a');
    a.href = x.href;
    a.innerHTML = '<img class="pix" src="' + Pix.url(x.ic) + '" alt=""><span>' + x.t + '</span>';
    bar.appendChild(a);
  });
})();

addEventListener('beforeunload', () => Speech.stop());

})();
