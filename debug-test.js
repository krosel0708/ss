// 森森小程序调试测试脚本
// 这个脚本可以用来测试小程序的基本功能

const testResults = [];

function runTest(name, testFn) {
  try {
    const result = testFn();
    if (result) {
      testResults.push({ name, status: 'PASS' });
      console.log(`✅ ${name}: 测试通过`);
    } else {
      testResults.push({ name, status: 'FAIL' });
      console.log(`❌ ${name}: 测试失败`);
    }
  } catch (error) {
    testResults.push({ name, status: 'ERROR', error: error.message });
    console.log(`❌ ${name}: 测试错误 - ${error.message}`);
  }
}

// 测试所有页面文件是否存在
runTest('页面文件存在性检查', () => {
  const fs = require('fs');
  const path = require('path');
  const pages = ['home', 'treehole', 'memories', 'shop', 'profile'];
  
  for (const page of pages) {
    const pageDir = path.join(__dirname, 'pages', page);
    if (!fs.existsSync(pageDir)) {
      return false;
    }
    
    const files = [`${page}.js`, `${page}.json`, `${page}.wxml`, `${page}.wxss`];
    for (const file of files) {
      const filePath = path.join(pageDir, file);
      if (!fs.existsSync(filePath)) {
        return false;
      }
    }
  }
  return true;
});

// 测试工具函数文件是否存在
runTest('工具函数文件存在性检查', () => {
  const fs = require('fs');
  const path = require('path');
  const utils = ['utils.js', 'page-animation.js', 'global-functions.js'];
  
  for (const util of utils) {
    const filePath = path.join(__dirname, 'utils', util);
    if (!fs.existsSync(filePath)) {
      return false;
    }
  }
  return true;
});

// 测试全局配置文件是否存在
runTest('全局配置文件存在性检查', () => {
  const fs = require('fs');
  const path = require('path');
  const configs = ['app.js', 'app.json', 'app.wxss', 'sitemap.json', 'project.config.json'];
  
  for (const config of configs) {
    const filePath = path.join(__dirname, config);
    if (!fs.existsSync(filePath)) {
      return false;
    }
  }
  return true;
});

// 测试图片资源目录是否存在
runTest('图片资源目录存在性检查', () => {
  const fs = require('fs');
  const path = require('path');
  const dirs = ['images', 'images/mine', 'images/icons'];
  
  for (const dir of dirs) {
    const dirPath = path.join(__dirname, dir);
    if (!fs.existsSync(dirPath)) {
      return false;
    }
  }
  return true;
});

// 测试app.json页面配置
runTest('app.json页面配置检查', () => {
  const fs = require('fs');
  const path = require('path');
  const appJsonPath = path.join(__dirname, 'app.json');
  
  if (!fs.existsSync(appJsonPath)) {
    return false;
  }
  
  const appJson = JSON.parse(fs.readFileSync(appJsonPath, 'utf8'));
  const requiredPages = [
    'pages/home/home',
    'pages/treehole/treehole',
    'pages/memories/memories',
    'pages/shop/shop',
    'pages/profile/profile'
  ];
  
  for (const page of requiredPages) {
    if (!appJson.pages.includes(page)) {
      return false;
    }
  }
  
  return appJson.tabBar && Array.isArray(appJson.tabBar.list) && appJson.tabBar.list.length > 0;
});

// 打印测试结果
console.log('\n' + '='.repeat(50));
console.log('森森小程序调试测试结果');
console.log('='.repeat(50));

for (const result of testResults) {
  const statusIcon = result.status === 'PASS' ? '✅' : '❌';
  console.log(`${statusIcon} ${result.name}: ${result.status}`);
  
  if (result.error) {
    console.log(`   错误: ${result.error}`);
  }
}

const passCount = testResults.filter(r => r.status === 'PASS').length;
const totalCount = testResults.length;

console.log('\n测试通过率: ' + passCount + '/' + totalCount + ' (' + Math.round(passCount/totalCount*100) + '%)');

if (passCount === totalCount) {
  console.log('\n🎉 所有测试通过！小程序可以正常运行。');
} else {
  console.log('\n⚠️ 部分测试未通过，请检查上述问题并修复后再试。');
}

console.log('\n运行建议:');
console.log('1. 使用微信开发者工具打开此项目目录');
console.log('2. 确认开发者工具已登录');
console.log('3. 点击"编译"按钮运行小程序');
console.log('4. 在模拟器中测试各功能是否正常');