/* ============================================================
   fretboard.js — SVG 和弦/指板图引擎
   - 音名由品位 + 标准调弦自动算出（不手写，杜绝标错）
   - 标准调弦 (6→1 弦)：E2 A2 D3 G3 B3 E4
   - spec.frets: 长度 6 的数组，顺序 = 低 E(6弦) → 高 E(1弦)
       null / "x" = 闷弦/不弹；0 = 空弦；正整数 = 品位（绝对品）
   - 可选：base(起始品，默认自动)、root(用音名高亮根音，如 "C")、
           showNotes(显示音名)、showDegrees(相对 root 显示度数)、title、caption、markTop(给最高音加圈)
   ============================================================ */
(function (global) {
  'use strict';
  const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  // 各弦空弦音的 pitch class（6→1 弦）：E A D G B E
  const OPEN_PC = [4, 9, 2, 7, 11, 4];
  // 用于度数显示的标签（半音 → 度数名）
  const DEGREE = { 0: 'R', 1: '♭9', 2: '9', 3: '♭3', 4: '3', 5: '11', 6: '♭5', 7: '5', 8: '♭13', 9: '13', 10: '♭7', 11: '7' };

  function pcOf(stringIdx, fret) { return (OPEN_PC[stringIdx] + fret) % 12; }
  function noteName(stringIdx, fret) { return NOTES[pcOf(stringIdx, fret)]; }

  // 计算一个 spec 实际发声的音（用于校验/标注）
  function notesOf(frets) {
    const out = [];
    frets.forEach((f, i) => {
      if (f === null || f === 'x') return;
      out.push({ stringIdx: i, fret: f, pc: pcOf(i, f), name: noteName(i, f) });
    });
    return out;
  }

  function render(spec) {
    const frets = spec.frets;
    const fretted = frets.filter(f => typeof f === 'number' && f > 0);
    const minF = fretted.length ? Math.min(...fretted) : 1;
    const maxF = fretted.length ? Math.max(...fretted) : 1;
    // 起始品：若有 base 用 base；否则若最高品<=4 从第1品开始，否则从 minF 开始
    let base = spec.base != null ? spec.base : (maxF <= 4 ? 1 : minF);
    const FRET_COUNT = Math.max(4, maxF - base + 1);
    const rootPc = spec.root != null ? NOTES.indexOf(spec.root) : null;

    // 找最高音（最高音高）用于 markTop
    let topStr = -1, topPitch = -1;
    frets.forEach((f, i) => {
      if (f === null || f === 'x') return;
      // 近似音高 = 弦的基准 + 品（用于比较"哪个更高"）
      const base12 = [40, 45, 50, 55, 59, 64][i]; // MIDI of open strings
      const pitch = base12 + f;
      if (pitch > topPitch) { topPitch = pitch; topStr = i; }
    });

    const W = 188, H = 232;
    const padX = 26, padTop = 40, padBot = 30;
    const gridW = W - padX * 2;
    const gridH = H - padTop - padBot;
    const colGap = gridW / 5;      // 6 弦 = 5 间隔
    const rowGap = gridH / FRET_COUNT;
    const X = i => padX + i * colGap;            // i: 0(低E)..5(高E)
    const Y = r => padTop + r * rowGap;          // r: 0..FRET_COUNT

    const svg = [];
    svg.push(`<svg viewBox="0 0 ${W} ${H}" class="fb-svg" role="img" aria-label="${spec.title || '和弦图'}">`);

    // 标题
    if (spec.title) svg.push(`<text x="${W / 2}" y="18" class="fb-title" text-anchor="middle">${esc(spec.title)}</text>`);

    // 起始品标注（非从第1品）
    if (base > 1) svg.push(`<text x="${padX - 12}" y="${Y(0.62)}" class="fb-base" text-anchor="end">${base}fr</text>`);

    // 品丝（横线）
    for (let r = 0; r <= FRET_COUNT; r++) {
      const isNut = (base === 1 && r === 0);
      svg.push(`<line x1="${X(0)}" y1="${Y(r)}" x2="${X(5)}" y2="${Y(r)}" class="fb-fret${isNut ? ' fb-nut' : ''}"/>`);
    }
    // 弦（竖线）
    for (let i = 0; i < 6; i++) {
      svg.push(`<line x1="${X(i)}" y1="${Y(0)}" x2="${X(i)}" y2="${Y(FRET_COUNT)}" class="fb-string"/>`);
    }

    // 顶部 open/mute 标记
    for (let i = 0; i < 6; i++) {
      const f = frets[i];
      const cx = X(i), cy = padTop - 13;
      if (f === null || f === 'x') {
        svg.push(`<text x="${cx}" y="${cy + 4}" class="fb-mark fb-mute" text-anchor="middle">✕</text>`);
      } else if (f === 0) {
        if (spec.markTop && i === topStr) svg.push(`<circle cx="${cx}" cy="${cy}" r="10" class="fb-topring"/>`);
        svg.push(`<circle cx="${cx}" cy="${cy}" r="5.5" class="fb-open${rootPc != null && pcOf(i, 0) === rootPc ? ' fb-open-root' : ''}"/>`);
      }
    }

    // 指位圆点
    for (let i = 0; i < 6; i++) {
      const f = frets[i];
      if (typeof f !== 'number' || f === 0) continue;
      const r = f - base + 0.5;
      const cx = X(i), cy = Y(r);
      const isRoot = rootPc != null && pcOf(i, f) === rootPc;
      const isTop = spec.markTop && i === topStr;
      if (isTop) svg.push(`<circle cx="${cx}" cy="${cy}" r="12.5" class="fb-topring"/>`);
      svg.push(`<circle cx="${cx}" cy="${cy}" r="9.5" class="fb-dot${isRoot ? ' fb-dot-root' : ''}"/>`);
      let label = '';
      if (spec.showDegrees && rootPc != null) label = DEGREE[(pcOf(i, f) - rootPc + 12) % 12];
      else if (spec.showNotes) label = noteName(i, f);
      else if (isRoot) label = 'R';
      if (label) svg.push(`<text x="${cx}" y="${cy + 3.4}" class="fb-lab" text-anchor="middle">${esc(label)}</text>`);
    }

    svg.push(`</svg>`);

    const wrap = document.createElement('figure');
    wrap.className = 'fb-fig';
    wrap.innerHTML = svg.join('');
    if (spec.caption) {
      const cap = document.createElement('figcaption');
      cap.className = 'fb-cap';
      cap.innerHTML = spec.caption;
      wrap.appendChild(cap);
    }
    return wrap;
  }

  function esc(s) { return String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c])); }

  // 把页面里所有 [data-fretboard] 容器按其 JSON spec 渲染
  function mountAll(root) {
    (root || document).querySelectorAll('[data-fretboard]').forEach(el => {
      if (el.dataset.fbMounted) return;
      try {
        const spec = JSON.parse(el.getAttribute('data-fretboard'));
        const specs = Array.isArray(spec) ? spec : [spec];
        specs.forEach(s => el.appendChild(render(s)));
        el.dataset.fbMounted = '1';
      } catch (e) { el.innerHTML = '<span class="fb-err">图表数据错误</span>'; }
    });
  }

  global.Fretboard = { render, notesOf, noteName, mountAll, NOTES };
})(window);
