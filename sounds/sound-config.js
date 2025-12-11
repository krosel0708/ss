// 基础音效文件路径定义
// 由于实际音效文件较大，这里只定义路径
// 在实际生产环境中，应替换为真实的音效文件

const soundFiles = {
  click: {
    path: '/sounds/click.mp3',
    // 这里可以定义点击音效的详细参数
    duration: 100,
    volume: 0.5
  },
  page: {
    path: '/sounds/page.mp3',
    duration: 300,
    volume: 0.6
  },
  success: {
    path: '/sounds/success.mp3',
    duration: 500,
    volume: 0.7
  },
  error: {
    path: '/sounds/error.mp3',
    duration: 400,
    volume: 0.6
  }
}

module.exports = soundFiles