/* learn.js — 章节阅读器（单章视图 · 8 步节奏 · 渐进展开 · 和弦图 · 内嵌视频 · 过关式进度）*/
(function () {
  'use strict';
  const PROG_KEY = 'sg-progress-v1';
  const flat = [];               // 扁平章节列表
  const partOf = {};             // id -> part 信息
  BOOK.forEach(p => p.chapters.forEach(c => { flat.push(c); partOf[c.id] = p; }));

  function getDone() { try { return new Set(JSON.parse(localStorage.getItem(PROG_KEY) || '[]')); } catch (e) { return new Set(); } }
  function setDone(s) { localStorage.setItem(PROG_KEY, JSON.stringify([...s])); }

  const esc = s => String(s).replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  /* ---------- 侧栏 ---------- */
  function buildSidebar() {
    const toc = document.getElementById('toc');
    toc.innerHTML = '';
    BOOK.forEach(p => {
      const h = document.createElement('div'); h.className = 'toc-part'; h.textContent = p.pno; toc.appendChild(h);
      p.chapters.forEach(c => {
        const a = document.createElement('a'); a.className = 'toc-link'; a.href = '#' + c.id; a.dataset.ch = c.id;
        a.innerHTML = `<span class="cn">${c.n}</span><span>${esc(c.title)}</span>`;
        toc.appendChild(a);
      });
    });
  }

  function refreshSidebar(curId) {
    const done = getDone();
    document.querySelectorAll('.toc-link').forEach(a => {
      a.classList.toggle('done', done.has(a.dataset.ch));
      a.classList.toggle('active', a.dataset.ch === curId);
    });
    const pct = Math.round(done.size / flat.length * 100);
    const bar = document.getElementById('progBar'); if (bar) bar.style.width = pct + '%';
    const txt = document.getElementById('progTxt'); if (txt) txt.textContent = `已完成 ${done.size} / ${flat.length} 章`;
  }

  /* ---------- 视频卡（点开内嵌）---------- */
  function videoCard(v) {
    return `<div class="vcard" data-vid="${v.id}">
      <div class="vthumb"><img loading="lazy" src="https://i.ytimg.com/vi/${v.id}/hqdefault.jpg" alt=""><div class="vplay"><span></span></div></div>
      <div class="vmeta"><div class="vt">${esc(v.t)}</div><div class="vd">${esc(v.d)}</div><div class="vf">点开在本页看 · YouTube 免费</div></div></div>`;
  }

  /* ---------- 渲染单章 ---------- */
  function renderChapter(c) {
    const p = partOf[c.id];
    const idx = flat.indexOf(c);
    const prev = flat[idx - 1], next = flat[idx + 1];
    const done = getDone().has(c.id);
    const main = document.getElementById('chapterView');

    const ex = c.ex || [];
    const playTask = ex[0] || '';
    const applyTask = ex[1] || ex[0] || '';

    let html = '';
    html += `<div class="part-hd"><div class="pno">${p.pno}</div></div>`;
    html += `<div class="ch-top"><div class="ch-no${done ? ' done' : ''}">${c.n}</div><div class="ch-h1">${esc(c.title)}</div></div>`;
    html += `<div class="ch-meta"><span>第 ${c.n} / ${flat.length} 章</span><span>${esc(p.part.replace(/^Part [IVX]+ · /, ''))}</span></div>`;

    // 目标
    html += `<div class="step-blk outcome"><div class="lbl"><span class="n">◎</span>本章目标</div><p>${c.obj}</p></div>`;

    // ① 先听
    if (c.listen && c.listen.length) {
      html += `<div class="step-blk listen-blk"><div class="lbl"><span class="n">1</span>先听 <span class="tag">建立耳朵印象，再动手</span></div><ul style="list-style:none;display:grid;gap:7px">` +
        c.listen.map(x => `<li style="font-size:15px;color:var(--ink-2);padding-left:20px;position:relative"><span style="position:absolute;left:0;color:var(--orange)"></span>${x}</li>`).join('') +
        `</ul>`;
      if (c.videos && c.videos.length) {
        html += `<div style="margin-top:14px;max-width:300px"><div style="font-size:12.5px;color:var(--ink-4);margin-bottom:8px">没有原曲在手？点开本章第一条视频，先听个印象：</div>` + videoCard(c.videos[0]) + `</div>`;
      }
      html += `</div>`;
    }

    // ② 上手弹（先弹后读）+ 和弦图
    if (playTask || c.shapes) {
      html += `<div class="step-blk do-blk"><div class="lbl"><span class="n">2</span>上手弹 <span class="tag">先按图弹起来，再往下读"为什么"</span></div>`;
      if (c.shapes && c.shapes.length) {
        html += `<div class="fb-legend"><i><span class="sw root"></span>根音</i><i><span class="sw note"></span>其他和弦音</i><i><span class="sw top"></span>最高音(旋律音)</i><i>✕ 不弹 · ○ 空弦 · 圈内字母=音名</i></div>`;
        html += `<div class="shapes" data-shapes='${esc(JSON.stringify(c.shapes))}'></div>`;
      }
      if (playTask) html += `<ol><li>${playTask}</li></ol>`;
      html += `</div>`;
    }

    // ③ 学：原理（动手之后再读）
    html += `<div class="step-blk"><div class="lbl"><span class="n">3</span>原理 <span class="tag">弹过两分钟了？现在看它为什么这么用</span></div>${c.body}`;
    if (c.concepts && c.concepts.length) html += `<div class="concepts">` + c.concepts.map(x => `<span>${esc(x)}</span>`).join('') + `</div>`;
    html += `</div>`;

    // ④ 应用
    if (applyTask) html += `<div class="step-blk do-blk"><div class="lbl"><span class="n">4</span>应用 <span class="tag">放进真实的 groove / 进行</span></div><ol><li>${applyTask}</li></ol></div>`;

    // ⑤ 录一条
    html += `<div class="step-blk"><div class="lbl"><span class="n">5</span>录一条 <span class="tag">练习室的"感觉"会骗人，录音不会</span></div><p>用手机或 DAW 录 20–30 秒，跟着鼓贝（或节拍器只放 2、4 拍）弹这一章的东西。隔几分钟回放，对照下面的"过关标准"听——而不是凭印象。</p></div>`;

    // 制作人笔记（折叠）
    if (c.daw) html += `<details class="disc prod"><summary>制作人笔记（用你的 DAW 优势）<span class="ar">›</span></summary><div class="dc"><p>${c.daw}</p></div></details>`;

    // 视频
    if (c.videos && c.videos.length) {
      html += `<div class="vid-lbl">配套视频 · 点开在本页看</div><div class="vcards">` + c.videos.map(videoCard).join('') + `</div>`;
    }

    // 过关标准
    if (c.passCheck && c.passCheck.length) {
      html += `<div class="step-blk pass-blk"><div class="lbl"><span class="n" style="background:var(--green)">✓</span>过关标准 <span class="tag">做到了再点"标记完成"</span></div><ul>` +
        c.passCheck.map(x => `<li>${x}</li>`).join('') + `</ul></div>`;
    }

    // 章尾导航
    html += `<div class="ch-nav">`;
    html += prev ? `<a class="btn ghost" href="#${prev.id}">← 上一章</a>` : `<a class="btn ghost" href="index.html">← 首页</a>`;
    html += `<button class="complete-btn${done ? ' done' : ''}" id="completeBtn"><span class="dot"></span>${done ? '已完成' : '我做到了 · 标记完成'}</button>`;
    html += next ? `<a class="btn" href="#${next.id}">下一章 →</a>` : `<a class="btn" href="tools.html">去练习工具 →</a>`;
    html += `</div>`;

    main.innerHTML = html;

    // 挂载和弦图
    main.querySelectorAll('.shapes[data-shapes]').forEach(el => {
      try { JSON.parse(el.getAttribute('data-shapes')).forEach(s => el.appendChild(Fretboard.render(s))); } catch (e) {}
    });

    // 视频点开内嵌
    main.querySelectorAll('.vcard').forEach(card => {
      card.addEventListener('click', () => {
        const id = card.dataset.vid;
        const thumb = card.querySelector('.vthumb');
        thumb.innerHTML = `<iframe src="https://www.youtube.com/embed/${id}?autoplay=1&rel=0" title="YouTube" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe>`;
      }, { once: true });
    });

    // 完成按钮（过关式）
    const cb = document.getElementById('completeBtn');
    if (cb) cb.addEventListener('click', () => {
      const d = getDone();
      const adding = !d.has(c.id);
      adding ? d.add(c.id) : d.delete(c.id);
      setDone(d);
      if (adding && window.Progress) Progress.markToday();
      cb.classList.toggle('done', d.has(c.id));
      cb.querySelector('.dot');
      cb.innerHTML = `<span class="dot"></span>${d.has(c.id) ? '已完成' : '我做到了 · 标记完成'}`;
      document.querySelector('.ch-no').classList.toggle('done', d.has(c.id));
      refreshSidebar(c.id);
    });

    // 内联术语提示
    if (window.Glossary && Glossary.annotate) Glossary.annotate(main);

    refreshSidebar(c.id);
    window.scrollTo(0, 0);
  }

  function route() {
    const id = location.hash.replace('#', '') || flat[0].id;
    const c = flat.find(x => x.id === id) || flat[0];
    renderChapter(c);
    document.title = `${c.n}. ${c.title} · Soul Guitar 教科书`;
    closeMenu();
  }

  /* ---------- 搜索 ---------- */
  function setupSearch() {
    const inp = document.getElementById('tocSearch'); if (!inp) return;
    inp.addEventListener('input', () => {
      const q = inp.value.trim().toLowerCase();
      document.querySelectorAll('.toc-link').forEach(a => {
        const c = flat.find(x => x.id === a.dataset.ch);
        const hay = (c.title + ' ' + (c.concepts || []).join(' ') + ' ' + c.obj).toLowerCase();
        a.style.display = !q || hay.includes(q) ? '' : 'none';
      });
    });
  }

  /* ---------- 移动端菜单 ---------- */
  function closeMenu() { const s = document.getElementById('side'), sc = document.getElementById('scrim'); if (s) s.classList.remove('open'); if (sc) sc.classList.remove('show'); }
  function setupMenu() {
    const btn = document.getElementById('menuBtn'), s = document.getElementById('side'), sc = document.getElementById('scrim');
    if (btn) btn.addEventListener('click', () => { s.classList.toggle('open'); sc.classList.toggle('show'); });
    if (sc) sc.addEventListener('click', closeMenu);
  }

  // 键盘 ←/→ 翻章（输入框聚焦时不触发）
  function setupKeys() {
    document.addEventListener('keydown', e => {
      if (/INPUT|TEXTAREA|SELECT/.test((e.target.tagName || ''))) return;
      const id = location.hash.replace('#', '') || flat[0].id;
      const i = flat.findIndex(x => x.id === id);
      if (e.key === 'ArrowRight' && i < flat.length - 1) location.hash = flat[i + 1].id;
      if (e.key === 'ArrowLeft' && i > 0) location.hash = flat[i - 1].id;
    });
  }

  document.addEventListener('DOMContentLoaded', () => {
    buildSidebar(); setupSearch(); setupMenu(); setupKeys();
    window.addEventListener('hashchange', route);
    route();
  });
})();
