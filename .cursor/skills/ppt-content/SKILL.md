---
name: ppt-content
description: 生成完整的 content.md（带图片引用和讲解词）。在用户使用 /ppt-content、需要组装 docs/content.md 时应用。
---

# /ppt-content — 生成完整内容

## 触发方式

- `/ppt-content` — 交互式选择项目
- `/ppt-content <project-name>` — 指定项目

## 前置条件

- 项目大纲 `docs/outline.md` 已存在
- 图片已生成在 `images/` 目录中

## 流程

### Step 1: 确认目标项目

同其他 Skill 的项目选择逻辑。

### Step 2: 读取大纲

读取 `projects/{project-name}/docs/outline.md`，获取每页的：
- 页面标题
- 核心信息

### Step 3: 扫描图片

扫描 `projects/{project-name}/images/` 目录：
1. 找到最新版本的图片目录（v1、v2 等，取最大版本号）
2. 列出该版本下的所有图片文件
3. 将图片按页码与大纲页面对应

如果某页缺少图片，提示用户并建议使用 `/ppt-image` 补充。

### Step 4: 生成 content.md

按 `templates/content.md` 格式生成完整内容：

```markdown
# {PPT标题}

---

## P1: {页面标题}

![{页面标题}](../images/v{n}/01-cover.png)

### 讲解词
{基于核心信息展开的讲解词，自然口语化}

---

## P2: {页面标题}

![{页面标题}](../images/v{n}/02-intro.png)

### 讲解词
{讲解词}

---
```

讲解词要求：
- 基于 outline 中每页的核心信息展开
- 自然口语化，适合演讲时朗读
- 每页讲解词 100-300 字
- 语气根据 PPT 用途调整（技术分享偏理性，品牌宣讲偏感性等）

### Step 5: 用户确认

展示生成的 content.md 内容，让用户审阅和修改。

### Step 6: 保存

写入 `projects/{project-name}/docs/content.md`

### Step 7: 更新状态

更新 README.md 将 `- [ ] 内容完成` 改为 `- [x] 内容完成`

### Step 8: 提示下一步

提示用户使用 `/ppt-build` 生成 PPTX 文件。

## 约束

- 图片路径必须使用相对路径（`../images/v{n}/...`），相对于 `docs/content.md` 的位置
- 必须严格遵循 `templates/content.md` 的格式（`---` 分隔、`## P{n}:` 标题、`### 讲解词` 标记）
- 格式正确性直接影响 `build-pptx.js` 的解析，不能有格式偏差
