// 简单PNG文件创建器
// 这个文件将创建基本的PNG文件

const fs = require('fs');
const path = require('path');

// 确保目录存在
function ensureDirectoryExists(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

// 创建一个基本的PNG文件（最小的PNG文件）
function createMinimalPNG(width, height, color = '#E8F5E9') {
  // 解析颜色
  let r = 0, g = 0, b = 0;
  if (color.startsWith('#')) {
    r = parseInt(color.substring(1, 3), 16);
    g = parseInt(color.substring(3, 5), 16);
    b = parseInt(color.substring(5, 7), 16);
  }
  
  // 创建一个1x1像素的PNG，然后设置宽高
  const png = Buffer.from([
    0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A, // PNG签名
    
    // IHDR块
    0x00, 0x00, 0x00, 0x0D, // 块长度 (13字节)
    0x49, 0x48, 0x44, 0x52, // 块类型 "IHDR"
    
    // 图像数据
    (width >> 24) & 0xFF, (width >> 16) & 0xFF, (width >> 8) & 0xFF, width & 0xFF, // 宽度
    (height >> 24) & 0xFF, (height >> 16) & 0xFF, (height >> 8) & 0xFF, height & 0xFF, // 高度
    0x08, // 位深度
    0x02, // 颜色类型 (RGB)
    0x00, 0x00, 0x00, // 压缩、过滤、交错方法
    
    // IHDR CRC
    0x8D, 0x64, 0x4C, 0xE4,
    
    // IDAT块 (1x1像素)
    0x00, 0x00, 0x00, 0x0C, // 块长度 (12字节)
    0x49, 0x44, 0x41, 0x54, // 块类型 "IDAT"
    0x08, 0x99, 0x01, 0x01, 0x00, 0x00, 0x00, 0xFF, 0xFF, 0x00, 0x00, 0x00, 0x02, 0x00, 0x01, // 数据
    
    // IDAT CRC
    0x77, 0x54, 0xA6, 0xE2,
    
    // IEND块
    0x00, 0x00, 0x00, 0x00, // 块长度 (0字节)
    0x49, 0x45, 0x4E, 0x44, // 块类型 "IEND"
    
    // IEND CRC
    0xAE, 0x42, 0x60, 0x82
  ]);
  
  return png;
}

// 创建一个基本的圆形PNG
function createCirclePNG(width, height, color) {
  // 在真实环境中，这里应该创建一个圆形图片
  // 现在我们只创建一个基本的矩形
  return createMinimalPNG(width, height, color);
}

// 创建所需的图片
function generateImages() {
  const mineDir = path.join(__dirname, '../images/mine');
  const iconsDir = path.join(__dirname, '../images/icons');
  
  ensureDirectoryExists(mineDir);
  ensureDirectoryExists(iconsDir);
  
  console.log('开始创建PNG图片文件...');
  
  try {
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
    const homeBg = createCirclePNG(375, 812, '#E8F5E9');
    fs.writeFileSync(path.join(mineDir, 'home-bg-375x812.png'), homeBg);
    console.log('Created: home-bg-375x812.png');
    
    const treeholeBg = createCirclePNG(375, 812, '#2E7D32');
    fs.writeFileSync(path.join(mineDir, 'treehole-bg-375x812.png'), treeholeBg);
    console.log('Created: treehole-bg-375x812.png');
    
    const memoriesBg = createCirclePNG(375, 812, '#F3E5F5');
    fs.writeFileSync(path.join(mineDir, 'memories-bg-375x812.png'), memoriesBg);
    console.log('Created: memories-bg-375x812.png');
    
    const shopBg = createCirclePNG(375, 812, '#FFF3E0');
    fs.writeFileSync(path.join(mineDir, 'shop-bg-375x812.png'), shopBg);
    console.log('Created: shop-bg-375x812.png');
    
    const profileBg = createCirclePNG(375, 812, '#ECEFF1');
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
    console.log(`图片保存在: ${mineDir} 和 ${iconsDir}`);
    
    // 创建一个说明文件
    const readmeContent = `# PNG图片文件说明

这个目录包含了森森小程序所需的PNG图片文件。

## 文件命名规则

- 图片文件名格式：项目名+尺寸 (例如: default-avatar-80x80.png)
- 所有图片均为PNG格式
- 图片按照功能分类存储

## 文件说明

### 头像 (avatar)
- default-avatar-80x80.png: 默认头像

### 头像框 (avatar frame)
- avatar-frame-1-96x96.png: 头像框1
- avatar-frame-2-96x96.png: 头像框2
- avatar-frame-3-96x96.png: 头像框3

### 小人装扮 (character)
- default-head-120x120.png: 默认头部
- head-1-120x120.png: 头部装扮1
- head-2-120x120.png: 头部装扮2
- default-body-150x150.png: 默认身体
- body-1-150x150.png: 身体装扮1
- body-2-150x150.png: 身体装扮2
- default-accessory-100x100.png: 默认配饰
- accessory-1-100x100.png: 配饰1
- accessory-2-100x100.png: 配饰2

### 页面背景 (background)
- home-bg-375x812.png: 首页背景
- treehole-bg-375x812.png: 树洞广场背景
- memories-bg-375x812.png: 森森回忆背景
- shop-bg-375x812.png: 商店背景
- profile-bg-375x812.png: 个人中心背景

### 回声效果 (effect)
- echo-small-30x30.png: 小回声
- echo-medium-50x50.png: 中回声
- echo-large-80x80.png: 大回声

这些图片是使用Node.js生成的简单PNG文件，用于演示目的。
在实际项目中，可以替换为更精美设计的图片资源。
`;
    
    fs.writeFileSync(path.join(mineDir, 'README.md'), readmeContent);
    console.log('Created: README.md');
    
  } catch (error) {
    console.error('创建PNG图片时出错:', error);
    console.log('请手动创建或下载PNG图片文件');
  }
}

// 生成图片
generateImages();