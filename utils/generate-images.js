// 森森小程序图片生成工具
// 注意：这个文件仅用于开发环境，实际项目中应使用真实图片

// 生成默认头像
const generateDefaultAvatar = (size) => {
  return `data:image/svg+xml;base64,${btoa(`
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="#E8F5E9"/>
      <circle cx="${size/2}" cy="${size/3}" r="${size/5}" fill="#81C784"/>
      <ellipse cx="${size/2}" cy="${size*0.7}" rx="${size/3}" ry="${size/4}" fill="#81C784"/>
    </svg>
  `)}`;
}

// 生成默认头像框
const generateDefaultFrame = (size) => {
  return `data:image/svg+xml;base64,${btoa(`
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="none" stroke="#4CAF50" stroke-width="3" rx="50%"/>
      <circle cx="10" cy="10" r="5" fill="#FFC107"/>
      <circle cx="${size-10}" cy="10" r="5" fill="#FFC107"/>
      <circle cx="10" cy="${size-10}" r="5" fill="#FFC107"/>
      <circle cx="${size-10}" cy="${size-10}" r="5" fill="#FFC107"/>
    </svg>
  `)}`;
}

// 生成默认小人头部
const generateDefaultHead = (size) => {
  return `data:image/svg+xml;base64,${btoa(`
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <circle cx="${size/2}" cy="${size/2}" r="${size/2.5}" fill="#FFCCBC"/>
      <circle cx="${size/3}" cy="${size/2.5}" r="${size/10}" fill="#795548"/>
      <circle cx="${size*0.65}" cy="${size/2.5}" r="${size/10}" fill="#795548"/>
      <path d="M ${size/3} ${size*0.7} Q ${size/2} ${size*0.8} ${size*0.65} ${size*0.7}" stroke="#E91E63" fill="none" stroke-width="2"/>
    </svg>
  `)}`;
}

// 生成默认小人身体
const generateDefaultBody = (size) => {
  return `data:image/svg+xml;base64,${btoa(`
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="${size/2}" cy="${size/2}" rx="${size/2.5}" ry="${size/1.5}" fill="#81C784"/>
      <rect x="${size*0.3}" y="${size*0.2}" width="${size*0.15}" height="${size*0.4}" fill="#FFCCBC" rx="5"/>
      <rect x="${size*0.55}" y="${size*0.2}" width="${size*0.15}" height="${size*0.4}" fill="#FFCCBC" rx="5"/>
    </svg>
  `)}`;
}

// 生成默认配饰
const generateDefaultAccessory = (size) => {
  return `data:image/svg+xml;base64,${btoa(`
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <circle cx="${size/2}" cy="${size/2}" r="${size/3}" fill="#FFC107" opacity="0.8"/>
      <path d="M ${size*0.4} ${size*0.4} L ${size*0.6} ${size*0.4} L ${size*0.6} ${size*0.6} L ${size*0.4} ${size*0.6} Z" fill="#FFFFFF"/>
    </svg>
  `)}`;
}

// 生成主页背景
const generateHomeBg = (width, height) => {
  return `data:image/svg+xml;base64,${btoa(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color:#E8F5E9"/>
          <stop offset="100%" style="stop-color:#C8E6C9"/>
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#bg)"/>
      <circle cx="20%" cy="30%" r="15%" fill="#A5D6A7" opacity="0.5"/>
      <circle cx="80%" cy="70%" r="20%" fill="#81C784" opacity="0.3"/>
      <circle cx="50%" cy="80%" r="12%" fill="#A5D6A7" opacity="0.4"/>
    </svg>
  `)}`;
}

// 生成树洞页面背景
const generateTreeholeBg = (width, height) => {
  return `data:image/svg+xml;base64,${btoa(`
    <svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="treebg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" style="stop-color:#2E7D32"/>
          <stop offset="100%" style="stop-color:#1B5E20"/>
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill="url(#treebg)"/>
      <ellipse cx="30%" cy="90%" rx="15%" ry="5%" fill="#4CAF50"/>
      <ellipse cx="70%" cy="90%" rx="18%" ry="5%" fill="#4CAF50"/>
      <ellipse cx="50%" cy="90%" rx="20%" ry="5%" fill="#4CAF50"/>
    </svg>
  `)}`;
}

// 生成商店图标
const generateShopIcon = (size) => {
  return `data:image/svg+xml;base64,${btoa(`
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <rect x="${size*0.1}" y="${size*0.3}" width="${size*0.8}" height="${size*0.6}" fill="#FFC107" rx="5"/>
      <polygon points="${size*0.05},${size*0.3} ${size*0.2},${size*0.1} ${size*0.8},${size*0.1} ${size*0.95},${size*0.3}" fill="#FF5722"/>
      <rect x="${size*0.4}" y="${size*0.5}" width="${size*0.2}" height="${size*0.4}" fill="#795548"/>
      <circle cx="${size*0.3}" cy="${size*0.4}" r="${size*0.05}" fill="#FFFFFF"/>
      <circle cx="${size*0.7}" cy="${size*0.4}" r="${size*0.05}" fill="#FFFFFF"/>
    </svg>
  `)}`;
}

// 生成回忆图标
const generateMemoriesIcon = (size) => {
  return `data:image/svg+xml;base64,${btoa(`
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <rect x="${size*0.1}" y="${size*0.15}" width="${size*0.8}" height="${size*0.7}" fill="#E1BEE7" rx="5"/>
      <rect x="${size*0.15}" y="${size*0.2}" width="${size*0.7}" height="${size*0.5}" fill="#FFFFFF"/>
      <circle cx="${size*0.3}" cy="${size*0.35}" r="${size*0.08}" fill="#9C27B0" opacity="0.7"/>
      <polygon points="${size*0.6},${size*0.3} ${size*0.8},${size*0.3} ${size*0.7},${size*0.45} ${size*0.6},${size*0.45}" fill="#9C27B0" opacity="0.7"/>
      <polygon points="${size*0.5},${size*0.5} ${size*0.7},${size*0.5} ${size*0.6},${size*0.65} ${size*0.5},${size*0.65}" fill="#9C27B0" opacity="0.7"/>
    </svg>
  `)}`;
}

// 生成树洞图标
const generateTreeIcon = (size) => {
  return `data:image/svg+xml;base64,${btoa(`
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <rect x="${size*0.45}" y="${size*0.3}" width="${size*0.1}" height="${size*0.5}" fill="#795548"/>
      <circle cx="${size*0.5}" cy="${size*0.25}" r="${size*0.3}" fill="#4CAF50"/>
      <circle cx="${size*0.3}" cy="${size*0.4}" r="${size*0.15}" fill="#66BB6A"/>
      <circle cx="${size*0.7}" cy="${size*0.3}" r="${size*0.18}" fill="#66BB6A"/>
      <circle cx="${size*0.25}" cy="${size*0.15}" r="${size*0.12}" fill="#81C784"/>
      <circle cx="${size*0.75}" cy="${size*0.45}" r="${size*0.13}" fill="#81C784"/>
    </svg>
  `)}`;
}

// 生成首页图标
const generateHomeIcon = (size) => {
  return `data:image/svg+xml;base64,${btoa(`
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <polygon points="${size/2},${size*0.15} ${size*0.15},${size*0.45} ${size*0.15},${size*0.85} ${size*0.85},${size*0.85} ${size*0.85},${size*0.45}" fill="#8D6E63"/>
      <rect x="${size*0.4}" y="${size*0.5}" width="${size*0.2}" height="${size*0.35}" fill="#5D4037"/>
      <rect x="${size*0.25}" y="${size*0.55}" width="${size*0.15}" height="${size*0.15}" fill="#BBDEFB"/>
      <rect x="${size*0.6}" y="${size*0.55}" width="${size*0.15}" height="${size*0.15}" fill="#BBDEFB"/>
      <rect x="${size*0.35}" y="${size*0.7}" width="${size*0.15}" height="${size*0.15}" fill="#BBDEFB"/>
    </svg>
  `)}`;
}

// 导出所有生成函数
module.exports = {
  generateDefaultAvatar,
  generateDefaultFrame,
  generateDefaultHead,
  generateDefaultBody,
  generateDefaultAccessory,
  generateHomeBg,
  generateTreeholeBg,
  generateShopIcon,
  generateMemoriesIcon,
  generateTreeIcon,
  generateHomeIcon
}