// 森森小程序全局功能函数

// 字体管理
const fontManager = {
  // 获取字体类名
  getFontClassName(fontId) {
    const fontMap = {
      'CuteRound': 'font-cute-round',
      'CuteDefault': 'font-cute-default',
      'CuteGentle': 'font-cute-gentle',
      'CuteLively': 'font-cute-lively',
      'CuteSoft': 'font-cute-soft',
      'CuteBold': 'font-cute-bold',
      'CutePlayful': 'font-cute-playful',
      'CuteElegant': 'font-cute-elegant',
      'CuteFancy': 'font-cute-fancy',
      'CuteWhimsy': 'font-cute-whimsy'
    }
    return fontMap[fontId] || fontMap['CuteRound']
  },

  // 应用字体到页面
  applyFontToPage(page, fontId) {
    const fontClass = this.getFontClassName(fontId)
    if (page && page.setData) {
      page.setData({
        fontClass: fontClass
      })
    }
  },

  // 切换字体
  switchFont(fontId) {
    const utils = require('./utils.js')
    const fontClass = this.getFontClassName(fontId)
    
    // 更新用户设置
    utils.updateUserData({
      settings: {
        ...utils.getUserData().settings,
        fontFace: fontId
      }
    })
    
    return fontClass
  }
}

// 数据管理
const dataManager = {
  // 初始化应用数据
  initAppData() {
    const utils = require('./utils.js')
    const userData = utils.getUserData()
    
    // 确保用户数据中有必要的字段
    if (!userData.settings) {
      userData.settings = {
        fontFace: 'CuteRound',
        animationEnabled: true,
        soundEnabled: true
      }
    }
    
    if (!userData.unlockedOutfits) {
      userData.unlockedOutfits = {
        head: ['default-head-120'],
        body: ['default-body-150'],
        accessory: ['default-accessory-100']
      }
    }
    
    if (!userData.unlockedAvatarFrames) {
      userData.unlockedAvatarFrames = ['default-frame-96']
    }
    
    if (!userData.unlockedFonts) {
      userData.unlockedFonts = ['CuteRound']
    }
    
    if (!userData.achievements) {
      userData.achievements = []
    }
    
    if (!userData.memories) {
      userData.memories = []
    }
    
    // 保存更新后的数据
    utils.updateUserData(userData)
    
    return userData
  },

  // 清理过期数据
  cleanExpiredData() {
    const utils = require('./utils.js')
    const now = Date.now()
    const oneWeekAgo = now - 7 * 24 * 60 * 60 * 1000
    
    try {
      // 清理过期的喊话
      const shouts = wx.getStorageSync('shouts') || []
      const validShouts = shouts.filter(shout => shout.timestamp > oneWeekAgo)
      wx.setStorageSync('shouts', validShouts)
      
      // 清理过期的树洞消息
      const messages = wx.getStorageSync('treeholeMessages') || []
      const validMessages = messages.filter(msg => msg.timestamp > oneWeekAgo)
      wx.setStorageSync('treeholeMessages', validMessages)
      
      return true
    } catch (e) {
      console.error('清理过期数据失败:', e)
      return false
    }
  },

  // 备份用户数据
  backupUserData() {
    const utils = require('./utils.js')
    const userData = utils.getUserData()
    const timestamp = Date.now()
    const backupKey = `userDataBackup_${timestamp}`
    
    try {
      wx.setStorageSync(backupKey, userData)
      
      // 只保留最近5次备份
      const allKeys = wx.getStorageInfoSync().keys
      const backupKeys = allKeys.filter(key => key.startsWith('userDataBackup_'))
      
      if (backupKeys.length > 5) {
        // 按时间排序，删除最旧的备份
        backupKeys.sort()
        const keysToDelete = backupKeys.slice(0, backupKeys.length - 5)
        
        keysToDelete.forEach(key => {
          wx.removeStorageSync(key)
        })
      }
      
      return true
    } catch (e) {
      console.error('备份用户数据失败:', e)
      return false
    }
  },

  // 恢复用户数据
  restoreUserData(backupKey) {
    try {
      const backupData = wx.getStorageSync(backupKey)
      if (backupData) {
        wx.setStorageSync('userData', backupData)
        return true
      }
      return false
    } catch (e) {
      console.error('恢复用户数据失败:', e)
      return false
    }
  }
}

// 奖励管理
const rewardManager = {
  // 每日登录奖励
  checkDailyLoginReward() {
    const utils = require('./utils.js')
    const userData = utils.getUserData()
    const today = utils.getFormattedDate()
    const lastLoginDate = userData.lastLoginDate
    
    if (lastLoginDate !== today) {
      // 今天还没有登录过
      const coins = userData.coins || 0
      const newCoins = coins + 10 // 每日登录奖励10金币
      
      utils.updateUserData({
        coins: newCoins,
        lastLoginDate: today,
        loginDays: (userData.loginDays || 0) + 1
      })
      
      return {
        rewarded: true,
        coins: 10,
        loginDays: (userData.loginDays || 0) + 1
      }
    }
    
    return { rewarded: false }
  },

  // 完成任务奖励
  completeTaskReward(taskId, coins, exp) {
    const utils = require('./utils.js')
    const userData = utils.getUserData()
    
    // 检查是否已完成过这个任务
    const completedTasks = userData.completedTasks || []
    if (completedTasks.includes(taskId)) {
      return { rewarded: false, reason: 'Task already completed' }
    }
    
    // 添加奖励
    const newCoins = (userData.coins || 0) + coins
    const newExp = (userData.exp || 0) + exp
    
    // 计算等级
    const newLevel = Math.floor(newExp / 100) + 1
    
    // 标记任务为已完成
    completedTasks.push(taskId)
    
    // 更新用户数据
    utils.updateUserData({
      coins: newCoins,
      exp: newExp,
      level: newLevel,
      completedTasks
    })
    
    return {
      rewarded: true,
      coins: newCoins - (userData.coins || 0),
      exp: newExp - (userData.exp || 0),
      levelUp: newLevel > (userData.level || 1),
      newLevel
    }
  },

  // 点赞奖励
  likeReward(type, count = 1) {
    const utils = require('./utils.js')
    const userData = utils.getUserData()
    
    // 点赞获得的金币奖励
    const coins = count * 2
    const newCoins = (userData.coins || 0) + coins
    
    utils.updateUserData({
      coins: newCoins
    })
    
    return {
      coins,
      totalCoins: newCoins
    }
  }
}

// 通知管理
const notificationManager = {
  // 显示通知
  showNotification(title, content, type = 'info') {
    const iconMap = {
      'info': '📢',
      'success': '✅',
      'warning': '⚠️',
      'error': '❌'
    }
    
    wx.showToast({
      title: `${iconMap[type] || iconMap.info} ${title}`,
      icon: 'none',
      duration: 2000
    })
  },

  // 检查是否有新通知
  checkNewNotifications() {
    const utils = require('./utils.js')
    const userData = utils.getUserData()
    const lastChecked = userData.lastNotificationCheck || 0
    const now = Date.now()
    const oneDayAgo = now - 24 * 60 * 60 * 1000
    
    if (lastChecked < oneDayAgo) {
      // 有新通知
      utils.updateUserData({
        lastNotificationCheck: now
      })
      
      return true
    }
    
    return false
  }
}

// 主题管理
const themeManager = {
  // 获取主题颜色
  getThemeColors() {
    return {
      primary: '#4CAF50',
      secondary: '#2E7D32',
      accent: '#FFC107',
      background: '#E8F5E9',
      surface: '#FFFFFF',
      error: '#F44336',
      warning: '#FF9800',
      info: '#2196F3',
      success: '#4CAF50'
    }
  },

  // 应用主题
  applyTheme(themeName) {
    const themeColors = this.getThemeColors()
    
    // 这里可以根据不同的主题名称返回不同的颜色配置
    switch (themeName) {
      case 'spring':
        return {
          ...themeColors,
          primary: '#8BC34A',
          secondary: '#689F38'
        }
      case 'summer':
        return {
          ...themeColors,
          primary: '#4CAF50',
          secondary: '#2E7D32'
        }
      case 'autumn':
        return {
          ...themeColors,
          primary: '#FF9800',
          secondary: '#F57C00'
        }
      case 'winter':
        return {
          ...themeColors,
          primary: '#2196F3',
          secondary: '#1976D2'
        }
      default:
        return themeColors
    }
  }
}

// 导出所有全局功能
module.exports = {
  fontManager,
  dataManager,
  rewardManager,
  notificationManager,
  themeManager
}