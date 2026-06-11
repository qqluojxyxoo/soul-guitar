/* trainers.js — 听辨和弦 / 听辨音程 / Voice-Leading 选最近转位（即时反馈 + 连击）*/
(function () {
  'use strict';
  const NOTES = ['C', '#C', 'D', '#D', 'E', 'F', '#F', 'G', '#G', 'A', '#A', 'B'];
  let ac = null;
  function ctx() { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); return ac; }
  function tone(midi, t, dur, gain) {
    const a = ctx(), o = a.createOscillator(), g = a.createGain();
    o.type = 'triangle'; o.frequency.value = 440 * Math.pow(2, (midi - 69) / 12);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain || 0.18, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  function playChord(midis, strum) {
    const t0 = ctx().currentTime + 0.03;
    midis.forEach((m, i) => tone(m, t0 + (strum ? i * 0.05 : 0), 1.6, 0.16));
  }
  function playMelodic(midis) {
    const t0 = ctx().currentTime + 0.03;
    midis.forEach((m, i) => tone(m, t0 + i * 0.55, 0.7, 0.2));
  }
  function playArp(midis) {
    const t0 = ctx().currentTime + 0.03;
    midis.forEach((m, i) => tone(m, t0 + i * 0.42, 0.55, 0.2));
  }
  function updateStreakChips() {
    if (!window.Progress) return;
    document.querySelectorAll('[data-streak]').forEach(e => e.textContent = Progress.streak());
  }
  // 连击只在"真练够一轮"后记一天（≥8 题），不奖励点开
  function mark(s) {
    if (s && !s.marked && s.score >= 8 && window.Progress) { s.marked = true; Progress.markToday(); }
    updateStreakChips();
  }
  const shuffle = a => a.map(x => [Math.random(), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
  const FB = (window.Fretboard && Fretboard.NOTES) || ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];

  /* ---------- 通用计分卡 ---------- */
  function scoreState() { return { score: 0, best: 0, run: 0, marked: false }; }
  // 给和弦随机化 voicing：随机转位 + 音区 + 偶尔省略五度（保留 3/7/9 决定音）
  function voiceChord(rootMidi, iv) {
    let notes = iv.map(i => rootMidi + i);
    if (notes.length >= 4 && Math.random() < 0.5) notes = notes.filter(n => ((n - rootMidi) % 12) !== 7);
    const inv = Math.floor(Math.random() * Math.min(3, notes.length));
    for (let k = 0; k < inv; k++) notes.push(notes.shift() + 12);
    const shift = (Math.floor(Math.random() * 3) - 1) * 12;
    return notes.map(n => n + shift).sort((a, b) => a - b);
  }
  function renderScore(el, s) {
    el.innerHTML = `<span>本轮连对 <b>${s.run}</b></span><span>最佳 <b>${s.best}</b></span><span>已答 <b>${s.score}</b></span>`;
  }

  /* ============ 1. 听辨和弦音色 ============ */
  function chordEar() {
    const root = document.getElementById('chordEar'); if (!root) return;
    const QUAL = [
      { id: 'maj7', name: 'Maj7 大七', iv: [0, 4, 7, 11], diag: '大三度 + 大七度（7 音离根音只差半音，亮而悬）' },
      { id: 'm7', name: 'm7 小七', iv: [0, 3, 7, 10], diag: '小三度 + 小七度（3 音偏暗、收着）' },
      { id: 'dom7', name: '7 属七', iv: [0, 4, 7, 10], diag: '大三度 + 小七度（一股布鲁斯味、想往前走）' },
      { id: 'dom9', name: '9 属九', iv: [0, 4, 7, 10, 14], diag: '属七再加个 9 度（更饱满、funk）' },
      { id: 'm9', name: 'm9 小九', iv: [0, 3, 7, 10, 14], diag: '小七再加个 9 度（柔、neo-soul）' }
    ];
    const opts = root.querySelector('.q-opts'), fb = root.querySelector('.q-fb'), sc = root.querySelector('.q-score'), byType = root.querySelector('.q-bytype');
    const s = scoreState(); let cur = null, answered = false, stage = 0, started = false;
    const tally = {};
    function active() { return stage === 0 ? QUAL.slice(0, 2) : QUAL; }
    function buildOpts() { opts.innerHTML = ''; active().forEach(q => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = q.name; b.dataset.id = q.id; opts.appendChild(b); }); }
    function renderTally() {
      const a = active().filter(q => tally[q.id]);
      byType.textContent = a.length ? '各类型：' + a.map(q => `${q.name.split(' ')[0]} ${tally[q.id].c}/${tally[q.id].n}`).join(' · ') : '';
    }
    function next() {
      answered = false; fb.textContent = ''; fb.className = 'q-fb';
      opts.querySelectorAll('.chip').forEach(c => c.className = 'chip');
      const pool = active(), q = pool[Math.floor(Math.random() * pool.length)];
      const rootMidi = 50 + Math.floor(Math.random() * 8);
      cur = { q, midis: voiceChord(rootMidi, q.iv) }; // 随机转位/音区/省略五度
      playChord(cur.midis, true);
    }
    opts.addEventListener('click', e => {
      const b = e.target.closest('.chip'); if (!b || answered) return;
      answered = true; const right = b.dataset.id === cur.q.id;
      s.score++; if (right) { s.run++; s.best = Math.max(s.best, s.run); } else s.run = 0;
      const t = tally[cur.q.id] || (tally[cur.q.id] = { n: 0, c: 0 }); t.n++; if (right) t.c++;
      opts.querySelectorAll('.chip').forEach(c => { if (c.dataset.id === cur.q.id) c.classList.add('ok'); });
      if (!right) b.classList.add('no');
      fb.textContent = right ? '✓ 对！就是 ' + cur.q.name : '✗ 是 ' + cur.q.name + '：' + cur.q.diag;
      fb.className = 'q-fb ' + (right ? 'good' : 'bad');
      renderScore(sc, s); mark(s); renderTally();
      if (!right) setTimeout(() => playArp(cur.midis), 350); // 答错：拆成单音再听一遍
      setTimeout(next, right ? 900 : 2600);
    });
    root.querySelectorAll('.q-stage').forEach(btn => btn.addEventListener('click', () => {
      stage = +btn.dataset.stage; root.querySelectorAll('.q-stage').forEach(x => x.classList.toggle('on', x === btn));
      buildOpts(); renderTally(); if (started) next();
    }));
    root.querySelector('.q-replay').addEventListener('click', () => cur && playChord(cur.midis, true));
    root.querySelector('.q-arp').addEventListener('click', () => cur && playArp(cur.midis));
    root.querySelector('.q-start').addEventListener('click', function () { this.style.display = 'none'; root.querySelector('.q-body').style.display = ''; started = true; buildOpts(); next(); });
    buildOpts(); renderScore(sc, s);
  }

  /* ============ 2. 听辨音程 ============ */
  function intervalEar() {
    const root = document.getElementById('intervalEar'); if (!root) return;
    const IV = [
      { n: 3, name: '小三度 m3' }, { n: 4, name: '大三度 M3' }, { n: 5, name: '纯四度 P4' },
      { n: 7, name: '纯五度 P5' }, { n: 9, name: '大六度 M6' }, { n: 10, name: '小七度 m7' }
    ];
    const opts = root.querySelector('.q-opts'), fb = root.querySelector('.q-fb'), sc = root.querySelector('.q-score');
    const s = scoreState(); let cur = null, answered = false;
    IV.forEach(q => { const b = document.createElement('button'); b.className = 'chip'; b.textContent = q.name; b.dataset.n = q.n; opts.appendChild(b); });
    function next() {
      answered = false; fb.textContent = ''; fb.className = 'q-fb';
      opts.querySelectorAll('.chip').forEach(c => c.className = 'chip');
      const q = IV[Math.floor(Math.random() * IV.length)];
      const r = 52 + Math.floor(Math.random() * 8);
      cur = { q, midis: [r, r + q.n] };
      playMelodic(cur.midis);
    }
    opts.addEventListener('click', e => {
      const b = e.target.closest('.chip'); if (!b || answered) return;
      answered = true; const right = +b.dataset.n === cur.q.n;
      s.score++; if (right) { s.run++; s.best = Math.max(s.best, s.run); } else s.run = 0;
      opts.querySelectorAll('.chip').forEach(c => { if (+c.dataset.n === cur.q.n) c.classList.add('ok'); });
      if (!right) b.classList.add('no');
      fb.textContent = right ? '✓ 对！' + cur.q.name : '✗ 是 ' + cur.q.name + '。哼出来再听一遍';
      fb.className = 'q-fb ' + (right ? 'good' : 'bad');
      renderScore(sc, s); mark(s);
      setTimeout(next, right ? 800 : 1500);
    });
    root.querySelector('.q-replay').addEventListener('click', () => cur && playMelodic(cur.midis));
    root.querySelector('.q-start').addEventListener('click', function () { this.style.display = 'none'; root.querySelector('.q-body').style.display = ''; next(); });
    renderScore(sc, s);
  }

  /* ============ 3. Voice-Leading 选最近转位 ============ */
  const OPEN_MIDI = [40, 45, 50, 55, 59, 64], OPEN_PC = [4, 9, 2, 7, 11, 4];
  const SET = [3, 4, 5]; // 弦组 1-2-3
  function closed(rootPc, tones, inv) {
    const orderPc = [0, 1, 2].map(k => (rootPc + tones[(inv + k) % 3]) % 12);
    let best = null;
    for (let oc = 0; oc <= 1; oc++) {
      let bf = ((orderPc[0] - OPEN_PC[SET[0]]) % 12 + 12) % 12 + oc * 12;
      const fr = [bf]; let prev = OPEN_MIDI[SET[0]] + bf;
      for (let k = 1; k < 3; k++) { const si = SET[k]; let f = 0; while (!(OPEN_MIDI[si] + f > prev && (OPEN_MIDI[si] + f) % 12 === orderPc[k])) f++; fr.push(f); prev = OPEN_MIDI[si] + f; }
      const span = Math.max(...fr) - Math.min(...fr);
      if (!best || span < best.span) best = { fr, span };
    }
    const full = [null, null, null, null, null, null];
    SET.forEach((si, k) => full[si] = best.fr[k]);
    return full;
  }
  function pitches(full) { return SET.map(si => OPEN_MIDI[si] + full[si]); }
  function voiceLeading() {
    const root = document.getElementById('voiceLeading'); if (!root) return;
    const aBox = root.querySelector('.vl-a'), opts = root.querySelector('.vl-opts'), fb = root.querySelector('.vl-fb'), sc = root.querySelector('.q-score'), prompt = root.querySelector('.vl-prompt');
    const s = scoreState(); let answered = false, cand = [], aP = [], bestCand = null;
    const TRI = [[0, 4, 7], [0, 3, 7]]; // maj / min
    const NAMES = ['大', '小'];
    function next() {
      answered = false; fb.textContent = ''; fb.className = 'vl-fb'; opts.innerHTML = '';
      const rootA = Math.floor(Math.random() * 12), qa = Math.floor(Math.random() * 2);
      const invA = Math.floor(Math.random() * 3);
      const aFull = closed(rootA, TRI[qa], invA);
      // 下一个和弦：四/五度或上/下二度的邻近和弦
      const step = [5, 7, 2, -2, 9][Math.floor(Math.random() * 5)];
      const rootB = (rootA + step + 12) % 12, qb = Math.floor(Math.random() * 2);
      aBox.innerHTML = ''; aBox.appendChild(Fretboard.render({ frets: aFull, root: FB[rootA], showNotes: true, title: `当前：${zh(rootA)}${NAMES[qa]}三`, caption: '弦组 1-2-3' }));
      prompt.innerHTML = `下一个和弦是 <b>${zh(rootB)}${NAMES[qb]}三和弦</b>。哪个转位<b>总移动量最小</b>（最省力的连接）？`;
      aP = pitches(aFull);
      cand = [0, 1, 2].map(inv => { const f = closed(rootB, TRI[qb], inv); const move = pitches(f).reduce((sum, p, i) => sum + Math.abs(p - aP[i]), 0); return { full: f, inv, move }; });
      const minMove = Math.min(...cand.map(c => c.move));
      bestCand = cand.find(c => c.move === minMove);
      const order = shuffle([0, 1, 2]);
      order.forEach(i => {
        const c = cand[i]; const fig = Fretboard.render({ frets: c.full, root: FB[rootB], showNotes: true, title: ['根位', '一转', '二转'][c.inv], caption: '点它' });
        fig.style.cursor = 'pointer'; fig.dataset.move = c.move; fig.dataset.min = minMove;
        fig.addEventListener('click', () => pick(c, minMove, fig));
        opts.appendChild(fig);
      });
    }
    function pick(c, minMove, fig) {
      if (answered) return; answered = true;
      const right = c.move === minMove;
      s.score++; if (right) { s.run++; s.best = Math.max(s.best, s.run); } else s.run = 0;
      opts.querySelectorAll('figure').forEach(f => { if (+f.dataset.move === minMove) f.style.outline = '3px solid var(--green)'; f.style.borderRadius = '12px'; });
      if (!right) fig.style.outline = '3px solid var(--red)';
      // 每个声部移动了几个半音（低/中/高声部）—— 用一个最小移动方案展示
      const lbl = ['低', '中', '高'];
      const ref = right ? c : bestCand; // 答对时就展示你选的（它本身是最小方案之一）
      const moveStr = pitches(ref.full).map((p, i) => { const d = p - aP[i]; return `${lbl[i]}声部 ${d === 0 ? '不动' : (d > 0 ? '+' : '') + d}`; }).join(' · ');
      fb.innerHTML = (right
        ? `✓ 对！这是最小移动方案之一：${moveStr}（共 ${minMove} 个半音）`
        : `✗ 你选的共动 ${c.move} 个半音；最小只 ${minMove} 个 →&nbsp;${moveStr}`)
        + `<br><span style="font-weight:400;color:var(--ink-4);font-size:12.5px">这是打基础的练习——总移动量最小，不一定是唯一最合适的编配。</span>`;
      fb.className = 'vl-fb ' + (right ? 'good' : 'bad');
      renderScore(sc, s); mark(s);
      // 对比回放：当前→你选的；答错再来一遍 当前→最小方案
      try {
        playChord(aP); setTimeout(() => playChord(pitches(c.full)), 950);
        if (!right) { setTimeout(() => playChord(aP), 2300); setTimeout(() => playChord(pitches(bestCand.full)), 3250); }
      } catch (e) { }
      setTimeout(next, right ? 2600 : 4400);
    }
    function zh(pc) { return ['C', '#C', 'D', '#D', 'E', 'F', '#F', 'G', '#G', 'A', '#A', 'B'][pc]; }
    root.querySelector('.q-start').addEventListener('click', function () { this.style.display = 'none'; root.querySelector('.vl-body').style.display = ''; next(); });
    renderScore(sc, s);
  }

  document.addEventListener('DOMContentLoaded', () => { chordEar(); intervalEar(); voiceLeading(); updateStreakChips(); });
})();
