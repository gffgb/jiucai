# 《韭菜模拟器：30天股市生存挑战》网页端 Game Jam Demo 实施计划

## 1. Summary

使用原生 HTML + CSS + JavaScript 开发一个完整的单页股市模拟游戏 MVP。游戏流程为：标题页 → 难度选择页 → 主游戏页 → 每日复盘弹窗 → 第30天结算页。所有页面在同一 HTML 内通过 CSS 切换显示，使用本地美术资源作为背景图与图标，不依赖任何第三方库、框架或网络数据。

## 2. Current State Analysis

- 工作目录：`C:\Users\w'h'z\Documents\trae_projects\jiucai1`
- 美术资源已就位，位于 `art/` 目录下：
  - 标题页背景：`art/标题页面背景/1. 标题界面背景 TitleScene.png`
  - 难度页背景：`art/难度选择界面/2. 难度选择界面 DifficultyScene.png`
  - 主游戏背景：`art/主页面游戏背景/主游戏背景.png`
  - 玩法说明弹窗背景：`art/标题页面背景/玩法弹窗/玩法说明弹窗实机画面.png`
  - 每日复盘弹窗背景：`art/每日结算弹窗实机画面/每日结算弹窗实机画面.png`
  - 结局背景（6张）：`art/结局背景/ChatGPT Image 2026年6月20日 13_05_45 (1).png` 至 `(6).png`
  - 股票图标（5张）：`art/主页面游戏背景/` 下的 `image_1781932679969_4e4npl.png`（奶茶科技）、`image_1781932679987_lm0hmt.png`（宿舍电力）、`image_1781932679990_80j9ow.png`（AI炒饭）、`image_1781932679979_ru8uhj.png`（元宇宙殡葬）、`image_1781932679975_w52arl.png`（小黑盒传媒）
- 项目目前无 `index.html`、`style.css`、`main.js`、`assets/`。
- 美术图均为手绘复古风格，标题页、难度页、弹窗、结局页可直接作为整张背景图；主游戏页背景为带有 UI 空槽位的桌面图，需要在固定区域放置动态 HTML 元素。

## 3. Proposed Changes

### 3.1 资源整理：创建 `assets/` 目录并复制/重命名美术资源

原文件名包含空格、单引号与中文，直接写入 CSS `url()` 容易出错且不便于维护。实施时先创建 `assets/` 与 `assets/icons/`，将所需资源复制为简洁英文文件名。

需要生成的文件/目录：

| 源文件 | 目标文件 | 用途 |
|---|---|---|
| `art/标题页面背景/1. 标题界面背景 TitleScene.png` | `assets/title-bg.png` | 标题页背景 |
| `art/难度选择界面/2. 难度选择界面 DifficultyScene.png` | `assets/difficulty-bg.png` | 难度选择页背景 |
| `art/主页面游戏背景/主游戏背景.png` | `assets/game-bg.png` | 主游戏页背景 |
| `art/标题页面背景/玩法弹窗/玩法说明弹窗实机画面.png` | `assets/help-popup-bg.png` | 玩法说明弹窗背景 |
| `art/每日结算弹窗实机画面/每日结算弹窗实机画面.png` | `assets/review-popup-bg.png` | 每日复盘弹窗背景 |
| `art/结局背景/ChatGPT Image 2026年6月20日 13_05_45 (1).png` | `assets/result-normal.png` | 普通散户结局 |
| `art/结局背景/ChatGPT Image 2026年6月20日 13_05_46 (2).png` | `assets/result-loss.png` | 韭菜退市结局 |
| `art/结局背景/ChatGPT Image 2026年6月20日 13_05_46 (3).png` | `assets/result-stable.png` | 稳健投资者结局 |
| `art/结局背景/ChatGPT Image 2026年6月20日 13_05_47 (4).png` | `assets/result-god.png` | 民间股神结局 |
| `art/结局背景/ChatGPT Image 2026年6月20日 13_05_47 (5).png` | `assets/result-legend.png` | 传奇赌狗结局 |
| `art/结局背景/ChatGPT Image 2026年6月20日 13_05_48 (6).png` | `assets/result-rooftop.png` | 天台见隐藏结局 |
| `art/主页面游戏背景/image_1781932679969_4e4npl.png` | `assets/icons/milktea.png` | 奶茶科技图标 |
| `art/主页面游戏背景/image_1781932679987_lm0hmt.png` | `assets/icons/power.png` | 宿舍电力图标 |
| `art/主页面游戏背景/image_1781932679990_80j9ow.png` | `assets/icons/aifriedrice.png` | AI炒饭图标 |
| `art/主页面游戏背景/image_1781932679979_ru8uhj.png` | `assets/icons/metafuneral.png` | 元宇宙殡葬图标 |
| `art/主页面游戏背景/image_1781932679975_w52arl.png` | `assets/icons/blackbox.png` | 小黑盒传媒图标 |

### 3.2 创建 `index.html`

单页结构，包含 4 个 screen 与 2 个 popup，初始只显示标题页，其余通过 `showScreen(name)` 切换。

- `#title-screen`：容器使用 `assets/title-bg.png` 作为背景。放置 3 个透明绝对定位热区按钮：开始游戏、玩法说明、退出游戏。
- `#difficulty-screen`：容器使用 `assets/difficulty-bg.png`。放置 3 个难度热区（简单、普通、困难）与 1 个返回标题热区。
- `#game-screen`：容器使用 `assets/game-bg.png`。此页为动态 HTML UI，需要放置：
  - 顶部信息栏：第 N 天 / 30 天、现金、股票市值、总资产、当前难度
  - 左侧资产账本：现金、持仓市值、总资产、今日盈亏
  - 左侧今日新闻区域
  - 中间股票列表：5 只股票行，每行显示图标、名称、价格、涨跌幅、风险、持仓
  - 右侧当前选中股票详情与交易区：名称、风险、趋势、最大可买、数量加减、买入/卖出按钮、买入25%/50%/最大买入/全部卖出按钮
  - 底部市场情绪条与“进入下一天”按钮
- `#result-screen`：容器使用对应结局背景图。放置结局标题、最终资产、资金倍数、结局评价、再来一局、返回标题的透明热区/文本区域。
- `#help-popup`：容器使用 `assets/help-popup-bg.png`，中央覆盖层，放置关闭按钮热区。
- `#review-popup`：容器使用 `assets/review-popup-bg.png`，中央覆盖层，显示今日复盘文本与继续按钮。

### 3.3 创建 `style.css`

- 使用 `* { margin: 0; padding: 0; box-sizing: border-box; }` 重置。
- `html, body, .screen` 占满视口 `width: 100vw; height: 100vh; overflow: hidden;`。
- `.screen` 默认 `display: none;`，`.screen.active` 为 `display: flex/block`。
- `.popup` 使用 `position: fixed; inset: 0; z-index: 100; display: none;`，`.popup.active` 显示，并配半透明黑色遮罩。
- 背景图统一使用 `background-image: url(...); background-size: cover; background-position: center; background-repeat: no-repeat;`。
- 静态页热区使用 `position: absolute; background: transparent; border: none; cursor: pointer;`，并设置合适的 `left/top/width/height` 百分比以覆盖背景图中的按钮位置。
- 主游戏页使用绝对定位将 HTML 元素对齐到背景图的 UI 空槽：
  - 顶部信息栏约 `top: 2%; left: 5%; width: 90%; height: 8%;`
  - 左侧资产账本约 `top: 14%; left: 4%; width: 22%; height: 30%;`
  - 左侧新闻约 `top: 46%; left: 4%; width: 22%; height: 30%;`
  - 中间股票列表约 `top: 14%; left: 29%; width: 40%; height: 62%;`
  - 右侧选中股票与交易约 `top: 14%; left: 71%; width: 25%; height: 62%;`
  - 底部市场情绪约 `top: 80%; left: 4%; width: 60%; height: 12%;`
  - 进入下一天按钮约 `top: 80%; left: 68%; width: 28%; height: 12%;`
- 字体使用系统默认中文字体栈，颜色使用深褐色/米黄色以配合复古风格。
- 涨跌颜色：涨用绿色，跌用红色（与效果图一致）。

### 3.4 创建 `main.js`

#### 3.4.1 游戏状态对象

```js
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
  volatilityMultiplier: 1.0
};
```

#### 3.4.2 难度配置

```js
const difficultyConfig = {
  easy:   { initialCash: 12000, feeRate: 0,    volatilityMultiplier: 0.8 },
  normal: { initialCash: 10000, feeRate: 0.01, volatilityMultiplier: 1.0 },
  hard:   { initialCash: 8000,  feeRate: 0.02, volatilityMultiplier: 1.25 }
};
```

#### 3.4.3 股票初始化

5 只固定股票，每只包含 `name, currentPrice, previousPrice, changePercent, riskLevel, ownedAmount, description, momentum, icon`。

```js
const stockTemplates = [
  { name: '奶茶科技',   initialPrice: 50, riskLevel: '中', description: '一杯奶茶，半杯泡沫。', icon: 'assets/icons/milktea.png' },
  { name: '宿舍电力',   initialPrice: 35, riskLevel: '低', description: '稳定得像食堂阿姨的手。', icon: 'assets/icons/power.png' },
  { name: 'AI炒饭',     initialPrice: 80, riskLevel: '高', description: '发布会前暴涨，发布会后翻车。', icon: 'assets/icons/aifriedrice.png' },
  { name: '元宇宙殡葬', initialPrice: 20, riskLevel: '极高', description: '死了都要赚。', icon: 'assets/icons/metafuneral.png' },
  { name: '小黑盒传媒', initialPrice: 45, riskLevel: '中', description: '黑红也是红。', icon: 'assets/icons/blackbox.png' }
];
```

风险等级映射到波动基数：`低=0.03, 中=0.06, 高=0.10, 极高=0.15`。

#### 3.4.4 新闻系统

内置至少 45 条虚构新闻，每条包含 `title, description, type, effects, marketSentimentChange`。每天随机选择一条，新闻效果按 `stock` 名称匹配，对受影响股票施加 `min` 到 `max` 之间的额外涨跌幅百分比。

#### 3.4.5 核心函数实现

- `showScreen(name)` / `showPopup(name)` / `hidePopup(name)`：切换 `.active` 类。
- `startNewGame(difficulty)`：根据难度重置 `gameState`，调用 `initStocks()` 与 `generateNews()`，渲染后进入 `game-screen`。
- `initStocks()`：从模板深拷贝生成 5 只股票。
- `generateNews()`：从新闻数组随机选一条，写入 `gameState.currentNews`。
- `selectStock(stockName)`：设置 `currentStockName` 并重新渲染右侧详情。
- `buyStock(stockName, amount)`：整数检查、现金检查、手续费扣除、更新持仓与现金。
- `sellStock(stockName, amount)`：整数检查、持仓检查、手续费扣除、更新持仓与现金。
- `buyPercent(stockName, percent)`：计算可用现金能买的最大整数股 × percent。
- `buyMax(stockName)`：现金全买。
- `sellAll(stockName)`：全卖。
- `nextDay()`：调用 `simulateMarket()`，生成复盘，弹窗；若 `day === 30` 则进入结算。
- `simulateMarket()`：对每只股票，根据新闻效果、风险、市场情绪、momentum、随机波动、难度倍率计算涨跌幅，更新 `previousPrice`、`currentPrice`、`changePercent`、`momentum`；同步更新市场情绪与资产统计。
- `generateReviewText()`：根据当天每只股票涨跌生成复盘条目，存入 `reviewItems`。
- `getResultType()`：先检查隐藏结局条件 `peakMultiple >= 3.0 && finalMultiple < 0.5`，再按 `finalMultiple` 区间返回普通结局。
- `showResult()`：根据结局类型设置 `result-screen` 的背景图与文本，并显示。
- `renderAll()`：更新所有 DOM 元素。

#### 3.4.6 涨跌计算伪代码

```js
function simulateMarket() {
  let previousTotalAsset = getTotalAsset();
  gameState.stocks.forEach(stock => {
    let change = 0;
    // 新闻效果
    const newsEffect = gameState.currentNews.effects.find(e => e.stock === stock.name);
    if (newsEffect) change += randomBetween(newsEffect.min, newsEffect.max);
    // 风险基础波动
    const riskBase = riskMap[stock.riskLevel];
    change += randomBetween(-riskBase * 100, riskBase * 100);
    // 市场情绪影响
    change += gameState.marketSentiment * 0.05;
    // momentum 衰减回归
    change += stock.momentum * 0.3;
    stock.momentum *= 0.7;
    // 难度倍率
    change *= gameState.volatilityMultiplier;
    // 价格更新
    stock.previousPrice = stock.currentPrice;
    let newPrice = stock.currentPrice * (1 + change / 100);
    newPrice = Math.max(1, newPrice);
    stock.currentPrice = Math.round(newPrice * 100) / 100;
    stock.changePercent = Math.round(((stock.currentPrice - stock.previousPrice) / stock.previousPrice) * 1000) / 10;
  });
  gameState.marketSentiment = clamp(gameState.marketSentiment + gameState.currentNews.marketSentimentChange, -100, 100);
  updateAssetStats(previousTotalAsset);
  gameState.day++;
}
```

#### 3.4.7 资产统计

```js
function updateAssetStats(previousTotalAsset) {
  const stockValue = gameState.stocks.reduce((sum, s) => sum + s.currentPrice * s.ownedAmount, 0);
  const totalAsset = gameState.cash + stockValue;
  gameState.highestAsset = Math.max(gameState.highestAsset, totalAsset);
  gameState.todayProfit = totalAsset - previousTotalAsset;
  gameState.assetHistory.push(totalAsset);
}
```

#### 3.4.8 交易提示

使用 DOM 元素 `#trade-tip` 显示：
- 资金不足：钱包说它真的尽力了。
- 持仓不足：你不能卖出你梦里持有的股票。
- 买入成功：锅已经热了。
- 卖出成功：钱包终于喘了口气。

#### 3.4.9 事件绑定

在 `DOMContentLoaded` 中为所有按钮绑定事件：标题页按钮、难度页按钮、玩法说明关闭、交易按钮、数量加减、进入下一天、复盘继续、结算页再来一局/返回标题。

## 4. Assumptions & Decisions

1. **资源复制**：由于原文件名含空格、中文与单引号，将资源复制到 `assets/` 并使用简短英文文件名，避免 CSS/JS 中 URL 编码问题。
2. **静态页热区**：标题页、难度页、玩法说明弹窗、每日复盘弹窗、结局页使用整张背景图 + 透明绝对定位点击热区，保持美术效果100%还原。
3. **主游戏页布局**：主游戏背景图中 UI 空槽位置固定，使用百分比绝对定位将 HTML 数据元素覆盖到对应区域，保证在不同分辨率下大致对齐。
4. **结局背景**：6 种结局分别使用 6 张对应结局背景图，标题与评价文字覆盖在背景图预留的空白区域上。
5. **股票图标**：直接使用 `art/主页面游戏背景/` 下的 5 张透明 PNG 图标，不额外生成图标。
6. **无音效/动画**：MVP 阶段仅实现核心玩法与页面切换，不加入复杂动画或音效。
7. **股价最低 1 元**：模拟后若计算价格低于 1 元则强制设为 1 元。
8. **隐藏结局判定**：结算时首先检查 `peakMultiple >= 3.0 && finalMultiple < 0.5`，命中则触发“天台见”结局，覆盖普通区间结局。

## 5. Verification Steps

1. 在浏览器中直接打开 `index.html`，确认标题页背景图正常显示。
2. 点击“开始游戏”进入难度页，点击“返回”回到标题页。
3. 选择“普通”难度进入主游戏页，确认顶部显示“第 1 天 / 30 天”、现金 10000、难度普通。
4. 点击股票列表中的某只股票，右侧显示选中详情，调整数量后点击“买入”，确认现金减少、持仓增加，并显示买入成功提示。
5. 点击“卖出”，确认持仓减少、现金增加。
6. 点击“进入下一天”，弹出每日复盘弹窗，确认有新闻标题与股票涨跌文本。
7. 点击“继续”回到主游戏页，确认天数变为第 2 天，股票价格发生变化，总资产更新。
8. 连续点击“进入下一天”直到第 30 天，确认结算页弹出。
9. 在结算页查看结局标题、最终资产、资金倍数与评价文本，确认“再来一局”返回难度页、“返回标题”返回标题页。
10. 测试不同操作触发不同结局，确认隐藏结局“天台见”在 `peakMultiple >= 3.0 && finalMultiple < 0.5` 时触发。
