// 树洞&广场页面逻辑
const utils = require('../../utils/utils.js')
const imageData = require('../../images/image-data.js')
const aiService = require('../../utils/ai-service.js')

// 获取全局图片URL函数
let app
try {
  app = getApp()
} catch(e) {
  // 在页面初始化时可能无法获取app实例
}
const getImageUrl = function(category, name) {
  try {
    if (app && app.getImageUrl) {
      return app.getImageUrl(category, name)
    }
  } catch(e) {
    // 忽略错误，使用备用方法
  }
  return imageData.getImageUrl(category, name) || ''
}

Page({
  data: {
    userInfo: {},
    currentTab: 'square', // square或treehole
    fontClass: 'font-cute-round',
    pageTransition: false,
    
    // 广场相关数据
    shouts: [],
    echoPositions: [],
    characterPosition: { x: 187.5, y: 400 }, // 森林地图中角色的初始位置
    aiTipShown: false, // AI提示是否已显示
    
    // 树洞相关数据
    treeholeMessages: [],
    filteredMessages: [],
    messageFilter: 'all', // all, recent, popular
    showMessageInput: false,
    messageContent: '',
    
    // 地图设置
    mapWidth: 750,
    mapHeight: 500,
    mapAreaPadding: 30,
  },

  onLoad() {
    // 确保获取到app实例
    if (!app) {
      app = getApp()
    }
    this.getUserProfile()
    this.loadData()
    this.initEchoAnimation()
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
      fontClass: `font-cute-${userInfo.settings?.fontFace?.toLowerCase() || 'round'}`.replace('cute-', '')
    })
  },

  // 检查是否需要动画
  checkAnimation() {
    const animationEnabled = utils.getUserData().settings?.animationEnabled !== false
    this.setData({ pageTransition: animationEnabled })
    
    if (animationEnabled) {
      setTimeout(() => {
        this.setData({ pageTransition: false })
      }, 1000)
    }
  },

  // 加载初始数据
  loadData() {
    this.loadShouts()
    this.loadTreeholeMessages()
  },

  // 加载广场喊话
  loadShouts() {
    // 从本地存储获取喊话记录
    try {
      const savedShouts = wx.getStorageSync('shouts') || []
      
      // 为每个喊话添加相对时间
      const enrichedShouts = savedShouts.map(shout => ({
        ...shout,
        relativeTime: utils.getRelativeTime(new Date(shout.timestamp))
      }))
      
      this.setData({ shouts: enrichedShouts })
      
      // 如果没有喊话，生成一些示例数据
      if (savedShouts.length === 0) {
        this.generateSampleShouts()
      }
    } catch (e) {
      console.error('加载喊话失败:', e)
      this.generateSampleShouts()
    }
  },

  // 生成示例喊话
  generateSampleShouts() {
    const sampleShouts = [
      { id: utils.generateId(), content: '今天森森的世界好美啊~', authorId: 1, authorName: '小森林', timestamp: Date.now() - 1000 * 60 * 30, likes: 5 },
      { id: utils.generateId(), content: '希望能找到一个真正的朋友', authorId: 2, authorName: '匿名松鼠', timestamp: Date.now() - 1000 * 60 * 60, likes: 3 },
      { id: utils.generateId(), content: '森森的商店上新了吗？', authorId: 3, authorName: '购物兔', timestamp: Date.now() - 1000 * 60 * 90, likes: 8 },
      { id: utils.generateId(), content: '今天换了一套新装扮，开心！', authorId: 4, authorName: '时尚熊', timestamp: Date.now() - 1000 * 60 * 120, likes: 12 },
      { id: utils.generateId(), content: '有没有人一起玩森森小游戏？', authorId: 5, authorName: '爱玩鹿', timestamp: Date.now() - 1000 * 60 * 180, likes: 6 }
    ]
    
    this.setData({ shouts: sampleShouts })
    
    // 保存到本地存储
    wx.setStorageSync('shouts', sampleShouts)
    
    // 生成回声位置
    this.generateEchoPositions(sampleShouts)
  },

  // 加载树洞消息
  loadTreeholeMessages() {
    try {
      const savedMessages = wx.getStorageSync('treeholeMessages') || []
      this.setData({ treeholeMessages: savedMessages })
      
      // 加载消息后立即更新过滤后的列表
      this.getCurrentMessages()
      
      // 如果没有消息，生成一些示例数据
      if (savedMessages.length === 0) {
        this.generateSampleMessages()
      }
    } catch (e) {
      console.error('加载树洞消息失败:', e)
      this.generateSampleMessages()
    }
  },

  // 生成示例树洞消息
  generateSampleMessages() {
    const sampleMessages = [
      { id: utils.generateId(), content: '有时候我觉得自己很孤独，虽然有很多朋友...', timestamp: Date.now() - 1000 * 60 * 60 * 3, likes: 8, isAnonymous: true },
      { id: utils.generateId(), content: '最近压力大，不知道该如何释放...', timestamp: Date.now() - 1000 * 60 * 60 * 5, likes: 15, isAnonymous: true },
      { id: utils.generateId(), content: '想在森森世界里找到一个可以倾诉的人', timestamp: Date.now() - 1000 * 60 * 60 * 8, likes: 6, isAnonymous: true },
      { id: utils.generateId(), content: '今天真的很开心，因为我在这里收到了温暖', timestamp: Date.now() - 1000 * 60 * 60 * 12, likes: 20, isAnonymous: true },
      { id: utils.generateId(), content: '有时候很想逃离现实，但森森世界让我有了一丝安慰', timestamp: Date.now() - 1000 * 60 * 60 * 24, likes: 12, isAnonymous: true }
    ]
    
    this.setData({ treeholeMessages: sampleMessages })
    
    // 生成示例消息后立即更新过滤后的列表
    this.getCurrentMessages()
    
    // 保存到本地存储
    wx.setStorageSync('treeholeMessages', sampleMessages)
  },

  // 切换标签页
  switchTab(e) {
    const tab = e.currentTarget.dataset.tab
    utils.playSound('click')
    this.setData({ currentTab: tab })
  },

  // 初始化回声动画
  initEchoAnimation() {
    this.setData({
      echoAnimation: wx.createAnimation({
        duration: 2000,
        timingFunction: 'ease-out'
      })
    })
  },

  // 生成回声位置
  generateEchoPositions(shouts) {
    const positions = []
    const { mapWidth, mapHeight, mapAreaPadding } = this.data
    
    shouts.forEach((shout, index) => {
      // 生成随机位置，但要避免太靠近边缘
      const x = Math.random() * (mapWidth - 2 * mapAreaPadding) + mapAreaPadding
      const y = Math.random() * (mapHeight - 2 * mapAreaPadding) + mapAreaPadding
      const size = 20 + Math.random() * 30 // 随机大小
      
      positions.push({
        id: shout.id,
        x,
        y,
        size,
        opacity: 0.8,
        shout
      })
    })
    
    this.setData({ echoPositions: positions })
  },

  // 打开发布喊话界面
  openShoutInput() {
    utils.playSound('click')
    this.setData({
      showMessageInput: true,
      messageContent: '',
      inputType: 'shout'
    })
  },

  // 打开发布树洞消息界面
  openTreeholeInput() {
    utils.playSound('click')
    this.setData({
      showMessageInput: true,
      messageContent: '',
      inputType: 'treehole'
    })
  },

  // 关闭输入界面
  closeMessageInput() {
    utils.playSound('click')
    this.setData({
      showMessageInput: false,
      messageContent: ''
    })
  },

  // 输入内容变化
  onMessageInput(e) {
    this.setData({
      messageContent: e.detail.value
    })
  },

  // 发布消息
  publishMessage() {
    const { messageContent, inputType } = this.data
    
    if (inputType === 'shout') {
      // 发布广场喊话
      if (!utils.validateShoutMessage(messageContent)) {
        return
      }
      
      this.publishShout(messageContent)
    } else {
      // 发布树洞消息
      if (!utils.validateTreeholeMessage(messageContent)) {
        return
      }
      
      this.publishTreeholeMessage(messageContent)
    }
    
    this.closeMessageInput()
  },

  // 发布喊话
  publishShout(content) {
    // 使用AI服务处理喊话
    aiService.processShoutRequest(this, content)
  },

  // 发布树洞消息
  publishTreeholeMessage(content) {
    const newMessage = {
      id: utils.generateId(),
      content,
      timestamp: Date.now(),
      likes: 0,
      isAnonymous: true // 树洞消息默认匿名
    }
    
    const messages = [newMessage, ...this.data.treeholeMessages]
    this.setData({ treeholeMessages: messages })
    wx.setStorageSync('treeholeMessages', messages)
    
    utils.showToast('消息已投递到树洞', 'success')
    utils.playSound('success')
  },

  // 点击回声
  onEchoTap(e) {
    const { id } = e.currentTarget.dataset
    const echo = this.data.echoPositions.find(item => item.id === id)
    
    if (echo && echo.shout) {
      utils.playSound('click')
      this.showShoutDetail(echo.shout)
    }
  },

  // 显示喊话详情
  showShoutDetail(shout) {
    const { authorName, content, timestamp, likes } = shout
    const timeText = utils.getRelativeTime(new Date(timestamp))
    
    wx.showModal({
      title: `${authorName} 的喊话`,
      content: `${content}\n\n发布时间：${timeText}\n获得回声：${likes}`,
      showCancel: false,
      confirmText: '倾听',
      success: (res) => {
        if (res.confirm) {
          this.likeEcho(shout.id)
        }
      }
    })
  },

  // 给回声点赞
  likeEcho(echoId) {
    // 更新喊话的点赞数
    const shouts = this.data.shouts.map(shout => {
      if (shout.id === echoId) {
        return { ...shout, likes: shout.likes + 1 }
      }
      return shout
    })
    
    this.setData({ shouts })
    wx.setStorageSync('shouts', shouts)
    
    utils.showToast('已倾听这条回声', 'success')
    utils.playSound('success')
    
    // 更新地图上对应的回声
    const echoPositions = this.data.echoPositions.map(echo => {
      if (echo.id === echoId) {
        return { ...echo, size: echo.size * 1.2, opacity: 1.0 }
      }
      return echo
    })
    
    this.setData({ echoPositions })
  },

  // 消除回声
  removeEcho(e) {
    const { id } = e.currentTarget.dataset
    
    wx.showModal({
      title: '消除回声',
      content: '确定要消除这条回声吗？',
      success: (res) => {
        if (res.confirm) {
          utils.playSound('click')
          
          // 从地图上移除回声
          const echoPositions = this.data.echoPositions.filter(echo => echo.id !== id)
          this.setData({ echoPositions })
          
          utils.showToast('回声已消除', 'success')
          utils.playSound('success')
        }
      }
    })
  },

  // 移动角色
  moveCharacter(e) {
    const { x, y } = e.detail
    
    // 限制在地图范围内
    const mapBounds = {
      minX: this.data.mapAreaPadding,
      maxX: this.data.mapWidth - this.data.mapAreaPadding,
      minY: this.data.mapAreaPadding,
      maxY: this.data.mapHeight - this.data.mapAreaPadding
    }
    
    const newX = Math.min(Math.max(x, mapBounds.minX), mapBounds.maxX)
    const newY = Math.min(Math.max(y, mapBounds.minY), mapBounds.maxY)
    
    this.setData({
      characterPosition: { x: newX, y: newY }
    })
    
    // 检查是否接近回声
    this.checkNearbyEchos(newX, newY)
  },

  // 检查附近的回声
  checkNearbyEchos(x, y) {
    const nearbyDistance = 60 // 触发距离
    
    this.data.echoPositions.forEach(echo => {
      const distance = Math.sqrt(Math.pow(echo.x - x, 2) + Math.pow(echo.y - y, 2))
      
      if (distance < nearbyDistance && echo.size < 50) {
        // 接近回声，让回声变大
        const echoPositions = this.data.echoPositions.map(item => {
          if (item.id === echo.id) {
            return { ...item, size: Math.min(50, item.size + 10) }
          }
          return item
        })
        
        this.setData({ echoPositions })
        utils.playSound('page')
      }
    })
  },

  // 点击树洞消息
  onMessageTap(e) {
    const { id } = e.currentTarget.dataset
    const message = this.data.treeholeMessages.find(item => item.id === id)
    
    if (message) {
      this.showMessageDetail(message)
    }
  },

  // 显示消息详情
  showMessageDetail(message) {
    const { content, timestamp, likes, isAnonymous } = message
    const timeText = utils.getRelativeTime(new Date(timestamp))
    const authorText = isAnonymous ? '匿名森森' : '某位森森'
    
    wx.showModal({
      title: `${authorText} 的心事`,
      content: `${content}\n\n投递时间：${timeText}\n获得共情：${likes}`,
      showCancel: false,
      confirmText: '共情',
      success: (res) => {
        if (res.confirm) {
          this.likeMessage(message.id)
        }
      }
    })
  },

  // 给消息点赞（共情）
  likeMessage(messageId) {
    // 更新消息的点赞数
    const messages = this.data.treeholeMessages.map(message => {
      if (message.id === messageId) {
        return { ...message, likes: message.likes + 1 }
      }
      return message
    })
    
    this.setData({ treeholeMessages: messages })
    wx.setStorageSync('treeholeMessages', messages)
    
    utils.showToast('已传递温暖', 'success')
    utils.playSound('success')
  },

  // 过滤消息
  filterMessages(e) {
    const filter = e.currentTarget.dataset.filter
    utils.playSound('click')
    this.setData({ messageFilter: filter })
    // 更新过滤后的消息列表
    this.getCurrentMessages()
  },

  // 获取当前显示的消息
  getCurrentMessages() {
    const { treeholeMessages, messageFilter } = this.data
    
    // 为每条消息添加相对时间
    const enrichedMessages = treeholeMessages.map(message => ({
      ...message,
      relativeTime: utils.getRelativeTime(new Date(message.timestamp))
    }))
    
    // 根据过滤器返回消息列表
    let filteredMessages
    switch (messageFilter) {
      case 'recent':
        filteredMessages = [...enrichedMessages].sort((a, b) => b.timestamp - a.timestamp)
        break
      case 'popular':
        filteredMessages = [...enrichedMessages].sort((a, b) => b.likes - a.likes)
        break
      default:
        filteredMessages = enrichedMessages
    }
    
    // 更新页面数据
    this.setData({ filteredMessages })
    return filteredMessages
  },

  // 显示AI向导
  showAIGuide() {
    utils.playSound('click')
    
    // 显示向导交互选项
    wx.showActionSheet({
      itemList: ['向龙猫提问', '了解森森世界', '广场使用指南'],
      success: (res) => {
        if (!res.cancel) {
          switch(res.tapIndex) {
            case 0: // 向龙猫提问
              aiService.promptUserQuestion(this)
              break
            case 1: // 了解森森世界
              wx.showModal({
                title: '森森世界',
                content: '森森是一个充满温暖与陪伴的虚拟世界。在这里，你可以分享心情、倾诉心事、找到共鸣。广场是大家互相交流的地方，树洞是你说出心事的地方。',
                showCancel: false
              })
              break
            case 2: // 广场使用指南
              wx.showModal({
                title: '广场使用指南',
                content: '1. 点击"喊话广场"按钮分享你的心情\n2. 移动角色探索森林地图\n3. 点击回声倾听他人的心声\n4. 龙猫小精灵会智能回应你的喊话\n5. 长按回声可以将其消除',
                showCancel: false
              })
              break
          }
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
  }
})