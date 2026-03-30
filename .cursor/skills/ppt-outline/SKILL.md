---
name: ppt-outline
description: 为 PPT 项目生成大纲 outline.md。在用户使用 /ppt-outline、需要撰写或更新 docs/outline.md 时应用。
---

# /ppt-outline — 生成 PPT 大纲

## 触发方式

- `/ppt-outline` — 交互式选择项目
- `/ppt-outline <project-name>` — 指定项目

## 前置条件

- 项目已通过 `/ppt-init` 创建
- 业务逻辑已通过 `/brainstorming` 或对话对焦清楚

## 流程

### Step 1: 确认目标项目

如果未指定项目名：
1. 扫描 `projects/` 目录，列出所有已有项目
2. 让用户选择目标项目

### Step 2: 读取项目上下文

读取 `projects/{project-name}/README.md`，获取：
- PPT 用途
- 主逻辑
- 引用的风格

### Step 3: 生成大纲

基于项目上下文和当前对话中对焦的业务逻辑，按 `templates/outline.md` 格式生成大纲：

```markdown
# {PPT标题}

## 概述
{一句话说明核心目的}

## 页面大纲

### P1: {页面标题}
- 核心信息：{这页要传达什么}
- 视觉描述：{这页图片应该表现什么}

### P2: {页面标题}
- 核心信息：...
- 视觉描述：...
```

每页必须包含：
- **核心信息**：这页要传达的关键信息
- **视觉描述**：这页图片应该表现什么画面（供后续 `/ppt-image` 使用）

### Step 4: 用户确认

展示生成的大纲，让用户审阅和修改。用户满意后保存。

### Step 5: 保存

写入 `projects/{project-name}/docs/outline.md`

### Step 6: 更新状态

更新 `projects/{project-name}/README.md`，将 `- [ ] 大纲完成` 改为 `- [x] 大纲完成`

### Step 7: 提示下一步

提示用户使用 `/ppt-image` 为每页生成图片。

## 约束

- 必须严格遵循 `templates/outline.md` 的格式
- 页码必须从 P1 开始连续编号
- 视觉描述要具体，不能太抽象（要能指导 AI 生图）
