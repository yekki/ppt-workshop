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

// 导出供后续使用
module.exports = { parseContentMd };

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
