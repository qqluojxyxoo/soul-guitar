/* session.js — 沉浸式"今日训练"引导流程（Codex R9 的 7 段结构）*/
(function () {
  'use strict';
  // —— 今日作业（连贯）——
  const keys = ['C', 'F', 'G', 'A', 'D', 'E♭', 'B♭'];
  const progs = [
    { p: 'I–IV', task: '在大三和弦转位间，让最高音连成一条平滑的线' },
    { p: 'I–vi–IV–V', task: '每个和弦都用最近的转位，最高音就近移动' },
    { p: '小调 vamp (i, Dorian)', task: '只用 3 个音 + 节奏变化，别跑音阶' },
    { p: 'gospel IV–iv–I', task: '最高音固定，听 IV→iv 内声部半音下行' },
    { p: 'I–vi–ii–V', task: '只弹根·3·7（shell），把 ii–V–I 走顺' }
  ];
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const KEY = pick(keys), PROG = pick(progs), BPM = 72 + Math.floor(Math.random() * 4) * 4; // 72/76/80/84

  // —— 7 段 ——（fraction 之和 = 1）
  const PHASES = [
    { f: .04, label: '第 1 步 · 到场', name: '定目标', inst: `今天只攻一件事：<b>${KEY} 调的 ${PROG.p}</b>。`, sub: '先在脑子里哼一遍它的走向。准备好了点"下一步"。', met: false },
    { f: .12, label: '第 2 步 · 校准', name: '把脉搏立起来', inst: `${BPM} BPM，右手只在第 2、4 拍出声，连续 8 小节不停。`, sub: '漏拨也不停手——右手保持八分摆动。', met: true },
    { f: .20, label: '第 3 步 · 补弱项', name: '练耳朵', inst: '去"听辨和弦"，连对 8 个再回来。', sub: '耳朵是把你和"只会背 lick 的人"拉开的关键。', met: false, link: 'tools.html#chordEar', linkText: '打开听辨和弦 →' },
    { f: .24, label: '第 4 步 · 单点突破', name: '只磕一个点', inst: PROG.task + '。', sub: `${KEY} 调，${BPM} BPM，慢到能弹对为止，再一点点加速。`, met: true },
    { f: .30, label: '第 5 步 · 套进音乐', name: '放进进行里', inst: `用刚练的东西走 ${PROG.p}，跟节拍器连续 16 小节。`, sub: '别停下来纠错；先把整段连起来。', met: true },
    { f: .08, label: '第 6 步 · 冷启动演奏', name: '录一条', inst: '录 30 秒：跟着拍子弹这段，<b>中途绝不停、不重来</b>。', sub: '错了就接着走——这才是真实演奏。', met: true },
    { f: .02, label: '第 7 步 · 收尾', name: '记一笔', inst: '说出来：今天进步了什么？明天从哪一步进？', sub: '回放刚才那条录音，对照"过关标准"听一遍。', met: false }
  ];

  let total = 25 * 60, idx = -1, left = 0, running = false, tk = null;
  const $ = id => document.getElementById(id);

  // —— 迷你 2&4 节拍器 ——
  let ac = null, metTimer = null, metCur = 0, metNext = 0, metOn = false;
  function beats() { return [...$('sesBeats').children]; }
  function drawBeats() { $('sesBeats').innerHTML = ''; for (let i = 0; i < 4; i++) { const d = document.createElement('div'); d.className = 'met-beat' + (i === 1 || i === 3 ? ' acc' : ''); d.textContent = i + 1; $('sesBeats').appendChild(d); } }
  function click(t, acc) { const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = acc ? 1760 : 1100; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(acc ? .5 : .3, t + .001); g.gain.exponentialRampToValueAtTime(.0001, t + .05); o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + .06); }
  function metSchedule() {
    const spb = 60 / BPM;
    while (metNext < ac.currentTime + 0.1) {
      if (metCur === 1 || metCur === 3) click(metNext, true);
      const bi = metCur, due = metNext;
      setTimeout(() => beats().forEach((b, i) => b.classList.toggle('on', i === bi)), Math.max(0, (due - ac.currentTime) * 1000));
      metCur = (metCur + 1) % 4; metNext += spb;
    }
    metTimer = setTimeout(metSchedule, 25);
  }
  function metStart() { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === 'suspended') ac.resume(); metOn = true; metCur = 0; metNext = ac.currentTime + .1; metSchedule(); }
  function metStop() { metOn = false; clearTimeout(metTimer); beats().forEach(b => b.classList.remove('on')); }
  function chime() { try { if (!ac) ac = new (window.AudioContext || window.webkitAudioContext)(); const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 990; g.gain.value = .25; o.connect(g); g.connect(ac.destination); o.start(); o.stop(ac.currentTime + .18); } catch (e) { } }

  function fmt(s) { return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
  function plan() { return PHASES.map(p => Math.max(20, Math.round(total * p.f))); }
  function drawDots() { $('dots').innerHTML = PHASES.map((_, i) => `<span class="dot7" data-i="${i}"></span>`).join(''); }
  function refreshDots() { [...$('dots').children].forEach((d, i) => { d.className = 'dot7' + (i < idx ? ' done' : i === idx ? ' on' : ''); }); }

  function enter(i) {
    idx = i; const segs = plan(); left = segs[i]; const p = PHASES[i];
    $('phaseLabel').textContent = p.label;
    $('phaseName').textContent = p.name;
    $('inst').innerHTML = p.inst;
    $('sub').innerHTML = p.sub || '';
    $('count').textContent = fmt(left);
    $('sesMet').style.display = p.met ? '' : 'none';
    metStop(); if (p.met) metStart();
    // 控制区
    let ctrls = `<button class="btn" id="nextBtn">${i === PHASES.length - 1 ? '完成训练' : '下一步 →'}</button><button class="chip" id="pauseBtn">暂停</button>`;
    if (p.link) ctrls = `<a class="btn ghost" href="${p.link}" target="_blank">${p.linkText}</a>` + ctrls;
    $('controls').innerHTML = ctrls;
    $('nextBtn').onclick = () => advance();
    $('pauseBtn').onclick = function () { running = !running; this.textContent = running ? '暂停' : '继续'; };
    refreshDots(); chime();
  }
  function advance() { if (idx >= PHASES.length - 1) return finish(); enter(idx + 1); }
  function finish() {
    running = false; clearInterval(tk); metStop();
    $('active').style.display = 'none'; $('doneScreen').style.display = '';
    [...$('dots').children].forEach(d => d.className = 'dot7 done');
    if (window.Progress) Progress.markToday(); // 完成整套训练才算"今天练过"
    const wk = window.Progress ? Progress.thisWeekDays() : 0;
    $('sumDays').textContent = `本周已训练 ${wk} 天。`;
  }
  function tick() { if (!running) return; left--; if (left <= 0) { advance(); return; } $('count').textContent = fmt(left); }

  function start() {
    running = true; tk = setInterval(tick, 1000); enter(0);
  }

  document.addEventListener('DOMContentLoaded', () => {
    drawBeats(); drawDots();
    document.querySelectorAll('[data-min]').forEach(b => b.addEventListener('click', () => {
      total = +b.dataset.min * 60; document.querySelectorAll('[data-min]').forEach(x => x.classList.toggle('on', x === b));
      $('count').textContent = fmt(total);
    }));
    $('startBtn').addEventListener('click', start);
  });
})();
