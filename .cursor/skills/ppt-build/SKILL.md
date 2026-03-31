---
name: ppt-build
description: 从 content.md 生成 PPTX 文件。在用户使用 /ppt-build、需要运行 build-pptx.js 导出演示文稿时应用。
---

# /ppt-build — 生成 PPTX

## 触发方式

- `/ppt-build` — 交互式选择项目
- `/ppt-build <project-name>` — 指定项目

## 前置条件

- `docs/content.md` 已存在（通过 `/ppt-content` 生成）
- content.md 中引用的所有图片文件都存在

## 流程

### Step 1: 确认目标项目

同其他 Skill 的项目选择逻辑。

### Step 2: 预检查

1. 确认 `projects/{project-name}/docs/content.md` 存在
2. 解析 content.md，提取所有图片路径
3. 逐一检查每张图片文件是否存在
4. 如果有缺失图片，列出缺失清单并建议使用 `/ppt-image` 补充，**不继续执行**

### Step 3: 生成 PPTX

执行命令：

```bash
node scripts/build-pptx.js \
  --input projects/{project-name}/docs/content.md \
  --output projects/{project-name}/output/{project-name}.pptx
```

### Step 4: 报告结果

展示生成结果：
- 输出文件路径
- 总页数
- 文件大小

### Step 5: 更新状态

更新 README.md 将 `- [ ] PPTX 生成` 改为 `- [x] PPTX 生成`

### Step 6: 提示

提示用户：
- 可以用 PowerPoint / Keynote / WPS 打开查看
- 如需微调，修改 content.md 后重新运行 `/ppt-build`

## 改稿后再导出（与迭代）

- **输入唯一来源**：`projects/{project-name}/docs/content.md`（及其中引用的图片路径）。**不要**假设用户在 PowerPoint 里的改动会自动同步到 Markdown。
- **常见迭代路径**：
  1. 改结构 → 先 `outline.md`，再对齐 `content.md` 的页序与 `## P{n}:`。
  2. 只改备注 → 只改 `content.md` 的 `### 讲解词` → 再执行本 Skill。
  3. 改图 → `/ppt-image` 或替换 `images/` 文件 → 更新 `content.md` 内路径（若变化）→ 再执行本 Skill。
- **预检查失败（缺图）**：列出缺失路径，建议用户补图或改 `content.md` 引用后再运行。

## 错误处理

| 错误 | 处理方式 |
|------|---------|
| content.md 不存在 | 提示用户先运行 `/ppt-content` |
| 图片文件缺失 | 列出缺失图片，建议运行 `/ppt-image` |
| Node.js 未安装 | 提示安装 Node.js |
| pptxgenjs 未安装 | 提示在项目根目录运行 `npm install` |
| 脚本执行失败 | 展示错误信息，协助排查 |
