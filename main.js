// 游戏状态
const gameState = {
  difficulty: 'normal',
  day: 1,
  cash: 10000,
  initialCash: 10000,
  marketSentiment: 0,
  stocks: [],
  currentStockName: '',
  currentNews: null,
  tradeCount: 0,
  highestAsset: 10000,
  assetHistory: [],
  reviewItems: [],
  feeRate: 0.01,
  volatilityMultiplier: 1.0,
  todayProfit: 0
};

const difficultyConfig = {
  easy:   { initialCash: 12000, feeRate: 0,    volatilityMultiplier: 0.8,  label: '简单模式' },
  normal: { initialCash: 10000, feeRate: 0.01, volatilityMultiplier: 1.0,  label: '普通模式' },
  hard:   { initialCash: 8000,  feeRate: 0.02, volatilityMultiplier: 1.25, label: '困难模式' }
};

const riskMap = {
  '低': 0.03,
  '中': 0.06,
  '高': 0.10,
  '极高': 0.15
};

const stockTemplates = [
  { name: '奶茶科技',   initialPrice: 50, riskLevel: '中',   description: '一杯奶茶，半杯泡沫。',           icon: 'assets/icons/milktea.png' },
  { name: '宿舍电力',   initialPrice: 35, riskLevel: '低',   description: '稳定得像食堂阿姨的手。',         icon: 'assets/icons/power.png' },
  { name: 'AI炒饭',     initialPrice: 80, riskLevel: '高',   description: '发布会前暴涨，发布会后翻车。',   icon: 'assets/icons/aifriedrice.png' },
  { name: '元宇宙殡葬', initialPrice: 20, riskLevel: '极高', description: '死了都要赚。',                   icon: 'assets/icons/metafuneral.png' },
  { name: '小黑盒传媒', initialPrice: 45, riskLevel: '中',   description: '黑红也是红。',                   icon: 'assets/icons/blackbox.png' }
];

const resultConfig = {
  rooftop: {
    bg: 'assets/result-rooftop.png',
    title: '天台见',
    subtitle: '隐藏结局',
    comment: '你曾站在财富巅峰，最后却只剩晚风和沉默。'
  },
  loss: {
    bg: 'assets/result-loss.png',
    title: '韭菜退市',
    subtitle: '你努力坚持到了最后，但市场显然没打算放过你。',
    comment: '账户还在，信心没了，但至少你还活着。'
  },
  normal: {
    bg: 'assets/result-normal.png',
    title: '普通散户',
    subtitle: '平平无奇，但活下来了',
    comment: '你没暴富，也没爆仓，像大多数人一样平平淡淡地活了下来。'
  },
  stable: {
    bg: 'assets/result-stable.png',
    title: '稳健投资者',
    subtitle: '不追风口，稳中求进。',
    comment: '你没有追逐最疯狂的浪，却稳稳把账户做成了正数。'
  },
  god: {
    bg: 'assets/result-god.png',
    title: '民间股神',
    subtitle: '朋友已经开始问你明天买什么了。',
    comment: '恭喜你活成了朋友圈里的市场传奇。'
  },
  legend: {
    bg: 'assets/result-legend.png',
    title: '传奇赌狗',
    subtitle: '你不是在投资，你是在和命运掷骰子。',
    comment: '而这次，骰子恰好站在了你这边。'
  }
};

const newsList = [
  { title: '奶茶科技宣布全球开奶茶店', description: '奶茶科技宣布将在全球开设一万家奶茶店，市场反应热烈。', effects: [{ stock: '奶茶科技', min: 8, max: 16 }], marketSentimentChange: 8 },
  { title: '宿舍电力获得政府补贴', description: '宿舍电力获得新能源补贴，股价稳定上涨。', effects: [{ stock: '宿舍电力', min: 3, max: 8 }], marketSentimentChange: 4 },
  { title: 'AI炒饭发布会翻车', description: 'AI公司发布会翻车，PPT上写着"稍后上线"。AI炒饭承压，奶茶科技小幅受益。', effects: [{ stock: 'AI炒饭', min: -18, max: -8 }, { stock: '奶茶科技', min: 2, max: 6 }], marketSentimentChange: -6 },
  { title: '元宇宙殡葬概念爆火', description: '元宇宙殡葬概念突然爆火，投资者开始怀疑这到底是不是生意。', effects: [{ stock: '元宇宙殡葬', min: 15, max: 30 }], marketSentimentChange: 5 },
  { title: '小黑盒传媒签约顶流主播', description: '小黑盒传媒签下多位顶流主播，市场预期营收翻倍。', effects: [{ stock: '小黑盒传媒', min: 6, max: 14 }], marketSentimentChange: 5 },
  { title: '奶茶科技被曝光使用廉价原料', description: '奶茶科技被曝使用廉价原料，消费者纷纷表示"下次还喝"。', effects: [{ stock: '奶茶科技', min: -10, max: -4 }], marketSentimentChange: -3 },
  { title: '宿舍电力宣布涨价', description: '宿舍电力宣布电费涨价，学生群体哀嚎，股东欢呼。', effects: [{ stock: '宿舍电力', min: 4, max: 10 }], marketSentimentChange: 2 },
  { title: 'AI炒饭获得巨额融资', description: 'AI炒饭获得资本巨头领投，估值一夜翻倍。', effects: [{ stock: 'AI炒饭', min: 12, max: 22 }], marketSentimentChange: 7 },
  { title: '元宇宙殡葬监管收紧', description: '监管部门表示要规范虚拟殡葬市场，概念股集体回调。', effects: [{ stock: '元宇宙殡葬', min: -20, max: -10 }], marketSentimentChange: -5 },
  { title: '小黑盒传媒被曝数据造假', description: '小黑盒传媒被曝播放量造假，股价应声下跌。', effects: [{ stock: '小黑盒传媒', min: -12, max: -5 }], marketSentimentChange: -4 },
  { title: '奶茶科技推出联名款', description: '奶茶科技与热门IP联名，门店排起长队。', effects: [{ stock: '奶茶科技', min: 5, max: 12 }], marketSentimentChange: 4 },
  { title: '宿舍电力设备老化停电', description: '多栋宿舍因设备老化停电，学生连夜投诉。', effects: [{ stock: '宿舍电力', min: -8, max: -3 }], marketSentimentChange: -2 },
  { title: 'AI炒饭被指控抄袭', description: 'AI炒饭被竞争对手指控抄袭算法，舆论发酵。', effects: [{ stock: 'AI炒饭', min: -14, max: -6 }], marketSentimentChange: -4 },
  { title: '元宇宙殡葬推出VIP永租服务', description: '元宇宙殡葬推出"永生VIP"服务，概念超前。', effects: [{ stock: '元宇宙殡葬', min: 10, max: 20 }], marketSentimentChange: 3 },
  { title: '小黑盒传媒进军海外市场', description: '小黑盒传媒宣布进军东南亚市场，增长空间打开。', effects: [{ stock: '小黑盒传媒', min: 5, max: 12 }], marketSentimentChange: 4 },
  { title: '市场整体流动性宽松', description: '市场流动性宽松，资金涌入股市，情绪回暖。', effects: [], marketSentimentChange: 12 },
  { title: '大盘遭遇黑色星期一', description: '全球市场普跌，恐慌情绪蔓延。', effects: [], marketSentimentChange: -15 },
  { title: '韭菜日报发布牛市特刊', description: '韭菜日报头版大喊"牛市来了"，散户纷纷入场。', effects: [], marketSentimentChange: 10 },
  { title: '知名分析师喊空整个市场', description: '知名分析师发布看空报告，市场信心受挫。', effects: [], marketSentimentChange: -10 },
  { title: '央行释放积极信号', description: '央行释放积极货币政策信号，市场情绪提振。', effects: [], marketSentimentChange: 8 },
  { title: '奶茶科技CEO直播带货', description: '奶茶科技CEO亲自直播带货，销量破纪录。', effects: [{ stock: '奶茶科技', min: 7, max: 15 }], marketSentimentChange: 3 },
  { title: '宿舍电力接入新能源网络', description: '宿舍电力全面接入清洁能源网络，成本下降。', effects: [{ stock: '宿舍电力', min: 4, max: 9 }], marketSentimentChange: 3 },
  { title: 'AI炒饭机器人通过图灵测试', description: 'AI炒饭机器人通过图灵测试，科技圈震动。', effects: [{ stock: 'AI炒饭', min: 15, max: 25 }], marketSentimentChange: 8 },
  { title: '元宇宙殡葬被投诉虚假宣传', description: '用户投诉元宇宙殡葬"死都死不安宁"，监管介入。', effects: [{ stock: '元宇宙殡葬', min: -18, max: -8 }], marketSentimentChange: -6 },
  { title: '小黑盒传媒推出会员订阅', description: '小黑盒传媒推出高价会员订阅服务，用户不买账。', effects: [{ stock: '小黑盒传媒', min: -6, max: -2 }], marketSentimentChange: -2 },
  { title: '奶茶科技供应链断裂', description: '奶茶科技核心原料供应中断，多家门店缺货。', effects: [{ stock: '奶茶科技', min: -12, max: -5 }], marketSentimentChange: -4 },
  { title: '宿舍电力被收购传闻', description: '市场传闻宿舍电力将被大型能源集团收购。', effects: [{ stock: '宿舍电力', min: 6, max: 13 }], marketSentimentChange: 4 },
  { title: 'AI炒饭宣布免费试用', description: 'AI炒饭开放免费试用，用户量暴增。', effects: [{ stock: 'AI炒饭', min: 8, max: 16 }], marketSentimentChange: 5 },
  { title: '元宇宙殡葬与明星合作', description: '元宇宙殡葬签约已故明星数字形象，引发热议。', effects: [{ stock: '元宇宙殡葬', min: 12, max: 24 }], marketSentimentChange: 4 },
  { title: '小黑盒传媒被罚款', description: '小黑盒传媒因内容违规被罚款，利润承压。', effects: [{ stock: '小黑盒传媒', min: -10, max: -4 }], marketSentimentChange: -3 },
  { title: '市场传闻国家队入场', description: '市场传闻国家队开始抄底，情绪迅速升温。', effects: [], marketSentimentChange: 12 },
  { title: '外围市场大跌拖累A股', description: '外围市场大幅下跌，国内市场跟风调整。', effects: [], marketSentimentChange: -12 },
  { title: '奶茶科技进军咖啡赛道', description: '奶茶科技宣布进军咖啡市场，与多家连锁竞争。', effects: [{ stock: '奶茶科技', min: -5, max: 5 }], marketSentimentChange: 1 },
  { title: '宿舍电力获评最稳定股票', description: '财经媒体评选宿舍电力为年度最稳定股票。', effects: [{ stock: '宿舍电力', min: 3, max: 7 }], marketSentimentChange: 3 },
  { title: 'AI炒饭服务器宕机', description: 'AI炒饭服务器大面积宕机，用户体验崩坏。', effects: [{ stock: 'AI炒饭', min: -16, max: -7 }], marketSentimentChange: -5 },
  { title: '元宇宙殡葬推出NFT墓碑', description: '元宇宙殡葬推出限量NFT墓碑，炒作氛围浓厚。', effects: [{ stock: '元宇宙殡葬', min: 8, max: 18 }], marketSentimentChange: 3 },
  { title: '小黑盒传媒收购竞争对手', description: '小黑盒传媒收购主要竞争对手，市场份额提升。', effects: [{ stock: '小黑盒传媒', min: 7, max: 15 }], marketSentimentChange: 5 },
  { title: '市场整体情绪低迷', description: '成交量萎缩，市场情绪持续低迷。', effects: [], marketSentimentChange: -8 },
  { title: '大利好：减税政策落地', description: '减税政策正式落地，企业盈利预期提升。', effects: [], marketSentimentChange: 10 },
  { title: '奶茶科技被做空机构盯上', description: '知名做空机构发布针对奶茶科技的报告。', effects: [{ stock: '奶茶科技', min: -14, max: -6 }], marketSentimentChange: -5 },
  { title: '宿舍电力宣布分红', description: '宿舍电力宣布高额分红，吸引长期资金。', effects: [{ stock: '宿舍电力', min: 4, max: 9 }], marketSentimentChange: 4 },
  { title: 'AI炒饭获得专利授权', description: 'AI炒饭核心算法获得专利，护城河加深。', effects: [{ stock: 'AI炒饭', min: 9, max: 17 }], marketSentimentChange: 5 },
  { title: '元宇宙殡葬CEO跑路传闻', description: '网传元宇宙殡葬CEO跑路，公司紧急辟谣。', effects: [{ stock: '元宇宙殡葬', min: -15, max: -5 }], marketSentimentChange: -7 },
  { title: '小黑盒传媒独家播出爆款剧', description: '小黑盒传媒独播剧集成为爆款，订阅量大增。', effects: [{ stock: '小黑盒传媒', min: 10, max: 18 }], marketSentimentChange: 6 },
  { title: '市场进入震荡整理期', description: '大盘在区间内震荡，等待方向选择。', effects: [], marketSentimentChange: 0 },
  { title: '散户情绪高涨', description: '社交平台上全是晒收益的帖子，散户情绪高涨。', effects: [], marketSentimentChange: 7 },
  { title: '机构集体减仓', description: '多家机构发布减仓报告，市场承压。', effects: [], marketSentimentChange: -9 },
  { title: '奶茶科技财报超预期', description: '奶茶科技季度财报大超预期，股价跳空高开。', effects: [{ stock: '奶茶科技', min: 10, max: 20 }], marketSentimentChange: 6 },
  { title: '宿舍电力遭遇黑客攻击', description: '宿舍电力系统遭遇黑客攻击，部分地区停电。', effects: [{ stock: '宿舍电力', min: -9, max: -4 }], marketSentimentChange: -3 }
];

function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function formatMoney(value) {
  return Math.round(value).toLocaleString('zh-CN');
}

function getStockByName(name) {
  return gameState.stocks.find(s => s.name === name);
}

function getStockValue() {
  return gameState.stocks.reduce((sum, s) => sum + s.currentPrice * s.ownedAmount, 0);
}

function getTotalAsset() {
  return gameState.cash + getStockValue();
}

function getSentimentText(value) {
  if (value <= -50) return '极度恐慌';
  if (value < 0) return '谨慎观望';
  if (value < 30) return '平稳震荡';
  if (value < 60) return '热度上升';
  return '全员上头';
}

function getSentimentColor(value) {
  if (value <= -50) return '#c62828';
  if (value < 0) return '#d84315';
  if (value < 30) return '#f9a825';
  if (value < 60) return '#7cb342';
  return '#2e7d32';
}

function showScreen(name) {
  document.querySelectorAll('.screen').forEach(el => el.classList.remove('active'));
  document.getElementById(name).classList.add('active');
}

function showPopup(name) {
  document.getElementById(name).classList.add('active');
  if (name === 'review-popup') {
    renderReview();
  }
}

function hidePopup(name) {
  document.getElementById(name).classList.remove('active');
  if (name === 'review-popup' && gameState.day < 30) {
    generateNews();
    renderAll();
  }
}

function startNewGame(difficulty) {
  const config = difficultyConfig[difficulty];
  gameState.difficulty = difficulty;
  gameState.day = 1;
  gameState.cash = config.initialCash;
  gameState.initialCash = config.initialCash;
  gameState.marketSentiment = 0;
  gameState.tradeCount = 0;
  gameState.highestAsset = config.initialCash;
  gameState.assetHistory = [config.initialCash];
  gameState.reviewItems = [];
  gameState.feeRate = config.feeRate;
  gameState.volatilityMultiplier = config.volatilityMultiplier;
  gameState.todayProfit = 0;
  initStocks();
  gameState.currentStockName = gameState.stocks[0].name;
  generateNews();
  renderAll();
  showScreen('game-screen');
}

function initStocks() {
  gameState.stocks = stockTemplates.map(t => ({
    name: t.name,
    currentPrice: t.initialPrice,
    previousPrice: t.initialPrice,
    changePercent: 0,
    riskLevel: t.riskLevel,
    ownedAmount: 0,
    description: t.description,
    momentum: 0,
    icon: t.icon
  }));
}

function generateNews() {
  const index = Math.floor(Math.random() * newsList.length);
  gameState.currentNews = newsList[index];
}

function selectStock(stockName) {
  gameState.currentStockName = stockName;
  document.getElementById('trade-qty').value = 0;
  showTradeTip('');
  renderAll();
}

function buyStock(stockName, amount) {
  amount = parseInt(amount, 10);
  if (isNaN(amount) || amount <= 0) return;
  const stock = getStockByName(stockName);
  const cost = amount * stock.currentPrice * (1 + gameState.feeRate);
  if (gameState.cash < cost) {
    showTradeTip('钱包说它真的尽力了。');
    return;
  }
  gameState.cash -= cost;
  stock.ownedAmount += amount;
  gameState.tradeCount++;
  const qtyInput = document.getElementById('trade-qty');
  if (qtyInput) qtyInput.value = 0;
  showTradeTip('锅已经热了。');
  renderAll();
}

function sellStock(stockName, amount) {
  amount = parseInt(amount, 10);
  if (isNaN(amount) || amount <= 0) return;
  const stock = getStockByName(stockName);
  if (stock.ownedAmount < amount) {
    showTradeTip('你不能卖出你梦里持有的股票。');
    return;
  }
  const revenue = amount * stock.currentPrice * (1 - gameState.feeRate);
  gameState.cash += revenue;
  stock.ownedAmount -= amount;
  gameState.tradeCount++;
  const qtyInput = document.getElementById('trade-qty');
  if (qtyInput) qtyInput.value = 0;
  showTradeTip('钱包终于喘了口气。');
  renderAll();
}

function buyPercent(stockName, percent) {
  const stock = getStockByName(stockName);
  const maxShares = Math.floor(gameState.cash / (stock.currentPrice * (1 + gameState.feeRate)));
  const amount = Math.floor(maxShares * percent);
  if (amount > 0) buyStock(stockName, amount);
}

function buyMax(stockName) {
  const stock = getStockByName(stockName);
  const amount = Math.floor(gameState.cash / (stock.currentPrice * (1 + gameState.feeRate)));
  if (amount > 0) buyStock(stockName, amount);
}

function sellAll(stockName) {
  const stock = getStockByName(stockName);
  if (stock.ownedAmount > 0) sellStock(stockName, stock.ownedAmount);
}

function changeTradeQty(delta) {
  const input = document.getElementById('trade-qty');
  let value = parseInt(input.value, 10) || 0;
  value = Math.max(0, value + delta);
  input.value = value;
}

function buyCurrentStock() {
  const qty = document.getElementById('trade-qty').value;
  buyStock(gameState.currentStockName, qty);
}

function sellCurrentStock() {
  const qty = document.getElementById('trade-qty').value;
  sellStock(gameState.currentStockName, qty);
}

function buyPercentCurrent(percent) {
  buyPercent(gameState.currentStockName, percent);
}

function buyMaxCurrent() {
  buyMax(gameState.currentStockName);
}

function sellAllCurrent() {
  sellAll(gameState.currentStockName);
}

function showTradeTip(text) {
  document.getElementById('trade-tip').textContent = text;
  if (text) {
    setTimeout(() => {
      const el = document.getElementById('trade-tip');
      if (el.textContent === text) el.textContent = '';
    }, 2500);
  }
}

function nextDay() {
  simulateMarket();
  if (gameState.day < 30) {
    gameState.day++;
    generateReviewText();
    showPopup('review-popup');
  } else {
    showResult();
  }
}

function simulateMarket() {
  const previousTotalAsset = getTotalAsset();
  gameState.stocks.forEach(stock => {
    let change = 0;
    if (gameState.currentNews) {
      const effect = gameState.currentNews.effects.find(e => e.stock === stock.name);
      if (effect) change += randomBetween(effect.min, effect.max);
    }
    const riskBase = riskMap[stock.riskLevel];
    change += randomBetween(-riskBase * 100, riskBase * 100);
    change += gameState.marketSentiment * 0.05;
    change += stock.momentum * 0.3;
    stock.momentum *= 0.7;
    change *= gameState.volatilityMultiplier;

    stock.previousPrice = stock.currentPrice;
    let newPrice = stock.currentPrice * (1 + change / 100);
    newPrice = Math.max(1, newPrice);
    stock.currentPrice = Math.round(newPrice * 100) / 100;
    stock.changePercent = Math.round(((stock.currentPrice - stock.previousPrice) / stock.previousPrice) * 1000) / 10;
    stock.momentum += (stock.changePercent / 100) * 0.5;
  });

  if (gameState.currentNews) {
    gameState.marketSentiment = clamp(gameState.marketSentiment + gameState.currentNews.marketSentimentChange, -100, 100);
  }

  const stockValue = getStockValue();
  const totalAsset = gameState.cash + stockValue;
  gameState.highestAsset = Math.max(gameState.highestAsset, totalAsset);
  gameState.todayProfit = totalAsset - previousTotalAsset;
  gameState.assetHistory.push(totalAsset);
}

function generateReviewText() {
  gameState.reviewItems = gameState.stocks.map(stock => {
    const abs = Math.abs(stock.changePercent);
    let action = '';
    if (stock.changePercent >= 10) action = '暴涨';
    else if (stock.changePercent >= 3) action = '大涨';
    else if (stock.changePercent > 0) action = '小涨';
    else if (stock.changePercent === 0) action = '平收';
    else if (stock.changePercent > -3) action = '小跌';
    else if (stock.changePercent > -10) action = '大跌';
    else action = '暴跌';

    let comment = '';
    if (stock.changePercent >= 10) comment = '市场情绪被点燃。';
    else if (stock.changePercent >= 3) comment = '投资者信心增强。';
    else if (stock.changePercent > 0) comment = '表现中规中矩。';
    else if (stock.changePercent === 0) comment = '今天什么也没发生。';
    else if (stock.changePercent > -3) comment = '略有回调，不必慌张。';
    else if (stock.changePercent > -10) comment = '持有者开始犹豫了。';
    else comment = '追高玩家沉默了。';

    return {
      icon: stock.icon,
      name: stock.name,
      change: stock.changePercent,
      text: `${stock.name} ${action} ${abs.toFixed(1)}%，${comment}`
    };
  });
}

function getResultType() {
  const finalAsset = getTotalAsset();
  const finalMultiple = finalAsset / gameState.initialCash;
  const peakMultiple = gameState.highestAsset / gameState.initialCash;

  if (peakMultiple >= 3.0 && finalMultiple < 0.5) return 'rooftop';
  if (finalMultiple < 0.5) return 'loss';
  if (finalMultiple < 1.2) return 'normal';
  if (finalMultiple < 2.0) return 'stable';
  if (finalMultiple < 5.0) return 'god';
  return 'legend';
}

function showResult() {
  hidePopup('review-popup');
  const type = getResultType();
  const config = resultConfig[type];
  const finalAsset = getTotalAsset();
  const finalMultiple = finalAsset / gameState.initialCash;

  const screen = document.getElementById('result-screen');
  screen.style.backgroundImage = `url('${config.bg}')`;
  document.getElementById('result-title').textContent = config.title;
  document.getElementById('result-subtitle').textContent = config.subtitle;
  document.getElementById('result-final-asset').textContent = formatMoney(finalAsset);
  document.getElementById('result-multiple').textContent = finalMultiple.toFixed(2);
  document.getElementById('result-comment').textContent = config.comment;

  showScreen('result-screen');
}

function renderAll() {
  const stockValue = getStockValue();
  const totalAsset = gameState.cash + stockValue;
  const difficultyLabel = difficultyConfig[gameState.difficulty].label;

  document.getElementById('day-display').textContent = gameState.day;
  document.getElementById('cash-display').textContent = formatMoney(gameState.cash);
  document.getElementById('stock-value-display').textContent = formatMoney(stockValue);
  document.getElementById('total-asset-display').textContent = formatMoney(totalAsset);
  document.getElementById('difficulty-display').textContent = difficultyLabel;

  document.getElementById('asset-cash').textContent = formatMoney(gameState.cash);
  document.getElementById('asset-stock-value').textContent = formatMoney(stockValue);
  document.getElementById('asset-total').textContent = formatMoney(totalAsset);
  const profitEl = document.getElementById('asset-today-profit');
  profitEl.textContent = (gameState.todayProfit >= 0 ? '+' : '') + formatMoney(gameState.todayProfit);
  profitEl.className = 'ledger-value ' + (gameState.todayProfit >= 0 ? 'up' : 'down');

  if (gameState.currentNews) {
    document.getElementById('news-title').textContent = gameState.currentNews.title;
    document.getElementById('news-desc').textContent = gameState.currentNews.description;
  }

  renderStockList();
  renderSelectedStock();
  renderSentiment();
}

function renderStockList() {
  const list = document.getElementById('stock-list');
  list.innerHTML = '';
  gameState.stocks.forEach(stock => {
    const item = document.createElement('div');
    item.className = 'stock-item' + (stock.name === gameState.currentStockName ? ' selected' : '');
    item.onclick = () => selectStock(stock.name);

    const changeClass = stock.changePercent >= 0 ? 'up' : 'down';
    const changeSymbol = stock.changePercent >= 0 ? '+' : '';

    item.innerHTML = `
      <img class="stock-icon" src="${stock.icon}" alt="">
      <div class="stock-info">
        <div class="stock-name">${stock.name}</div>
        <div class="stock-meta">风险：${stock.riskLevel}　持仓：${stock.ownedAmount}</div>
      </div>
      <div class="stock-price-box">
        <div class="stock-price">${stock.currentPrice.toFixed(2)}</div>
        <div class="stock-change ${changeClass}"><span class="arrow ${changeClass}"></span>${changeSymbol}${stock.changePercent.toFixed(1)}%</div>
      </div>
    `;
    list.appendChild(item);
  });
}

function renderSelectedStock() {
  const stock = getStockByName(gameState.currentStockName);
  if (!stock) return;
  document.getElementById('selected-icon').src = stock.icon;
  document.getElementById('selected-name').textContent = stock.name;
  document.getElementById('selected-risk').textContent = `风险：${stock.riskLevel}`;
  document.getElementById('selected-desc').textContent = stock.description;
  const maxShares = Math.floor(gameState.cash / (stock.currentPrice * (1 + gameState.feeRate)));
  document.getElementById('selected-max').textContent = `最大可买：${maxShares} 股`;
}

function renderSentiment() {
  const text = getSentimentText(gameState.marketSentiment);
  const el = document.getElementById('sentiment-text');
  el.textContent = text;
  el.style.color = getSentimentColor(gameState.marketSentiment);

  const percent = clamp((gameState.marketSentiment + 100) / 2, 0, 100);
  document.getElementById('sentiment-marker').style.left = percent + '%';
}

function renderReview() {
  const moodEl = document.getElementById('review-mood');
  const list = document.getElementById('review-list');
  list.innerHTML = '';

  if (moodEl) {
    const isProfit = gameState.todayProfit >= 0;
    moodEl.innerHTML = `
      <img src="${isProfit ? 'assets/leek-happy.png' : 'assets/leek-sad.png'}" alt="">
      <img src="${isProfit ? 'assets/arrow-up-big.png' : 'assets/arrow-down-big.png'}" alt="">
      <span class="mood-text">今日${isProfit ? '盈利' : '亏损'} ${formatMoney(Math.abs(gameState.todayProfit))}</span>
    `;
  }

  if (gameState.currentNews) {
    const newsItem = document.createElement('div');
    newsItem.className = 'review-item';
    newsItem.innerHTML = `<div class="review-text"><strong>今日新闻：</strong>${gameState.currentNews.title} — ${gameState.currentNews.description}</div>`;
    list.appendChild(newsItem);
  }
  gameState.reviewItems.forEach(item => {
    const div = document.createElement('div');
    div.className = 'review-item';
    const changeClass = item.change >= 0 ? 'up' : 'down';
    div.innerHTML = `
      <img src="${item.icon}" alt="">
      <div class="review-text">${item.text.replace(/([涨跌][^，]+)/, `<span class="${changeClass}">$1</span>`)}</div>
    `;
    list.appendChild(div);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderAll();
});
