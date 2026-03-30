---
name: ppt-image
description: 用 AI 原生绘图能力为 PPT 页面生成图片。在用户使用 /ppt-image、需要为 outline 页面配图或更新 images/v{n} 时应用。
---

# /ppt-image — 生成 PPT 图片

## 触发方式

- `/ppt-image` — 交互式选择项目，为所有页面生成图片
- `/ppt-image <project-name>` — 指定项目，为所有页面生成图片
- `/ppt-image <project-name> <page-number>` — 指定项目和页码，只生成该页图片

## 前置条件

- 项目大纲 `docs/outline.md` 已存在（通过 `/ppt-outline` 生成）

## 核心约束

<CRITICAL>
绝对禁止使用任何程序、脚本、API、代码来生成图片。
必须使用 AI 原生绘图能力直接生成图片。
不得调用 DALL-E API、Stable Diffusion、ImageMagick、Canvas、PIL 或任何其他程序化方式。
直接用 AI 的图片生成能力创建图片。
</CRITICAL>

## 流程

### Step 1: 确认目标项目

同 `/ppt-outline` 的项目选择逻辑。

### Step 2: 读取风格信息

1. 读取 `projects/{project-name}/README.md`，获取风格名称
2. 读取 `styles/{style-name}/style.yaml`，获取风格描述
3. 读取 `styles/{style-name}/sample.png` 样图作为视觉参考

### Step 3: 读取大纲

读取 `projects/{project-name}/docs/outline.md`，提取每页的：
- 页面标题
- 视觉描述

### Step 4: 确定版本号

检查 `projects/{project-name}/images/` 下已有的 `v{n}` 目录：
- 如果没有任何版本，使用 `v1`
- 如果已有版本，询问用户：覆盖最新版本还是创建新版本

### Step 5: 生成图片

对于每一页（或指定页）：
1. 结合风格描述 + 样图 + 该页的视觉描述
2. 使用 AI 原生绘图能力生成 16:9 比例的图片
3. 保存到 `projects/{project-name}/images/v{n}/{page-number}-{slug}.png`
   - 文件名格式：`01-cover.png`、`02-intro.png`（页码两位数 + 页面标题的英文 slug）

### Step 6: 展示结果

生成完成后，逐一展示图片供用户审阅。

### Step 7: 更新状态

所有页面图片生成后，更新 README.md 将 `- [ ] 图片完成` 改为 `- [x] 图片完成`

### Step 8: 提示下一步

提示用户：
- 如果对某页图片不满意，可以再次调用 `/ppt-image {project} {page}` 重新生成
- 满意后使用 `/ppt-content` 生成完整内容

## 图片生成提示词组合规则

生成图片时，按以下结构组合提示词：

```
风格要求：{style.yaml 中的 description}
参考样图：{sample.png}
本页画面：{outline.md 中该页的视觉描述}
比例：16:9 横版
用途：PPT 演示页面背景图
```
