---
name: ppt-init
description: 新建 PPT 项目（目录+README+选风格）。在用户使用 /ppt-init、需要初始化 PPT 项目或创建 projects/ 下新项目时应用。
---

# /ppt-init — 新建 PPT 项目

## 触发方式

- `/ppt-init` — 交互式创建
- `/ppt-init <project-name>` — 指定项目名创建

## 流程

### Step 1: 确定项目名称

如果未提供项目名，询问用户。项目名规则：
- 只能包含英文字母、数字、连字符（`-`）
- 不能包含空格或中文
- 示例：`my-talk`、`q1-report`、`tech-sharing-2026`

### Step 2: 创建目录结构

在 `projects/{project-name}/` 下创建：

```
projects/{project-name}/
├── README.md
├── docs/
├── images/
│   └── v1/
└── output/
```

### Step 3: 选择风格

读取项目根目录的 `styles/styles.yaml`，列出所有可用风格供用户选择：

```
可用风格：
1. 优雅简约 (elegant) — 柔和色调、留白、水彩质感
2. 科技暗黑 (tech-dark) — 深色背景、科技线条、霓虹点缀
3. 商务专业 (corporate) — 蓝白主调、简洁图表风
4. 创意拼贴 (creative) — 大胆撞色、拼贴风格
5. 极简黑白 (minimal) — 极简主义、高对比
```

展示每个风格时，读取对应的 `styles/{name}/style.yaml` 获取描述，并展示 `sample.png` 样图供用户参考。

### Step 4: 收集项目信息

询问用户：
1. **PPT 用途**：这套 PPT 用于什么场景？
2. **主逻辑**：PPT 的核心叙事线/逻辑主线是什么？

### Step 5: 生成 README.md

按 `templates/project-readme.md` 模板生成 `projects/{project-name}/README.md`，填入：
- PPT 标题（可用项目名或用户提供的标题）
- 用途
- 主逻辑
- 风格名称和来源路径

### Step 6: 确认

向用户展示创建结果，提示下一步使用 `/brainstorming` 对焦业务逻辑，然后用 `/ppt-outline` 生成大纲。

## 约束

- 项目名不能与 `projects/` 下已有项目重复
- 必须选择一个风格（不能跳过）
