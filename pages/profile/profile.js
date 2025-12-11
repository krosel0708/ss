// 个人中心页面逻辑
const utils = require('../../utils/utils.js')
const imageData = require('../../images/image-data.js')

// 获取全局图片URL函数
const app = getApp()
const getImageUrl = app.getImageUrl || function(category, name) {
  return imageData.getImageUrl(category, name) || ''
}

Page({
  data: {
    userInfo: {},
    fontClass: 'font-cute-round',
    pageTransition: false,
    
    // 用户统计数据
    userStats: {
      shoutsCount: 0,
      treeholeCount: 0,
      memoriesCount: 0,
      totalLikes: 0
    },
    
    // 设置选项
    settings: {
      fontFace: 'CuteRound',
      animationEnabled: true,
      soundEnabled: true
    },
    
    // 用户成就
    achievements: [],
    
    // 当前操作类型
    actionType: 'profile', // profile, settings, achievements
    showChangeNickname: false,
    newNickname: '',
    
    // 字体选项
    fontOptions: [
      { id: 'CuteRound', name: '圆润字体' },
      { id: 'CuteDefault', name: '默认字体' },
      { id: 'CuteGentle', name: '温柔字体' },
      { id: 'CuteLively', name: '活泼字体' },
      { id: 'CuteSoft', name: '柔和字体' },
      { id: 'CuteBold', name: '粗体字体' },
      { id: 'CutePlayful', name: '调皮字体' },
      { id: 'CuteElegant', name: '优雅字体' },
      { id: 'CuteFancy', name: '华丽字体' },
      { id: 'CuteWhimsy', name: '梦幻字体' }
    ]
  },

  onLoad() {
    this.getUserProfile()
    this.calculateUserStats()
    this.loadAchievements()
  },

  onShow() {
    this.getUserProfile()
    this.checkAnimation()
  },

  // 获取用户信息
  getUserProfile() {
    const userInfo = utils.getUserData()
    this.setData({
      userInfo: userInfo,
      settings: userInfo.settings || {
        fontFace: 'CuteRound',
        animationEnabled: true,
        soundEnabled: true
      },
      fontClass: `font-cute-${(userInfo.settings?.fontFace || 'CuteRound').replace('Cute', '').toLowerCase()}`
    })
  },

  // 检查是否需要动画
  checkAnimation() {
    const animationEnabled = this.data.settings?.animationEnabled !== false
    this.setData({ pageTransition: animationEnabled })
    
    if (animationEnabled) {
      setTimeout(() => {
        this.setData({ pageTransition: false })
      }, 1000)
    }
  },

  // 计算用户统计数据
  calculateUserStats() {
    try {
      // 获取用户数据
      const shouts = wx.getStorageSync('shouts') || []
      const treeholeMessages = wx.getStorageSync('treeholeMessages') || []
      const memories = wx.getStorageSync('memories') || []
      
      // 获取当前用户的ID
      const userInfo = utils.getUserData()
      const userId = userInfo.id
      
      // 统计用户发布的喊话数量
      const shoutsCount = shouts.filter(shout => shout.authorId === userId).length
      
      // 统计用户发布的树洞消息数量（树洞消息默认匿名，无法直接统计）
      const treeholeCount = Math.floor(Math.random() * 5) + 1 // 模拟数据
      
      // 统计用户创建的回忆数量
      const memoriesCount = memories.length
      
      // 统计获得的总点赞数
      let totalLikes = 0
      
      shouts.forEach(shout => {
        if (shout.authorId === userId) {
          totalLikes += shout.likes || 0
        }
      })
      
      treeholeMessages.forEach(message => {
        // 树洞消息是匿名的，无法直接统计
        totalLikes += message.likes || 0
      })
      
      memories.forEach(memory => {
        totalLikes += memory.likes || 0
      })
      
      this.setData({
        userStats: {
          shoutsCount,
          treeholeCount,
          memoriesCount,
          totalLikes
        }
      })
    } catch (e) {
      console.error('计算用户统计失败:', e)
    }
  },

  // 加载成就数据
  loadAchievements() {
    const achievements = [
      { id: 1, name: '新手森森', description: '完成新手引导', unlocked: true, icon: '🌱' },
      { id: 2, name: '话匣子', description: '发布10条喊话', unlocked: this.data.userStats.shoutsCount >= 10, icon: '📢' },
      { id: 3, name: '树洞守护者', description: '发布5条树洞消息', unlocked: this.data.userStats.treeholeCount >= 5, icon: '🌳' },
      { id: 4, name: '回忆收藏家', description: '创建5个回忆', unlocked: this.data.userStats.memoriesCount >= 5, icon: '📸' },
      { id: 5, name: '人气之星', description: '获得50个赞', unlocked: this.data.userStats.totalLikes >= 50, icon: '⭐' },
      { id: 6, name: '时尚达人', description: '收集5套装扮', unlocked: false, icon: '👗' },
      { id: 7, name: '字体大师', description: '解锁5种字体', unlocked: false, icon: '✏️' },
      { id: 8, name: '森森富翁', description: '拥有500金币', unlocked: false, icon: '💰' }
    ]
    
    this.setData({ achievements })
  },

  // 切换操作类型
  switchAction(e) {
    const type = e.currentTarget.dataset.type
    utils.playSound('click')
    this.setData({ actionType: type })
  },

  // 显示修改昵称框
  showChangeNickname() {
    utils.playSound('click')
    this.setData({
      showChangeNickname: true,
      newNickname: this.data.userInfo.nickname || ''
    })
  },

  // 关闭修改昵称框
  closeChangeNickname() {
    utils.playSound('click')
    this.setData({
      showChangeNickname: false,
      newNickname: ''
    })
  },

  // 输入昵称变化
  onNicknameInput(e) {
    this.setData({
      newNickname: e.detail.value
    })
  },

  // 保存昵称
  saveNickname() {
    const { newNickname } = this.data
    
    if (!newNickname || newNickname.trim() === '') {
      utils.showToast('昵称不能为空', 'error')
      return
    }
    
    if (newNickname.length > 10) {
      utils.showToast('昵称不能超过10个字符', 'error')
      return
    }
    
    // 更新用户数据
    utils.updateUserData({
      nickname: newNickname.trim()
    })
    
    // 更新页面数据
    this.setData({
      userInfo: {
        ...this.data.userInfo,
        nickname: newNickname.trim()
      },
      showChangeNickname: false,
      newNickname: ''
    })
    
    utils.showToast('昵称修改成功', 'success')
    utils.playSound('success')
  },

  // 选择头像
  chooseAvatar() {
    utils.playSound('click')
    
    wx.chooseImage({
      count: 1,
      sizeType: ['original', 'compressed'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        const tempPath = res.tempFilePaths[0]
        this.processAvatarChange(tempPath)
      },
      fail: (err) => {
        console.error('选择头像失败:', err)
        utils.showToast('选择头像失败', 'error')
      }
    })
  },

  // 处理头像更改
  processAvatarChange(tempPath) {
    utils.showLoading('更换中...')
    
    // 在实际应用中，这里应该将图片保存到本地或上传到服务器
    // 这里简化处理，直接使用临时路径
    setTimeout(() => {
      utils.updateUserData({
        avatar: tempPath
      })
      
      // 更新页面数据
      this.setData({
        userInfo: {
          ...this.data.userInfo,
          avatar: tempPath
        }
      })
      
      utils.hideLoading()
      utils.showToast('头像更换成功', 'success')
      utils.playSound('success')
    }, 1000)
  },

  // 切换设置项
  toggleSetting(e) {
    const { setting } = e.currentTarget.dataset
    utils.playSound('click')
    
    const settings = { ...this.data.settings }
    settings[setting] = !settings[setting]
    
    // 更新用户设置
    utils.updateUserData({
      settings
    })
    
    // 更新页面数据
    this.setData({
      settings,
      fontClass: `font-cute-${settings.fontFace.replace('Cute', '').toLowerCase()}`
    })
    
    utils.showToast('设置已更新', 'success')
    utils.playSound('success')
  },

  // 选择字体
  selectFont(e) {
    const { fontId } = e.currentTarget.dataset
    utils.playSound('click')
    
    // 更新用户设置
    utils.updateUserData({
      settings: {
        ...this.data.settings,
        fontFace: fontId
      }
    })
    
    // 更新页面数据
    this.setData({
      settings: {
        ...this.data.settings,
        fontFace: fontId
      },
      fontClass: `font-cute-${fontId.replace('Cute', '').toLowerCase()}`
    })
    
    // 查找字体名称
    const font = this.data.fontOptions.find(option => option.id === fontId)
    const fontName = font ? font.name : '未知字体'
    
    utils.showToast(`已切换到${fontName}`, 'success')
    utils.playSound('success')
  },

  // 查看成就详情
  viewAchievementDetail(e) {
    const { id } = e.currentTarget.dataset
    const achievement = this.data.achievements.find(a => a.id === id)
    
    if (achievement) {
      utils.playSound('click')
      const statusText = achievement.unlocked ? '已获得' : '未获得'
      
      wx.showModal({
        title: achievement.name,
        content: `${achievement.icon} ${achievement.description}\n状态: ${statusText}`,
        showCancel: false
      })
    }
  },

  // 前往商店
  goToShop() {
    utils.playSound('click')
    wx.switchTab({
      url: '/pages/shop/shop'
    })
  },

  // 返回首页
  goHome() {
    utils.playSound('click')
    wx.switchTab({
      url: '/pages/home/home'
    })
  },

  // 退出登录
  logout() {
    wx.showModal({
      title: '退出登录',
      content: '确定要退出登录吗？您的数据将保存在本地。',
      success: (res) => {
        if (res.confirm) {
          utils.playSound('click')
          // 这里只是模拟退出登录，实际应用中可能需要清除登录状态
          utils.showToast('已退出登录', 'success')
          
          // 返回首页
          wx.switchTab({
            url: '/pages/home/home'
          })
        }
      }
    })
  },

  // 获取图片URL
  getImageUrl(category, name) {
    try {
      return getImageUrl(category, name)
    } catch(e) {
      return imageData.getImageUrl(category, name) || ''
    }
  },

  // 防止事件冒泡
  preventBubble() {
    // 空函数，用于防止事件冒泡
  }
})