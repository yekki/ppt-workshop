# PPT Workshop 设计文档

> 日期：2026-03-30

## 项目定位

一套让 AI 编码助手（Claude Code / Cursor）高效制作 PPT 的 Skill + 规范 + 工具链。

核心产出：PPTX 文件（一页一张全屏图，讲解词放备注）。

## 项目目录结构

```
ppt_workshop/
├── README.md                    # 项目总说明
├── AGENTS.md                    # AI 助手行为规范
├── package.json                 # Node.js 依赖（pptxgenjs）
├── docs/                        # ppt_workshop 本身的文档
│   └── usage-guide.md
├── templates/                   # .md 模板文件
│   ├── outline.md
│   ├── content.md
│   └── project-readme.md
├── styles/                      # 风格库
│   ├── styles.yaml              # 风格索引
│   ├── elegant/
│   │   ├── style.yaml
│   │   └── sample.png
│   └── ...
├── scripts/                     # 生成脚本
│   └── build-pptx.js
├── .cursor/
│   └── skills/                  # Cursor Agent Skills（每技能一目录 + SKILL.md）
│       ├── ppt-init/
│       ├── ppt-outline/
│       ├── ppt-image/
│       ├── ppt-content/
│       ├── ppt-build/
│       └── ppt-style/
├── rules/                       # Cursor Rules 文件
│   └── ppt-workshop.mdc
└── projects/                    # 各 PPT 项目
    └── {project-name}/
        ├── README.md            # 用途、主逻辑、风格引用
        ├── docs/
        │   ├── outline.md       # 大纲
        │   └── content.md       # 完整内容（图+讲解词）
        ├── images/
        │   ├── v1/
        │   └── v2/
        └── output/
            └── {project-name}.pptx
```

## 工作流

```
/ppt-init           → 创建项目目录、填写 README（用途+主逻辑+风格选择）
    ↓
/brainstorming      → 对焦业务逻辑主线（通用 Skill）
    ↓
/ppt-outline        → 生成 docs/outline.md
    ↓
用户审阅大纲，微调
    ↓
/ppt-image          → 逐页生成图片（AI 原生绘图，读风格描述+样图）
    ↓
用户审阅图片，微调（可能多轮，产生 v2/v3...）
    ↓
/ppt-content        → 生成 docs/content.md（插入图片路径+讲解词）
    ↓
用户审阅内容，微调
    ↓
/ppt-build          → 调用 build-pptx.js 生成 PPTX
    ↓
用户打开 PPTX 查看，微调定稿
```

## Skill 设计

### /ppt-init

- 询问项目名称
- 在 `projects/` 下创建目录结构
- 展示风格库列表（读 `styles/styles.yaml`），让用户选择
- 按模板生成 `README.md`（填入用途、主逻辑、风格引用）

### /ppt-outline

- 检查当前 PPT 项目（读 README.md 确认上下文）
- 基于对焦好的业务逻辑，按 `templates/outline.md` 模板生成大纲
- 输出到 `docs/outline.md`

### /ppt-image

- 读取项目引用的风格（从 README.md 获取风格名）
- 读取风格描述（`styles/{name}/style.yaml`）+ 样图（`sample.png`）
- 根据指定页的内容描述 + 风格信息，用 AI 原生能力生图
- **禁止调用任何程序/脚本/API 生图**
- 图片存入 `images/v{n}/`，文件名与页码对应（如 `01-cover.png`）

### /ppt-content

- 读取 `docs/outline.md` 和 `images/` 目录
- 按 `templates/content.md` 模板生成完整内容
- 每页包含：图片路径引用 + 讲解词
- 输出到 `docs/content.md`

### /ppt-build

- 解析 `docs/content.md`，提取每页的图片路径和讲解词
- 调用 `node scripts/build-pptx.js` 生成 PPTX
- 每页：全屏图片（10" × 7.5"）+ 备注区放讲解词
- 输出到 `output/{project-name}.pptx`

### /ppt-style

- `list`：列出所有风格（名称+描述+样图）
- `add`：引导用户提供风格名、描述，用 AI 生成样图
- `preview {name}`：展示指定风格的样图和描述
- `edit {name}`：编辑风格描述

## 模板格式

### outline.md

```markdown
# {PPT标题}

## 概述
{一句话说明这个PPT的核心目的}

## 页面大纲

### P1: {页面标题}
- 核心信息：{这页要传达什么}
- 视觉描述：{这页图片应该表现什么}

### P2: {页面标题}
- 核心信息：...
- 视觉描述：...
```

### content.md

```markdown
# {PPT标题}

---

## P1: {页面标题}

![{alt文字}](../images/v1/01-cover.png)

### 讲解词
{讲解词内容，支持多段落}

---

## P2: {页面标题}

![{alt文字}](../images/v1/02-intro.png)

### 讲解词
{讲解词内容}

---
```

**解析规则：**
- 以 `---` 分隔每页
- `## P{n}: {标题}` 标记页面序号和标题
- `![...]({path})` 提取图片路径
- `### 讲解词` 下方的文本作为 PPTX 备注

### project README.md

```markdown
# {PPT标题}

## 用途
{这套PPT用于什么场景}

## 主逻辑
{PPT的核心叙事线/逻辑主线}

## 风格
- 风格名称：{style-name}
- 风格来源：styles/{style-name}/

## 状态
- [ ] 大纲完成
- [ ] 图片完成
- [ ] 内容完成
- [ ] PPTX 生成
```

## 风格库设计

### style.yaml 格式

```yaml
name: elegant
display_name: 优雅简约
description: |
  柔和的色调，大量留白，字体纤细优雅。
  图片风格偏向水彩、插画质感，色彩饱和度低。
  适合文艺、教育、品牌宣讲类PPT。
tags:
  - 简约
  - 水彩
  - 文艺
sample: sample.png
```

### styles.yaml 索引

```yaml
styles:
  - name: elegant
    path: styles/elegant/
    display_name: 优雅简约
  - name: tech-dark
    path: styles/tech-dark/
    display_name: 科技暗黑
  - name: corporate
    path: styles/corporate/
    display_name: 商务专业
  - name: creative
    path: styles/creative/
    display_name: 创意拼贴
  - name: minimal
    path: styles/minimal/
    display_name: 极简黑白
```

### 预置风格

| 风格名 | 特点 | 适用场景 |
|--------|------|---------|
| elegant | 柔和色调、留白、水彩质感 | 文艺、教育 |
| tech-dark | 深色背景、科技线条、霓虹点缀 | 技术分享、产品发布 |
| corporate | 蓝白主调、简洁图表风 | 商务汇报 |
| creative | 大胆撞色、拼贴风格 | 创意提案 |
| minimal | 极简黑白、高对比 | 通用演讲 |

## 技术方案

### build-pptx.js

- 运行时：Node.js
- 依赖：pptxgenjs（^3.12.0）
- 调用：`node scripts/build-pptx.js --input <content.md> --output <output.pptx>`
- 逻辑：解析 content.md → 每页添加全屏图片 + speaker notes → 输出 PPTX

### 错误处理

- 图片文件不存在 → 报错提示缺失的图片路径
- content.md 格式不对 → 报错提示哪一页解析失败
- 输出目录不存在 → 自动创建

## 双平台兼容

- **Cursor**：`.cursor/skills/<name>/SKILL.md`（Agent Skills 标准布局）+ `rules/ppt-workshop.mdc`
- **Claude Code**：同一套 `SKILL.md` 可直接作为技能说明使用，工作流以 `AGENTS.md` 为准

## 核心约束

1. 生成图片时，必须使用 AI 原生绘图能力，禁止调用程序/脚本/API
2. 所有 .md 文件必须遵循 `templates/` 下的模板格式
3. 操作前必须确认当前目标 PPT 项目
4. Skill 启动时若未明确目标项目，提示用户选择或创建
