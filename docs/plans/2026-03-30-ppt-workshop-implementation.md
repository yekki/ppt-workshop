# PPT Workshop 实施计划

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** 构建一套让 AI 助手（Claude Code / Cursor）高效制作 PPT 的完整工具链。

**Architecture:** 项目由三层组成：模板层（templates/）定义 .md 格式规范；风格层（styles/）管理视觉风格库；工具层（scripts/ + .cursor/skills/）提供生成脚本和 Cursor Agent Skills。用户通过 Skill 驱动 7 步工作流，最终由 build-pptx.js 将 content.md 转换为 PPTX。

**Tech Stack:** Node.js, pptxgenjs, YAML（风格配置），Markdown（内容格式）

**设计文档：** `docs/plans/2026-03-30-ppt-workshop-design.md`

---

### Task 1: 项目脚手架

**Files:**
- Create: `package.json`
- Create: `projects/.gitkeep`
- Create: 所有目录结构

**Step 1: 初始化 git 仓库**

Run: `cd /Users/gniu/VibeCoding/ppt_workshop && git init`

**Step 2: 创建目录结构**

```bash
mkdir -p templates styles scripts .cursor/skills rules projects docs
```

**Step 3: 创建 package.json**

```json
{
  "name": "ppt-workshop",
  "version": "1.0.0",
  "description": "AI-driven PPT workshop toolkit",
  "private": true,
  "scripts": {
    "build": "node scripts/build-pptx.js",
    "test": "node scripts/build-pptx.js --help"
  },
  "dependencies": {
    "pptxgenjs": "^3.12.0"
  }
}
```

**Step 4: 安装依赖**

Run: `npm install`
Expected: node_modules 创建成功，pptxgenjs 安装完成

**Step 5: 创建 .gitignore**

```
node_modules/
projects/*/output/*.pptx
.DS_Store
```

**Step 6: 创建 projects/.gitkeep**

Run: `touch projects/.gitkeep`

**Step 7: Commit**

```bash
git add package.json package-lock.json .gitignore projects/.gitkeep templates/ styles/ scripts/ .cursor/skills/ rules/ docs/
git commit -m "chore: init project scaffolding"
```

---

### Task 2: 模板文件

**Files:**
- Create: `templates/outline.md`
- Create: `templates/content.md`
- Create: `templates/project-readme.md`

**Step 1: 创建 outline.md 模板**

```markdown
# {PPT标题}

## 概述
{一句话说明这个PPT的核心目的}

## 页面大纲

### P1: {页面标题}
- 核心信息：{这页要传达什么}
- 视觉描述：{这页图片应该表现什么}

### P2: {页面标题}
- 核心信息：{这页要传达什么}
- 视觉描述：{这页图片应该表现什么}
```

**Step 2: 创建 content.md 模板**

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

**Step 3: 创建 project-readme.md 模板**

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

**Step 4: Commit**

```bash
git add templates/
git commit -m "feat: add markdown templates for outline, content, and project readme"
```

---

### Task 3: 风格库 — 索引与配置

**Files:**
- Create: `styles/styles.yaml`
- Create: `styles/elegant/style.yaml`
- Create: `styles/tech-dark/style.yaml`
- Create: `styles/corporate/style.yaml`
- Create: `styles/creative/style.yaml`
- Create: `styles/minimal/style.yaml`

**Step 1: 创建风格目录**

```bash
mkdir -p styles/{elegant,tech-dark,corporate,creative,minimal}
```

**Step 2: 创建 styles.yaml 索引**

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

**Step 3: 创建 elegant/style.yaml**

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

**Step 4: 创建 tech-dark/style.yaml**

```yaml
name: tech-dark
display_name: 科技暗黑
description: |
  深色背景（深蓝或纯黑），科技感线条和几何图形。
  霓虹色点缀（青色、紫色），数据可视化风格。
  适合技术分享、产品发布、开发者大会。
tags:
  - 科技
  - 暗色
  - 霓虹
sample: sample.png
```

**Step 5: 创建 corporate/style.yaml**

```yaml
name: corporate
display_name: 商务专业
description: |
  蓝白主色调，干净利落的排版。
  简洁的图标和图表风格，专业商务感。
  适合商务汇报、季度总结、投资人演示。
tags:
  - 商务
  - 蓝白
  - 专业
sample: sample.png
```

**Step 6: 创建 creative/style.yaml**

```yaml
name: creative
display_name: 创意拼贴
description: |
  大胆撞色，拼贴和混搭风格。
  手绘元素、贴纸质感、不规则边框。
  适合创意提案、品牌策划、营销方案。
tags:
  - 创意
  - 拼贴
  - 撞色
sample: sample.png
```

**Step 7: 创建 minimal/style.yaml**

```yaml
name: minimal
display_name: 极简黑白
description: |
  极简主义，黑白灰为主，高对比度。
  大面积留白，重点突出的构图。
  适合通用演讲、学术汇报、个人分享。
tags:
  - 极简
  - 黑白
  - 高对比
sample: sample.png
```

**Step 8: Commit**

```bash
git add styles/
git commit -m "feat: add style library with 5 preset styles"
```

---

### Task 4: 风格库 — 生成预置样图

**Files:**
- Create: `styles/elegant/sample.png`
- Create: `styles/tech-dark/sample.png`
- Create: `styles/corporate/sample.png`
- Create: `styles/creative/sample.png`
- Create: `styles/minimal/sample.png`

**Step 1: 为每个风格生成样图**

逐个读取 `styles/{name}/style.yaml` 中的描述，用 AI 原生绘图能力生成一张代表该风格的样图（16:9 比例）。

**禁止使用程序/脚本/API 生图，必须用 AI 原生能力。**

每张样图保存为 `styles/{name}/sample.png`。

**Step 2: 验证所有样图存在**

Run: `ls -la styles/*/sample.png`
Expected: 5 个 sample.png 文件

**Step 3: Commit**

```bash
git add styles/*/sample.png
git commit -m "feat: add sample images for all preset styles"
```

---

### Task 5: build-pptx.js — 编写测试用 content.md

**Files:**
- Create: `tests/fixtures/test-content.md`
- Create: `tests/fixtures/images/01-cover.png`
- Create: `tests/fixtures/images/02-body.png`

**Step 1: 创建测试目录**

```bash
mkdir -p tests/fixtures/images
```

**Step 2: 创建测试用 content.md**

写入 `tests/fixtures/test-content.md`：

```markdown
# 测试PPT

---

## P1: 封面

![封面图](./images/01-cover.png)

### 讲解词
这是封面页的讲解词。
欢迎大家参加本次分享。

---

## P2: 正文

![正文图](./images/02-body.png)

### 讲解词
这是正文页的讲解词。
包含多段内容。

---
```

**Step 3: 创建测试用图片占位符**

用 AI 原生能力生成两张简单的 16:9 测试图片，保存到 `tests/fixtures/images/`。

**Step 4: Commit**

```bash
git add tests/
git commit -m "test: add fixture content.md and images for build-pptx testing"
```

---

### Task 6: build-pptx.js — 实现 content.md 解析器

**Files:**
- Create: `scripts/build-pptx.js`

**Step 1: 实现 parseContentMd 函数**

在 `scripts/build-pptx.js` 中编写 content.md 解析逻辑：

```javascript
const fs = require('fs');
const path = require('path');

function parseContentMd(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const basedir = path.dirname(filePath);

  // 提取标题（第一行 # 开头）
  const titleMatch = content.match(/^#\s+(.+)$/m);
  const title = titleMatch ? titleMatch[1].trim() : 'Untitled';

  // 按 --- 分割页面
  const sections = content.split(/^---$/m).filter(s => s.trim());

  const slides = [];
  for (const section of sections) {
    // 匹配页面标题 ## P{n}: {标题}
    const pageMatch = section.match(/^##\s+P(\d+):\s+(.+)$/m);
    if (!pageMatch) continue;

    const pageNum = parseInt(pageMatch[1]);
    const pageTitle = pageMatch[2].trim();

    // 匹配图片 ![alt](path)
    const imgMatch = section.match(/!\[([^\]]*)\]\(([^)]+)\)/);
    const imagePath = imgMatch ? path.resolve(basedir, imgMatch[2]) : null;

    // 匹配讲解词（### 讲解词 后面的内容）
    const notesMatch = section.match(/###\s+讲解词\s*\n([\s\S]*?)$/);
    const notes = notesMatch ? notesMatch[1].trim() : '';

    slides.push({ pageNum, pageTitle, imagePath, notes });
  }

  return { title, slides };
}
```

**Step 2: 添加自测验证**

在文件末尾添加验证逻辑：

```javascript
// 自测：解析 test fixture
if (process.argv.includes('--test-parse')) {
  const result = parseContentMd(path.join(__dirname, '../tests/fixtures/test-content.md'));
  console.log(JSON.stringify(result, null, 2));
  console.assert(result.title === '测试PPT', `标题应为 '测试PPT'，实际为 '${result.title}'`);
  console.assert(result.slides.length === 2, `应有 2 页，实际 ${result.slides.length} 页`);
  console.assert(result.slides[0].pageTitle === '封面', `第1页标题应为 '封面'`);
  console.assert(result.slides[1].notes.includes('正文页'), `第2页讲解词应包含 '正文页'`);
  console.log('✓ 解析测试通过');
}
```

**Step 3: 运行解析测试**

Run: `node scripts/build-pptx.js --test-parse`
Expected: 输出 JSON 结构 + "✓ 解析测试通过"

**Step 4: Commit**

```bash
git add scripts/build-pptx.js
git commit -m "feat: implement content.md parser in build-pptx.js"
```

---

### Task 7: build-pptx.js — 实现 PPTX 生成

**Files:**
- Modify: `scripts/build-pptx.js`

**Step 1: 添加 PPTX 生成逻辑**

在 `scripts/build-pptx.js` 中添加 `generatePptx` 函数：

```javascript
const PptxGenJS = require('pptxgenjs');

async function generatePptx(parsed, outputPath) {
  const pres = new PptxGenJS();
  pres.title = parsed.title;
  pres.layout = 'LAYOUT_WIDE'; // 16:9

  for (const slide of parsed.slides) {
    const s = pres.addSlide();

    // 全屏图片
    if (slide.imagePath) {
      if (!fs.existsSync(slide.imagePath)) {
        console.error(`错误：图片不存在 - ${slide.imagePath}（第 ${slide.pageNum} 页）`);
        process.exit(1);
      }
      s.addImage({
        path: slide.imagePath,
        x: 0,
        y: 0,
        w: '100%',
        h: '100%',
      });
    }

    // 讲解词放备注
    if (slide.notes) {
      s.addNotes(slide.notes);
    }
  }

  // 确保输出目录存在
  const outputDir = path.dirname(outputPath);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  await pres.writeFile({ fileName: outputPath });
  console.log(`✓ PPTX 生成成功：${outputPath}`);
  console.log(`  共 ${parsed.slides.length} 页`);
}
```

**Step 2: 添加 CLI 入口**

```javascript
async function main() {
  const args = process.argv.slice(2);

  if (args.includes('--help') || args.length === 0) {
    console.log('用法: node build-pptx.js --input <content.md> --output <output.pptx>');
    console.log('选项:');
    console.log('  --input   content.md 文件路径');
    console.log('  --output  输出 PPTX 文件路径');
    console.log('  --test-parse  运行解析自测');
    process.exit(0);
  }

  if (args.includes('--test-parse')) {
    // 已有的自测逻辑
    return;
  }

  const inputIdx = args.indexOf('--input');
  const outputIdx = args.indexOf('--output');

  if (inputIdx === -1 || !args[inputIdx + 1]) {
    console.error('错误：请提供 --input 参数');
    process.exit(1);
  }
  if (outputIdx === -1 || !args[outputIdx + 1]) {
    console.error('错误：请提供 --output 参数');
    process.exit(1);
  }

  const inputPath = path.resolve(args[inputIdx + 1]);
  const outputPath = path.resolve(args[outputIdx + 1]);

  if (!fs.existsSync(inputPath)) {
    console.error(`错误：输入文件不存在 - ${inputPath}`);
    process.exit(1);
  }

  const parsed = parseContentMd(inputPath);
  console.log(`解析完成：${parsed.title}，共 ${parsed.slides.length} 页`);
  await generatePptx(parsed, outputPath);
}

main().catch(err => {
  console.error('生成失败：', err.message);
  process.exit(1);
});
```

**Step 3: 用测试 fixture 生成 PPTX**

Run: `node scripts/build-pptx.js --input tests/fixtures/test-content.md --output tests/fixtures/output/test.pptx`
Expected: "✓ PPTX 生成成功" + 生成的文件存在

**Step 4: 验证生成的 PPTX**

Run: `ls -la tests/fixtures/output/test.pptx`
Expected: 文件存在且大小 > 0

**Step 5: Commit**

```bash
git add scripts/build-pptx.js
git commit -m "feat: implement PPTX generation with pptxgenjs"
```

---

### Task 8: Skill — ppt-init

**Files:**
- Create: `.cursor/skills/ppt-init/SKILL.md`

**Step 1: 编写 ppt-init Skill**

参考设计文档 `docs/plans/2026-03-30-ppt-workshop-design.md` 中的 Skill 设计章节。

Skill 内容要点：
- name: ppt-init
- description: 新建 PPT 项目
- 触发方式: `/ppt-init` 或 `/ppt-init <project-name>`
- 流程：
  1. 若未提供项目名，询问用户
  2. 读取 `styles/styles.yaml` 展示风格列表，让用户选择
  3. 询问 PPT 用途和主逻辑
  4. 在 `projects/{name}/` 下创建完整目录结构：`docs/`、`images/v1/`、`output/`
  5. 按 `templates/project-readme.md` 模板生成 `README.md`
- 约束：项目名不能包含空格，只能是英文/数字/连字符

**Step 2: 验证 Skill 文件格式正确**

检查 Skill 文件包含必要的 frontmatter（name, description）和完整的流程指引。

**Step 3: Commit**

```bash
git add .cursor/skills/ppt-init/SKILL.md
git commit -m "feat: add ppt-init skill for creating new PPT projects"
```

---

### Task 9: Skill — ppt-outline

**Files:**
- Create: `.cursor/skills/ppt-outline/SKILL.md`

**Step 1: 编写 ppt-outline Skill**

要点：
- 触发: `/ppt-outline` 或 `/ppt-outline <project-name>`
- 流程：
  1. 确认当前目标 PPT 项目（读 `projects/` 下的项目列表，或从参数获取）
  2. 若未指定，列出已有项目让用户选择
  3. 读取项目 `README.md` 获取用途和主逻辑上下文
  4. 基于上下文，按 `templates/outline.md` 格式生成大纲
  5. 输出到 `projects/{name}/docs/outline.md`
  6. 更新 README.md 状态：勾选"大纲完成"

**Step 2: Commit**

```bash
git add .cursor/skills/ppt-outline/SKILL.md
git commit -m "feat: add ppt-outline skill for generating slide outlines"
```

---

### Task 10: Skill — ppt-image

**Files:**
- Create: `.cursor/skills/ppt-image/SKILL.md`

**Step 1: 编写 ppt-image Skill**

要点：
- 触发: `/ppt-image` 或 `/ppt-image <project-name> [page-number]`
- 流程：
  1. 确认目标项目
  2. 读取项目 `README.md` 获取引用的风格名
  3. 读取 `styles/{style-name}/style.yaml` 获取风格描述
  4. 读取 `styles/{style-name}/sample.png` 样图作为视觉参考
  5. 读取 `docs/outline.md` 获取指定页（或所有页）的视觉描述
  6. 组合风格描述 + 页面视觉描述，用 AI 原生绘图能力生成图片
  7. **绝对禁止**：不得调用任何程序、脚本、API、代码来生成图片
  8. 确定当前版本号（检查 `images/` 下已有的 v{n} 目录）
  9. 保存到 `images/v{n}/{page-number}-{slug}.png`
- 批量模式：不带页码时，逐页生成所有图片
- 单页模式：指定页码时，只生成该页图片

**Step 2: Commit**

```bash
git add .cursor/skills/ppt-image/SKILL.md
git commit -m "feat: add ppt-image skill for AI-native image generation"
```

---

### Task 11: Skill — ppt-content

**Files:**
- Create: `.cursor/skills/ppt-content/SKILL.md`

**Step 1: 编写 ppt-content Skill**

要点：
- 触发: `/ppt-content` 或 `/ppt-content <project-name>`
- 流程：
  1. 确认目标项目
  2. 读取 `docs/outline.md` 获取每页的核心信息
  3. 扫描 `images/` 目录，找到最新版本的图片
  4. 按 `templates/content.md` 格式生成完整内容文件
  5. 每页包含：图片引用（相对路径）+ 讲解词
  6. 讲解词基于 outline 中的核心信息展开，自然口语化
  7. 输出到 `projects/{name}/docs/content.md`
  8. 更新 README.md 状态：勾选"内容完成"

**Step 2: Commit**

```bash
git add .cursor/skills/ppt-content/SKILL.md
git commit -m "feat: add ppt-content skill for generating full content with notes"
```

---

### Task 12: Skill — ppt-build

**Files:**
- Create: `.cursor/skills/ppt-build/SKILL.md`

**Step 1: 编写 ppt-build Skill**

要点：
- 触发: `/ppt-build` 或 `/ppt-build <project-name>`
- 流程：
  1. 确认目标项目
  2. 确认 `docs/content.md` 存在
  3. 确认图片文件都存在（解析 content.md 中的图片路径并逐一检查）
  4. 调用：`node scripts/build-pptx.js --input projects/{name}/docs/content.md --output projects/{name}/output/{name}.pptx`
  5. 报告生成结果
  6. 更新 README.md 状态：勾选"PPTX 生成"
- 错误处理：如果图片缺失，提示哪些图片缺失并建议用 `/ppt-image` 生成

**Step 2: Commit**

```bash
git add .cursor/skills/ppt-build/SKILL.md
git commit -m "feat: add ppt-build skill for PPTX generation"
```

---

### Task 13: Skill — ppt-style

**Files:**
- Create: `.cursor/skills/ppt-style/SKILL.md`

**Step 1: 编写 ppt-style Skill**

要点：
- 触发: `/ppt-style [list|add|preview|edit]`
- 子命令：
  - `list`（默认）：读取 `styles/styles.yaml`，展示所有风格的名称、描述、标签
  - `add`：引导用户提供风格名、display_name、描述、标签；创建目录和 style.yaml；用 AI 原生能力生成样图；注册到 styles.yaml
  - `preview {name}`：展示指定风格的 style.yaml 内容 + 显示样图
  - `edit {name}`：编辑指定风格的描述，可选重新生成样图

**Step 2: Commit**

```bash
git add .cursor/skills/ppt-style/SKILL.md
git commit -m "feat: add ppt-style skill for managing style library"
```

---

### Task 14: AGENTS.md 与项目 README.md

**Files:**
- Create: `AGENTS.md`
- Create: `README.md`

**Step 1: 编写 AGENTS.md**

AI 行为规范文件，内容包括：
- 项目概述
- 核心约束（AI 原生生图、遵循模板、确认目标项目）
- 可用 Skill 清单及触发方式
- 工作流概览
- 目录结构说明
- 风格库使用指引

**Step 2: 编写 README.md**

项目总说明文件，内容包括：
- 项目简介
- 快速开始（安装依赖、创建第一个 PPT 项目的完整步骤）
- 目录结构说明
- Skill 清单
- 风格库说明
- 技术栈

**Step 3: Commit**

```bash
git add AGENTS.md README.md
git commit -m "feat: add AGENTS.md and project README.md"
```

---

### Task 15: Cursor Rules

**Files:**
- Create: `rules/ppt-workshop.mdc`

**Step 1: 编写 Cursor Rules 文件**

将 AGENTS.md 和 Skill 的核心规范转换为 Cursor Rules 格式（.mdc），确保 Cursor 中也能按相同规范工作。

内容与 AGENTS.md 对应，包括：
- 项目结构感知
- 工作流步骤
- content.md 格式规范
- 图片生成约束
- 风格库使用方式
- 可用命令/操作

**Step 2: Commit**

```bash
git add rules/ppt-workshop.mdc
git commit -m "feat: add Cursor rules for PPT workshop"
```

---

### Task 16: 端到端验证

**Files:**
- Create: `projects/demo/` （测试项目，验证后可删除）

**Step 1: 用 /ppt-init 创建测试项目**

创建一个名为 `demo` 的测试项目，选择 `minimal` 风格，验证目录结构和 README.md 正确生成。

**Step 2: 手动创建测试 content.md**

在 `projects/demo/docs/content.md` 中写入 2-3 页的测试内容，引用测试图片。

**Step 3: 用 build-pptx.js 生成 PPTX**

Run: `node scripts/build-pptx.js --input projects/demo/docs/content.md --output projects/demo/output/demo.pptx`
Expected: PPTX 生成成功，文件可用 PowerPoint/Keynote 打开

**Step 4: 验证 PPTX 内容**

打开生成的 PPTX，确认：
- 每页有全屏图片
- 每页备注区有讲解词
- 页数正确

**Step 5: 清理测试项目（可选）**

Run: `rm -rf projects/demo`

**Step 6: 最终 Commit**

```bash
git add -A
git commit -m "feat: complete PPT workshop v1.0 with end-to-end verification"
```
