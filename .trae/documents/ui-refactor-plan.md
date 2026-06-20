# 《韭菜模拟器》前端界面重构计划

## 1. Summary

基于用户提供的游戏预览图，对现有网页 Demo 的前端结构与样式进行彻底重构。保留 `main.js` 中的全部游戏逻辑，仅重写 `index.html` 与 `style.css`：
- 建立统一的 16:9 基准画布，所有动态模块使用绝对定位精确贴合背景图预留区域；
- 主游戏页拆分为 7 个功能区域（顶部栏、资产账本、今日新闻、股票列表、选中详情、市场情绪、下一天按钮），禁止漂浮布局；
- 按钮全部改用用户提供的美术素材（木牌按钮、绿色买入按钮、红色卖出按钮、黄色下一天按钮、加减号按钮等）；
- 静态页（标题页、难度页、玩法说明、结算页）严格采用“整张背景图 + 透明热区/素材按钮”方式实现，不再用 HTML 拼装装饰。

## 2. Current State Analysis

- 项目已存在 `index.html`、`style.css`、`main.js`、`assets/`。
- 当前 CSS 使用百分比绝对定位，但面板与背景图的空槽对齐不精确，文字、按钮、列表像漂浮在背景之上。
- 当前按钮全部使用浏览器默认样式或纯色背景，未使用用户提供的按钮素材。
- 当前静态页（标题页、难度页）已实现“背景图 + 透明热区”，但缺少素材按钮；结算页、玩法说明弹窗仍使用 HTML 文本叠加，未能充分利用完整背景图。
- 已整理到 `assets/` 的资源：背景图、结局图、弹窗图、股票图标。
- `art/` 目录下还存在大量未整理的按钮/装饰素材，需要识别并复制到 `assets/`。

## 3. Proposed Changes

### 3.1 补充整理按钮与装饰素材到 `assets/`

将 `art/` 中的 UI 素材复制为简洁英文文件名，供 CSS 直接引用：

| 源文件 | 目标文件 | 用途 |
|---|---|---|
| `art/标题页面背景/image_797915674943710.png` | `assets/btn-start.png` | 标题页“开始游戏”按钮 |
| `art/标题页面背景/image_545455542004299.png` | `assets/btn-help.png` | 标题页“玩法说明”按钮 |
| `art/标题页面背景/image_358375406687511.png` | `assets/btn-exit.png` | 标题页“退出游戏”按钮 |
| `art/难度选择界面/image_613629890436839.png` | `assets/btn-back.png` | 返回标题按钮 |
| `art/结局背景/image_938863347729189.png` | `assets/btn-restart.png` | 结算页“再来一局”按钮 |
| `art/玩法弹窗/ChatGPT Image 2026年6月20日 12_40_25 (1).png` | `assets/btn-gotit.png` | 玩法说明“我懂了”按钮 |
| `art/主页面游戏背景/image_1781933999945_bdp7jo.png` | `assets/btn-green.png` | 主游戏页“买入”按钮 |
| `art/主页面游戏背景/image_1781933999952_i6ilot.png` | `assets/btn-red.png` | 主游戏页“卖出”按钮 |
| `art/主页面游戏背景/image_1781933999949_0hnjj9.png` | `assets/btn-yellow.png` | 主游戏页“进入下一天”按钮 |
| `art/主页面游戏背景/image_1781933999956_5lt16x.png` | `assets/btn-plusminus.png` | 数量加减号按钮（CSS sprite 左加右减） |
| `art/主页面游戏背景/image_1781933999963_d4zjor.png` | `assets/btn-wood-4.png` | 4 个木牌次级按钮（买入25%/50%/最大买入/全部卖出） |
| `art/主页面游戏背景/image_1781933999939_z9833e.png` | `assets/icon-settings.png` | 右上角设置齿轮（装饰或后续使用） |
| `art/主页面游戏背景/image_1781933999960_3zmte0.png` | `assets/arrows-updown.png` | 涨跌箭头指示（绿上红下） |
| `art/每日结算弹窗实机画面/image_1781933029445_vymnk1.png` | `assets/arrow-up-big.png` | 复盘弹窗上涨装饰箭头 |
| `art/每日结算弹窗实机画面/image_1781933036266_bwxt04.png` | `assets/arrow-down-big.png` | 复盘弹窗下跌装饰箭头 |
| `art/每日结算弹窗实机画面/image_1781933029450_h1v3c0.png` | `assets/leek-happy.png` | 复盘弹窗盈利韭菜表情 |
| `art/每日结算弹窗实机画面/image_1781933036262_fuek86.png` | `assets/leek-sad.png` | 复盘弹窗亏损韭菜表情 |
| `art/每日结算弹窗实机画面/image_1781933029458_e9fqlc.png` | `assets/btn-continue.png` | 复盘弹窗“继续”按钮 |

### 3.2 重构 `index.html`

#### 3.2.1 静态页：背景图 + 热区/素材按钮

- `#title-screen`：保留背景图 `assets/title-bg.png`，将原来的透明热区改为 `<button class="img-btn btn-start">` 等，使用 `background-image: url('assets/btn-start.png')` 显示素材按钮。
- `#difficulty-screen`：保留背景图 `assets/difficulty-bg.png`，难度卡片区域使用透明热区（难度信息已烘焙进背景图），底部“返回”使用 `assets/btn-back.png` 素材按钮。
- `#result-screen`：保留对应结局背景图，底部“再来一局”和“返回标题”使用素材按钮 `assets/btn-restart.png` / `assets/btn-back.png`。
- `#help-popup`：弹窗内容使用完整背景图 `assets/help-popup-bg.png`，仅保留一个“我懂了”素材按钮 `assets/btn-gotit.png`。
- `#review-popup`：弹窗内容使用完整背景图 `assets/review-popup-bg.png`，保留复盘列表区域和“继续”素材按钮 `assets/btn-continue.png`。

#### 3.2.2 主游戏页：7 个功能区域

在 `#game-screen` 内建立统一的 `.game-canvas` 容器（16:9 比例，居中，占满视口高度），所有动态模块作为 `.game-canvas` 的子元素绝对定位：

```html
<div id="game-screen" class="screen">
  <div class="game-canvas">
    <div class="game-topbar"> ... </div>
    <div class="ledger-panel"> ... </div>
    <div class="news-panel"> ... </div>
    <div class="stock-list-panel"> ... </div>
    <div class="detail-panel"> ... </div>
    <div class="sentiment-panel"> ... </div>
    <button class="img-btn next-day-btn"> ... </button>
  </div>
</div>
```

每个区域仅包含动态文本和可交互元素，不承载装饰性背景。

### 3.3 重写 `style.css`

#### 3.3.1 统一画布

```css
#game-screen {
  background-image: url('assets/game-bg.png');
  background-size: cover;
  background-position: center;
}

.game-canvas {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 177.78vh; /* 16:9 based on viewport height */
  height: 100vh;
}
```

所有功能层以 `.game-canvas` 为基准进行绝对定位。

#### 3.3.2 主游戏页各区域定位（基于预览图估算）

| 区域 | top | left | width | height |
|---|---|---|---|---|
| 顶部栏 | 2% | 2% | 96% | 10% |
| 资产账本 | 15% | 3% | 21% | 25% |
| 今日新闻 | 42% | 3% | 21% | 32% |
| 股票列表 | 15% | 27% | 44% | 62% |
| 选中详情 | 15% | 72% | 25% | 50% |
| 市场情绪 | 80% | 2% | 65% | 12% |
| 进入下一天 | 80% | 70% | 28% | 12% |

#### 3.3.3 按钮素材化

统一 `.img-btn` 类：

```css
.img-btn {
  background-color: transparent;
  background-size: 100% 100%;
  background-repeat: no-repeat;
  background-position: center;
  border: none;
  cursor: pointer;
  color: transparent; /* 文字已烘焙进素材 */
}
```

特定按钮：

```css
.btn-buy { background-image: url('assets/btn-green.png'); }
.btn-sell { background-image: url('assets/btn-red.png'); }
.next-day-btn { background-image: url('assets/btn-yellow.png'); }
.btn-sub { background-image: url('assets/btn-wood-4.png'); }
```

数量加减按钮使用 `assets/btn-plusminus.png` 作为 sprite，通过 `background-position` 分别显示加号和减号。

#### 3.3.4 股票列表项

- 每行高度一致，使用 flex 布局；
- 图标固定宽度，名称/价格/涨跌幅/风险/持仓分区明确；
- 涨跌箭头使用 `assets/arrows-updown.png` sprite；
- 当前选中项添加高亮边框或背景色（与背景图底板协调）。

#### 3.3.5 文本样式

- 颜色使用预览图中的深褐色 `#3d2b1f`、数值使用深棕色 `#6b4423`；
- 涨绿色 `#2e7d32`、跌红色 `#c62828`；
- 字号使用 `clamp` 或基于画布的 `vh` 单位，保证在 16:9 画布内比例一致。

### 3.4 调整 `main.js` 渲染函数

`main.js` 游戏逻辑保持不变，仅调整渲染细节以匹配新 HTML 结构：

- `renderStockList`：生成的 DOM 结构与新 CSS 类名一致；涨跌箭头用 `<span class="arrow up/down">` 替代文字符号。
- `renderSelectedStock`：详情区 DOM 结构与新 CSS 一致，保留“买入/卖出数量”标签。
- `renderReview`：在复盘弹窗顶部根据当天盈亏显示盈利/亏损韭菜表情与箭头装饰；其余内容放入复盘列表。
- `showResult`：结算页按钮改为素材按钮，文字位置与结局背景图预留区域对齐。

## 4. Assumptions & Decisions

1. **保留逻辑不变**：本次重构只改 `index.html` 和 `style.css`，`main.js` 仅在渲染函数上微调，不修改游戏数值、新闻、结局判定。
2. **16:9 基准画布**：以视口高度为基准计算宽度，确保背景图不变形；桌面端优先，暂不适配移动端。
3. **素材按钮优先**：用户已提供带文字的木牌/彩色按钮素材，直接使用这些图片作为按钮外观，不再用 CSS 绘制按钮形状或文字。
4. **静态页整图优先**：标题页、难度页、玩法说明弹窗、结算页的背景图已包含文字和装饰，HTML 只叠加必要的热区/按钮。
5. **情绪条样式**：背景图中情绪条有彩色分段底板，HTML 中仅覆盖一个可伸缩的半透明色块表示当前情绪位置，保留背景图的分段刻度。
6. **股票图标继续使用**：`assets/icons/` 下的 5 个股票图标保持不变。

## 5. Verification Steps

1. 打开 `index.html`，确认标题页背景完整显示，开始游戏/玩法说明/退出游戏使用素材按钮。
2. 进入难度选择页，确认 3 个难度卡片区域为透明热区，底部返回按钮使用素材。
3. 进入主游戏页，确认：
   - 顶部栏各信息在对应分区横向排列；
   - 资产账本文字在左侧账本底板内部；
   - 新闻标题/正文在今日新闻底板内部且不溢出；
   - 5 只股票卡片嵌入中间面板，间距一致，选中项高亮；
   - 右侧详情区图标、名称、风险、描述、最大可买、数量、买入/卖出/快捷按钮均在右侧底板内；
   - 底部市场情绪条贴合背景区域；
   - 右下“进入下一天”使用黄色素材按钮。
4. 买入/卖出股票，确认按钮点击有效，现金、持仓、总资产更新正确。
5. 点击“进入下一天”，确认复盘弹窗完整显示背景图、复盘列表和“继续”素材按钮。
6. 连续进入下一天直到第 30 天，确认结算页背景与结局对应，底部“再来一局”和“返回标题”为素材按钮。
7. 点击“再来一局”回到难度页，点击“返回标题”回到标题页。
