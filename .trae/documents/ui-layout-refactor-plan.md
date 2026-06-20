# 韭菜模拟器前端布局重构计划

## 一、目标

在保留现有游戏逻辑的前提下，把主游戏页和静态页面的 HTML/CSS 重新整理成“背景层 + 功能层”结构：

- 静态页只保留整张背景图 + 透明热区。
- 主游戏页所有动态模块使用 `position: absolute` 严格嵌入背景图对应底板。
- 主要按钮使用提供的素材图片（绿色/红色/黄色/木牌）。
- 移除背景图已经自带的标题、装饰，避免 HTML 与背景重复。

## 二、当前问题

1. 主游戏页部分区域定位与背景底板错位（顶部栏、账本、新闻、股票列表、详情交易区、情绪条、下一天按钮）。
2. 静态页按钮使用了带背景图的 `.img-btn`，覆盖了背景图已经画好的按钮外观。
3. 左侧“资产账本”、今日新闻、右侧“当前选中”等标题文字与背景图重复。
4. 次级按钮使用 `btn-wood-4.png` 时未正确切分精灵图，只显示了左上角的同一个空白木板。
5. 结算页复盘弹窗未在进入结算页时关闭，可能覆盖结算页。

## 三、关键测量数据（基于 assets/game-bg.png 1672×941）

| 区域 | left | top | width | height |
|---|---|---|---|---|
| 顶部信息栏 | 7.9% | 1.9% | 73.4% | 6.8% |
| 左侧资产账本 | 9.5% | 14.2% | 18.6% | 25.4% |
| 左侧今日新闻 | 10.0% | 47.2% | 17.9% | 18.2% |
| 中间股票列表面板 | 30.6% | 12.7% | 35.6% | 57.0% |
| 中间股票单项（5 行） | 31.4% | 14.2% / 25.2% / 36.1% / 47.2% / 58.3% | 34.0% | 约 9.7% |
| 右侧详情与交易面板 | 68.4% | 15.3% | 20.0% | 57.7% |
| 底部市场情绪条 | 1.6% | 89.7% | 66.3% | 7.8% |
| 右下进入下一天按钮 | 71.6% | 85.9% | 26.6% | 11.5% |

静态页测量数据：

- 标题页热区（背景已含按钮外观）
  - 开始游戏：left 32.0%, top 44.5%, width 38.0%, height 10.5%
  - 玩法说明：left 34.9%, top 57.5%, width 29.8%, height 9.7%
  - 退出游戏：left 34.9%, top 69.8%, width 29.8%, height 9.7%
- 难度页热区（背景已含卡片外观）
  - 简单：left 9.2%, top 26.6%, width 26.3%, height 57.9%
  - 普通：left 36.8%, top 26.8%, width 25.7%, height 57.9%
  - 困难：left 63.9%, top 26.8%, width 25.0%, height 58.1%
  - 返回标题：底部中央木板区域，约 left 34%, top 82%, width 32%, height 10%
- 结算页内容面板：left 28.8%, top 32.5%, width 43.7%, height 47.4%

## 四、修改清单

### 4.1 index.html

#### 4.1.1 静态页改为“背景 + 透明热区”

- 标题页、难度页、结算页：
  - 按钮元素保留 `hotspot` 类。
  - 移除 `img-btn` 类、`background-image` 内联样式、以及按钮上的文字/图片内容。
  - 只保留 `aria-label` 与 `onclick`。
- 玩法说明弹窗、每日复盘弹窗：
  - 只保留背景图容器和关闭/继续热区，不额外添加 HTML 面板、标题。

#### 4.1.2 主游戏页结构调整

保留以下 7 个功能层容器，删除所有“漂浮”的额外卡片或标题：

- `.game-topbar`
- `.ledger-panel`
- `.news-panel`
- `.stock-list-panel`
- `.detail-panel`
- `.sentiment-panel`
- `.next-day-btn`

具体修改：

- 顶部栏：保留 5 个 `top-item`，只放动态数值和必要的“第 / 天”等连接词；图标由背景提供，不额外使用 HTML 图标。
- 资产账本：删除 `.panel-title`（背景已带“资产账本”）。4 行数据改为统一的两栏布局（标签左、数值右），限制在面板内。
- 今日新闻：删除 `.panel-title`（背景已带“今日新闻”）。只保留 `#news-title` 和 `#news-desc`。
- 股票列表：删除面板标题。列表项宽度、高度、间距统一，选中态使用高亮边框/背景，不能悬浮出面板。
- 详情交易区：删除 `.detail-header`（背景已带“当前选中”）。保留 `#selected-icon`、名称、风险、描述、最大可买、数量调节、买入/卖出、四个次级按钮、交易提示。
- 数量调节：保留 `-` / `+` 按钮（使用 `btn-plusminus.png` 精灵图）和数量输入框。
- 买入/卖出按钮：使用 `btn-green.png` / `btn-red.png`，按钮内叠加文字“买入”“卖出”。
- 次级按钮：使用 `btn-wood-4.png` 的 4 个格子，分别对应“买入25% / 买入50% / 最大买入 / 全部卖出”，叠加文字。
- 进入下一天：使用 `btn-yellow.png`，叠加“进入下一天”文字。

### 4.2 style.css

#### 4.2.1 统一画布与功能层

- 保留 `.game-canvas`：`position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 177.78vh; height: 100vh; pointer-events: none;`
- 所有直接子元素恢复 `pointer-events: auto;`。
- 所有功能层使用 `position: absolute;`，按上表百分比定位。

#### 4.2.2 各区域定位与排版

- `.game-topbar`
  - `left: 7.9%; top: 1.9%; width: 73.4%; height: 6.8%;`
  - `display: flex; align-items: center; justify-content: space-between;`
  - 每个 `.top-item` 分配固定宽度，文字垂直居中，不遮挡图标。
- `.ledger-panel`
  - `left: 9.5%; top: 14.2%; width: 18.6%; height: 25.4%;`
  - 内部使用 flex column，4 行等分高度，标签与数值两端对齐。
  - 删除或隐藏 `.panel-title`。
- `.news-panel`
  - `left: 10.0%; top: 47.2%; width: 17.9%; height: 18.2%;`
  - 标题加粗、正文自动换行，超出显示滚动条。
  - 删除 `.panel-title`。
- `.stock-list-panel`
  - `left: 30.6%; top: 12.7%; width: 35.6%; height: 57.0%;`
  - `.stock-list` 使用 flex column，`justify-content: space-between;`
  - `.stock-item` 高度约为面板的 17.5%（5 行），宽度 96% 居中，统一 padding。
  - 选中态 `.selected`：背景加亮 + 深色边框。
- `.detail-panel`
  - `left: 68.4%; top: 15.3%; width: 20.0%; height: 57.7%;`
  - 内部使用 flex column，从上到下排列：当前选中图标/名称/风险/描述、最大可买、数量调节、买入卖出、四个次级按钮、交易提示。
  - 各子元素高度按面板高度比例分配，避免按钮覆盖文字。
- `.sentiment-panel`
  - `left: 1.6%; top: 89.7%; width: 66.3%; height: 7.8%;`
  - 左侧显示“市场情绪：状态”，右侧为情绪条。
  - 情绪条使用渐变背景，marker 用绝对定位 `left` 表示当前情绪值。
- `.next-day-btn`
  - `left: 71.6%; top: 85.9%; width: 26.6%; height: 11.5%;`
  - 背景图 `btn-yellow.png`，文字左对齐。

#### 4.2.3 按钮素材规范

- `.img-btn`：保留公共样式（透明背景、`background-size: 100% 100%`、无边框、缩放反馈）。
- 买入/卖出：
  - `.btn-buy { background-image: url('assets/btn-green.png'); }`
  - `.btn-sell { background-image: url('assets/btn-red.png'); }`
  - 文字使用 `span` 绝对定位居中，颜色与按钮对比明显（米白/浅黄）。
- 次级按钮：
  - 使用 `btn-wood-4.png`，`background-size: 200% 200%;`
  - 四个按钮分别设置 `background-position`：左上、右上、左下、右下。
  - 文字叠加，颜色 `#4a3425`。
- 数量加减：
  - 使用 `btn-plusminus.png`，`background-size: 200% 100%;`
  - `-` 显示右半，`+` 显示左半。
- 标题页/难度页/弹窗关闭热区：
  - 使用 `.hotspot { background: transparent; border: none; cursor: pointer; }`
  - 不要设置 `background-image`。

#### 4.2.4 静态页与弹窗

- `#title-screen` / `#difficulty-screen` / `#result-screen`：只保留 `background-image` 和透明热区。
- 结算页内容 `.result-content` 按测量面板定位：`left: 28.8%; top: 32.5%; width: 43.7%; height: 47.4%;`。
- 结算页“再来一局”“返回标题”使用透明热区或素材按钮，放在底部对应位置。
- 弹窗 `.popup-content` 保持背景图，`review-content` / `help-content` 尺寸与背景图匹配，热区居中底部。

### 4.3 main.js

- 在 `showResult()` 开头添加 `hidePopup('review-popup');`，防止复盘弹窗覆盖结算页。
- 将 `renderReview()` 从 `renderAll()` 中移除，改为在 `showPopup('review-popup')` 时调用，避免未弹窗时反复清空复盘列表。
- 其余交易、股价模拟、结算逻辑保持不变。

## 五、实施顺序

1. **重构主游戏页 HTML**：拆分 7 个区域，删除重复标题，调整按钮结构（买入/卖出/下一天文字叠加，次级按钮使用 wood-4 精灵）。
2. **重构主游戏页 CSS**：统一 16:9 画布，按测量百分比绝对定位所有功能层，修复股票列表、详情区、按钮区排版。
3. **替换按钮素材**：买入/卖出/下一天/加减/次级按钮全部绑定对应素材，静态页按钮改为透明热区。
4. **修复静态页与弹窗**：标题、难度、说明、结算改为整图背景 + 热区。
5. **修复 JS 细节**：`showResult` 关闭复盘弹窗，复盘渲染时机调整。
6. **浏览器验证**：逐屏检查与预览图的重合度，运行一局到第 30 天确认结算正常。

## 六、验证标准

- 打开 `index.html` 后，标题页、难度页、主游戏页、结算页均与对应背景图预览一致，无额外浮层。
- 主游戏页各动态区域不超出背景底板边界。
- 买入/卖出/下一天按钮显示为提供的素材图片，文字清晰可读。
- 静态页按钮为透明热区，点击响应正常。
- 游戏流程完整：选择难度 → 买卖股票 → 进入下一天 → 复盘弹窗 → 第 30 天进入结算页 → 再来一局/返回标题可用。
- 第 30 天结算时复盘弹窗自动关闭。
