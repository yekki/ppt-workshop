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
      // 预读 base64 + 保留 path：避免部分客户端因 pptxgenjs 默认把「绝对路径」写入 cNvPr@descr 而导致图片无法显示
      const bitmap = fs.readFileSync(slide.imagePath);
      const ext = path.extname(slide.imagePath).toLowerCase().replace('.', '') || 'png';
      const mime = ext === 'jpg' || ext === 'jpeg' ? 'image/jpeg' : `image/${ext === 'gif' ? 'gif' : 'png'}`;
      const dataUri = `${mime};base64,${bitmap.toString('base64')}`;
      s.addImage({
        path: slide.imagePath,
        data: dataUri,
        x: 0,
        y: 0,
        w: '100%',
        h: '100%',
        altText: slide.pageTitle || `P${slide.pageNum}`,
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

// 导出供后续使用
module.exports = { parseContentMd, generatePptx };

async function main() {
  const args = process.argv.slice(2);

  if (args.includes('--help') || args.length === 0) {
    console.log('用法: node build-pptx.js --input <content.md> --output <output.pptx>');
    console.log('选项:');
    console.log('  --input       content.md 文件路径');
    console.log('  --output      输出 PPTX 文件路径');
    console.log('  --test-parse  运行解析自测');
    process.exit(0);
  }

  // 自测：解析 test fixture
  if (args.includes('--test-parse')) {
    const result = parseContentMd(path.join(__dirname, '../tests/fixtures/test-content.md'));
    console.log(JSON.stringify(result, null, 2));
    console.assert(result.title === '测试PPT', `标题应为 '测试PPT'，实际为 '${result.title}'`);
    console.assert(result.slides.length === 2, `应有 2 页，实际 ${result.slides.length} 页`);
    console.assert(result.slides[0].pageTitle === '封面', `第1页标题应为 '封面'`);
    console.assert(result.slides[1].notes.includes('正文页'), `第2页讲解词应包含 '正文页'`);
    console.log('✓ 解析测试通过');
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
