/* glossary.js — 术语词典（词典页渲染 + 阅读器内联提示）小白友好 */
(function (global) {
  'use strict';
  const TERMS = [
    ['voice-leading', '声部进行', '换和弦时让每个声部走最近的路（保留共同音、其余半音或全音移动）。听起来"顺"的秘密。'],
    ['guide tone', '导音（3 音和 7 音）', '一个和弦里最能定身份的两个音：3 音决定大小调，7 音决定它是大七/属七/小七。只弹这两个音也能立住和弦。'],
    ['三和弦', 'triad', '最基本的和弦，三个音：根音、3 音、5 音。本书的指板"主地图"。'],
    ['转位', 'inversion', '同一个和弦，换一个音放最低/最高。根位、第一转位、第二转位。'],
    ['顶音', 'top note', '一个和弦里最高的那个音。R&B 里常把它当作"藏在和弦里的旋律线"来设计。'],
    ['pocket', 'pocket', '你弹的音相对鼓的位置。"在 pocket 里"= 和鼓锁得严丝合缝、很有律动。'],
    ['ghost note', '虚音/闷击', '右手扫到、但左手没按实的"哑"音，只有节奏没有音高。funk/R&B 律动的关键。'],
    ['闷音', 'muting', '用左手或右手轻触琴弦让它不响或变短，控制干净度和节奏。'],
    ['shell voicing', '壳和弦', '只弹根音 + 3 音 + 7 音的精简和弦，干净不浑，最适合乐队里伴奏。'],
    ['扩展和弦', 'extension', '在基本和弦上加 9、11、13 这些"色彩音"。neo-soul 的甜味来源，但要省着用。'],
    ['副属和弦', 'secondary dominant', '临时把进行里某个和弦当"主"，给它配一个属和弦去解决，制造一点离调的张力。'],
    ['减和弦', 'diminished', '全由小三度叠成、很紧张的和弦，常作经过音连接两个和弦，或充当无根的属七♭9。'],
    ['Dorian', 'Dorian', '小调音阶但 6 音是大六度（♮6），给你"大 IV"——neo-soul 招牌的明亮小调色。'],
    ['Aeolian', 'Aeolian', '自然小调，6 音是♭6，给你"小 iv"，比 Dorian 更暗。'],
    ['五声音阶', 'pentatonic', '五个音的音阶，blues/soul/摇滚 solo 的基础调色板，分大调五声和小调五声。'],
    ['双音', 'double stop', '同时弹两个音（常见三度、六度、四度），用两个音勾出和声，soul 节奏吉他的骨架。'],
    ['滑动六度', 'sliding 6ths', 'Steve Cropper 的招牌：用相隔六度的两个音滑来滑去勾勒和声。'],
    ['thumb-over', '拇指按弦', '大拇指翻过琴颈按低音弦的根音，其余四指腾出来加色彩——Hendrix 招牌。'],
    ['comping', '伴奏', '为别人（歌手/独奏）做和声节奏铺垫。R&B 吉他 90% 的工作。'],
    ['backbeat', '反拍', '4/4 里的第 2、4 拍，军鼓落点。把节拍器只放在这两拍能练 soul 感。'],
    ['behind the beat', '拖拍', '稳定地、有重量地把音落在拍子稍后一点点，neo-soul 慵懒 feel 的来源（不是节奏差）。'],
    ['细分', 'subdivision', '把一拍再切成更小的单位（如 16 分音符）。右手"永动机"靠它。'],
    ['vamp', 'vamp', '一两个和弦反复循环的段落。neo-soul 常在 vamp 上即兴。'],
    ['slash', 'slash chord', '"和弦/低音"写法，如 C/E = C 和弦但低音弹 E。控制低音走向。'],
    ['call-and-response', '问答句', '一句乐句，留白，再来一句"回应"——像对话。'],
    ['re-amp', 're-amp', '先录干净的吉他信号(DI)，之后再送进音箱/箱模重新出声，方便反复调音色。'],
    ['DI', 'DI（直录）', '不经音箱、直接把吉他信号录进设备的干信号。'],
    ['ii-V-I', 'ii–V–I', '爵士/soul/gospel 最核心的解决进行（如 Dm7–G7–Cmaj7）。'],
    ['hammer-on', 'hammer-on / pull-off', '左手敲弦发音(hammer-on)或勾弦发音(pull-off)，不用右手拨，做连奏装饰。'],
    ['CAGED', 'CAGED', '用 C/A/G/E/D 五个开放和弦形状当"地图"在指板上定位。本书只把它当轻量辅助。']
  ];
  // 词典页
  function renderPage() {
    const list = document.getElementById('glossList'); if (!list) return;
    const draw = (q) => {
      list.innerHTML = TERMS.filter(t => !q || (t[0] + t[1] + t[2]).toLowerCase().includes(q))
        .sort((a, b) => a[1].localeCompare(b[1], 'zh'))
        .map(t => `<div class="gterm"><div class="t">${t[1]}</div><div class="en">${t[0]}</div><div class="d">${t[2]}</div></div>`).join('') || '<p style="color:var(--ink-4)">没有匹配的词条。</p>';
    };
    draw('');
    const s = document.getElementById('glossSearch');
    if (s) s.addEventListener('input', () => draw(s.value.trim().toLowerCase()));
  }
  // 阅读器内联提示：包裹每个术语在容器里的"首次出现"
  function annotate(root) {
    const keys = TERMS.map(t => [t[1], t[2]]).concat(TERMS.map(t => [t[0], t[2]]))
      .sort((a, b) => b[0].length - a[0].length); // 长词优先
    const used = new Set();
    keys.forEach(([term, def]) => {
      if (used.has(term)) return;
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode(n) {
          if (!n.nodeValue || n.nodeValue.indexOf(term) < 0) return NodeFilter.FILTER_REJECT;
          const pa = n.parentElement;
          if (!pa) return NodeFilter.FILTER_REJECT;
          if (pa.closest('.term,summary,.lbl,.fb-fig,.vmeta,h1,h2,h3,h4,.concepts,code')) return NodeFilter.FILTER_REJECT;
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      const node = walker.nextNode();
      if (!node) return;
      const i = node.nodeValue.indexOf(term);
      const after = node.splitText(i);
      after.nodeValue = after.nodeValue.slice(term.length);
      const span = document.createElement('span');
      span.className = 'term'; span.title = def; span.textContent = term;
      node.parentNode.insertBefore(span, after);
      used.add(term);
    });
  }
  global.Glossary = { renderPage, annotate, TERMS };
  document.addEventListener('DOMContentLoaded', renderPage);
})(window);
