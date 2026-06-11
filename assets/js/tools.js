/* tools.js — 节拍器 / 三和弦浏览器 / 今日练习 / 分段计时器 */
(function () {
  'use strict';
  const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const NOTES_ZH = ['C', '#C', 'D', '#D', 'E', 'F', '#F', 'G', '#G', 'A', '#A', 'B'];

  /* ============ 1. 节拍器（Web Audio，前瞻调度）============ */
  function initMetronome() {
    const root = document.getElementById('metronome'); if (!root) return;
    let ac = null, playing = false, bpm = 84, beats = 4, sub = 1;
    let accentMode = '24'; // 'all' | '24' | 'one'
    let cur = 0, nextTime = 0, timer = null, countIn = false, countLeft = 0;
    const bpmEl = root.querySelector('#bpmVal');
    const beatsWrap = root.querySelector('#beatRow');
    const slider = root.querySelector('#bpmSlider');

    function drawBeats() {
      beatsWrap.innerHTML = '';
      for (let i = 0; i < beats; i++) {
        const d = document.createElement('div'); d.className = 'met-beat';
        if ((accentMode === '24' && (i === 1 || i === 3)) || (accentMode === 'one' && i === 0) || accentMode === 'all') d.classList.add('acc');
        d.textContent = i + 1; beatsWrap.appendChild(d);
      }
    }
    function isAccent(i) { return accentMode === 'all' || (accentMode === '24' && (i === 1 || i === 3)) || (accentMode === 'one' && i === 0); }
    function click(time, accent, ghost) {
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = ghost ? 1500 : (accent ? 1760 : 1100);
      g.gain.setValueAtTime(0.0001, time);
      g.gain.exponentialRampToValueAtTime(ghost ? 0.18 : (accent ? 0.6 : 0.4), time + 0.001);
      g.gain.exponentialRampToValueAtTime(0.0001, time + 0.05);
      o.connect(g); g.connect(ac.destination); o.start(time); o.stop(time + 0.06);
    }
    function schedule() {
      const spb = 60 / bpm;
      while (nextTime < ac.currentTime + 0.1) {
        const beatIdx = cur, dueAt = nextTime;
        if (countLeft > 0) {
          // 预备拍：每拍都响（最后一拍前给你"进来"的方向感），不计细分
          click(nextTime, cur === 0, false);
        } else if (accentMode === '24') {
          // 2&4 模式：只在 2、4 拍发声（soul 练法），1、3 静默
          if (cur === 1 || cur === 3) click(nextTime, true, false);
        } else {
          click(nextTime, isAccent(cur), false);
          if (sub > 1) for (let s = 1; s < sub; s++) click(nextTime + spb * s / sub, false, true);
        }
        const counting = countLeft > 0;
        setTimeout(() => {
          beatsWrap.querySelectorAll('.met-beat').forEach((b, i) => {
            b.classList.toggle('on', i === beatIdx);
            b.classList.toggle('countin', counting && i === beatIdx);
          });
        }, Math.max(0, (dueAt - ac.currentTime) * 1000));
        cur = (cur + 1) % beats;
        if (countLeft > 0) { countLeft--; if (countLeft === 0) cur = 0; }
        nextTime += spb;
      }
      timer = setTimeout(schedule, 25);
    }
    function start() {
      if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      playing = true; cur = 0; countLeft = beats; // 一小节预备拍
      nextTime = ac.currentTime + 0.1; schedule();
      root.querySelector('#metToggle').textContent = '⏸ 停止';
    }
    function stop() {
      playing = false; clearTimeout(timer);
      beatsWrap.querySelectorAll('.met-beat').forEach(b => b.classList.remove('on'));
      root.querySelector('#metToggle').textContent = '开始';
    }
    function setBpm(v) { bpm = Math.max(40, Math.min(220, v)); bpmEl.textContent = bpm; slider.value = bpm; }

    drawBeats(); setBpm(bpm);
    root.querySelector('#metToggle').addEventListener('click', () => playing ? stop() : start());
    slider.addEventListener('input', () => setBpm(+slider.value));
    root.querySelectorAll('[data-bpm]').forEach(b => b.addEventListener('click', () => setBpm(bpm + (+b.dataset.bpm))));
    root.querySelectorAll('[data-accent]').forEach(b => b.addEventListener('click', () => {
      accentMode = b.dataset.accent;
      root.querySelectorAll('[data-accent]').forEach(x => x.classList.toggle('on', x === b));
      if (accentMode === '24' && beats !== 4) { // 2&4 只在 4/4 成立
        beats = 4; cur = 0;
        root.querySelectorAll('[data-beats]').forEach(x => x.classList.toggle('on', +x.dataset.beats === 4));
      }
      drawBeats();
    }));
    root.querySelectorAll('[data-sub]').forEach(b => b.addEventListener('click', () => {
      sub = +b.dataset.sub;
      root.querySelectorAll('[data-sub]').forEach(x => x.classList.toggle('on', x === b));
    }));
    root.querySelectorAll('[data-beats]').forEach(b => b.addEventListener('click', () => {
      beats = +b.dataset.beats; cur = 0;
      root.querySelectorAll('[data-beats]').forEach(x => x.classList.toggle('on', x === b));
      if (beats !== 4 && accentMode === '24') { // 非 4/4 时 2&4 不成立，切回"重音在 1"
        accentMode = 'one';
        root.querySelectorAll('[data-accent]').forEach(x => x.classList.toggle('on', x.dataset.accent === 'one'));
      }
      drawBeats();
    }));
    // tap tempo
    let taps = [];
    root.querySelector('#tapBtn').addEventListener('click', () => {
      const now = performance.now(); taps.push(now); taps = taps.filter(t => now - t < 2500);
      if (taps.length >= 2) {
        const gaps = []; for (let i = 1; i < taps.length; i++) gaps.push(taps[i] - taps[i - 1]);
        const avg = gaps.reduce((a, b) => a + b, 0) / gaps.length;
        setBpm(Math.round(60000 / avg));
      }
    });
  }

  /* ============ 2. 三和弦浏览器（闭合排列，always correct）============ */
  const OPEN_MIDI = [40, 45, 50, 55, 59, 64], OPEN_PC = [4, 9, 2, 7, 11, 4];
  const STRING_SETS = { '1-2-3': [3, 4, 5], '2-3-4': [2, 3, 4], '3-4-5': [1, 2, 3] };
  function closedVoicing(rootPc, tones, sidx, inv) {
    // tones: 相对根的半音 [0,4,7] 或 [0,3,7]；取最紧凑的八度起点
    const orderPc = [0, 1, 2].map(k => (rootPc + tones[(inv + k) % 3]) % 12);
    let best = null;
    for (let octStart = 0; octStart <= 1; octStart++) {
      let bf = ((orderPc[0] - OPEN_PC[sidx[0]]) % 12 + 12) % 12 + octStart * 12;
      const frets = [bf]; let prev = OPEN_MIDI[sidx[0]] + bf;
      for (let k = 1; k < 3; k++) {
        const si = sidx[k]; let f = 0;
        while (!(OPEN_MIDI[si] + f > prev && (OPEN_MIDI[si] + f) % 12 === orderPc[k])) f++;
        frets.push(f); prev = OPEN_MIDI[si] + f;
      }
      const span = Math.max(...frets) - Math.min(...frets);
      if (!best || span < best.span || (span === best.span && Math.min(...frets) < Math.min(...best.frets)))
        best = { frets, span };
    }
    const full = [null, null, null, null, null, null];
    sidx.forEach((si, k) => full[si] = best.frets[k]);
    return full;
  }
  function initExplorer() {
    const root = document.getElementById('explorer'); if (!root) return;
    const rootSel = root.querySelector('#exRoot'), out = root.querySelector('#exOut');
    NOTES.forEach((n, i) => { const o = document.createElement('option'); o.value = i; o.textContent = NOTES_ZH[i]; rootSel.appendChild(o); });
    rootSel.value = 0;
    let qual = 'maj', set = '1-2-3';
    function render() {
      const rootPc = +rootSel.value, tones = qual === 'maj' ? [0, 4, 7] : [0, 3, 7];
      const sidx = STRING_SETS[set];
      out.innerHTML = '';
      ['根位', '一转', '二转'].forEach((nm, inv) => {
        const full = closedVoicing(rootPc, tones, sidx, inv);
        const spec = { frets: full, root: NOTES[rootPc], showNotes: true, markTop: true, title: `${NOTES_ZH[rootPc]}${qual === 'maj' ? '大三' : '小三'} · ${nm}`, caption: `弦组 ${set}` };
        out.appendChild(Fretboard.render(spec));
      });
    }
    rootSel.addEventListener('change', render);
    root.querySelectorAll('[data-qual]').forEach(b => b.addEventListener('click', () => { qual = b.dataset.qual; root.querySelectorAll('[data-qual]').forEach(x => x.classList.toggle('on', x === b)); render(); }));
    root.querySelectorAll('[data-set]').forEach(b => b.addEventListener('click', () => { set = b.dataset.set; root.querySelectorAll('[data-set]').forEach(x => x.classList.toggle('on', x === b)); render(); }));
    render();
  }

  /* ============ 3. 今日练习（不只给调，给作业）============ */
  function initDaily(elId) {
    const el = document.getElementById(elId); if (!el) return;
    const keys = ['C', 'F#', 'E♭', 'A', 'D♭', 'G', 'B♭', 'E', 'A♭', 'D'];
    const sets = ['1-2-3', '2-3-4', '3-4-5'];
    const tempos = [66, 72, 76, 80, 84, 90];
    const moves = ['顶音走 3–4–5–3', '顶音尽量保持不动（共同音）', '顶音逐步下行', '低音下行 + 顶音上行'];
    // 进行与"它适合练什么"成对出现，避免自相矛盾
    const tasks = [
      'I–IV：在大三和弦转位间，让顶音连成一条平滑的线',
      'I–vi–IV–V：每个和弦都用最近的转位，顶音就近移动',
      'vi–IV–I–V：先弹大/小三和弦，再给 I 和 IV 各加一个装饰',
      '小调 vamp（i–IV，Dorian）：只用 3 个音 + 节奏变化',
      'gospel IV–iv–I：顶音固定，听 IV→iv 内声部半音下行',
      'I–vi–ii–V：用 shell（根·3·7）走一圈，体会 ii–V–I'
    ];
    function roll() {
      const pick = a => a[Math.floor(Math.random() * a.length)];
      const node = el.querySelector('.assign'), hint = el.querySelector('.hint');
      node.innerHTML = `${pick(keys)} 调 · 弦组 ${pick(sets)} · ${pick(tempos)} BPM`;
      hint.textContent = `${pick(tasks)}；${pick(moves)}。节拍器只放 2、4 拍，录 30 秒回放对照。`;
    }
    const btn = el.querySelector('#rollBtn'); if (btn) btn.addEventListener('click', roll);
    roll();
  }

  /* ============ 4. 分段练习计时器（慢练→连贯→groove→录音）============ */
  function initTimer() {
    const root = document.getElementById('practiceTimer'); if (!root) return;
    const PHASES = [
      { t: '① 慢练', d: '放慢到能完美演奏的速度，盯准确度', f: 0.3 },
      { t: '② 连贯', d: '提速到能连续不停、不卡', f: 0.3 },
      { t: '③ Groove', d: '跟鼓贝/节拍器，找 pocket', f: 0.25 },
      { t: '④ 录音回放', d: '录一条，隔会儿对照过关标准听', f: 0.15 }
    ];
    let total = 20 * 60, left = 0, idx = 0, running = false, tk = null;
    const big = root.querySelector('#timerBig'), tag = root.querySelector('#phaseTag');
    function fmt(s) { const m = Math.floor(s / 60), x = s % 60; return m + ':' + String(x).padStart(2, '0'); }
    function plan() { return PHASES.map(p => Math.round(total * p.f)); }
    function reset() {
      running = false; clearInterval(tk); idx = 0;
      const segs = plan(); left = segs[0];
      tag.innerHTML = `${PHASES[0].t} — ${PHASES[0].d}`; big.textContent = fmt(left);
      root.querySelector('#timerToggle').textContent = '开始';
    }
    function tick() {
      left--;
      if (left <= 0) {
        idx++;
        if (idx >= PHASES.length) { reset(); beep(); return; }
        const segs = plan(); left = segs[idx]; beep();
        tag.innerHTML = `${PHASES[idx].t} — ${PHASES[idx].d}`;
      }
      big.textContent = fmt(left);
    }
    let actx = null;
    function beep() { try { if (!actx) actx = new (window.AudioContext || window.webkitAudioContext)(); const o = actx.createOscillator(), g = actx.createGain(); o.frequency.value = 880; g.gain.value = .25; o.connect(g); g.connect(actx.destination); o.start(); o.stop(actx.currentTime + .15); } catch (e) { } }
    root.querySelectorAll('[data-min]').forEach(b => b.addEventListener('click', () => {
      total = +b.dataset.min * 60; root.querySelectorAll('[data-min]').forEach(x => x.classList.toggle('on', x === b)); reset();
    }));
    root.querySelector('#timerToggle').addEventListener('click', () => {
      running = !running;
      root.querySelector('#timerToggle').textContent = running ? '⏸ 暂停' : '继续';
      if (running) tk = setInterval(tick, 1000); else clearInterval(tk);
    });
    root.querySelector('#timerReset').addEventListener('click', reset);
    reset();
  }

  document.addEventListener('DOMContentLoaded', () => {
    initMetronome(); initExplorer(); initDaily('dailyTool'); initTimer();
  });
})();
