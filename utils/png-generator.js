// PNG图片生成器
// 这个文件将创建基本的PNG图片

const fs = require('fs');
const path = require('path');

// 确保目录存在
function ensureDirectoryExists(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// 创建一个基本的PNG文件头和IHDR块
function createPNGHeader(width, height) {
  // PNG签名
  const signature = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
  
  // IHDR块 (图像头)
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData[8] = 8; // 位深度
  ihdrData[9] = 6; // 颜色类型 (RGBA)
  ihdrData[10] = 0; // 压缩方法
  ihdrData[11] = 0; // 过滤方法
  ihdrData[12] = 0; // 交错方法
  
  const ihdrCrc = crc32(Buffer.concat([Buffer.from('IHDR'), ihdrData]));
  const ihdr = Buffer.concat([
    Buffer.from([0, 0, 0, 13]), // 块长度
    Buffer.from('IHDR'),
    ihdrData,
    Buffer.from([(ihdrCrc >>> 24) & 0xFF, (ihdrCrc >>> 16) & 0xFF, (ihdrCrc >>> 8) & 0xFF, ihdrCrc & 0xFF])
  ]);
  
  return Buffer.concat([signature, ihdr]);
}

// 简单的CRC32实现
function crc32(data) {
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < data.length; i++) {
    crc ^= data[i];
    for (let j = 0; j < 8; j++) {
      if (crc & 1) {
        crc = (crc >>> 1) ^ 0xEDB88320;
      } else {
        crc = crc >>> 1;
      }
    }
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

// 创建一个简单的RGB图片数据
function createImageData(width, height, color) {
  const rowSize = width * 3 + 1; // +1 for filter byte
  const imageData = Buffer.alloc(rowSize * height);
  
  // 解析颜色
  let r = 0, g = 0, b = 0;
  if (color.startsWith('#')) {
    r = parseInt(color.substring(1, 3), 16);
    g = parseInt(color.substring(3, 5), 16);
    b = parseInt(color.substring(5, 7), 16);
  }
  
  // 填充图片数据
  for (let y = 0; y < height; y++) {
    const rowStart = y * rowSize;
    imageData[rowStart] = 0; // 过滤类型 (无过滤)
    
    for (let x = 0; x < width; x++) {
      const pixelPos = rowStart + 1 + x * 3;
      imageData[pixelPos] = r;
      imageData[pixelPos + 1] = g;
      imageData[pixelPos + 2] = b;
    }
  }
  
  return imageData;
}

// 创建PNG文件的IDAT块
function createIDATChunk(data) {
  const zlib = require('zlib');
  const compressed = zlib.deflateSync(data);
  
  const idatCrc = crc32(Buffer.concat([Buffer.from('IDAT'), compressed]));
  const idat = Buffer.concat([
    Buffer.from([(compressed.length >>> 24) & 0xFF, (compressed.length >>> 16) & 0xFF, (compressed.length >>> 8) & 0xFF, compressed.length & 0xFF]),
    Buffer.from('IDAT'),
    compressed,
    Buffer.from([(idatCrc >>> 24) & 0xFF, (idatCrc >>> 16) & 0xFF, (idatCrc >>> 8) & 0xFF, idatCrc & 0xFF])
  ]);
  
  return idat;
}

// 创建PNG文件的IEND块
function createIENDChunk() {
  const iendCrc = crc32(Buffer.from('IEND'));
  return Buffer.concat([
    Buffer.from([0, 0, 0, 0]),
    Buffer.from('IEND'),
    Buffer.from([(iendCrc >>> 24) & 0xFF, (iendCrc >>> 16) & 0xFF, (iendCrc >>> 8) & 0xFF, iendCrc & 0xFF])
  ]);
}

// 创建一个简单的纯色PNG图片
function createSimplePNG(width, height, color) {
  const header = createPNGHeader(width, height);
  const imageData = createImageData(width, height, color);
  const idatChunk = createIDATChunk(imageData);
  const iendChunk = createIENDChunk();
  
  return Buffer.concat([header, idatChunk, iendChunk]);
}

// 创建一个简单的圆形PNG图片
function createCirclePNG(width, height, color) {
  // 先创建背景
  const header = createPNGHeader(width, height);
  
  const rowSize = width * 3 + 1;
  const imageData = Buffer.alloc(rowSize * height);
  
  // 解析颜色
  let r = 0, g = 0, b = 0;
  if (color.startsWith('#')) {
    r = parseInt(color.substring(1, 3), 16);
    g = parseInt(color.substring(3, 5), 16);
    b = parseInt(color.substring(5, 7), 16);
  }
  
  // 中心点和半径
  const centerX = width / 2;
  const centerY = height / 2;
  const radius = Math.min(width, height) / 2 - 10;
  
  // 填充图片数据
  for (let y = 0; y < height; y++) {
    const rowStart = y * rowSize;
    imageData[rowStart] = 0; // 过滤类型 (无过滤)
    
    for (let x = 0; x < width; x++) {
      const pixelPos = rowStart + 1 + x * 3;
      
      // 计算点到中心的距离
      const distance = Math.sqrt(Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2));
      
      if (distance <= radius) {
        // 在圆内
        imageData[pixelPos] = r;
        imageData[pixelPos + 1] = g;
        imageData[pixelPos + 2] = b;
      } else {
        // 在圆外，使用背景色
        imageData[pixelPos] = 232; // 浅灰色背景
        imageData[pixelPos + 1] = 245;
        imageData[pixelPos + 2] = 233;
      }
    }
  }
  
  const idatChunk = createIDATChunk(imageData);
  const iendChunk = createIENDChunk();
  
  return Buffer.concat([header, idatChunk, iendChunk]);
}

// 创建所需的图片
function generateImages() {
  const mineDir = path.join(__dirname, '../images/mine');
  const iconsDir = path.join(__dirname, '../images/icons');
  
  ensureDirectoryExists(mineDir);
  ensureDirectoryExists(iconsDir);
  
  // 创建头像
  const avatar = createCirclePNG(80, 80, '#E8F5E9');
  fs.writeFileSync(path.join(mineDir, 'default-avatar-80x80.png'), avatar);
  console.log('Created: default-avatar-80x80.png');
  
  // 创建头像框
  const frame1 = createCirclePNG(96, 96, '#FFC107');
  fs.writeFileSync(path.join(mineDir, 'avatar-frame-1-96x96.png'), frame1);
  console.log('Created: avatar-frame-1-96x96.png');
  
  const frame2 = createCirclePNG(96, 96, '#9C27B0');
  fs.writeFileSync(path.join(mineDir, 'avatar-frame-2-96x96.png'), frame2);
  console.log('Created: avatar-frame-2-96x96.png');
  
  const frame3 = createCirclePNG(96, 96, '#2196F3');
  fs.writeFileSync(path.join(mineDir, 'avatar-frame-3-96x96.png'), frame3);
  console.log('Created: avatar-frame-3-96x96.png');
  
  // 创建小人装扮
  const head = createCirclePNG(120, 120, '#FFD8DC');
  fs.writeFileSync(path.join(mineDir, 'default-head-120x120.png'), head);
  console.log('Created: default-head-120x120.png');
  
  const head1 = createCirclePNG(120, 120, '#FFB6C1');
  fs.writeFileSync(path.join(mineDir, 'head-1-120x120.png'), head1);
  console.log('Created: head-1-120x120.png');
  
  const head2 = createCirclePNG(120, 120, '#E6E6FA');
  fs.writeFileSync(path.join(mineDir, 'head-2-120x120.png'), head2);
  console.log('Created: head-2-120x120.png');
  
  const body = createCirclePNG(150, 150, '#81C784');
  fs.writeFileSync(path.join(mineDir, 'default-body-150x150.png'), body);
  console.log('Created: default-body-150x150.png');
  
  const body1 = createCirclePNG(150, 150, '#FF9800');
  fs.writeFileSync(path.join(mineDir, 'body-1-150x150.png'), body1);
  console.log('Created: body-1-150x150.png');
  
  const body2 = createCirclePNG(150, 150, '#9C27B0');
  fs.writeFileSync(path.join(mineDir, 'body-2-150x150.png'), body2);
  console.log('Created: body-2-150x150.png');
  
  const accessory = createCirclePNG(100, 100, '#FFC107');
  fs.writeFileSync(path.join(mineDir, 'default-accessory-100x100.png'), accessory);
  console.log('Created: default-accessory-100x100.png');
  
  const accessory1 = createCirclePNG(100, 100, '#FFEB3B');
  fs.writeFileSync(path.join(mineDir, 'accessory-1-100x100.png'), accessory1);
  console.log('Created: accessory-1-100x100.png');
  
  const accessory2 = createCirclePNG(100, 100, '#9C27B0');
  fs.writeFileSync(path.join(mineDir, 'accessory-2-100x100.png'), accessory2);
  console.log('Created: accessory-2-100x100.png');
  
  // 创建页面背景
  const homeBg = createSimplePNG(375, 812, '#E8F5E9');
  fs.writeFileSync(path.join(mineDir, 'home-bg-375x812.png'), homeBg);
  console.log('Created: home-bg-375x812.png');
  
  const treeholeBg = createSimplePNG(375, 812, '#2E7D32');
  fs.writeFileSync(path.join(mineDir, 'treehole-bg-375x812.png'), treeholeBg);
  console.log('Created: treehole-bg-375x812.png');
  
  const memoriesBg = createSimplePNG(375, 812, '#F3E5F5');
  fs.writeFileSync(path.join(mineDir, 'memories-bg-375x812.png'), memoriesBg);
  console.log('Created: memories-bg-375x812.png');
  
  const shopBg = createSimplePNG(375, 812, '#FFF3E0');
  fs.writeFileSync(path.join(mineDir, 'shop-bg-375x812.png'), shopBg);
  console.log('Created: shop-bg-375x812.png');
  
  const profileBg = createSimplePNG(375, 812, '#ECEFF1');
  fs.writeFileSync(path.join(mineDir, 'profile-bg-375x812.png'), profileBg);
  console.log('Created: profile-bg-375x812.png');
  
  // 创建回声效果
  const echoSmall = createCirclePNG(30, 30, '#FFCCCC');
  fs.writeFileSync(path.join(mineDir, 'echo-small-30x30.png'), echoSmall);
  console.log('Created: echo-small-30x30.png');
  
  const echoMedium = createCirclePNG(50, 50, '#FFCCCC');
  fs.writeFileSync(path.join(mineDir, 'echo-medium-50x50.png'), echoMedium);
  console.log('Created: echo-medium-50x50.png');
  
  const echoLarge = createCirclePNG(80, 80, '#FFCCCC');
  fs.writeFileSync(path.join(mineDir, 'echo-large-80x80.png'), echoLarge);
  console.log('Created: echo-large-80x80.png');
  
  // 创建Tab栏图标
  const home = createCirclePNG(24, 24, '#81C784');
  fs.writeFileSync(path.join(iconsDir, 'home.png'), home);
  console.log('Created: home.png');
  
  const homeActive = createCirclePNG(24, 24, '#2E7D32');
  fs.writeFileSync(path.join(iconsDir, 'home-active.png'), homeActive);
  console.log('Created: home-active.png');
  
  const tree = createCirclePNG(24, 24, '#81C784');
  fs.writeFileSync(path.join(iconsDir, 'tree.png'), tree);
  console.log('Created: tree.png');
  
  const treeActive = createCirclePNG(24, 24, '#2E7D32');
  fs.writeFileSync(path.join(iconsDir, 'tree-active.png'), treeActive);
  console.log('Created: tree-active.png');
  
  const memories = createCirclePNG(24, 24, '#9C27B0');
  fs.writeFileSync(path.join(iconsDir, 'memories.png'), memories);
  console.log('Created: memories.png');
  
  const memoriesActive = createCirclePNG(24, 24, '#9C27B0');
  fs.writeFileSync(path.join(iconsDir, 'memories-active.png'), memoriesActive);
  console.log('Created: memories-active.png');
  
  const shop = createCirclePNG(24, 24, '#FFC107');
  fs.writeFileSync(path.join(iconsDir, 'shop.png'), shop);
  console.log('Created: shop.png');
  
  const shopActive = createCirclePNG(24, 24, '#FF9800');
  fs.writeFileSync(path.join(iconsDir, 'shop-active.png'), shopActive);
  console.log('Created: shop-active.png');
  
  console.log('\nPNG图片文件创建完成！');
}

// 生成图片
try {
  generateImages();
} catch (error) {
  console.error('创建PNG图片时出错:', error);
  console.log('请手动创建或下载PNG图片文件');
}