// 森森小程序全局工具函数

// 格式化时间
const formatTime = date => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()

  return `${[year, month, day].map(formatNumber).join('/')} ${[hour, minute, second].map(formatNumber).join(':')}`
}

const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : `0${n}`
}

// 显示加载中
const showLoading = title => {
  wx.showLoading({
    title: title || '加载中...',
    mask: true
  })
}

// 隐藏加载
const hideLoading = () => {
  wx.hideLoading()
}

// 显示提示消息
const showToast = (title, icon = 'none', duration = 2000) => {
  wx.showToast({
    title,
    icon,
    duration
  })
}

// 获取用户信息
const getUserData = () => {
  try {
    return wx.getStorageSync('userData') || {}
  } catch (e) {
    console.error('获取用户数据失败:', e)
    return {}
  }
}

// 更新用户信息
const updateUserData = (newData) => {
  try {
    const userData = getUserData()
    Object.assign(userData, newData)
    wx.setStorageSync('userData', userData)
    return true
  } catch (e) {
    console.error('更新用户数据失败:', e)
    return false
  }
}

// 获取当前字体
const getCurrentFont = () => {
  const userData = getUserData()
  return userData.settings?.fontFace || 'CuteRound'
}

// 设置当前字体
const setCurrentFont = (fontFamily) => {
  return updateUserData({
    settings: {
      ...getUserData().settings,
      fontFace: fontFamily
    }
  })
}

// 生成随机ID
const generateId = () => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2)
}

// 树洞消息验证
const validateTreeholeMessage = (content) => {
  if (!content || content.trim() === '') {
    showToast('消息内容不能为空', 'error')
    return false
  }
  if (content.length > 200) {
    showToast('消息内容不能超过200字', 'error')
    return false
  }
  return true
}

// 广场喊话验证
const validateShoutMessage = (content) => {
  if (!content || content.trim() === '') {
    showToast('喊话内容不能为空', 'error')
    return false
  }
  if (content.length > 100) {
    showToast('喊话内容不能超过100字', 'error')
    return false
  }
  return true
}

// 森森回忆验证
const validateMemory = (memory) => {
  if (!memory.title || memory.title.trim() === '') {
    showToast('回忆标题不能为空', 'error')
    return false
  }
  if (memory.title.length > 30) {
    showToast('回忆标题不能超过30字', 'error')
    return false
  }
  if (!memory.content || memory.content.trim() === '') {
    showToast('回忆内容不能为空', 'error')
    return false
  }
  if (memory.content.length > 500) {
    showToast('回忆内容不能超过500字', 'error')
    return false
  }
  return true
}

// 保存图片到本地
const saveImageToLocal = (tempPath, callback) => {
  wx.getFileSystemManager().saveFile({
    tempFilePath: tempPath,
    success: (res) => {
      callback && callback(res.savedFilePath)
    },
    fail: (err) => {
      console.error('保存图片失败:', err)
      showToast('保存图片失败', 'error')
      callback && callback(null)
    }
  })
}

// 播放音效
const playSound = (soundType) => {
  try {
    // 直接使用振动反馈替代音效，避免文件不存在的错误
    const app = getApp()
    if (app && app.globalData && app.globalData.userData && app.globalData.userData.settings.soundEnabled) {
      // 使用振动模拟不同的音效反馈
      const vibrationTypes = {
        click: { type: 'light', delay: 0 },
        page: { type: 'medium', delay: 0 },
        success: { type: 'medium', delay: 0 },
        error: { type: 'heavy', delay: 0 }
      }
      
      const vibration = vibrationTypes[soundType] || vibrationTypes.click
      
      // 延迟执行振动，避免连续点击时振动叠加
      if (!this._lastVibrationTime || Date.now() - this._lastVibrationTime > 100) {
        wx.vibrateShort({
          type: vibration.type
        })
        
        this._lastVibrationTime = Date.now()
      }
    }
  } catch (e) {
    // 忽略音效播放错误，不影响功能
    console.log('音效播放失败:', e)
  }
}

// 获取格式化的日期
const getFormattedDate = (date = new Date()) => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  return `${year}-${formatNumber(month)}-${formatNumber(day)}`
}

// 获取格式化的时间
const getFormattedTime = (date = new Date()) => {
  const hour = date.getHours()
  const minute = date.getMinutes()
  return `${formatNumber(hour)}:${formatNumber(minute)}`
}

// 获取相对时间
const getRelativeTime = (date) => {
  const now = new Date()
  const target = new Date(date)
  const diff = now - target
  
  const minute = 60 * 1000
  const hour = 60 * minute
  const day = 24 * hour
  
  if (diff < minute) {
    return '刚刚'
  } else if (diff < hour) {
    return `${Math.floor(diff / minute)}分钟前`
  } else if (diff < day) {
    return `${Math.floor(diff / hour)}小时前`
  } else if (diff < 7 * day) {
    return `${Math.floor(diff / day)}天前`
  } else {
    return getFormattedDate(target)
  }
}

// 节流函数
const throttle = (func, delay) => {
  let timer = null
  return function(...args) {
    if (!timer) {
      timer = setTimeout(() => {
        func.apply(this, args)
        timer = null
      }, delay)
    }
  }
}

// 防抖函数
const debounce = (func, delay) => {
  let timer = null
  return function(...args) {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => {
      func.apply(this, args)
    }, delay)
  }
}

module.exports = {
  formatTime,
  formatNumber,
  showLoading,
  hideLoading,
  showToast,
  getUserData,
  updateUserData,
  getCurrentFont,
  setCurrentFont,
  generateId,
  validateTreeholeMessage,
  validateShoutMessage,
  validateMemory,
  saveImageToLocal,
  playSound,
  getFormattedDate,
  getFormattedTime,
  getRelativeTime,
  throttle,
  debounce
}