// 创建基本的PNG文件
const fs = require('fs');
const path = require('path');

// 确保目录存在
function ensureDirectoryExists(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// 创建最基本的PNG文件（1x1像素）
function createBasicPNG() {
  // 这是一个1x1像素的透明PNG文件的十六进制表示
  return Buffer.from([
    0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, // PNG签名
    0x00, 0x00, 0x00, 0x0D, // IHDR长度
    0x49, 0x48, 0x44, 0x52, // IHDR
    0x00, 0x00, 0x00, 0x01, // 宽度: 1
    0x00, 0x00, 0x00, 0x01, // 高度: 1
    0x08, 0x06, 0x00, 0x00, 0x00, // 位深度, 颜色类型, 压缩方法, 过滤方法, 交错方法
    0x1F, 0x15, 0xC4, 0x89, // IHDR CRC
    
    0x00, 0x00, 0x00, 0x0A, // IDAT长度
    0x49, 0x44, 0x41, 0x54, // IDAT
    0x78, 0x9C, 0x63, 0x00, 0x01, 0x00, 0x00, 0x05, 0x00, 0x01, // 数据
    0x0D, 0x0A, 0x2D, 0xB4, // IDAT CRC
    
    0x00, 0x00, 0x00, 0x00, // IEND长度
    0x49, 0x45, 0x4E, 0x44, // IEND
    0xAE, 0x42, 0x60, 0x82  // IEND CRC
  ]);
}

// 修改PNG文件的大小
function modifyPNGSize(buffer, width, height) {
  // 复制原始缓冲区
  const newBuffer = Buffer.from(buffer);
  
  // 修改宽度
  newBuffer[18] = (width >> 24) & 0xFF;
  newBuffer[19] = (width >> 16) & 0xFF;
  newBuffer[20] = (width >> 8) & 0xFF;
  newBuffer[21] = width & 0xFF;
  
  // 修改高度
  newBuffer[22] = (height >> 24) & 0xFF;
  newBuffer[23] = (height >> 16) & 0xFF;
  newBuffer[24] = (height >> 8) & 0xFF;
  newBuffer[25] = height & 0xFF;
  
  return newBuffer;
}

// 创建所需的图片
function generateImages() {
  const mineDir = path.join(__dirname, '../images/mine');
  const iconsDir = path.join(__dirname, '../images/icons');
  
  ensureDirectoryExists(mineDir);
  ensureDirectoryExists(iconsDir);
  
  console.log('开始创建PNG图片文件...');
  
  try {
    // 创建基本的PNG
    const basicPNG = createBasicPNG();
    
    // 创建头像
    const avatar = modifyPNGSize(basicPNG, 80, 80);
    fs.writeFileSync(path.join(mineDir, 'default-avatar-80x80.png'), avatar);
    console.log('Created: default-avatar-80x80.png');
    
    // 创建头像框
    const frame1 = modifyPNGSize(basicPNG, 96, 96);
    fs.writeFileSync(path.join(mineDir, 'avatar-frame-1-96x96.png'), frame1);
    console.log('Created: avatar-frame-1-96x96.png');
    
    const frame2 = modifyPNGSize(basicPNG, 96, 96);
    fs.writeFileSync(path.join(mineDir, 'avatar-frame-2-96x96.png'), frame2);
    console.log('Created: avatar-frame-2-96x96.png');
    
    const frame3 = modifyPNGSize(basicPNG, 96, 96);
    fs.writeFileSync(path.join(mineDir, 'avatar-frame-3-96x96.png'), frame3);
    console.log('Created: avatar-frame-3-96x96.png');
    
    // 创建小人装扮
    const head = modifyPNGSize(basicPNG, 120, 120);
    fs.writeFileSync(path.join(mineDir, 'default-head-120x120.png'), head);
    console.log('Created: default-head-120x120.png');
    
    const head1 = modifyPNGSize(basicPNG, 120, 120);
    fs.writeFileSync(path.join(mineDir, 'head-1-120x120.png'), head1);
    console.log('Created: head-1-120x120.png');
    
    const head2 = modifyPNGSize(basicPNG, 120, 120);
    fs.writeFileSync(path.join(mineDir, 'head-2-120x120.png'), head2);
    console.log('Created: head-2-120x120.png');
    
    const body = modifyPNGSize(basicPNG, 150, 150);
    fs.writeFileSync(path.join(mineDir, 'default-body-150x150.png'), body);
    console.log('Created: default-body-150x150.png');
    
    const body1 = modifyPNGSize(basicPNG, 150, 150);
    fs.writeFileSync(path.join(mineDir, 'body-1-150x150.png'), body1);
    console.log('Created: body-1-150x150.png');
    
    const body2 = modifyPNGSize(basicPNG, 150, 150);
    fs.writeFileSync(path.join(mineDir, 'body-2-150x150.png'), body2);
    console.log('Created: body-2-150x150.png');
    
    const accessory = modifyPNGSize(basicPNG, 100, 100);
    fs.writeFileSync(path.join(mineDir, 'default-accessory-100x100.png'), accessory);
    console.log('Created: default-accessory-100x100.png');
    
    const accessory1 = modifyPNGSize(basicPNG, 100, 100);
    fs.writeFileSync(path.join(mineDir, 'accessory-1-100x100.png'), accessory1);
    console.log('Created: accessory-1-100x100.png');
    
    const accessory2 = modifyPNGSize(basicPNG, 100, 100);
    fs.writeFileSync(path.join(mineDir, 'accessory-2-100x100.png'), accessory2);
    console.log('Created: accessory-2-100x100.png');
    
    // 创建页面背景
    const homeBg = modifyPNGSize(basicPNG, 375, 812);
    fs.writeFileSync(path.join(mineDir, 'home-bg-375x812.png'), homeBg);
    console.log('Created: home-bg-375x812.png');
    
    const treeholeBg = modifyPNGSize(basicPNG, 375, 812);
    fs.writeFileSync(path.join(mineDir, 'treehole-bg-375x812.png'), treeholeBg);
    console.log('Created: treehole-bg-375x812.png');
    
    const memoriesBg = modifyPNGSize(basicPNG, 375, 812);
    fs.writeFileSync(path.join(mineDir, 'memories-bg-375x812.png'), memoriesBg);
    console.log('Created: memories-bg-375x812.png');
    
    const shopBg = modifyPNGSize(basicPNG, 375, 812);
    fs.writeFileSync(path.join(mineDir, 'shop-bg-375x812.png'), shopBg);
    console.log('Created: shop-bg-375x812.png');
    
    const profileBg = modifyPNGSize(basicPNG, 375, 812);
    fs.writeFileSync(path.join(mineDir, 'profile-bg-375x812.png'), profileBg);
    console.log('Created: profile-bg-375x812.png');
    
    // 创建回声效果
    const echoSmall = modifyPNGSize(basicPNG, 30, 30);
    fs.writeFileSync(path.join(mineDir, 'echo-small-30x30.png'), echoSmall);
    console.log('Created: echo-small-30x30.png');
    
    const echoMedium = modifyPNGSize(basicPNG, 50, 50);
    fs.writeFileSync(path.join(mineDir, 'echo-medium-50x50.png'), echoMedium);
    console.log('Created: echo-medium-50x50.png');
    
    const echoLarge = modifyPNGSize(basicPNG, 80, 80);
    fs.writeFileSync(path.join(mineDir, 'echo-large-80x80.png'), echoLarge);
    console.log('Created: echo-large-80x80.png');
    
    // 创建Tab栏图标
    const home = modifyPNGSize(basicPNG, 24, 24);
    fs.writeFileSync(path.join(iconsDir, 'home.png'), home);
    console.log('Created: home.png');
    
    const homeActive = modifyPNGSize(basicPNG, 24, 24);
    fs.writeFileSync(path.join(iconsDir, 'home-active.png'), homeActive);
    console.log('Created: home-active.png');
    
    const tree = modifyPNGSize(basicPNG, 24, 24);
    fs.writeFileSync(path.join(iconsDir, 'tree.png'), tree);
    console.log('Created: tree.png');
    
    const treeActive = modifyPNGSize(basicPNG, 24, 24);
    fs.writeFileSync(path.join(iconsDir, 'tree-active.png'), treeActive);
    console.log('Created: tree-active.png');
    
    const memories = modifyPNGSize(basicPNG, 24, 24);
    fs.writeFileSync(path.join(iconsDir, 'memories.png'), memories);
    console.log('Created: memories.png');
    
    const memoriesActive = modifyPNGSize(basicPNG, 24, 24);
    fs.writeFileSync(path.join(iconsDir, 'memories-active.png'), memoriesActive);
    console.log('Created: memories-active.png');
    
    const shop = modifyPNGSize(basicPNG, 24, 24);
    fs.writeFileSync(path.join(iconsDir, 'shop.png'), shop);
    console.log('Created: shop.png');
    
    const shopActive = modifyPNGSize(basicPNG, 24, 24);
    fs.writeFileSync(path.join(iconsDir, 'shop-active.png'), shopActive);
    console.log('Created: shop-active.png');
    
    console.log('\nPNG图片文件创建完成！');
    console.log(`图片保存在: ${mineDir} 和 ${iconsDir}`);
    
  } catch (error) {
    console.error('创建PNG图片时出错:', error);
    console.log('请手动创建或下载PNG图片文件');
  }
}

// 生成图片
generateImages();