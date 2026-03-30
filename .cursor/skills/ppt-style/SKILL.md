---
name: ppt-style
description: 管理 PPT 风格库（浏览、新增、编辑、预览）。在用户使用 /ppt-style、编辑 styles/ 或 styles.yaml 时应用。
---

# /ppt-style — 管理风格库

## 触发方式

- `/ppt-style` 或 `/ppt-style list` — 列出所有风格
- `/ppt-style add` — 新增风格
- `/ppt-style preview <style-name>` — 预览指定风格
- `/ppt-style edit <style-name>` — 编辑指定风格

## 子命令

### list（默认）

读取 `styles/styles.yaml`，展示所有风格：

```
风格库（共 N 套）：

1. 优雅简约 (elegant)
   柔和的色调，大量留白，字体纤细优雅...
   标签：简约、水彩、文艺

2. 科技暗黑 (tech-dark)
   深色背景，科技感线条和几何图形...
   标签：科技、暗色、霓虹

...
```

### add

引导用户创建新风格：

1. **询问风格名称**（英文，如 `retro-pop`）
2. **询问显示名称**（中文，如 `复古波普`）
3. **询问风格描述**（详细描述视觉风格特征，2-5 句）
4. **询问标签**（2-5 个标签词）
5. **创建目录** `styles/{name}/`
6. **写入 style.yaml**
7. **生成样图** — 使用 AI 原生绘图能力，根据风格描述生成一张 16:9 样图，保存为 `sample.png`

<CRITICAL>
生成样图时，禁止使用任何程序/脚本/API。必须用 AI 原生绘图能力。
</CRITICAL>

8. **注册到 styles.yaml** — 在 `styles/styles.yaml` 的 `styles` 列表中追加新条目

### preview

展示指定风格的详细信息：
1. 读取 `styles/{name}/style.yaml` 展示所有字段
2. 展示 `styles/{name}/sample.png` 样图

### edit

编辑指定风格：
1. 读取当前 `styles/{name}/style.yaml`
2. 展示当前内容，询问用户要修改哪些字段
3. 更新 style.yaml
4. 询问是否需要重新生成样图
5. 如果需要，用 AI 原生绘图能力重新生成 `sample.png`

## 约束

- 风格名不能与已有风格重复
- 风格名只能包含英文字母、数字、连字符
- 每个风格必须有 `style.yaml` 和 `sample.png` 两个文件
- 新增或编辑后必须同步更新 `styles/styles.yaml` 索引
