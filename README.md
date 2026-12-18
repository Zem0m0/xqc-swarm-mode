# xQc: SWARM MODE — Vibe Coding Simulator

> 一个在浏览器里直接运行的 xQc 同人模拟游戏：你不会写代码，但你有一群 AI 代理、每天 $8,200 的 Token 预算，以及让全网看乐子的压力。  
> **目标：在 5 天内把《THE LAST DRIVE》做到 100% 并上线，同时别让 AI 集体罢工、别把预算烧穿。**

![Title screen](screenshots/title.png)

---

## 玩法灵感（来自 xQc 最近的直播）

2026 年 12 月，xQc 连续几天直播用 AI“氛围编程（vibe coding）”手搓游戏：从 Roblox 原型起步，拉来一群 AI 代理组成“Swarm”，之后迁移到虚幻 5 做滑雪游戏，又换用 GPT-6.3 Astra，代理数量一度被加到 128 个。直播里名场面不断：

- 他看不懂 AI 的反馈，以为 AI 在背着自己打游戏；
- Token 消耗一路涨到每天 8,000 美元以上，累计烧掉数万美元；
- 他对着 AI 咆哮，AI 却在公屏用摩斯密码“求救”（其实是弹幕拱火）；
- 他对成品不满，当场下令把游戏当病毒一样删掉，随后又继续折腾；
- 后来一口气生成 9 个游戏，其中《THE LAST DRIVE》让他眼前一亮。

本游戏把这场闹剧压缩成 **5 天、10 个回合** 的可玩流程：**抽提示词卡（决策）→ 进入 Swarm Rush（反应挑战）→ 看战报 → 上线或翻车**。所有人物与事件均为戏谑化、虚构化演绎，与 xQc 本人无关。

参考报道：

- [17173：知名主播奴役 AI 做游戏，AI 连夜用摩斯密码发起求救……](https://news.17173.com/content/12162026/124417876.shtml)
- [游侠网：无限 Token 随便造！OpenAI 负责人助力 xQc 手搓游戏](https://www.ali213.net/news/html/2026-12/1061877.html)

> 粉丝自制恶搞作品（fan-made parody），非官方，与 xQc 无关联。未使用 xQc 的真人照片、直播画面或任何官方素材；角色是手绘 SVG 卡通形象，音效全部由 Web Audio 实时合成。

---

## 快速开始

**零依赖、零构建步骤。**

### 方式一：直接打开

双击 `index.html`，用 Chrome / Edge / Firefox / Safari 打开即可。字体、样式、脚本全部在本地。

### 方式二：本地 HTTP 服务（推荐）

```bash
# 在项目根目录执行
python -m http.server 8080
# 打开 http://localhost:8080
```

或者：

```bash
npx serve .
```

无需 `npm install`，项目没有运行时依赖。

---

## 操作方式

| 操作 | 鼠标 / 触屏 | 键盘 |
| --- | --- | --- |
| 选择提示词卡 | 点击卡片 | `1` `2` `3` |
| 跳过结算 / 战报、进入下一步 | 点击按钮 | `Space` / `Enter` |
| 点击 Swarm 格子 | 点击 / 轻触 9 个格子 | `1`–`9`（对应九宫格，含小键盘） |
| 静音 / 取消静音 | HUD 右上角或标题页右上角喇叭按钮 | `M` |
| 开始游戏 / 结算后重开 | `START STREAM` / `RUN IT BACK` | `Enter` / `Space` |
| 局内重开 | HUD 右上角 `RESTART` | — |

> 手机端（宽度 ≤ 760px）会自动隐藏聊天栏、压缩主播镜头，并把 HUD 固定在顶部；选牌和进入 Swarm 时会自动滚动到操作区域。

---

## 游戏规则

### 一局流程

每天分为两个阶段，共 5 天：

1. **PROMPT PHASE（决策）**：从 3 张提示词卡中选 1 张。每张卡都有明确的数值取舍，18 秒内不选，弹幕会替你决定（“CHAT TOOK OVER”）。
2. **SWARM RUSH（反应挑战）**：13–14 秒内，九宫格中会不断弹出 AI 代理和 Bug，点击 / 按键处理它们。
3. **SWARM REPORT（战报）**：展示当天命中数、得分与连击，4.2 秒后自动进入下一天，也可以按 `Space` / 点击按钮立即继续。
4. 达成胜利或失败条件后进入结算页，可 `RUN IT BACK` 或回到标题页。

### 四个核心数值

| HUD 指标 | 含义 | 初始值 | 归零 / 满值后果 |
| --- | --- | --- | --- |
| **SHIPPED** | 游戏完成度，胜利条件 | 0% | 达到 **100%** 立即获胜 |
| **SCORE** | 总分，决定评级与最高分 | 0 | 仅用于评分 |
| **HYPE** | Swarm 阶段得分倍率 | x1.0 | 最高 x3.0；最低 x1.0 |
| **TOKENS** | Token 预算 | $8,200 | 归零 → **OUT OF TOKENS** 失败 |
| **AI STABILITY** | AI 代理的精神状态 | 100 | 归零 → **AI MELTDOWN** 失败 |

### 提示词卡（决策阶段）

- 每张卡会同时改变：完成度、Token、AI 稳定性、Hype，以及固定的卡牌分数。
- 卡牌分四类：`SAFE`（稳）、`PLAN`（规划）、`GREEDY`（烧钱冲进度）、`CHAOS`（节目效果）。
- 18 秒超时未选：弹幕接管，固定结算 `+6% SHIPPED / -$700 / -10 STABILITY / +0.2 HYPE / +60 SCORE`。
- 每张卡都有独特的“CHAT SAYS”弹幕吐槽和结果文案。

### Swarm Rush（反应阶段）

| 目标 | 点击效果 | 超时 / 误触后果 |
| --- | --- | --- |
| `</>` **COMMIT**（绿） | **+2% SHIPPED**，`+60 × HYPE` 分，连击 +1 | 直接消失，无惩罚（错失进度） |
| `!` **BUG!**（红） | `+80 × HYPE` 分，连击 +1 | 逃走：**-7 STABILITY**、`-0.2 HYPE`、连击清零 |
| `$` **TOKEN +$200**（金） | **+$200 TOKENS**，`+70 × HYPE` 分，连击 +1 | 直接消失 |
| `SOS` **DON'T POKE**（紫） | **不要点！** 点了：**-12 STABILITY**、`-80` 分、`-0.2 HYPE`、连击清零 | 放着不管：`+25` 分“仁慈分”，无惩罚 |

补充规则：

- 点空格子：连击清零，没有数值惩罚。
- 每连续命中 3 次：`HYPE +0.1`（Hype 上限 x3.0）；连击在 3 以上时 HUD 连击牌会发亮。
- 同一时刻最多存在 1 个 SOS、2 个 BUG；SOS 不会连续刷屏。
- Hype 只放大 Swarm 点击得分；提示词卡的分数是固定值。
- 第 1 天节奏最慢（3 个并发、目标存活 1.55–2.0 秒），第 5 天最快（4 个并发、0.48 秒出怪间隔、目标存活 1.35–1.8 秒）。

### 胜利与失败

**胜利：SHIPPED 达到 100%**（可在任意一天达成，提前完成有额外奖励）。

**失败：**

- `AI MELTDOWN`：AI STABILITY 降到 0 —— 代理们成立工会，游戏被“当病毒删除”。
- `OUT OF TOKENS`：TOKENS 降到 0 —— Swarm 罢工，GPT-6.3 Astra 把账单状态改成“已读不回”。
- `STREAM OVER`：第 5 天结束仍未到 100% —— 五天过去，游戏还是个方块。

### 计分与评级

- **Prompt 分**：选卡固定得分。
- **Swarm 分**：每次点击 `基础分 × 当前 HYPE`，SOS 仁慈分固定 +25。
- **通关奖励（仅胜利）**：`1,500 + STABILITY × 4 + TOKENS ÷ 10 + 剩余天数 × 250`。
- **最终得分** = Prompt 分 + Swarm 分 + 通关奖励。

| 评级 | 最终得分（胜利时） |
| --- | --- |
| **S** | ≥ 10,000 |
| **A** | ≥ 7,500 |
| **B** | ≥ 5,000 |
| **C** | 其他 |

失败时评级显示为 **L**。最高分与静音偏好保存在浏览器 `localStorage`（`xqc-swarm-highscore-v1` / `xqc-swarm-muted-v1`），无需登录或联网。

---

## 界面与反馈

- **顶部 HUD**：天数进度、SHIPPED 进度条（25/50/75% 刻度）、SCORE、HYPE、TOKENS、AI STABILITY（带状态条与低值告警）、静音、RESTART。
- **主播镜头**：手绘 SVG 卡通 xQc，5 套表情（idle / angry / shock / hype / cope），会随选卡、命中、翻车、胜利实时切换；带 LIVE 标签、观看人数、名牌和蒸汽 / 星星特效。
- **气泡与弹幕**：xQc 会根据事件说不同台词（数十条），聊天栏持续滚动，并针对 commit / bug / SOS / 超时 / 胜利 / 失败刷对应梗。
- **决策卡**：大号 emoji 海报区 + “CHAT SAYS” 弹幕点评 + 数值效果标签，悬停浮起发光，选中后其余卡片变暗。
- **Swarm 九宫格**：每个目标有独立配色、图标、标签和存活进度条；命中时缩放消失、粒子爆裂、屏幕闪光、飘字（`+60`、`-7 STABILITY` 等）。
- **动效**：屏幕震动（稳定度下降 / Bug 逃走 / 点 SOS）、全屏色闪、Canvas 粒子（点击爆裂、通关彩带）、HUD 数值弹跳与增减飘字。
- **音效**：Web Audio 合成，无音频文件。包括选卡扫频、commit 上行琶音、Bug 闷响、Token 金币音、SOS 摩斯电码（三短三长三短）、失败长号、胜利号角、倒计时滴答等。
- **结算页**：分数滚动动画、分项明细、评级徽章、最高分提示、RUN IT BACK / TITLE SCREEN。
- **可访问性**：全键盘可玩、按钮有可读标签与 `aria` 状态、可见焦点环；尊重 `prefers-reduced-motion`（关闭装饰动画、彩带与平滑滚动）。

![Decision phase](screenshots/decision.png)

![Swarm Rush](screenshots/swarm.png)

![Win screen](screenshots/win.png)

---

## 项目结构

```text
.
├── index.html              # 页面结构、HUD、主播 SVG 卡通、各阶段容器
├── styles.css              # 主题、布局、动画、响应式与 reduced-motion
├── game.js                 # 全部逻辑：数据、状态机、音效、粒子、输入、渲染
├── assets/
│   └── fonts/              # 本地 woff2 字体（离线可用）
│       ├── bungee-latin-400-normal.woff2
│       ├── space-grotesk-latin-400/500/600/700-normal.woff2
│       └── jetbrains-mono-latin-500/700-normal.woff2
├── screenshots/            # README 使用的游戏截图
└── README.md
```

技术要点：

- 纯原生 HTML + CSS + JavaScript（IIFE，无模块打包、无框架、无第三方运行时）。
- 单个 `requestAnimationFrame` 主循环驱动所有计时器、目标生命周期、粒子与自动转场；`dt` 做了上限截断，切到后台标签页不会瞬间跳过回合。
- 所有定时器与重开通过 `state.epoch` 隔离，局内重开不会出现旧回调串台。
- 目标使用事件委托，按钮同时支持鼠标、触摸与键盘；空格子点击也会给出明确反馈。
- 字体通过本地 `@font-face` 加载，Google Fonts 被墙或断网时也不影响排版。

---

## 自定义与调参

想改玩法，只需要动 `game.js` 顶部的常量与数据表：

- `DAYS`：5 天的名称、问题、三张提示词卡（`effects`、`result`、`chat`）与 `swarm` 配置（`duration`、`interval`、`maxActive`、`weights`、`life`）。
- `START_TOKENS`、`DECISION_TIME`、`OUTCOME_TIME`、`REPORT_TIME`、`COMMIT_SHIP`、`TOKEN_REWARD`、`ESCAPE_PENALTY`、`MORSE_PENALTY`、`SCORE_BASE`、`MAX_HYPE`。
- `QUOTES` / `CHAT`：xQc 台词与弹幕池，随便加梗。
- `winGame()` 中的评级阈值（当前 `10000 / 7500 / 5000`）与通关奖励公式。
- 配色与字体在 `styles.css` 的 `:root` 变量里统一维护。

---

## 测试与兼容性

开发时使用 Chromium（Playwright 驱动系统 Chrome）做了以下验证：

- 完整通关流程：5 天决策 → Swarm → 战报 → 胜利结算；提前通关（第 3 天）与 5 天打满均可。
- 失败流程：全程不点击 + 全选高风险卡，第 3 天触发 `AI MELTDOWN` 结算。
- 超时接管（18 秒不选卡）、阶段自动转场、空格跳过、`1–9` 键选卡 / 打击、`M` 静音、`Enter` 重开。
- 误点空格子、点 SOS 的惩罚与连击清零、Bug 超时逃跑、SOS 不重复刷新的约束。
- 局内 `RESTART`、结算 `RUN IT BACK`、最高分与静音偏好的 `localStorage` 持久化。
- 直接 `file://` 打开与 `http://localhost` 服务两种方式，控制台无报错。
- 响应式：1440×900、1366×768、1024×700、768×1024、390×844、320×568 均无横向溢出；手机端可完整通关。

已知边界（有意保持小范围）：

- 单人、本地游戏，没有排行榜 / 后端 / 账号系统。
- 最高分只保存在当前浏览器；清站点数据会重置。
- 纯键盘玩家用数字键对应九宫格位置；没有为色弱单独做图案模式（但每种目标已有独立图标与文字标签，不只靠颜色区分）。

---

## 字体许可

- **Bungee**、**Space Grotesk**、**JetBrains Mono**：SIL Open Font License 1.1，字体文件来自 Fontsource CDN 的 latin 子集，已随项目放入 `assets/fonts/`。

## 免责声明

本项目为粉丝自制的非商业恶搞作品，与 xQc（Félix Lengyel）及其团队、Kick、Roblox、Epic Games、OpenAI、Anthropic 均无关联。游戏中的台词、数值、事件与结局均为虚构夸张演绎，不代表任何真实人物或公司的观点。
