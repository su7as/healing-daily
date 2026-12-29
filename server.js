const http = require('http');

const QUOTES = [
  '慢下来，也是一种前进。',
  '雨声落在窗上，世界慢了下来。',
  '阳光穿过树林，风也变得温柔。',
  '海浪一遍遍来，又一遍遍退去。',
  '雪夜里，总有一盏灯为你亮着。',
  '星星不说话，却陪了你一整夜。',
  '泡一杯热茶，今天就先到这里吧。',
  '你不必赶路，风景会等你。',
  '把心放轻一点，日子就宽一点。',
  '云走得很慢，像在陪你散步。',
  '累了就歇一歇，山不会跑掉。',
  '清晨的第一口空气，是新的开始。',
  '花开有期，你也有自己的时节。',
  '听一首老歌，和过去和解。',
  '窗外的月亮，替你守着夜晚。',
  '一步一步来，也能走很远。',
  '把烦恼写在沙滩上，让海带走。',
  '今天的你，已经很努力了。',
  '风会记得，每一朵花的香气。',
  '给自己留一盏灯，晚归也不怕黑。',
  '溪水不争，却能穿过石头。',
  '睡个好觉，明天又是晴天。',
  '你笑起来的样子，是最好的天气。',
  '日子平淡，也藏着小小的甜。',
  '远山含黛，像一幅没干的画。',
  '把时间分给睡眠，分给热爱。',
  '落叶不是结束，是大地的收藏。',
  '心若向阳，处处都是光。',
  '一碗热汤，能治愈半个冬天。',
  '慢慢来，好事都在路上。',
  '抬头看看天，烦恼就小了。',
  '你走过的路，都会开花。',
  '安静地坐一会儿，和自己聊聊。',
  '春风十里，不如你眉眼带笑。',
  '把今天过好，就是最好的答案。',
  '海的那边，有你想去的地方。',
  '一盏茶，一本书，一下午。',
  '愿你眼里有光，心中有爱。',
  '风停了，树叶还在轻轻摇。',
  '不必完美，真实就很好。',
  '晨光熹微，万物可爱。',
  '把心事说给晚风听，它会保密。',
  '你值得被温柔以待，包括被自己。',
  '山间有雾，像梦还没醒。',
  '吃一颗糖，生活就甜了一点。',
  '远方的汽笛，载着思念出发。',
  '静下心来，听听自己的声音。',
  '每一朵云，都曾经迷路。',
  '愿你的每一天，都被阳光叫醒。',
  '小小的幸福，藏在日常里。',
  '雨后天晴，彩虹会来敲门。',
  '把日子过成诗，不必押韵。',
  '你若安好，便是晴天。',
  '萤火虫的光，也能照亮小路。',
  '给生活留一点空白，才有呼吸感。',
  '秋天的第一片叶，落在你肩上。',
  '愿你历经千帆，归来仍是少年。',
  '一杯咖啡的时间，足够想通很多事。',
  '夜色温柔，你也温柔。',
  '明天见，是最温暖的约定。',
];

function shanghaiDate() {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit',
  }).formatToParts(new Date());
  const get = (t) => parts.find((p) => p.type === t).value;
  return `${get('year')}-${get('month')}-${get('day')}`;
}

function quoteForDate(dateStr) {
  let hash = 0;
  for (const ch of dateStr) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return QUOTES[hash % QUOTES.length];
}

function page(dateStr, quote) {
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>每日一句 · 治愈文案</title>
<style>
  * { margin:0; padding:0; box-sizing:border-box; }
  body {
    min-height:100vh; display:flex; align-items:center; justify-content:center;
    font-family:"PingFang SC","Microsoft YaHei",sans-serif; color:#3d3630;
    background:linear-gradient(160deg,#fdf3e7 0%,#f7e3d3 45%,#e8d5e8 100%);
    padding:24px;
  }
  .card { text-align:center; max-width:640px; }
  .date { font-size:15px; letter-spacing:.35em; color:#a08b7a; margin-bottom:28px; }
  .quote { font-size:clamp(28px,6vw,44px); line-height:1.6; font-weight:500; }
  .line { width:56px; height:3px; border-radius:2px; background:#d9a679; margin:36px auto; }
  .sub { font-size:14px; color:#a08b7a; letter-spacing:.2em; }
  button {
    margin-top:40px; padding:10px 28px; font-size:14px; letter-spacing:.15em;
    color:#8a6d55; background:rgba(255,255,255,.55); border:1px solid #d9c3ae;
    border-radius:999px; cursor:pointer;
  }
  button:hover { background:rgba(255,255,255,.85); }
</style>
</head>
<body>
  <div class="card">
    <div class="date">${dateStr}</div>
    <div class="quote" id="quote">${quote}</div>
    <div class="line"></div>
    <div class="sub">每 日 一 句 · 慢 下 来</div>
    <button onclick="copyQuote()">复 制 这 一 句</button>
  </div>
<script>
  function copyQuote() {
    navigator.clipboard.writeText(document.getElementById('quote').textContent).then(() => {
      const b = document.querySelector('button');
      b.textContent = '已 复 制';
      setTimeout(() => { b.textContent = '复 制 这 一 句'; }, 1500);
    });
  }
</script>
</body>
</html>`;
}

const server = http.createServer((req, res) => {
  const dateStr = shanghaiDate();
  const quote = quoteForDate(dateStr);
  if (req.url === '/api/today') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ date: dateStr, quote }));
  } else if (req.url === '/api/random') {
    const q = QUOTES[Math.floor(Math.random() * QUOTES.length)];
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ quote: q }));
  } else if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end('ok');
  } else {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(page(dateStr, quote));
  }
});

const port = process.env.PORT || 3000;
server.listen(port, '0.0.0.0', () => {
  console.log(`healing-daily listening on ${port}`);
});
