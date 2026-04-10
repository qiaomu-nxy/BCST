(function () {
  "use strict";

  const TYPE_KEYS = ["PENG", "KENG", "ZUO", "LA", "ZUI", "YU", "CAI", "XU"];
  const TIE_ORDER = ["PENG", "KENG", "ZUO", "LA", "ZUI", "YU", "CAI", "XU"];

  function emptyScores() {
    return { PENG: 0, KENG: 0, ZUO: 0, LA: 0, ZUI: 0, YU: 0, CAI: 0, XU: 0 };
  }

  function addScores(target, delta) {
    if (!delta) return;
    for (const k of TYPE_KEYS) {
      target[k] += delta[k] || 0;
    }
  }

  const TYPE_INFO = {
    PENG: {
      name: "碰瓷欧皇",
      desc: "做啥都容易出稀有贵客，开业结束爱串门，全服最欧的那桌好像永远有你一位。",
      note: "系统备注：建议低调，否则容易被朋友拉黑（开玩笑的）。",
    },
    KENG: {
      name: "坑池非酋",
      desc: "玉璧十万又如何，该不出还是不出——你已经把「佛系」练成了被动技能。",
      note: "系统备注：保底会来的，在你最需要它装死的时候。",
    },
    ZUO: {
      name: "作业狂魔",
      desc: "厨神大赛先抄为敬，攻略贴收藏比菜谱还多，效率拉满，脑子偶尔放假。",
      note: "系统备注：大佬辛苦了，下次还带带我。",
    },
    LA: {
      name: "开业结束拉拉人",
      desc: "光环厨、拉拉队、仪式感，开业结束来了就像过年，场面必须给你撑满。",
      note: "系统备注：开业结束说你很有礼貌（并没有真说）。",
    },
    ZUI: {
      name: "小破炒嘴强",
      desc: "一边骂一边玩，爱得最深，嘴最硬，评论区没有你就少了灵魂。",
      note: "系统备注：身体比嘴巴诚实，这我们都知道。",
    },
    YU: {
      name: "玉璧战神",
      desc: "攒玉如命，花玉如流水，池子不空不罢休，资源栏是你的心电图。",
      note: "系统备注：玉璧不会消失，只是换了一种方式陪你。",
    },
    CAI: {
      name: "1417 自嘲菜",
      desc: "遇事不决先自嘲，包起来能卖 1417 的那种乐观，爆炒第一心态王。",
      note: "系统备注：你很好，是小破炒高攀了。",
    },
    XU: {
      name: "服务器许愿人",
      desc: "卡顿回档维护三连，你一边骂一边许愿补偿，又爱又恨本人。",
      note: "系统备注：服务器听见你了，它选择延迟响应。",
    },
  };

  const EGG_LINES = [
    "离谱加餐鉴定：你的脑洞比厨神大赛还难抄。",
    "系统检测到你的离谱浓度超标，建议把玉璧上交给情绪管理。",
    "开业结束刚托梦说：你再选这么奇怪，他就不来了——假的，他还会来。",
    "抽坑物理学挂科警告：本题不计分，但计入「笑出声」成就。",
    "服务器风扇为你的无厘头答案多转了两圈，以示尊重。",
    "御膳房表示：这份答案配方非法，但允许上桌。",
    "玉璧在梦里给你点了个赞，又默默撤回了。",
    "皇帝撒币办表示：你的选项已超出预算，下次一定。",
  ];

  /** @type {{ title: string, segment: 'main'|'bonus', choices: { text: string, main?: Record<string, number> }[] }[]} */
  const QUESTIONS = [
    {
      segment: "main",
      title:
        "邮件红点亮了，活动结算、补偿、签到杂七杂八凑出一笔玉璧。你刚关掉弹窗，手指还停留在屏幕上——此刻你心里最先冒出来的是哪种念头？",
      choices: [
        { text: "先囤着：池子不熟、概率没算清楚之前，我绝不把玉璧交给命运。", main: { YU: 3 } },
        { text: "池子只要开了，就先抽为敬：犹豫一秒都是对池子的不尊重。", main: { YU: 2, KENG: 2 } },
        { text: "打开计算器/小本本，先把离保底还有几发、值不值得下池算明白。", main: { ZUO: 2, YU: 1 } },
        { text: "截图丢群里：「兄弟们帮我看看，这算欧还是算非？」", main: { ZUI: 3 } },
      ],
    },
    {
      segment: "main",
      title:
        "预告图发了，新池子/新厨师的名字你念了三遍还没记住，但社区已经开始吵架。你会怎么安排自己的下一步？",
      choices: [
        { text: "图鉴缺口像眼里进沙子：这次不下，我晚上睡不着。", main: { YU: 3 } },
        { text: "先蹲大佬测评、等风评稳定，再决定玉璧往哪流。", main: { ZUO: 3 } },
        { text: "白嫖券和白嫖玉先上场，能出就出，不出就当为世界和平做贡献。", main: { KENG: 3 } },
        { text: "不急着动刀：先把梗图、吐槽贴、整活评论刷一圈，快乐也是收益。", main: { ZUI: 3 } },
      ],
    },
    {
      segment: "main",
      title:
        "厨神大赛的截止时间像悬在头顶的钟。你看着别人的摆盘截图，又看看自己仓库里那一堆「好像能用又好像不能」的厨师。你会怎么做？",
      choices: [
        { text: "直接抄大佬作业：摆盘对齐，最多改个边角假装自己思考过。", main: { ZUO: 3 } },
        { text: "自己算收益、自己试错：过程痛苦，但通关那一刻很爽。", main: { PENG: 1, YU: 1 } },
        { text: "随缘交一份：参与感到了就行，排名交给命运。", main: { KENG: 2, CAI: 2 } },
        { text: "先骂一句「这什么阴间规则」，然后老老实实打开攻略开始抄。", main: { ZUI: 2, ZUO: 2 } },
      ],
    },
    {
      segment: "main",
      title:
        "开业结束提示弹出来的时候，你正在切屏回消息/刚开了一局别的。那一刻你的真实操作更接近哪一种？",
      choices: [
        { text: "立刻进入「接待模式」：光环、拉拉队、仪式感拉满，开业结束来了就得有排面。", main: { LA: 3 } },
        { text: "不上花里胡哨，主力队直接压上去：效率第一，别耽误我下一件事。", main: { YU: 2 } },
        { text: "经常忙到忘记接待，等想起来才补救：开业结束应该……能理解吧？", main: { KENG: 2, CAI: 1 } },
        { text: "先截图发群：「又来了又来了」，然后再决定怎么摆。", main: { ZUI: 2 } },
      ],
    },
    {
      segment: "main",
      title:
        "你本来只是随手碰瓷，结果屏幕上跳出稀有贵客，音效都像在嘲笑你的侥幸。那一瞬间你的内心戏是？",
      choices: [
        { text: "理所当然：今天也是我，贵客爱我，池子也爱我。", main: { PENG: 3 } },
        { text: "愣住三秒：这是不是回档？我是不是活在平行宇宙？", main: { PENG: 1, KENG: 2 } },
        { text: "立刻发帖晒：标题要带 emoji，评论区还要装作很淡定。", main: { PENG: 2, ZUI: 1 } },
        { text: "表面平静，心里已经在想：这次欧了，下次是不是要还债。", main: { KENG: 3 } },
      ],
    },
    {
      segment: "bonus",
      title:
        "你刚想关游戏，屏幕上弹出一行烫金小字：皇帝办公厅给你下发了「四字御撰称号」。御笔只能写四个字，你最愿意接单的是哪一款？",
      choices: [
        { text: "「玉璧管够」——最好是动词意义上的管够，不是形容词。" },
        { text: "「池子必出」——出了算我赢，不出算官方记叙文写跑题。" },
        { text: "「全体失忆」——包括刚才保底歪掉的那段记忆。" },
        { text: "「再发十连」——暗示就是明示，暗示完请直接发我邮箱。" },
      ],
    },
    {
      segment: "main",
      title:
        "保底吃满、连歪、玉璧像漏水一样消失。你盯着空荡荡的资源栏，下一步更符合你？",
      choices: [
        { text: "清空就清空，下次池子我还来：抽坑一时爽，一直抽坑……再说。", main: { YU: 2, KENG: 2 } },
        { text: "一边骂小破炒一边点下一步：嘴是硬的，手是诚实的。", main: { ZUI: 3 } },
        { text: "卸载、发誓退游、三天后又默默下回来：爱恨交织，主打一个纠缠。", main: { XU: 3 } },
        { text: "自嘲拉满：「我就是包起来能卖 1417 的菜」，说完继续玩。", main: { CAI: 3 } },
      ],
    },
    {
      segment: "main",
      title:
        "周常、日常、活动任务像四大天王一样蹲在你日程表上。你通常怎么跟它们相处？",
      choices: [
        { text: "闹钟对齐，能清的全清：少做一个我都难受。", main: { ZUO: 2, YU: 1 } },
        { text: "能做多少算多少：人生苦短，别跟任务结婚。", main: { KENG: 2, CAI: 2 } },
        { text: "只啃高收益，其余任务在我眼里是空气。", main: { YU: 2, LA: 1 } },
        { text: "全靠自己硬扛：闹钟和备忘录当队友，清完还要吐槽一句真肝。", main: { ZUI: 2 } },
      ],
    },
    {
      segment: "main",
      title: "资源有限，厨师却越攒越多。如果要你选一条长期路线，你更偏向？",
      choices: [
        { text: "先把光环厨、拉拉队体系铺起来：场面好看，心里踏实。", main: { LA: 3 } },
        { text: "只练版本答案：强才是硬道理，别的以后再说。", main: { YU: 2 } },
        { text: "谁立绘好看、谁语音可爱就养谁：强度是暂时的，好看是永远的。", main: { CAI: 3 } },
        { text: "打开攻略一步一步照做：我怕走弯路，更怕后悔。", main: { ZUO: 3 } },
      ],
    },
    {
      segment: "main",
      title:
        "官方公告更新了，字数不多，但每个字都像在试探你的耐心。你的第一反应更接近？",
      choices: [
        { text: "直奔评论区团建：吐槽、玩梗、阴阳怪气，三选一或我全都要。", main: { ZUI: 3 } },
        { text: "看完拉倒：不留言、不点赞，情绪留在心里。", main: { KENG: 2 } },
        { text: "先担心服务器稳不稳，再担心公告有没有错别字：创伤后应激了属于是。", main: { XU: 2, ZUI: 2 } },
        { text: "只要发玉、发券，就是好公告：别的我可以暂时失忆。", main: { YU: 3 } },
      ],
    },
    {
      segment: "main",
      title:
        "限时坑池开了，社区里有人晒欧，有人晒非，有人在写小作文。你会怎么参与这场集体上头？",
      choices: [
        { text: "有坑就跳：上头也是游戏体验的一部分，快乐第一。", main: { YU: 3 } },
        { text: "只抽保值款，其余池子当我看不见：我要的是稳稳的幸福。", main: { YU: 2, KENG: 1 } },
        { text: "看别人抽就等于我抽：视频云抽卡，情绪稳定还省钱。", main: { KENG: 2, CAI: 2 } },
        { text: "抽完开始复盘写小作文：分析概率、分析心态，分析小破炒到底爱不爱我。", main: { ZUI: 3, CAI: 1 } },
      ],
    },
    {
      segment: "main",
      title: "打开 TapTap/论坛，你更像哪一种常驻生物？",
      choices: [
        { text: "高频发帖求作业、求配队、求大佬捞我：抄得到就是赚到。", main: { ZUO: 3 } },
        { text: "常年潜水看戏：点赞都懒得点，但瓜一个不落。", main: { KENG: 2 } },
        { text: "专门收藏梗图、金句、神回复：手机相册里一半都是小破炒。", main: { CAI: 2, ZUI: 2 } },
        { text: "偶尔写长文攻略：我不是来抄的，我是来当老师的。", main: { PENG: 2 } },
      ],
    },
    {
      segment: "main",
      title: "要给客栈、厨师、编队起名字了。你的起名哲学是？",
      choices: [
        { text: "谐音梗拉满，越离谱越好：名字不重要，笑出声才重要。", main: { CAI: 3 } },
        { text: "系统随机，能认就行：起名浪费时间，不如多炒一盘菜。", main: { KENG: 2 } },
        { text: "影视梗、网梗、群友梗直接挪用：起名是为了社交对接暗号。", main: { ZUI: 2 } },
        { text: "正经古风、端正大方：整活可以，但不要整到我的招牌上。", main: { KENG: 2, YU: 1 } },
      ],
    },
    {
      segment: "bonus",
      title:
        "某天深夜，加载条卡路在 99%，像在对你说它也有心事。如果结算界面忽然长出嘴巴，它开口的第一句最像什么？",
      choices: [
        { text: "恭喜，你又多了一名厨师的「光泽」——具体是什么光泽别问，问就是玄学。" },
        { text: "今天也是中国字认识我的一天，你再读一遍公告试试？" },
        { text: "别着急，服务器只是想和你多聊一会儿天而已。" },
        { text: "报错也是一种沉浸式体验：请把断线当成氛围组。" },
      ],
    },
    {
      segment: "main",
      title: "卡顿、掉线、回档、维护公告三连。你一边等重连一边在心里做什么？",
      choices: [
        { text: "立刻许愿：要不……再发点补偿？我真的会谢。", main: { XU: 3 } },
        { text: "先骂一轮，骂完继续玩：情绪释放完毕，账号还在。", main: { ZUI: 3 } },
        { text: "趁机关机休息：服务器救我狗命，今天少肝一点。", main: { CAI: 2, KENG: 1 } },
        { text: "去官号下面理性反馈：列步骤、贴截图，争取让问题真的被看见。", main: { KENG: 2 } },
      ],
    },
    {
      segment: "main",
      title:
        "活动页又红了：礼包、累充、限定厨师轮番弹窗，像商量好了一样挤在你脸上。小破炒一开氪金活动，你心里最先冒出来的是哪种操作？",
      choices: [
        {
          text: "一分不氪，白嫖到底：氪出去的一分钱都算我输，特效当免费壁纸看看就好。",
          main: { KENG: 2, CAI: 2 },
        },
        {
          text: "理性下单：只买刚需，限定该拿就拿，玉璧包也算清楚，绝不跟风上头。",
          main: { YU: 2, ZUO: 2 },
        },
        {
          text: "一眼心动就付款，付完对着账单进入贤者时间：我刚才到底在干嘛？",
          main: { YU: 2, ZUI: 2 },
        },
        {
          text: "社交同步：群里氪我就跟一点，全员白嫖我也躺平，主打一个不离不弃。",
          main: { ZUI: 2, KENG: 1 },
        },
      ],
    },
    {
      segment: "main",
      title:
        "餐厅终于能折腾装修了，家具、皮肤、限定摆件在仓库里躺到长蘑菇。真要摆上桌时，你更想把它弄成什么样？",
      choices: [
        {
          text: "系统默认就挺好：懒得换、懒得拖，能开张干活就行，装修是最末顺位。",
          main: { KENG: 2, ZUO: 1 },
        },
        {
          text: "当成样板间打磨：色系对齐、动线舒服，截图发朋友圈前先自己看一百遍。",
          main: { LA: 2, CAI: 2 },
        },
        {
          text: "限定装修皮肤能上就上，花钱也要排面：可以不实用，但不能不闪。",
          main: { YU: 2, LA: 1 },
        },
        {
          text: "乱中有序是我的序：想到哪摆哪，自己看着爽最重要，别人看不懂算他们没品味。",
          main: { ZUI: 2, CAI: 1 },
        },
      ],
    },
    {
      segment: "main",
      title: "如果必须用一句话形容你和小破炒的关系，你会选哪句？（四选一）",
      choices: [
        { text: "欧气是我，开业结束是我，碰瓷是我，阳光也是我。", main: { PENG: 3 } },
        { text: "非久了，心态稳如老狗：不出是正常的，出了才是新闻。", main: { KENG: 3 } },
        { text: "没有作业我可能真的玩不下去：谢谢大佬，大佬辛苦了。", main: { ZUO: 3 } },
        { text: "嘴上说破游，卸载又重装：身体比嘴巴诚实一万倍。", main: { ZUI: 3 } },
      ],
    },
    {
      segment: "bonus",
      title:
        "深夜，你盯着资源栏发呆，忽然听见一声极小的叹息——如果玉璧也会做梦，那它最可能梦见自己在干什么？",
      choices: [
        { text: "在保底里做仰卧起坐，越做越沉，越做越像人生。" },
        { text: "被皇帝当瓜子嗑：嗑完咂咂嘴，还要问「再来一包」。" },
        { text: "和开业结束抢广场舞 C 位，音响是服务器风扇声，节拍全看延迟。" },
        { text: "在厨神大赛上当「雪糕刺客」，融化前对着全场喊：「我值 1417！」" },
      ],
    },
    {
      segment: "bonus",
      title:
        "科学老师请假了，现在由你来解释「抽坑」。请从下面选一个不保证正确、但听起来很正式的物理学答案。",
      choices: [
        { text: "量子纠缠：你按下抽卡的那一刻，全世界的海豹同时对你微笑。" },
        { text: "热力学第二定律：欧气应当不可逆地流向我——但系统提示报错。" },
        { text: "相对论：保底越近，公告加载越慢，时间膨胀发生在充值按钮上。" },
        { text: "玄学第一定律：坑是有灵魂的，它正隔着屏幕给你比心，顺便拿走你的玉璧。" },
      ],
    },
    {
      segment: "bonus",
      title:
        "朋友问你：「爆炒到底是个啥？」你不想正经回答，于是打了个比方。下面哪一句最像你？",
      choices: [
        { text: "一锅永远熬不出头的老卤：越熬越香，也越熬越怀疑自己。" },
        { text: "服务器上延迟发射的烟花：等我退休那天，它才会「砰」。" },
        { text: "被开业结束搂着脖子说「再来一单」，我小声说「先让我抄个作业」。" },
        { text: "公告里的错别字成精了，在开 party，还给我发邀请函。" },
      ],
    },
  ];

  const TOTAL = QUESTIONS.length;

  const el = {
    home: document.getElementById("screen-home"),
    quiz: document.getElementById("screen-quiz"),
    result: document.getElementById("screen-result"),
    btnStart: document.getElementById("btn-start"),
    btnBack: document.getElementById("btn-back-home"),
    btnSubmit: document.getElementById("btn-submit"),
    btnRetry: document.getElementById("btn-retry"),
    btnHome: document.getElementById("btn-home"),
    progressBar: document.getElementById("progress-bar"),
    progressText: document.getElementById("progress-text"),
    questionsList: document.getElementById("questions-list"),
    resultTease: document.getElementById("result-tease"),
    resultVisual: document.getElementById("result-visual"),
    resultPlaceholder: document.getElementById("result-placeholder"),
    resultTypeCode: document.getElementById("result-type-code"),
    resultTypeImg: document.getElementById("result-type-img"),
    resultTypeName: document.getElementById("result-type-name"),
    resultMatch: document.getElementById("result-match"),
    resultNote: document.getElementById("result-note"),
    resultEgg: document.getElementById("result-egg"),
    resultDesc: document.getElementById("result-desc"),
    resultSecond: document.getElementById("result-second"),
  };

  let mainScores = emptyScores();
  /** @type {number[]} */
  let bonusPick = [];
  /** @type {(number|null)[]} */
  let answers = [];

  function showScreen(name) {
    el.home.hidden = name !== "home";
    el.quiz.hidden = name !== "quiz";
    el.result.hidden = name !== "result";
  }

  function rankTypes(scores) {
    return TYPE_KEYS.slice().sort((a, b) => {
      if (scores[b] !== scores[a]) return scores[b] - scores[a];
      return TIE_ORDER.indexOf(a) - TIE_ORDER.indexOf(b);
    });
  }

  function matchPercent(scores) {
    const ranked = rankTypes(scores);
    const first = scores[ranked[0]];
    const second = scores[ranked[1]];
    const gap = first - second;
    const pct = Math.min(99, Math.max(82, Math.round(75 + gap * 1.8)));
    return pct;
  }

  function eggLine() {
    if (bonusPick.length !== 5) return "";
    var h = 0;
    for (var i = 0; i < 5; i++) {
      h = (h * 5 + bonusPick[i]) % 1000003;
    }
    return EGG_LINES[h % EGG_LINES.length];
  }

  function tryLoadTypeImage(code) {
    const wrap = el.resultVisual;
    const img = el.resultTypeImg;
    wrap.classList.remove("has-image");
    img.hidden = true;
    img.removeAttribute("src");
    img.alt = "";

    const exts = ["png", "webp", "jpg", "jpeg"];
    let i = 0;

    function next() {
      if (i >= exts.length) {
        el.resultPlaceholder.hidden = false;
        return;
      }
      const url = "images/" + code + "." + exts[i];
      const probe = new Image();
      probe.onload = function () {
        img.src = url;
        img.alt = TYPE_INFO[code].name + " 配图";
        img.hidden = false;
        wrap.classList.add("has-image");
        el.resultPlaceholder.hidden = true;
      };
      probe.onerror = function () {
        i += 1;
        next();
      };
      probe.src = url;
    }

    el.resultPlaceholder.hidden = false;
    next();
  }

  function renderResult() {
    const ranked = rankTypes(mainScores);
    const top = ranked[0];
    const second = ranked[1];
    const info = TYPE_INFO[top];
    const pct = matchPercent(mainScores);

    el.resultTease.textContent =
      Math.random() < 0.5 ? "怎么样，被开业结束碰瓷了吧？" : "全选完了？那我就不客气了。";
    el.resultVisual.dataset.type = top;
    el.resultTypeCode.textContent = top;
    tryLoadTypeImage(top);

    el.resultTypeName.textContent = info.name + "（" + top + "）";
    el.resultMatch.textContent = "匹配度 " + pct + "%";
    el.resultNote.textContent = info.note;
    el.resultDesc.textContent = info.desc;

    const egg = eggLine();
    el.resultEgg.textContent = egg ? "彩蛋：" + egg : "";

    const gap = mainScores[top] - mainScores[second];
    if (gap <= 8 && second) {
      const sInfo = TYPE_INFO[second];
      el.resultSecond.hidden = false;
      el.resultSecond.textContent = "你也有点像：" + sInfo.name + "（" + second + "）";
    } else {
      el.resultSecond.hidden = true;
    }

    showScreen("result");
  }

  function updateProgress() {
    var n = 0;
    for (var i = 0; i < TOTAL; i++) {
      if (answers[i] != null) n++;
    }
    var pct = Math.round((n / TOTAL) * 100);
    el.progressBar.style.width = pct + "%";
    el.progressBar.setAttribute("aria-valuenow", String(pct));
    el.progressText.textContent = n + " / " + TOTAL;
    el.btnSubmit.disabled = n < TOTAL;
  }

  function onPick(qi, ci) {
    answers[qi] = ci;
    updateProgress();
  }

  function buildQuestionsList() {
    el.questionsList.innerHTML = "";
    QUESTIONS.forEach(function (q, qi) {
      var block = document.createElement("section");
      block.className = "q-block";
      var h = document.createElement("h3");
      h.className = "q-block__title";
      h.textContent = q.title;
      block.appendChild(h);
      var fs = document.createElement("fieldset");
      fs.className = "q-fieldset";
      q.choices.forEach(function (c, ci) {
        var id = "q" + qi + "o" + ci;
        var label = document.createElement("label");
        label.className = "q-opt";
        label.setAttribute("for", id);
        var input = document.createElement("input");
        input.type = "radio";
        input.name = "bcst-q-" + qi;
        input.value = String(ci);
        input.id = id;
        input.addEventListener("change", function () {
          if (input.checked) onPick(qi, ci);
        });
        var span = document.createElement("span");
        span.className = "q-opt__text";
        span.textContent = String.fromCharCode(65 + ci) + " " + c.text;
        label.appendChild(input);
        label.appendChild(span);
        fs.appendChild(label);
      });
      block.appendChild(fs);
      el.questionsList.appendChild(block);
    });
  }

  function submitQuiz() {
    for (var k = 0; k < TOTAL; k++) {
      if (answers[k] == null) return;
    }
    mainScores = emptyScores();
    bonusPick = [];
    for (var j = 0; j < TOTAL; j++) {
      var q = QUESTIONS[j];
      var ci = answers[j];
      var choice = q.choices[ci];
      if (q.segment === "main" && choice.main) {
        addScores(mainScores, choice.main);
      }
      if (q.segment === "bonus") {
        bonusPick.push(ci);
      }
    }
    renderResult();
    window.scrollTo(0, 0);
  }

  function startQuiz() {
    mainScores = emptyScores();
    bonusPick = [];
    answers = new Array(TOTAL).fill(null);
    buildQuestionsList();
    updateProgress();
    showScreen("quiz");
    window.scrollTo(0, 0);
  }

  el.btnStart.addEventListener("click", startQuiz);
  el.btnBack.addEventListener("click", function () {
    showScreen("home");
  });
  el.btnSubmit.addEventListener("click", submitQuiz);
  el.btnRetry.addEventListener("click", startQuiz);
  el.btnHome.addEventListener("click", function () {
    showScreen("home");
  });
})();
