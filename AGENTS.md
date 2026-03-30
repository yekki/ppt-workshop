# PPT Workshop — AI 行为规范

## 项目概述

本项目用于通过 AI 助手（Claude Code / Cursor）制作 PPT。提供 Skill、模板、风格库和生成脚本的完整工具链。

## 核心约束

1. **生成图片时，必须使用 AI 原生绘图能力，禁止调用任何程序/脚本/API 生图**
2. 所有 `.md` 文件必须遵循 `templates/` 下的模板格式
3. 操作前必须确认当前目标 PPT 项目（在 `projects/` 下）
4. Skill 启动时若未明确目标项目，提示用户选择或创建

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

## 目录结构

```
ppt_workshop/
├── templates/       # .md 模板
├── styles/          # 风格库（描述+样图）
├── scripts/         # 生成脚本（build-pptx.js）
├── .cursor/skills/  # Agent Skills（每技能一目录 + SKILL.md；唯一正文）
├── .claude/skills/  # → 链接到 .cursor/skills，供 Claude Code 发现
├── rules/           # Cursor Rules 文件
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

## content.md 格式规范

content.md 是连接内容创作和 PPTX 生成的桥梁，格式必须严格遵循：

- 以 `---` 分隔每页
- `## P{n}: {标题}` 标记页面
- `![alt](path)` 引用图片（相对路径）
- `### 讲解词` 下方的文本作为 PPTX 备注

格式错误会导致 `build-pptx.js` 解析失败。
