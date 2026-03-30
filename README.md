# PPT Workshop

AI 驱动的 PPT 制作工具链。通过 Claude Code / Cursor 的 Skill 体系，实现从内容策划到 PPTX 生成的完整流程。

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 创建 PPT 项目

```
/ppt-init
```

按提示输入项目名、选择风格、描述用途和主逻辑。

### 3. 对焦业务逻辑

用 `/brainstorming` 或自由对话，明确 PPT 的核心叙事线。

### 4. 生成大纲

```
/ppt-outline
```

### 5. 生成图片

```
/ppt-image
```

### 6. 生成完整内容

```
/ppt-content
```

### 7. 生成 PPTX

```
/ppt-build
```

## Skill 清单

| Skill | 作用 |
|-------|------|
| `/ppt-init` | 新建 PPT 项目 |
| `/ppt-outline` | 生成大纲 |
| `/ppt-image` | AI 原生生图 |
| `/ppt-content` | 生成完整内容（图+讲解词） |
| `/ppt-build` | 生成 PPTX |
| `/ppt-style` | 管理风格库 |

## 预置风格

| 风格 | 特点 | 适用场景 |
|------|------|---------|
| elegant | 柔和色调、留白、水彩质感 | 文艺、教育 |
| tech-dark | 深色背景、科技线条、霓虹点缀 | 技术分享 |
| corporate | 蓝白主调、简洁图表风 | 商务汇报 |
| creative | 大胆撞色、拼贴风格 | 创意提案 |
| minimal | 极简黑白、高对比 | 通用演讲 |

## 技术栈

- **Node.js** — 运行时
- **pptxgenjs** — PPTX 生成
- **YAML** — 风格配置
- **Markdown** — 内容格式

## 目录结构

```
ppt_workshop/
├── templates/       # .md 模板（outline, content, project-readme）
├── styles/          # 风格库（描述+样图）
├── scripts/         # build-pptx.js 生成脚本
├── skills/          # Claude Code Skill 文件
├── rules/           # Cursor Rules 文件
├── projects/        # 各 PPT 项目
├── tests/           # 测试 fixtures
└── docs/            # 项目文档
```
