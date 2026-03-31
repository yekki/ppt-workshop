# PPT Workshop — AI 行为规范

## 项目概述

本项目用于通过 AI 助手（Claude Code / Cursor）制作 PPT。提供 Skill、模板、风格库和生成脚本的完整工具链。

## 核心约束

1. **生成图片时，必须使用 AI 原生绘图能力，禁止调用任何程序/脚本/API 生图**
2. **默认配图的信息结构约束**（先叙事可读、勿把讲稿提示画进图等）：见仓库根目录 `rules/ppt-infographic-image-style.mdc`（`alwaysApply`，与 `/ppt-image`、风格库一并生效）
3. 所有 `.md` 文件必须遵循 `templates/` 下的模板格式
4. 操作前必须确认当前目标 PPT 项目（在 `projects/` 下）
5. Skill 启动时若未明确目标项目，提示用户选择或创建

## Skill 文件位置（Cursor 与 Claude Code）

- **正文唯一来源**：`.cursor/skills/<name>/SKILL.md`（符合 Cursor 项目 Skill 约定）。
- **Claude Code**：只认项目下的 [`.claude/skills/`](https://code.claude.com/docs/en/skills.md)。本仓库用符号链接 `.claude/skills` → `.cursor/skills`，两套工具共用同一目录，无需复制两份。
- **调用**：Claude Code 中 `SKILL.md` 里 `name` 字段会映射为斜杠命令（如 `ppt-init` → `/ppt-init`）；也可在相关任务时由模型按 `description` 自动选用。

若克隆仓库后 Claude 看不到技能，确认 `.claude/skills` 仍是符号链接且未被当成普通目录覆盖；Windows 需开启 git 符号链接支持（`core.symlinks`）。

## 可用 Skill

| Skill | 触发方式 | 作用 |
|-------|---------|------|
| ppt-init | `/ppt-init` | 新建 PPT 项目（目录+README+选风格） |
| ppt-outline | `/ppt-outline` | 生成大纲 outline.md |
| ppt-image | `/ppt-image` | 用 AI 原生能力按风格为页面生图 |
| ppt-content | `/ppt-content` | 生成完整 content.md（带图+讲解词） |
| ppt-build | `/ppt-build` | 从 content.md 生成 PPTX |
| ppt-style | `/ppt-style` | 管理风格库（浏览/新增/编辑/预览） |

## 工作流

```
/ppt-init        → 创建项目、选风格
    ↓
/brainstorming   → 对焦业务逻辑（通用能力）
    ↓
/ppt-outline     → 生成大纲
    ↓
审阅微调
    ↓
/ppt-image       → 逐页生成图片
    ↓
审阅微调（可多轮，v1→v2→...）
    ↓
/ppt-content     → 生成完整内容（图+讲解词）
    ↓
审阅微调
    ↓
/ppt-build       → 生成 PPTX
    ↓
定稿
```

## 改稿与迭代（源文件优先）

1. **勿以 PPTX 为真相来源**：再精美的 `.pptx` 也只是 `build-pptx.js` 的产物；可持续维护的是 `docs/outline.md`、`docs/content.md` 与 `images/`。
2. **改叙事结构**：先改 `outline.md`，再改 `content.md`（页标题、分页、每页 `![alt](相对路径)` 与讲解词对齐）。
3. **只改口播/备注**：只编辑 `content.md` 中 `### 讲解词`，然后重新 `/ppt-build`。
4. **改画面**：用 `/ppt-image` 或替换项目 `images/` 下文件；若文件名或目录变更，必须更新 `content.md` 中的引用后再 `/ppt-build`。
5. **在 Office 里预览后想改**：把修改意图落实回 `content.md` / 素材文件，再生成 PPTX，避免「只改 ppt、仓库与下次生成不一致」。

## 目录结构

```
ppt_workshop/
├── templates/       # .md 模板
├── styles/          # 风格库（描述+样图）
├── scripts/         # 生成脚本（build-pptx.js）
├── .cursor/skills/  # Agent Skills（每技能一目录 + SKILL.md；唯一正文）
├── .claude/skills/  # → 链接到 .cursor/skills，供 Claude Code 发现
├── rules/           # Cursor Rules（含 ppt-infographic-image-style.mdc 默认配图与内容关系）
└── projects/        # 各 PPT 项目
    └── {name}/
        ├── README.md
        ├── docs/        # outline.md, content.md
        ├── images/      # v1/, v2/, ...
        └── output/      # .pptx 文件
```

## 风格库

风格库在 `styles/` 目录下，每个风格包含：
- `style.yaml` — 风格描述、标签
- `sample.png` — 样图

使用 `/ppt-style list` 查看所有风格，`/ppt-style add` 新增风格。

生图时：**全局默认规则**（信息图基底、与内容关系）见 `rules/ppt-infographic-image-style.mdc`；**具体肤色、线粗、是否精炼版**等以所选风格的 `style.yaml` + `sample.png` 为准（`/ppt-image`）。

## content.md 格式规范

content.md 是连接内容创作和 PPTX 生成的桥梁，格式必须严格遵循：

- 以 `---` 分隔每页
- `## P{n}: {标题}` 标记页面
- `![alt](path)` 引用图片（相对路径）
- `### 讲解词` 下方的文本作为 PPTX 备注

格式错误会导致 `build-pptx.js` 解析失败。

## outline 与讲解词（实践约定）

1. **`outline.md` 每页**除「核心信息」「视觉描述」外，应包含 **「讲解词素材」**：为口播预埋论点、听众要形成的判断、与前后页的衔接、强调/易误解点——**不是**画面导览，也**不是**逐字稿；须足够具体，使后续能写 `content.md` 而无需再「采访」作者。
2. **`/ppt-content` 写讲解词**时：必须结合 **outline 文字 + 该页实际配图**（理解图在论证什么），禁止只依赖文字盲写；讲解词重点是**通过图帮听众建立什么判断、你怎么讲**，禁止写成「图上有什么」。
