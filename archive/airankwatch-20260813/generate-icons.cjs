const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const svgPath = path.join(__dirname, 'design-v3', 'assets', 'airrankwatch_logo_icon.svg');
const srcAppPath = path.join(__dirname, 'src', 'app');
const publicPath = path.join(__dirname, 'public');

// 确保目录存在
if (!fs.existsSync(srcAppPath)) {
  fs.mkdirSync(srcAppPath, { recursive: true });
}
if (!fs.existsSync(publicPath)) {
  fs.mkdirSync(publicPath, { recursive: true });
}

// 读取 SVG
const svgBuffer = fs.readFileSync(svgPath);

// 1. 生成 favicon.ico (32x32, 16x16, 48x48 多尺寸)
async function generateFavicon() {
  const sizes = [16, 32, 48];
  const buffers = await Promise.all(
    sizes.map(size => 
      sharp(svgBuffer)
        .resize(size, size)
        .png()
        .toBuffer()
    )
  );
  
  // 使用 sharp 生成 ICO (实际上用 PNG 作为 favicon.png 更简单)
  // Next.js 支持 favicon.png
  await sharp(svgBuffer)
    .resize(32, 32)
    .png()
    .toFile(path.join(srcAppPath, 'favicon.png'));
  
  console.log('✅ Generated favicon.png (32x32) -> src/app/favicon.png');
}

// 2. 生成 icon.png (192x192) - Android / PWA
async function generateIcon() {
  await sharp(svgBuffer)
    .resize(192, 192)
    .png()
    .toFile(path.join(srcAppPath, 'icon.png'));
  
  console.log('✅ Generated icon.png (192x192) -> src/app/icon.png');
}

// 3. 生成 apple-icon.png (180x180) - iOS
async function generateAppleIcon() {
  await sharp(svgBuffer)
    .resize(180, 180)
    .png()
    .toFile(path.join(srcAppPath, 'apple-icon.png'));
  
  console.log('✅ Generated apple-icon.png (180x180) -> src/app/apple-icon.png');
}

// 4. 生成 og-image.png (1200x630) - 社交媒体
async function generateOgImage() {
  // 创建带背景的画布
  const width = 1200;
  const height = 630;
  
  // 创建背景 (使用品牌色 #71ffe8)
  const background = Buffer.from(
    `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#71ffe8"/>
    </svg>`
  );
  
  // 生成 Logo (居中，较大)
  const logoSize = 300;
  const logoBuffer = await sharp(svgBuffer)
    .resize(logoSize, logoSize)
    .png()
    .toBuffer();
  
  // 合成图片
  await sharp(background)
    .composite([{
      input: logoBuffer,
      gravity: 'center'
    }])
    .png()
    .toFile(path.join(publicPath, 'og-image.png'));
  
  console.log('✅ Generated og-image.png (1200x630) -> public/og-image.png');
}

// 执行所有生成
async function generateAll() {
  try {
    console.log('🎨 Generating icons from SVG...\n');
    
    await generateFavicon();
    await generateIcon();
    await generateAppleIcon();
    await generateOgImage();
    
    console.log('\n✨ All icons generated successfully!');
    console.log('\nGenerated files:');
    console.log('  - src/app/favicon.png (32x32)');
    console.log('  - src/app/icon.png (192x192)');
    console.log('  - src/app/apple-icon.png (180x180)');
    console.log('  - public/og-image.png (1200x630)');
    
  } catch (error) {
    console.error('❌ Error:', error);
    process.exit(1);
  }
}

generateAll();
