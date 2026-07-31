/* ============================================================
   WETTER — пиксельный мир. Живая сцена вместо видео:
   небо, солнце/луна, облака, дождь, снег, град, гроза, туман, ветер.
   Внутреннее разрешение 192×112, апскейл без сглаживания.
   ============================================================ */
(function (root) {
'use strict';

const W = 192, H = 112, GROUND = 80;

const SKIES = {
  klar:     ['#4FA9E8', '#63B6EE', '#7FC6F2', '#A6D9F7'],
  wolkig:   ['#7C8B97', '#8B99A4', '#9AA7B1', '#AEB9C1'],
  regen:    ['#4C5A66', '#586773', '#647380', '#71808C'],
  gewitter: ['#2B3540', '#343F4B', '#3D4956', '#465361'],
  schnee:   ['#8FA3B2', '#9DB0BD', '#AEC0CB', '#C0CFD8'],
  nebel:    ['#9AA6AB', '#A6B1B6', '#B3BDC1', '#C1CACD'],
  wind:     ['#5FA0D6', '#72ADDD', '#88BCE5', '#A2CDEE'],
  nacht:    ['#0B1330', '#111B3E', '#18244D', '#20305E']
};

function mk(canvas) {
  const ctx = canvas.getContext('2d');
  canvas.width = W; canvas.height = H;
  ctx.imageSmoothingEnabled = false;

  let mode = 'klar', t = 0, flash = 0, nextBolt = 200, bolt = null;
  let snowUp = 0, wet = 0, running = true;

  const clouds = [];
  for (let i = 0; i < 5; i++) {
    clouds.push({ x: Math.random() * W, y: 8 + (i % 3) * 12, w: 24 + (i % 3) * 12, s: 0.05 + i * 0.012 });
  }
  const stars = [];
  for (let i = 0; i < 26; i++) stars.push({ x: (i * 37) % W, y: (i * 23) % 60, p: (i * 13) % 60 });

  let parts = [];
  function spawn() {
    parts = [];
    const n = { regen: 90, gewitter: 120, schnee: 70, nebel: 0, wind: 26, klar: 0, wolkig: 0, nacht: 0 }[mode] || 0;
    for (let i = 0; i < n; i++) parts.push(newPart());
  }
  function newPart() {
    if (mode === 'schnee') return { x: Math.random() * W, y: Math.random() * H, vy: 0.22 + Math.random() * 0.25, vx: 0, ph: Math.random() * 6.28 };
    if (mode === 'wind')  return { x: Math.random() * W, y: 20 + Math.random() * 60, vy: 0, vx: 1.4 + Math.random() * 1.4, len: 3 + ((Math.random() * 3) | 0) };
    const fast = mode === 'gewitter';
    return { x: Math.random() * W, y: Math.random() * H, vy: fast ? 3.4 : 2.4, vx: fast ? 1.1 : 0.5, len: fast ? 6 : 4 };
  }

  function px(x, y, w, h, c) { ctx.fillStyle = c; ctx.fillRect(x | 0, y | 0, w, h); }

  /* ---------- слои ---------- */
  function sky() {
    const p = SKIES[mode] || SKIES.klar;
    const band = Math.ceil(GROUND / p.length);
    for (let i = 0; i < p.length; i++) px(0, i * band, W, band, p[p.length - 1 - i]);
  }

  function celestial() {
    if (mode === 'nacht') {
      stars.forEach(s => {
        const tw = Math.sin((t + s.p) * 0.06);
        if (tw > -0.3) px(s.x, s.y, 2, 2, tw > 0.6 ? '#FFFFFF' : '#C8D4FF');
      });
      const mx = 140, my = 18;
      px(mx, my, 16, 16, '#E8ECF5');
      px(mx + 10, my + 2, 6, 6, '#C7CFE0');
      px(mx + 2, my + 10, 6, 4, '#C7CFE0');
      return;
    }
    if (mode === 'klar' || mode === 'wind' || mode === 'wolkig') {
      const sx = 148, sy = 14;
      px(sx - 2, sy - 2, 20, 20, '#F2A03D');
      px(sx, sy, 16, 16, '#FFD83D');
      const r = 3 + Math.round(Math.sin(t * 0.04) * 1.5);
      px(sx + 6, sy - 6 - r, 4, 4, '#FFD83D');
      px(sx + 6, sy + 18 + r, 4, 4, '#FFD83D');
      px(sx - 8 - r, sy + 6, 4, 4, '#FFD83D');
      px(sx + 20 + r, sy + 6, 4, 4, '#FFD83D');
    }
  }

  function cloudBlocks() {
    if (mode === 'nebel') return;
    const dark = (mode === 'gewitter') ? ['#3A4552', '#2E3843'] :
                 (mode === 'regen') ? ['#77848F', '#616D78'] :
                 (mode === 'schnee') ? ['#D3DEE6', '#B6C3CD'] :
                 (mode === 'nacht') ? ['#2A3560', '#1E274A'] : ['#FFFFFF', '#D6DEE6'];
    const count = (mode === 'klar') ? 2 : 5;
    for (let i = 0; i < count; i++) {
      const c = clouds[i];
      const x = c.x | 0;
      px(x, c.y, c.w, 8, dark[0]);
      px(x + 6, c.y - 6, c.w - 16, 6, dark[0]);
      px(x, c.y + 8, c.w, 4, dark[1]);
      if (x > W) c.x = -c.w - 10;
    }
  }

  function hills() {
    const far = (mode === 'nacht') ? '#14213D' : (mode === 'gewitter' ? '#2F3B33' : '#3E6B3A');
    const near = (mode === 'nacht') ? '#0E1830' : (mode === 'gewitter' ? '#26312A' : '#33582F');
    px(0, GROUND - 22, 46, 22, far);
    px(10, GROUND - 30, 26, 8, far);
    px(52, GROUND - 16, 40, 16, near);
    px(112, GROUND - 26, 50, 26, far);
    px(126, GROUND - 34, 22, 8, far);
    px(166, GROUND - 14, 26, 14, near);
  }

  function ground() {
    const snowy = snowUp > 0.3;
    const top = snowy ? '#EDF3F7' : (mode === 'nacht' ? '#1E4022' : (mode === 'gewitter' ? '#2E4A2B' : '#5DA344'));
    const top2 = snowy ? '#D5E1EA' : (mode === 'nacht' ? '#173318' : '#4E8B3A');
    const dirt = mode === 'nacht' ? '#3E2C1C' : '#7A5637';
    const dirt2 = mode === 'nacht' ? '#31210F' : '#6B4A2E';
    px(0, GROUND, W, 6, top);
    px(0, GROUND + 6, W, 2, top2);
    for (let x = 0; x < W; x += 8) px(x, GROUND + 8, 8, H - GROUND - 8, (x / 8) % 2 ? dirt : dirt2);
    for (let x = 0; x < W; x += 16) px(x + 3, GROUND + 14, 3, 3, '#5C3F27');
    // лужи
    if (wet > 0.4) {
      const c = mode === 'nacht' ? '#20416B' : '#4E8FC9';
      px(28, GROUND + 1, 18, 4, c);
      px(102, GROUND + 2, 24, 3, c);
      px(158, GROUND + 1, 14, 4, c);
    }
  }

  function tree(x, base) {
    const sway = Math.round(Math.sin(t * 0.05 + x) * (mode === 'wind' || mode === 'gewitter' ? 2 : 0.4));
    const trunk = mode === 'nacht' ? '#3B2A1B' : '#6B4A2E';
    const leaf = snowUp > 0.3 ? '#DCE7EE' : (mode === 'nacht' ? '#173D1F' : (mode === 'gewitter' ? '#2A4526' : '#3E8E32'));
    const leaf2 = snowUp > 0.3 ? '#C2D2DD' : (mode === 'nacht' ? '#0F2A15' : '#2E7327');
    px(x, base - 14, 4, 14, trunk);
    px(x - 8 + sway, base - 26, 20, 8, leaf);
    px(x - 4 + sway, base - 32, 12, 6, leaf);
    px(x - 6 + sway, base - 18, 16, 4, leaf2);
  }

  function player(x, base) {
    const bob = Math.round(Math.sin(t * 0.08) * 1);
    const skin = '#C98C63', shirt = '#3FA9C9', pant = '#3A4B8F';
    px(x, base - 22 + bob, 8, 8, skin);       // голова
    px(x + 1, base - 20 + bob, 2, 2, '#22303F');
    px(x + 5, base - 20 + bob, 2, 2, '#22303F');
    px(x, base - 14 + bob, 8, 8, shirt);      // тело
    px(x - 2, base - 14 + bob, 2, 7, skin);
    px(x + 8, base - 14 + bob, 2, 7, skin);
    px(x, base - 6, 3, 6, pant);
    px(x + 5, base - 6, 3, 6, pant);
    // зонт в дождь
    if (mode === 'regen' || mode === 'gewitter') {
      px(x - 8, base - 30 + bob, 24, 3, '#E2453C');
      px(x - 5, base - 33 + bob, 18, 3, '#E2453C');
      px(x + 10, base - 27 + bob, 1, 13, '#8D99A6');
    }
    if (mode === 'schnee') px(x - 1, base - 24 + bob, 10, 3, '#E2453C');
  }

  function particles() {
    parts.forEach(p => {
      if (mode === 'schnee') {
        p.ph += 0.05; p.x += Math.sin(p.ph) * 0.4; p.y += p.vy;
        px(p.x, p.y, 2, 2, '#FFFFFF');
        if (p.y > GROUND + 4) { p.y = -2; p.x = Math.random() * W; }
      } else if (mode === 'wind') {
        p.x += p.vx;
        px(p.x, p.y, p.len, 1, 'rgba(255,255,255,.45)');
        if (p.x > W) { p.x = -8; p.y = 16 + Math.random() * 60; }
      } else {
        p.x += p.vx; p.y += p.vy;
        px(p.x, p.y, 1, p.len, mode === 'gewitter' ? '#B9D7F0' : '#9CC8EA');
        if (p.y > GROUND + 2) {
          if (Math.random() < 0.35) px(p.x - 1, GROUND, 3, 1, '#BBD9F2');
          p.y = -6; p.x = Math.random() * W;
        }
        if (p.x > W) p.x = 0;
      }
    });
  }

  function fog() {
    if (mode !== 'nebel') return;
    for (let i = 0; i < 6; i++) {
      const y = 20 + i * 12;
      const off = Math.sin(t * 0.01 + i) * 30;
      ctx.fillStyle = 'rgba(224,231,235,' + (0.16 + i * 0.05) + ')';
      ctx.fillRect(-40 + off, y, W + 80, 8);
    }
    ctx.fillStyle = 'rgba(220,228,232,.35)';
    ctx.fillRect(0, 0, W, H);
  }

  function lightning() {
    if (mode !== 'gewitter') { bolt = null; return; }
    nextBolt--;
    if (nextBolt <= 0) {
      nextBolt = 90 + ((Math.random() * 160) | 0);
      flash = 7;
      const bx = 30 + Math.random() * 130;
      bolt = [];
      let x = bx, y = 12;
      while (y < GROUND - 10) {
        bolt.push([x, y]);
        y += 6 + Math.random() * 5;
        x += (Math.random() - 0.5) * 16;
      }
    }
    if (flash > 0) {
      ctx.fillStyle = 'rgba(255,255,255,' + (flash / 14) + ')';
      ctx.fillRect(0, 0, W, H);
      flash--;
    }
    if (bolt && flash > 1) {
      for (let i = 0; i < bolt.length - 1; i++) {
        const [x1, y1] = bolt[i], [x2, y2] = bolt[i + 1];
        const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
        for (let s = 0; s <= steps; s++) {
          px(x1 + (x2 - x1) * s / steps, y1 + (y2 - y1) * s / steps, 2, 2, '#FFF9C4');
        }
      }
    }
  }

  function frame() {
    if (!running) return;
    t++;
    clouds.forEach(c => c.x += c.s * (mode === 'wind' || mode === 'gewitter' ? 5 : 1.6));
    snowUp += (mode === 'schnee' ? 0.006 : -0.02);
    snowUp = Math.max(0, Math.min(1, snowUp));
    wet += ((mode === 'regen' || mode === 'gewitter') ? 0.01 : -0.02);
    wet = Math.max(0, Math.min(1, wet));

    ctx.clearRect(0, 0, W, H);
    sky();
    celestial();
    cloudBlocks();
    hills();
    ground();
    tree(26, GROUND);
    tree(150, GROUND);
    tree(66, GROUND);
    player(94, GROUND);
    particles();
    lightning();
    fog();

    requestAnimationFrame(frame);
  }

  const io = new IntersectionObserver(es => {
    const vis = es[0].isIntersecting;
    if (vis && !running) { running = true; frame(); }
    running = vis;
  }, { threshold: 0.01 });
  io.observe(canvas);

  spawn();
  frame();

  return {
    set(m) { if (SKIES[m]) { mode = m; spawn(); if (m === 'gewitter') nextBolt = 25; } },
    get() { return mode; }
  };
}

root.World = { mount: mk };

})(window);
