/* data.js — 20 章教科书内容（复用，已经 Codex 6 轮事实校验）。window.BOOK */
window.V=(id,t,d)=>({id,t,d});
window.NOTE_TUNING='EADGBE';
window.BOOK=[
{part:"Part I · 时值、触弦与指板控制",pno:"PART I",pdesc:"先把“时间感”和“音色控制”立起来——这是 R&B 吉他最容易被乐理强的人低估、却决定一切的地基。",chapters:[
 {n:1,id:"ch1",title:"R&B 吉他手的工作",
  obj:"搞清楚吉他在一段 R&B 编曲里<b>到底干什么</b>——什么时候弹、弹在哪个音区、承担什么角色。",
  body:`<p>你是编曲人，所以先用编曲的眼光看：在一首 soul/R&B 里，吉他几乎从不是"主角独奏"，它是<b>织体里的一条声部</b>，要和贝斯、鼓、键盘、人声分工。它的价值往往在于<b>克制</b>——少弹、弹对位置，比塞满音符值钱得多。</p>
  <p>同一条和弦进行，吉他可以有完全不同的"工作方式"：长音铺底（pad）；反拍切音（offbeat stab）；闷音 16 分织体（funk）；人声空隙里的旋律 fill。<b>先决定角色，再决定音符</b>——这是本书反复训练的思维。</p>
  <p>还有一个贯穿全书的概念：<b>音区归属（register ownership）</b>。贝斯占低频、键盘常占中频，吉他就该想清楚自己待在哪个音区不打架。这也是后面主攻高把位三和弦和双音的原因。</p>`,
  concepts:["节奏角色 vs 和声角色","音区分配 register ownership","音符长度与休止","闷音","与贝斯/鼓/键/人声分工","克制（少即是多）"],
  ex:["把同一条进行录四遍：长音 pad / 反拍切音 / 闷音 16 分 / 旋律 fill，听各自适合什么歌。","写一段 8 小节声部，规定<b>每小节最多 3 个 attack</b>，逼自己做减法。"],
  daw:"同时录 DI（干信号）和过效果的信号。先不看 grid，纯听 attack、release、噪音；之后再打开网格对照。",
  videos:[V("pUrCElZtN0E","4 次格莱美得主 Mark Lettieri 的 Soul/Funk/R&B 节奏课","顶级 session 手怎么想节奏吉他。"),V("_dETSn9iHsM","创作 Soul/R&B 节奏","从零搭一条 R&B 节奏声部。"),V("rnvJA5bGlOI","R&B 节奏吉他：用旋律连接和弦","R&B 节奏吉他最重要的思路之一。")],
  listen:["<b>Steve Cropper</b> — I've Been Loving You Too Long（先扒 attack/release/休止，再扒音高）","<b>D'Angelo</b> — Chicken Grease（感受吉他怎么“让位”给 groove）"]},

 {n:2,id:"ch2",title:"细分、Pocket 与节奏读写",
  obj:"对“直/摇摆 16 分”和“音符落在拍子的前/中/后”建立<b>有意识的控制</b>，并能把节奏<b>读写出来</b>。",
  body:`<p>钢琴的"按下"就是完整动作，所以钢琴出身的人最容易忽略：吉他的 groove 一半在<b>右手的细分</b>。核心是 Cory Wong / Nile Rodgers 那套"<b>永动机</b>"——右手以 16 分上下不停摆动（像钟摆），左手决定哪一下出声、哪一下闷成 ghost note、哪一下静音。</p>
  <p>"Pocket"不是玄学，是<b>你的音相对鼓的位置</b>。三种状态要能主动切换：压拍头（紧）/ 正中 / 拖拍后（慵懒）。但别只靠"感觉"——你要能<b>把节奏读写出来</b>：连音线、休止、anticipation（提前进）、重音网格，都要能听辨、记谱、复现。节奏读写能力是后面扒带的真正地基。</p>
  <p>节拍器训练不止"放在 2、4 拍"这一招（那只是其中一个练习）：还要练<b>位移的 click</b>（把 click 当成反拍）、<b>每小节只响一下</b>，逼你自己撑住内部细分。</p>`,
  concepts:["16 分网格 + 内部重音","直 vs 摇摆细分","拖拍 behind the beat","ghost stroke","节奏读写：连音线/休止/anticipation/重音网格","节拍器位移 / 每小节一下"],
  ex:["一个闷音和弦，把“每两下出声”的所有 16 分组合都打一遍，录下来听切分。","同一 riff 不改速度，录“压拍头/正中/拖拍后”三版；再把其中一版<b>记成节奏谱</b>，对照波形检查。"],
  daw:"把 riff 和 click 一起录进 DAW，放大波形量你的 attack 离网格多远——把“拖多少”变成可量化、可复制的东西。",
  videos:[V("H_VcHiWbQos","怎么拖拍弹（还很酷）","behind the beat 入门。"),V("3YRLT8ZvxsA","用这套练习建立 Pocket 与 Timing","成体系的 pocket 路线。"),V("dmNBx4zrTkY","Groove / Feel / Pocket 到底有什么区别","把三个常混用的概念讲清。"),V("jTo1B7ceIWo","Cory Wong 课：Funk 节奏吉他（全 TAB）","永动机右手的范本。")],
  listen:["<b>Nile Rodgers</b> — Le Freak / Good Times（永动机 + ghost notes）","<b>D'Angelo</b> — Chicken Grease & Spanish Joint（把吉他 attack 和踩镲/军鼓对齐听）"]},

 {n:3,id:"ch3",title:"触弦、Articulation 与噪音控制",
  obj:"用<b>触弦</b>把简单素材弹出专业感——同样的音，弹法不同，味道天差地别。",
  body:`<p>Neo-soul 的"味儿"一半在 touch 和闷音，不在音符。这一章是"看不见的基础设施"，对钢琴出身的人尤其陌生，因为钢琴没有这套东西。</p>
  <p>要练的细节比想象多：<b>拨片入弦深度、拨弦位置（靠桥更亮/靠琴颈更暖）、力度与重音控制、放开时的闷音（release muting）、hammer-on/pull-off 的音量要和拨出来的音匹配、推弦音准（bend intonation）</b>。两只手都要会闷音：左手轻触不按实做 ghost note，右手侧掌控延音长短、消多余共振。</p>
  <p>表情的核心是<b>推弦准 + 揉弦（vibrato）</b>：推弦必须落到目标音分毫不差（用空弦或同音校验），揉弦要有自己的"声音"——先把 B.B. King 那种快速、像振翅般、极具歌唱性的揉弦学进手里。练习全程用<b>干净音色</b>（高频多、低频少、无混响），它会无情暴露你的触弦，touch 才会被逼好。</p>`,
  concepts:["拨片深度 / 拨弦位置","力度与重音","release muting（放开即闷）","hammer/pull 音量匹配","推弦音准 + 揉弦","干净音色暴露触弦"],
  ex:["一条两小节乐句，<b>音高完全不变</b>，用 5 种 articulation 弹（全连/全断/加 rake/加滑音/加 ghost）。","推弦校验：把推上去的音和“目标音的实弹/空弦”对齐，直到分毫不差；再给长音加一个稳定的揉弦。"],
  daw:"用干净 DI 录，戴耳机回听你以为“没响”的弦——意外噪音只有在回放里才暴露。当照妖镜用。",
  videos:[V("xKgCSfkHzs4","Funk 吉他：用按弦手闷音","左手闷音的核心。"),V("tHpXEk0ecng","左手闷音技巧（Funk 电吉他）","dead note 的清晰做法。"),V("8Oi0heGTH5g","每次都把音推准","推弦音准专项。"),V("4GUVOrr5gBE","B.B. King 教揉弦","表情的根，从大师学起。")],
  listen:["<b>Cornell Dupree</b>（任一 Donny Hathaway 现场）——articulation 单独记，和音高分开","<b>Steve Cropper</b> — 干净、短、克制的触弦"]}
]},

{part:"Part II · 和声化的指板",pno:"PART II",pdesc:"把你脑子里强大的钢琴和声，翻译成指板上的坐标。核心是三和弦转位 + 顶音 voice-leading，而不是背音阶盒子。",chapters:[
 {n:4,id:"ch4",title:"三和弦——指板的主地图",
  obj:"先能<b>说出并定位</b>每个三和弦的根、3、5 音，再做到在相邻高音弦组上瞬间找到各转位。",
  body:`<p>这是整本书的心脏。Hendrix、Mayfield、Spanky Alford、Isaiah Sharkey 的语汇，本质都是<b>"带移动内声部的三和弦"</b>——不是"CAGED + 加料和弦"。所以不背五个大盒子，而是把三和弦的<b>根位、一转、二转</b>钉在三个弦组上：<code>1-2-3 / 2-3-4 / 3-4-5</code>。</p>
  <p>关键顺序：<b>先做"显式的和弦音识别"，再谈"无根思维"</b>。对每个 voicing，你要能张口说出 <code>R–3–5</code> 分别在哪根弦、哪一品，以及<b>这个转位把哪个音放在了最高声部（顶音）</b>。这一步对你这种钢琴脑是"翻译"而非新学——你早知道 C 大三 = C-E-G、一转 = E-G-C，现在只是摆到吉他三根弦上。建议配合<b>八度形状</b>记音名，不靠盒子也能定位根音。</p>
  <p>把这一步做扎实之后，才进入<b>无根思维</b>：乐队里贝斯弹根音，吉他经常<b>不弹根</b>——高把位的纯三和弦上半部分往往比"完整和弦"更清晰、更不打架。</p>`,
  concepts:["先识别 R–3–5（每个音的位置）","根位 / 一转 / 二转","弦组 1-2-3 / 2-3-4 / 3-4-5","每个转位的顶音是谁","八度形状定位根音","之后才谈无根思维"],
  ex:["在全部 12 调用“最近的转位”弹 I–IV–V，每弹一个都<b>报出 R/3/5 的位置和顶音</b>。","在任意五品范围里，找出某自然音阶里每个三和弦的三种版本。"],
  daw:"把三个转位分别录成三条轨叠起来，肉眼+耳朵看哪些音重复、voice-leading 顺不顺。",
  videos:[V("66X_AAQ23uQ","为什么要学三和弦（Neo-Soul 角度）","Signals Music Studio，最对口的入口。"),V("0V_dF8soKpc","从三和弦到 CAGED：60 分钟指板自由课","Paul Davids 系统课，附 PDF。"),V("hOC8OJP2bB8","像高手一样弹三和弦：Pop/R&B/Gospel/Neo-Soul","真实风格里的用法。"),V("cYiCNJo9M7M","用八度中心点记住整个指板","配合三和弦定位根音。")],
  listen:["听任意 soul 节奏吉他，练习<b>用最小的和弦握法去解释</b>你听到的每个 voicing"]},

 {n:5,id:"ch5",title:"顶音 Voice-Leading",
  obj:"按<b>刻意设计的顶音旋律线</b>来选 voicing，而不是“哪个握法顺手用哪个”。",
  body:`<p>这是把"会一堆和弦"变成"和弦会唱歌"的分水岭，也是 Mayfield/Hendrix 高级感的真正来源。原理你在钢琴上早就懂：<b>共同音保留、其他声部只走半音或全音、多用反向进行（contrary motion）</b>，现在搬到吉他的三和弦转位上。</p>
  <p>做法：先<b>定一条顶音线</b>（比如让最高声部走 3→4→5→3），再为进行里每个和弦<b>选能让顶音落在这条线上的那个转位</b>。同一个 I–IV–V，顶音上行、下行、保持不动，会给出三种完全不同的情绪——这正是编曲人最该玩的东西。</p>
  <p>练的时候<b>先唱顶音线</b>再上手找音，这一步直接训练"耳朵→指板"的通道，也是扒带的基本功。</p>`,
  concepts:["共同音保留","顶音级进","contrary / oblique motion","按顶音选转位","避免声部交叉","先唱后弹"],
  ex:["在 I–IV–V–I 上把顶音线固定成 <code>3–4–5–3</code> 来配和弦。","同一条 I–vi–IV–V，分别做“顶音上行/下行/不动”三套方案。"],
  daw:"把每条 voice-leading 方案录下来 A/B 对比；用 MIDI 先在键盘上排好顶音线，再翻译成吉他握法。",
  videos:[V("oa7OOhE-8dg","用三和弦 Voice-Leading 解锁专业级和弦进行","把“换和弦”变顺滑的关键课。"),V("yV8B2LErvjY","无缝连接三和弦：进行中运用 voice-leading","进行里的实战。"),V("QZOrwOYunQk","上行三和弦转位练习曲","一条好用的 etude。"),V("AXYB7HEpj44","Voice Leading 三和弦 I/IV/V","最常用进行的连接。")],
  listen:["<b>Curtis Mayfield / Hendrix</b> 的和弦工作——先唱最高音，再去认这是什么和弦"]},

 {n:6,id:"ch6",title:"调性流畅与功能听觉",
  obj:"把词汇<b>迁移到所有 12 个调</b>，保持“我在弹什么功能”的清醒，破掉“只会 C 调”。",
  body:`<p>"只会 C 调"是钢琴留给你的舒适区。好消息：吉他靠<b>可移动形状</b>天然破局——同一个三和弦握法平移几品就换调。坏消息：只靠"平移形状"会变成另一种盒子依赖，所以要把<b>功能思维（Nashville 数字系统）</b>叠上去：用音级记进行（I–vi–IV–V 而不是 C–Am–F–G），换调只是换起点，内在关系不变。</p>
  <p>这里也先建立最基本的<b>功能听觉与 ii–V–I 概念</b>（后面 gospel/进行章会大量用到）：听出主、下属、属的张力与解决，能哼出 ii→V→I 的走向。</p>
  <p>移调要用<b>多种 drill 轮换</b>，别只用一套：① <b>五度圈/四度圈</b>（功能和声、副属、ii–V 移动的天然顺序，<b>必须练</b>）；② <b>半音上行</b>；③ <b>随机抽调</b>（含 <code>C–F#–E♭–A–D♭–G</code> 这种远关系组，专攻"陌生条件下的提取"）。每天选一个"当日调"，跑终止式 + 三和弦 + 一条进行 + 一个装饰 + 两小节 fill。</p>`,
  concepts:["音级 / Nashville 数字","功能听觉 + ii–V–I","按功能移调","五度圈/四度圈（必练）","半音 + 随机调 drill","每日“当日调”"],
  ex:["每日“当日调”：终止式 + 三和弦 + 一条进行 + 一个装饰 + 两小节 fill。","把一条 4 小节声部，<b>分别</b>沿四度圈、半音、随机三种方式各移调一轮，保住音区和顶音轮廓。"],
  daw:"把一条 riff 录在 C，再要求自己在 F#、E♭ 等远关系调“无谱”重弹，录下来对比是否丢了 feel。",
  videos:[V("ZsQLHAg_Dxo","和弦数字系统：学会移调任何东西（Nashville）","用数字思考进行。"),V("Vmfia4Y0Er8","吉他手的 Nashville 数字系统（深入课）","系统讲解。"),V("lJYF_Bm7g_w","用八度形状记吉他音名","任何调都能定位。"),V("GA7RUfQMpH4","吉他手的 3 个简单耳朵训练","功能听觉起步。")],
  listen:["把任意扒过的乐句搬到 3 个远关系调，保住它的音区和顶音走向"]}
]},

{part:"Part III · 含旋律的和弦",pno:"PART III",pdesc:"你最迷恋的部分。把和弦握法当成“临时的和声框架”，让旋律在里面流动——这就是 Hendrix 和 Mayfield 的核心魔法。",chapters:[
 {n:7,id:"ch7",title:"Hendrix 装饰语法",
  obj:"把和弦握法当作<b>旋律运动的临时框架</b>，而不是“按住不动的和弦”。",
  body:`<p>别把 Hendrix 当"5 条规则"背。它的本质是一句话：<b>旋律内嵌在和弦握法里</b>。你按着一个三和弦/转位，用空出来的手指让某个声部动起来，和弦就"唱"了起来。</p>
  <p>核心装饰动作（都建立在第 4、5 章的三和弦上）：<b>sus2/sus4 → 3 的解决</b>（最 Hendrix 的声音）、<b>6 → 5</b>、<b>9 → 根音</b>、<b>和弦音上的 hammer-on</b>、<b>双音 pull-off</b>、<b>选择性的局部横按</b>。规律是：根音/和弦局部落强拍，再在后面拍子做 fill，<b>给"人声"留空间</b>。</p>
  <p>关于《Little Wing》要说准确：它录音用的是<b>降半音的标准调弦（E♭ standard）</b>，<b>不是开放 G 调弦</b>。其魅力来自移动的和弦形状之上、<b>空第三弦（G 弦）作为踏音（pedal）</b>不断闪现，而不是一根弦从头响到尾的"持续 drone"。扒它时给每个装饰<b>贴标签</b>——这是几度到几度的移动——你学到的是"语法"而不是"那一句"。提醒：那个标志性的 7#9 其实是<b>边缘</b>技巧，别神化。</p>`,
  concepts:["sus→3 解决","6→5 / 9→根","和弦音 hammer-on","双音 pull-off","空弦作踏音 pedal（非开放调弦）","顶音目标 + 留白"],
  ex:["为 I、IV、V 的<b>每个转位</b>各造 4 个装饰。","在 8 小节里即兴，但<b>始终不离开当前三和弦</b>所在的指板区域。"],
  daw:"把装饰单独录一遍、再在伴奏里录一遍；自动静音其他乐器，判断你这一手在承担旋律、和声还是织体。",
  videos:[V("t5YwI-ka80c","像 Hendrix 那样装饰你的节奏和弦","核心思路总览。"),V("D7mE0CD7ZLU","Hendrix 风格抒情曲和弦装饰（含 TAB）","带谱直接练。"),V("xYduucyT79A","Little Wing 前奏教学（标准调弦）","逐句拆（注意原曲为降半音标准调弦）。")],
  listen:["<b>Little Wing / The Wind Cries Mary / Bold as Love</b>——给每个装饰标“几度→几度”的移动"]},

 {n:8,id:"ch8",title:"双音作为和声",
  obj:"把双音当成<b>受控的两声部和声</b>，知道<b>两个音各自</b>的身份与解决，而不是“五声里随便挑两个音”。",
  body:`<p>双音（double stops）听起来"对"，是因为它在跟着底下的和声做 voice-leading。一个常见误区是"顶音一定是 3 音或 7 音"——其实<b>顶音可以是根、3、5、6、7、9，甚至一个受控的非和弦音</b>，关键不在它是几度，而在你<b>知道它是什么、要解决到哪</b>。<b>两个声部都要管</b>：上声部和下声部各自的身份、各自往哪走。</p>
  <p>主攻三种：<b>三度、六度、四度</b>，加上 contrary motion 的配对。Steve Cropper 的招牌是<b>滑动六度</b>——每个和弦对应几组六度，在 1+3 弦或 2+4 弦上滑动，能在"和弦感"和"单音 fill"之间无缝切换，和弦不会突然消失。</p>
  <p>关键练习是<b>把"五声里的双音"解决到明确的和弦音</b>——这一步把"blues 味的随手双音"升级成"有和声逻辑的双音"，正是 soul/Motown 节奏吉他的通用语。</p>`,
  concepts:["三度 / 六度 / 四度","两个声部各自的身份与解决","顶音不限于 3/7（可 R/5/6/9/非和弦音）","contrary motion 配对","滑动六度","解决到明确和弦音"],
  ex:["用平行六度连接 I 和 IV，再用 contrary motion 连一遍，<b>说出每个双音上下两音是什么</b>。","把 10 个五声双音，逐个解决到明确的和弦音上。"],
  daw:"录一条只有双音的节奏轨，叠在鼓贝上，检验它能不能<b>独自</b>撑住和声走向（不靠键盘垫）。",
  videos:[V("XMhgjTd9ytE","Soul 味滑动六度（Steve Cropper 风格）","六度怎么撑起 soul 节奏。"),V("XduGFzGGFw4","Soul Man：Steve Cropper 双音教学","入门必扒曲的双音拆解。"),V("-VfGQtz0LMw","六度双音吉他课","系统练六度。")],
  listen:["<b>Hendrix / Curtis Mayfield</b>——每个双音都问：上下两音各是几度？在和声里是什么功能？"]},

 {n:9,id:"ch9",title:"Curtis Mayfield 的音程语言",
  obj:"做出抒情、像人声一样的高音区声部——先在标准调弦学透，再补上他<b>核心的</b>开放 F# 调弦。",
  body:`<p>Hendrix 的和弦工作直接来自 Mayfield，所以这是"源头"。Mayfield 的语言：<b>简单三和弦 + 顶两弦的六度 + 从下方半音滑入和弦音的四度 + 3/2 弦上的三度 stab</b>，加上高把位三和弦碎片和反复中带变化的乐句。他还把 wah 当<b>打击乐</b>用（闷音 8/16 分，脚尖脚跟做内声部旋律）。</p>
  <p>最该学的是他的<b>哲学</b>，对编曲人是金句：<b>"mood, not flashy moves"——留白，不填满每条缝</b>。他的吉他像一件会发声的康加鼓，安静、克制、句句到位。</p>
  <p>关于调弦要说清楚：我们<b>先在标准调弦</b>里把他的音程语言学透（为了指板迁移），但<b>开放 F# 调弦（F#–A#–C#–F#–A#–F#，来自他妈妈钢琴的黑键）是 Mayfield 个人语言的核心，不是边角料</b>。所以这章后段必须补上它：很多他标志性的六度滑奏和空弦共鸣，在开放 F# 里才真正"对"。把开放调弦当成本章的"第二阶段"，别永远跳过。</p>`,
  concepts:["大调五声的六度","高把位三和弦碎片","滑入的双音 / 三度 stab","wah 当打击乐","反复 + 变化 / 留白","开放 F# 调弦（核心，第二阶段必补）"],
  ex:["用<b>只有两个音的形状</b>，给一句人声写一句 4 小节“回应”。","先在标准调弦弹一段 Mayfield 风格乐句；再<b>把吉他调成开放 F#</b>，重弹同一段，体会六度滑奏与空弦的差别。"],
  daw:"录一条 wah 闷音 16 分的“打击乐”吉他轨，和鼓的踩镲对齐，体会吉他作为节奏色彩的用法。",
  videos:[V("tokrZ5WJBbI","Move On Up 教学（Curtis Mayfield）","六度语汇的罗塞塔石碑，附 PDF。"),V("PaYasnu5Oi4","Curtis Mayfield：5 个必备 soul 吉他技巧","一次过他的核心手法。"),V("2wBKRTnw2JI","Charlie Bereal 讲 Curtis Mayfield 技巧（Fender）","职业乐手视角。"),V("dVAzimt0ThI","平滑的 Wah-Wah Funk 用法","wah 当打击乐。")],
  listen:["<b>People Get Ready / Move On Up / Freddie's Dead</b>——重点听“留白”和开放 F# 下的六度共鸣"]}
]},

{part:"Part IV · R&B 和声词汇",pno:"PART IV",pdesc:"把前面学到的“语言”用到越来越丰富的和声上。顺序按 Codex 建议重排：先打通扩展/无根和弦，再进入三声部织体、进行、布鲁斯属语言、小调、gospel 与 fill。",chapters:[
 {n:10,id:"ch10",title:"扩展、Guide Tone、无根与 Slash 和弦",
  obj:"用复杂和声，但<b>不靠又大又浑的“neo-soul 万能形状”</b>；先掌握 guide tone，再加色彩。",
  body:`<p>这是最容易"装高级却弹浑"的一章，也被提前到这里，因为后面的三声部织体、进行、gospel 都要用到它。核心不是"三和弦 + 一个色彩音"那么简单——对很多和弦，<b>身份恰恰由 3 音 + 7 音（guide tone）再加上若干扩展共同决定</b>。所以正确做法是：<b>先抓 guide tone（3、7），再有选择地加扩展（9/11/13）</b>，而不是机械地"三和弦 + 1"。</p>
  <p>要会用 <b>guide tone（3 与 7）</b>、<b>省略根音</b>、<b>三和弦叠在某低音上（slash）</b>，并做 avoid note 与音区判断。对你这种乐理强的人，最大陷阱是"我知道能加 b9、#11、13，于是全加上"——R&B comping 里几乎永远<b>少即是多</b>。</p>
  <p>关于根音，纠正一个常被误传的"铁律"：<b>不是"绝不在 4 弦以下弹根音"</b>。低根音在稀疏编配里常常恰到好处。真正的规则是：<b>当贝斯/音区让根音变得多余或浑浊时，才省略或挪走根音</b>——这是判断，不是禁令。</p>`,
  concepts:["guide tone（3+7）优先","有选择地加 9/11/13","省略根音的时机（非铁律）","三和弦 / slash","avoid note","音区与浑浊度判断"],
  ex:["把一串扩展和弦，先<b>只弹 guide tone（3+7）</b>，再每个加<b>一个</b>最关键的色彩音。","同一进行，录“低根音版”和“无根高位版”，听在鼓贝上哪个更清晰——按结果决定要不要根。"],
  daw:"同一进行录“全和弦版”和“无根精简版”两条轨叠在鼓贝上，听哪个更锁、哪个更浑。",
  videos:[V("3vtCJ-JUOUg","弹 Neo-Soul 必备的 24 个和弦","和弦词汇库。"),V("5_uYC6dWWpQ","非常必备的 Neo-Soul 和弦替代（含 TAB）","替代入门。"),V("KhDPs8U4wtU","好玩的 Neo-Soul/R&B 重配练习","reharmonization 实操。"),V("DrJC8SAiBd8","像 Isaiah Sharkey 那样弹 Gospel/Neo-Soul 和弦（免费 TAB）","当代大师的和弦移动。")],
  listen:["<b>Spanky Alford / Isaiah Sharkey</b>——每个 voicing 都从“低音、guide tone、旋律、色彩音”四要素去解释"]},

 {n:11,id:"ch11",title:"低音、和弦、旋律——三声部织体",
  obj:"把低音支撑、内声部和声、旋律装饰当成<b>一个可独立呼吸的三声部织体</b>来协调，而不是“一个大握法一把抓”。",
  body:`<p>这是 Part III 的集大成，但要换一个更准确的框架：它<b>不是"把一切塞进一个和弦握法"</b>，而是<b>三个声部（低音/和弦/旋律）在时间上各自进出、各自延音与放开</b>。同一时刻你可能只让低音响、下一拍让旋律响、再下一拍才补和弦——这种<b>异步</b>正是它听起来"像两三个人在弹"的原因。</p>
  <p>核心工具是 <b>thumb-over（拇指翻过琴颈按低音弦）</b>：拇指按根音/低音，四指空出来加 9 度、7 度、做 hammer-on。再配合<b>无根上层结构</b>和 <b>slash 低音</b>，让低音走一条线（如下行）、顶音走另一条线（如上行）形成 contrary motion，中间用最少的音。</p>
  <p>编曲思维在这里最关键：随时做<b>选择性减音</b>——独奏吉他可以全包，放进乐队就砍掉贝斯已在弹的低音。系统练 thumb-over 的路径：把每个大横按和弦改写成"拇指按低音 + 四指加色"的版本，并练习让三个声部<b>错开</b>发声。</p>`,
  concepts:["三声部异步织体","thumb-over 低音","无根上层结构 / slash","低音/顶音反向进行","选择性延音与放开","选择性减音（独奏 vs 乐队）"],
  ex:["编一段 I–IV：<b>低音下行 + 顶音上行</b>，且三个声部<b>不在同一拍</b>一起响。","先写“独奏吉他版”主歌，再删减成能放进乐队的版本。"],
  daw:"分别录“独奏吉他版”和“乐队版”两条轨叠在鼓贝上，亲身体会哪些音多余。",
  videos:[V("UnpxvzVaMtY","最万能的和弦形状：拇指技巧","Hendrix/Mayer/SRV/Asato 都用。"),V("OYne3pVyXzM","Hendrix 风格：用拇指弹和弦低音","thumb-over 专项。"),V("rnvJA5bGlOI","R&B 节奏吉他：用旋律连接和弦","低音+和弦+旋律的整合。")],
  listen:["Hendrix 抒情曲 + gospel 风格节奏吉他——注意低音线怎么独立运动、三声部怎么错开"]},

 {n:12,id:"ch12",title:"核心进行实验室",
  obj:"在 pop/soul/R&B 的核心进行上，造出<b>彼此不打架</b>的多套吉他声部。",
  body:`<p>这一章把词汇变成真音乐。除了 pop 常见的 <b>I–IV、I–vi–IV–V、vi–IV–I–V、小调 vamp</b>，对真正的 R&B/soul 还要加上更"功能化"的进行：<b>ii–V–I、I–vi–ii–V、iii–vi–ii–V、各种属和弦 turnaround（如 I–VI7–ii–V）</b>，以及<b>布鲁斯衍生的属和弦和声</b>（下一章专门展开）。这些才是 soul/gospel/老派 R&B 的真正骨架。</p>
  <p>对你这种和声很熟的人，挑战不在"认识进行"，而在<b>为同一条进行写出三条不同音区、互不冲突的吉他声部</b>（低、中、高各一条）——这正是编曲思维落到吉他上。</p>
  <p>另一个核心技能是<b>把一条 4 小节声部"发展"出去</b>：用反复、减法、节奏位移、问答句制造变化，而不是每小节都换新东西。R&B 的高级感往往来自"几乎一样、但每遍都有一点不同"。同时管好<b>和声节奏</b>和音区规划。</p>`,
  concepts:["I–IV / I–vi–IV–V / vi–IV–I–V / 小调 vamp","ii–V–I / I–vi–ii–V / iii–vi–ii–V","属和弦 turnaround","和声节奏","乐句级变化（反复/减法/位移/问答）","多声部音区分工"],
  ex:["为一条进行写<b>三条不打架</b>的吉他声部：低、中、高音区各一。","在 I–vi–ii–V 上，把一条 4 小节声部用反复/减法/位移/问答发展成有起伏的一段。"],
  daw:"在 DAW 把三条声部分轨叠成小编曲，听是否各占其位、是否打架。",
  videos:[V("MgoW5WraXYM","5 条好听的 Neo-Soul 进行与 voicing","进行+声位的范例。"),V("84JXws_jfAs","怎么弹 Motown 吉他（R&B/Soul 课）","经典进行的节奏处理。"),V("MHWE27wbxLE","必备 neo-soul/gospel 2-5-1 lick","把 ii–V–I 落成乐句。")],
  listen:["<b>Motown / Stax / Curtis Mayfield</b> 与现代 R&B 编曲——数里面叠了几条吉他、各占什么音区"]},

 {n:13,id:"ch13",title:"属和弦语言与布鲁斯血脉",
  obj:"接上 R&B 的<b>布鲁斯与属和弦根脉</b>：属七节奏、大小调五声混用、布鲁斯推弦、问答与受控半音。",
  body:`<p>R&B/soul 的血里流着布鲁斯。前面偏"漂亮和声"，这一章补上它的<b>根</b>，否则你的 neo-soul 会缺一股土腥味的真实感。核心是<b>属七/属九和弦的节奏部分</b>——funk 与老派 soul 大量建立在一个 7#9、9 或 13 和弦的 groove 上（想想 Hendrix 的 funk 音型、The Meters）。</p>
  <p>旋律语言上要练<b>大调五声与小调五声的混用</b>：在属和弦上把小调五声的"蓝调味"和大调五声的"甜味"来回切换，这是几乎所有 soul/blues solo 的核心调色板。配合<b>布鲁斯推弦（半音/全音推到准，微分音的"压"）</b>和<b>call-and-response（问答句）</b>，以及<b>受控的半音经过</b>。</p>
  <p>把它接回你的 pocket：属和弦 groove 的精髓还是节奏——一个 9 和弦的闷音切分，比一长串音阶有 soul 得多。</p>`,
  concepts:["属七/属九节奏 groove","7#9 / 9 / 13 voicing","大调↔小调五声混用","布鲁斯推弦 + 微分音","call-and-response 问答","受控半音经过"],
  ex:["在一个 A9 vamp 上做闷音切分 groove，再在上面用大小调五声混用即兴一段问答。","把同一条五声乐句，先用“小调味”弹、再用“大调味”弹，体会切换。"],
  daw:"录一条属九闷音 groove，叠在鼓贝上；再单独录一条问答式 solo 轨，回听二者是否在对话。",
  videos:[V("qFsgkNcZEgE","给你的属七和弦加料（Funk/Soul/Pop）","属和弦 voicing 调色。"),V("Vz1RZVjz6fw","属九和弦 Funk 吉他课","funk 属九 groove。"),V("Fi1BWmg3JUk","布鲁斯里混用大小调五声","核心调色板。"),V("dyusdHZeM1U","结合推弦与揉弦（布鲁斯）","布鲁斯表情。")],
  listen:["<b>The Meters / 早期 funk / Hendrix funk 音型</b>——听属和弦 groove 怎么撑起整首"]},

 {n:14,id:"ch14",title:"小调 R&B 与调式 Vamp",
  obj:"在静止的小调和声上即兴/作曲，<b>不靠“跑音阶”</b>。",
  body:`<p>很多 neo-soul 就是一两个小调和弦的长 vamp（想想 Roy Ayers 式的 modal 单和弦段落，或静止的小调主歌）。这种地方"跑音阶"最致命——你需要<b>很少的音 + 丰富的节奏</b>。</p>
  <p>先建立一个准确的认识：<b>Dorian 与 Aeolian 的区别在一个音级（♮6 对 ♭6）</b>，但别把它当"无所谓的一个音"——这个音直接改变<b>可用的和弦与 voice-leading</b>：Dorian 给你<b>大 IV</b>（明亮、是 neo-soul 的招牌色），Aeolian 给你<b>小 iv</b>（更暗）。刻意选哪个 6 音，就是在选整段的色彩。</p>
  <p>手段：<b>小调五声 + 和弦音锚点、m7/m9/m11 碎片、小调上叠 IV、踏音、动机发展</b>。把"一个三音的小动机"用节奏变化撑满一段，比连续十六分跑动有 soul 得多。vamp 越静，"你不弹的地方"越重要。</p>`,
  concepts:["Dorian vs Aeolian（♮6/♭6 → 大IV/小iv）","小调五声 + 和弦音","m7/m9/m11 碎片","踏音 pedal","动机发展","留白"],
  ex:["在单和弦 vamp 上<b>只用三个音 + 节奏变化</b>即兴一段。","刻意把 6 音在 ♮6/♭6 间切换，听 Dorian 大 IV 与 Aeolian 小 iv 的色彩差。"],
  daw:"做一个只有鼓贝的小调 vamp loop 自己录即兴；回听时数你“留白”了多少。",
  videos:[V("ItkmWfHWuPc","Dorian 调式大师课","把 Dorian 讲简单。"),V("yypiJSVV5Ag","Neo Soul 和弦即兴吉他课","小调色彩的即兴。"),V("KNtLCWNAYHY","Am 单和弦 Vamp 伴奏","直接拿来练的 backing。"),V("6E1BVNbn1Cs","A 小调五声：改善乐句的练习变体","让五声“唱”起来。")],
  listen:["<b>D'Angelo — The Root</b>：把“贝斯暗示的和声”和“吉他真正弹的和声”分开听"]},

 {n:15,id:"ch15",title:"Gospel 进行与半音解决",
  obj:"加入 gospel 味的张力，同时<b>保持清晰的 voice-leading</b>，并分清几种“减/属”装置。",
  body:`<p>Gospel 是 R&B/neo-soul 的"和声燃料"。核心装置：<b>IV–iv–I</b>（大转小的下行内声部）、<b>副属和弦</b>、各种<b>减和弦</b>、半音趋近的三和弦。这章你乐理强项能直接迁移，但要落到吉他的经济 voicing 上，并且<b>分清几种容易混为一谈的东西</b>：</p>
  <p>① <b>副属和弦（secondary dominant，如 V7/ii）</b>——临时把某个音级当主和弦去"属进"；② <b>减七可充当无根 V7♭9</b>（在合适语境下，dim7 可当作缺根音的 V7♭9——这是它最常见的功能之一）；③ <b>半音经过减和弦（chromatic passing dim）</b>——纯粹连接两个音级；④ <b>共同音减和弦（common-tone dim）</b>——保持一个共同音、给静止和弦加张力。听起来都"减"，功能完全不同。</p>
  <p>关键约束：这些"高级和弦"加进去时，<b>顶音线要继续唱、voice-leading 不能乱</b>。最好的练法就是把顶音固定住，让底下的和声做半音运动。</p>`,
  concepts:["IV–iv–I","副属和弦 V7/x","减七 = 无根 V7♭9","半音经过减和弦","共同音减和弦","顶音固定 + 半音运动"],
  ex:["在全部调里把 IV–iv–I 弹出来，顶音固定，再让顶音半音下行。","在 I–vi–IV–V 里分别插入<b>一个副属</b>和<b>一个半音经过减和弦</b>，并说出它们各自是哪种装置。"],
  daw:"扒一段 gospel 键盘的走向，翻译成最省音的吉他 voicing，录下来对照原版功能。",
  videos:[V("itHj9eK8X5o","Gospel 吉他进行（R&B 和弦课）","入门 gospel 走向。"),V("wgbzyARtMJY","怎么在 gospel 进行里用减和弦","减和弦的功能。"),V("sv7T0G02dl0","Gospel 经过和弦 #1：减和弦到小和弦","区分减和弦的几种用法。")],
  listen:["gospel 吉他/键盘——把键盘内声部运动，翻译成 2-3 个音的吉他握法，并标出每个减/属是哪种"]},

 {n:16,id:"ch16",title:"用 Fill 连接和弦",
  obj:"把 fill 放在<b>真正的音乐空隙</b>里，并让它<b>解决到下一个和声</b>。",
  body:`<p>业余和职业的分水岭之一，就是 fill 放哪、怎么收。规则：<b>fill 从当前和弦的某个声部出发，结束在下一个和弦的某个你选定的声部上</b>。这样它不是"炫技填空"，而是"把两个和弦缝起来"的针线。</p>
  <p>工具：<b>pickup 引句、和弦音落点、enclosure（半音上下包夹目标音）、五声到三和弦的连接、call-and-response、乐句密度控制</b>。最重要的纪律是<b>别撞人声</b>——fill 只放在人声休止处。Cornell Dupree 是祖师爷：他弹得比你以为的少，每个音都为歌服务。</p>
  <p>你的编曲脑在这里是巨大优势：把 fill 当成"为吉他写的一句 horn line"——它在哪个拍进、落在哪个和弦音、前后是什么，都要有理由。</p>`,
  concepts:["pickup 引句","和弦音落点","enclosure","五声→三和弦连接","call-and-response","乐句密度 / 不撞人声"],
  ex:["给一条人声旋律配 fill——<b>只能放在人声休止处</b>。","每个 fill 都<b>从当前和弦出发、停在下一个和弦的指定声部</b>。"],
  daw:"导入一段人声 stem，在它的空隙里录 fill；回放检查有没有撞到唱。",
  videos:[V("4P6WsGvqps4","5 个你该会的 Cornell Dupree lick","R&B fill 的祖师爷。"),V("5jaL0biKCts","Cornell Dupree & Eric Gale：4 小节乐句大师","乐句结构范本。"),V("3-ri-HlscsM","最棒的 Neo-Soul 装饰音","当代 fill 词汇。")],
  listen:["<b>Cornell Dupree / Curtis Mayfield</b> + 任意有人声的伴奏——研究 fill 怎么“让位”给唱"]}
]},

{part:"Part V · 风格、制作与独立",pno:"PART V",pdesc:"把一切放进真实唱片：精扒 D'Angelo、吸收现代精度、用 DAW 把吉他当编配层来录混，最后做出完整作品并能独立扒任何歌。",chapters:[
 {n:17,id:"ch17",title:"D'Angelo 实验室",
  obj:"学那些<b>音高与时值/配器无法分开</b>的完整声部，并用 DAW 把它们当“乐队互锁关系”研究。",
  body:`<p>到这里你已有工具，可以啃 neo-soul 的圣经了。D'Angelo《Voodoo》的吉他之所以难，是因为<b>它的"音符"离开"时值和配器"就不成立</b>——同样的谱子，feel 不对就完全不是那回事。</p>
  <p>三个精扒目标，并把<b>归属搞准确</b>：<b>《Chicken Grease》</b>（细分 + 闷音的节奏 DNA）；<b>《Spanish Joint》</b> 与 <b>《The Root》</b> 的吉他/低音其实是 <b>Charlie Hunter 用 8 弦吉他同时弹吉他和贝斯</b>——所以《The Root》不是简单的"分层小调和声"，它的<b>调性解读模糊、时值是乐队相对且刻意错位的（不是孤立可量化的）</b>，这正是它珍贵的编配课。（《Spanish Joint》你也能在 Isaiah Sharkey 与 D'Angelo 的现场版里看到另一种演绎。）</p>
  <p>方法（你的制作优势）：把这些段落放进 DAW，<b>标出每件乐器的瞬态位置</b>，对比 kick/snare/bass/guitar 的偏移；<b>静音各层</b>暴露互锁；试<b>量化 vs 原始时值</b>听差别；看<b>频率/音区归属</b>；最后用<b>更少的层</b>把 groove 重建出来。心法：D'Angelo 的 pocket 要当成<b>乐队的相对时值关系</b>来研究，而不是笼统的"拖拍"——千万别把 Cory Wong 那种网格化亮 attack 套上去。</p>`,
  concepts:["《Chicken Grease》细分+闷音","Charlie Hunter 8 弦（吉他+贝斯）","《The Root》的模糊调性/微时值","瞬态位置对比","量化 vs 原始时值","相对乐队时值（非笼统拖拍）"],
  ex:["靠耳朵重建三首各 8 小节，录下来和原版并排对比。","在 DAW 里标出 kick/snare/bass/你的吉他的瞬态偏移，再<b>不看网格</b>复现这个相对关系。"],
  daw:"用瞬态/微时值分析对照原版，静音各层看互锁；但<b>不要</b>用量化去“修正”原版或你的 take——目标是听懂、复制，不是对齐。",
  videos:[V("QxYLuEJre2c","D'Angelo《Chicken Grease》吉他课","完整拆解。"),V("N6IghgK0oQs","重现 Chicken Grease 的 groove","节奏 DNA 讲解。"),V("vhm1h8EcDEk","怎么弹 D'Angelo《Spanish Joint》（前奏）","切分入门。"),V("gJggsFFMYLs","拆解一首 D'Angelo 经典","groove 技术分析。"),V("6Ba1HFLZZR8","Isaiah Sharkey 与 D'Angelo — Spanish Joint","现场互锁的另一种演绎。")],
  listen:["<b>Chicken Grease / The Root / Spanish Joint</b>——连休止、音长、力度、声部进出一起扒，注意 Charlie Hunter 同时弹吉他+贝斯"]},

 {n:18,id:"ch18",title:"现代精度与词汇",
  obj:"吸收当代的<b>节奏精度</b>和<b>和声色彩</b>，但不丢 soul 的 phrasing。",
  body:`<p>有了经典的根，再接当代的枝。这一章对比四个人，<b>别把他们当成一种风格</b>：<b>Cory Wong</b>（16 分的精度与一致性）、<b>Mark Lettieri</b>（切分 riff 与干净）、<b>Isaiah Sharkey</b>（把 Hendrix 装饰带进当代 R&B 的词汇）、<b>Tomo Fujita</b>（慢练、feel、touch）。重点研究他们<b>落点和 articulation 的差异</b>，而不是抹成一个声音。</p>
  <p>技术补充：<b>hybrid picking（拨片+手指）、八度与三和弦的位移、密度控制</b>。一个好训练是把同一个声部用<b>三种密度</b>弹出来，但保住核心 groove——逼你分清"哪些是骨架、哪些是装饰"。</p>
  <p>再把 Part I 的精度，和一句"像人声一样松"的回应句结合：<b>精确的 16 分框架里，留一句故意松弛、会呼吸的乐句</b>。这就是当代与经典的缝合点。</p>`,
  concepts:["Cory Wong 式精度","Lettieri 式切分 riff","Sharkey 词汇","hybrid picking","八度/三和弦位移","密度控制"],
  ex:["把同一个声部用<b>三种密度</b>弹，保住核心 groove。","在精确的 16 分框架里，加<b>一句松弛、像人声的回应</b>。"],
  daw:"录三人风格的同一进行，用波形对比落点差异——把“精度”和“松弛”都变成你能调的旋钮。",
  videos:[V("uIeAS_msK1c","Cory Wong 节奏风格 3 步","现代精度。"),V("pUrCElZtN0E","Mark Lettieri 的 Soul/Funk/R&B 节奏课","切分与干净。"),V("lcn9mfMtMfs","Isaiah Sharkey 谈 Gospel R&B 乐句（Reverb）","当代词汇。"),V("32ZbUVzeLG0","Tomo Fujita 给每个学生上的那一课","feel 与慢练。")],
  listen:["<b>Cory Wong / Mark Lettieri / Isaiah Sharkey / Tomo Fujita</b>——比较他们的落点和 articulation，别当成一种风格"]},

 {n:19,id:"ch19",title:"录音中的吉他作为编配层",
  obj:"把吉他当成<b>一条要被录、被混、被安排</b>的编配层来处理——这是你作为制作人的主场。",
  body:`<p>R&B 吉他最终是要进唱片的。这一章把"演奏"接到"制作"：<b>DI 采集 vs 话筒录真箱（箱模 amp-sim 通常是处理 DI 信号）</b>的取舍、<b>延迟（latency）</b>对 pocket 的影响、<b>comping（拼接最好的 take）</b>、<b>double tracking（左右各录一遍做宽，而不是复制粘贴）</b>、<b>声像（panning）</b>、<b>EQ 与音区/频率管理</b>让吉他和键盘、人声不打架，以及 <b>re-amp（先录干 DI、之后再过箱模/真箱）</b>。</p>
  <p>对你尤其重要的一条：<b>编辑时别把 pocket "修死"</b>。量化、对齐、消噪很容易把一条有呼吸的 R&B 节奏吉他变成机械的网格——保留你在前面章节辛苦练出来的微时值。</p>
  <p>把它当"编配决定"来做：这条吉他在频谱里占哪一块？要不要 double？放左还是右？和键盘怎么分工？这些问题的答案，决定它在一首歌里是"加分"还是"添乱"。</p>`,
  concepts:["DI 采集 / 箱模处理 / 话筒录真箱","延迟对 pocket 的影响","comping 拼 take","double tracking（非复制粘贴）","声像 / EQ / 音区管理","re-amp + 编辑不修死 pocket"],
  ex:["同一段录 DI + 箱模两版，对比哪条更适合这首歌；再 double-track 一遍做左右宽。","给一条节奏吉他做 EQ，让它在有键盘的混音里“坐”得住，不和键盘抢中频。"],
  daw:"先录干 DI 留着 re-amp；comp 出最好的 take；轻量量化时<b>只修明显失误</b>，保住微时值；做单声道兼容检查。",
  videos:[V("fj_5WmCMk68","录音基础：电吉他 — 箱头与 DI","DI/话筒/箱模取舍。"),V("iu1P-cAhWJw","为什么吉他要 double-track（而不是复制粘贴）","做宽的正确方式。"),V("no3dFLZBzgg","电吉他 EQ 的 4 条规则","让吉他坐进混音。"),V("DLckVz-zwWY","录 DI 轨用于箱模与 re-amp 的 5 种方法","re-amp 工作流。")],
  listen:["对照你喜欢的 R&B 唱片：吉他在左还是右？占哪个频段？是一条还是 double？"]},

 {n:20,id:"ch20",title:"编配、扒带与作品集",
  obj:"能<b>独立</b>地学会、设计、录制并评估完整的 R&B 吉他声部——毕业即独立。",
  body:`<p>最后一章把所有线收拢成"独立能力"。你要能：<b>扒带工作流（节奏→articulation→音高→和声解读）、记谱/charting、音色匹配、分层编配、自我批评、声部减法、辨别"风格真实"与"单纯模仿"</b>。</p>
  <p>毕业作业（三个完整演奏，体现你走过的三条路）：① <b>经典 soul</b>（Cropper/Mayfield 风）；② <b>Hendrix/Mayfield 抒情 chord-melody</b>；③ <b>现代 neo-soul</b>（拖拍 + 当代色彩）。再加一项：<b>无谱扒完一整首歌</b>，然后为它写一个<b>对比性的原创吉他编配</b>。</p>
  <p>交付物（用你的制作优势，不只是"弹一遍"）：notation/TAB + 功能分析 + 分轨 <b>stem</b> + <b>编配图（arrangement map）</b> + 完整混音 + 一份<b>"修改前/后"的混音决定说明</b> + 一段文字讲清你的时值和 voicing 选择。评判标准是——<b>这把吉他放进"整张唱片"里好不好</b>，而不是孤立听好不好。这正是你作为制作人最该有的终点。</p>`,
  concepts:["扒带工作流","charting / 记谱 + 编配图","音色匹配","分层编配 + stem 交付","自我批评 / 声部减法","真实 vs 模仿"],
  ex:["做<b>三个完整演奏</b>：经典 soul / Hendrix-Mayfield 抒情 / 现代 neo-soul，各交 stem + 编配图。","<b>无谱</b>扒完一整首歌，再为它做一个对比性的原创编配，并写下混音前后的决定。"],
  daw:"做 A/B 参考、comp 多条 take、re-amp DI、检查单声道兼容、交 stem 与编配图。最终在“整张混音里”评判这把吉他。",
  videos:[V("cC5CnEVZIYc","一步步靠耳朵扒任何歌","扒带工作流。"),V("doeJQxnBIfs","我怎么用 Transcribe! 扒歌","工具实操。"),V("eJp8UPCAwqg","现代 R&B/Neo-Soul 吉他音色终极指南","音色匹配。"),V("25O3-2vOlvU","R&B 吉他音色基础：从正确设置开始","干净音色起步。")],
  listen:["你自己的录音——隔天回听，按附录 A 的 12 条逐一自查"]}
]}
];

/* ===== 增强层：过关标准 + 已核验和弦图（Codex R7 建议：过关才算完成 / 先弹后读 / 图表规范）===== */
window.PASS={
 ch1:["用同一条进行弹出 4 种角色（长音 pad / 反拍切音 / 闷音 16 分 / 旋律 fill），并说出每种适合什么歌。"],
 ch2:["同一 riff 能稳定弹出“压拍头 / 正中 / 拖拍后”三种；节拍器只放 2、4 拍时连续 2 分钟不丢拍。"],
 ch3:["同一两小节乐句用 5 种 articulation 弹出明显区别；干净音色干录、无意外弦噪。"],
 ch4:["在 3 个随机调用“最近转位”弹 I–IV–V，每弹一个都能报出 R/3/5 的位置和顶音。"],
 ch5:["在 I–IV–V–I 上把顶音线固定成 3–4–5–3，连贯不卡，并能说出每步顶音怎么走。"],
 ch6:["把一条 4 小节声部无谱移到 3 个远关系调（如 F#、E♭），音区和顶音轮廓不丢。"],
 ch7:["在 D 和弦上做出 sus2→3 与 sus4→3 的解决；根音/和弦落强拍、后面留出“人声”空间。"],
 ch8:["用平行六度连接 I→IV，并能说出每个双音上下两音各是什么、解决到哪。"],
 ch9:["用只有两个音的形状，给一句人声写出 4 小节“回应”，克制、有留白。"],
 ch10:["把一串扩展和弦先只弹 guide tone(3+7)，再各加一个色彩音；在鼓贝上听不浑。"],
 ch11:["为同一条进行写出低/中/高三条互不打架的吉他声部。"],
 ch12:["在 I–vi–ii–V 上把一条 4 小节声部用反复/减法/位移/问答，发展出有起伏的一段。"],
 ch13:["在一个属九 vamp 上做闷音切分 groove，并用大小调五声混用即兴一段问答。"],
 ch14:["在单和弦小调 vamp 上只用 3 个音 + 节奏即兴；能刻意切换 Dorian(大IV)/Aeolian(小iv) 色彩。"],
 ch15:["在 I–vi–IV–V 里插入一个副属 + 一个半音经过减和弦，并说出它们各自是哪种装置。"],
 ch16:["给一条人声只在休止处放 fill；每个 fill 从当前和弦出发、停在下一个和弦你指定的声部上。"],
 ch17:["靠耳朵重建《Chicken Grease》8 小节，录下来和原版并排，落点接近、互锁成立。"],
 ch18:["把同一声部用三种密度弹、保住核心 groove；并在精确 16 分里加一句松弛的人声式回应。"],
 ch19:["同段录 DI + 箱模两版对比；double-track 做宽；EQ 让吉他在有键盘的混音里不抢中频。"],
 ch20:["交出三个完整演奏（经典 soul / Hendrix-Mayfield 抒情 / 现代 neo-soul）+ 一首无谱扒带 + stem/编配图/混音决定说明。"]
};

window.SHAPES={
 ch4:[
  {frets:[null,null,null,0,1,0],root:"C",showNotes:true,markTop:true,title:"C 大三 · 二转",caption:"弦组 1-2-3 · 5音在下 · 顶音 <b>E（3音）</b>"},
  {frets:[null,null,null,5,5,3],base:3,root:"C",showNotes:true,markTop:true,title:"C 大三 · 根位",caption:"弦组 1-2-3 · 根音在下 · 顶音 <b>G（5音）</b>"},
  {frets:[null,null,null,9,8,8],base:8,root:"C",showNotes:true,markTop:true,title:"C 大三 · 一转",caption:"弦组 1-2-3 · 3音在下 · 顶音 <b>C（根）</b>"},
  {frets:[null,null,null,5,4,3],base:3,root:"C",showNotes:true,markTop:true,title:"C 小三 · 根位",caption:"把上面 C 大三根位的中间音 E 降到 E♭，就成小三和弦"},
  {frets:[null,null,7,6,5,null],base:5,root:"A",showNotes:true,markTop:true,title:"A 大三 · 根位",caption:"<b>换到弦组 2-3-4</b>：同一套“三和弦+转位”思路平移过来"},
  {frets:[null,null,11,9,10,null],base:9,root:"A",showNotes:true,markTop:true,title:"A 大三 · 一转",caption:"弦组 2-3-4 · 顶音 A（根）"},
  {frets:[null,null,2,2,2,null],root:"A",showNotes:true,markTop:true,title:"A 大三 · 二转",caption:"弦组 2-3-4 · 顶音 C#（3音）"}
 ],
 ch7:[
  {frets:[null,null,0,2,3,0],root:"D",showNotes:true,markTop:true,title:"Dsus2",caption:"高音是 <b>E（2/9度）</b>"},
  {frets:[null,null,0,2,3,2],root:"D",showNotes:true,markTop:true,title:"D 大三",caption:"高音解决到 <b>F#（3音）</b> —— 这就是 sus→3"},
  {frets:[null,null,0,2,3,3],root:"D",showNotes:true,markTop:true,title:"Dsus4",caption:"高音是 <b>G（4度）</b>，往下解决回 F#"}
 ],
 ch8:[
  {frets:[null,null,null,0,null,0],showNotes:true,title:"六度 ①",caption:"弦组 3+1（跳过 B 弦）· G + E"},
  {frets:[null,null,null,2,null,2],showNotes:true,title:"六度 ②",caption:"上滑两品 · A + F#"},
  {frets:[null,null,null,5,null,5],base:5,showNotes:true,title:"六度 ③",caption:"再上滑 · C + A —— 平行六度勾勒和声"}
 ],
 ch10:[
  {frets:[null,3,2,4,5,null],base:2,root:"C",showNotes:true,title:"Cmaj7 · shell",caption:"只留 <b>根·3·7（guide tone）</b>，省 5 音 —— 清晰不浑"},
  {frets:[null,3,1,3,4,null],root:"C",showNotes:true,title:"Cm7 · shell",caption:"根·♭3·♭7"},
  {frets:[null,3,2,3,5,null],base:2,root:"C",showNotes:true,title:"C7 · shell",caption:"根·3·♭7 —— 加一个 9 度(D)就成 C9"}
 ],
 ch13:[
  {frets:[null,3,2,3,3,null],root:"C",showNotes:true,title:"C9（可移动）",caption:"根在 5 弦的 funk 九和弦 · 平移即换调"},
  {frets:[0,2,0,1,0,2],root:"E",showNotes:true,title:"E9（开放）",caption:"James Brown 式属九 · soul/funk 的招牌色"}
 ]
};

/* 合并：把 PASS / SHAPES 挂到对应章节对象上 */
(function(){
 BOOK.forEach(function(part){
  part.chapters.forEach(function(c){
   if(window.PASS[c.id]) c.passCheck=window.PASS[c.id];
   if(window.SHAPES[c.id]) c.shapes=window.SHAPES[c.id];
  });
 });
})();
