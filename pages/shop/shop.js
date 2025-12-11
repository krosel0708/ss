// 商店页面逻辑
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
    currentTab: 'outfits', // outfits, avatar-frames, fonts
    userCoins: 0,
    
    // 装扮商品
    outfits: {
      head: [],
      body: [],
      accessory: []
    },
    
    // 头像框商品
    avatarFrames: [],
    
    // 字体商品
    fonts: [],
    
    // 商品详情弹窗
    showItemDetail: false,
    currentItem: null
  },

  onLoad() {
    this.getUserProfile()
    this.loadShopItems()
  },

  onShow() {
    this.getUserProfile()
    this.checkAnimation()
  },

  onPullDownRefresh() {
    this.getUserProfile()
    this.loadShopItems()
    wx.stopPullDownRefresh()
  },

  // 获取用户信息
  getUserProfile() {
    const userInfo = utils.getUserData()
    this.setData({
      userInfo: userInfo,
      userCoins: userInfo.coins || 0,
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

  // 加载商店商品
  loadShopItems() {
    this.loadOutfits()
    this.loadAvatarFrames()
    this.loadFonts()
  },

  // 加载装扮商品
  loadOutfits() {
    const userInfo = utils.getUserData()
    const unlockedOutfits = userInfo.unlockedOutfits || {
      head: ['default-head-120'],
      body: ['default-body-150'],
      accessory: ['default-accessory-100']
    }

    const outfits = {
      head: [
        { id: 'head-1-120', name: '可爱红发', price: 50, image: imageData.characterImages['head-1-120'], unlocked: unlockedOutfits.head.includes('head-1-120') },
        { id: 'head-2-120', name: '精灵耳朵', price: 80, image: imageData.characterImages['head-2-120'], unlocked: unlockedOutfits.head.includes('head-2-120') },
        { id: 'head-3-120', name: '花朵头饰', price: 60, image: imageData.characterImages['default-head-120'], unlocked: false },
        { id: 'head-4-120', name: '彩虹发色', price: 100, image: imageData.characterImages['head-1-120'], unlocked: false }
      ],
      body: [
        { id: 'body-1-150', name: '橙色套装', price: 60, image: imageData.characterImages['body-1-150'], unlocked: unlockedOutfits.body.includes('body-1-150') },
        { id: 'body-2-150', name: '紫色套装', price: 80, image: imageData.characterImages['body-2-150'], unlocked: unlockedOutfits.body.includes('body-2-150') },
        { id: 'body-3-150', name: '夏日套装', price: 70, image: imageData.characterImages['default-body-150'], unlocked: false },
        { id: 'body-4-150', name: '派对套装', price: 120, image: imageData.characterImages['body-1-150'], unlocked: false }
      ],
      accessory: [
        { id: 'accessory-1-100', name: '星星配饰', price: 30, image: imageData.characterImages['accessory-1-100'], unlocked: unlockedOutfits.accessory.includes('accessory-1-100') },
        { id: 'accessory-2-100', name: '魔法圆环', price: 40, image: imageData.characterImages['accessory-2-100'], unlocked: unlockedOutfits.accessory.includes('accessory-2-100') },
        { id: 'accessory-3-100', name: '爱心配饰', price: 35, image: imageData.characterImages['default-accessory-100'], unlocked: false },
        { id: 'accessory-4-100', name: '彩虹配饰', price: 50, image: imageData.characterImages['accessory-1-100'], unlocked: false }
      ]
    }

    this.setData({ outfits })
  },

  // 加载头像框商品
  loadAvatarFrames() {
    const userInfo = utils.getUserData()
    const unlockedFrames = userInfo.unlockedAvatarFrames || ['default-frame-96']

    const avatarFrames = [
      { id: 'avatar-frame-1-96', name: '星星边框', price: 40, image: imageData.avatarImages['avatar-frame-1-96'], unlocked: unlockedFrames.includes('avatar-frame-1-96') },
      { id: 'avatar-frame-2-96', name: '爱心边框', price: 50, image: imageData.avatarImages['avatar-frame-2-96'], unlocked: unlockedFrames.includes('avatar-frame-2-96') },
      { id: 'avatar-frame-3-96', name: '彩虹边框', price: 60, image: imageData.avatarImages['avatar-frame-3-96'], unlocked: unlockedFrames.includes('avatar-frame-3-96') },
      { id: 'avatar-frame-4-96', name: '星星月亮框', price: 70, image: imageData.avatarImages['default-frame-96'], unlocked: false },
      { id: 'avatar-frame-5-96', name: '花环边框', price: 80, image: imageData.avatarImages['avatar-frame-1-96'], unlocked: false }
    ]

    this.setData({ avatarFrames })
  },

  // 加载字体商品
  loadFonts() {
    const userInfo = utils.getUserData()
    const currentFont = userInfo.settings?.fontFace || 'CuteRound'
    const unlockedFonts = userInfo.unlockedFonts || ['CuteRound']

    const fonts = [
      { id: 'CuteDefault', name: '默认字体', price: 0, unlocked: true, current: currentFont === 'CuteDefault' },
      { id: 'CuteGentle', name: '温柔字体', price: 30, unlocked: unlockedFonts.includes('CuteGentle'), current: currentFont === 'CuteGentle' },
      { id: 'CuteLively', name: '活泼字体', price: 40, unlocked: unlockedFonts.includes('CuteLively'), current: currentFont === 'CuteLively' },
      { id: 'CuteSoft', name: '柔和字体', price: 30, unlocked: unlockedFonts.includes('CuteSoft'), current: currentFont === 'CuteSoft' },
      { id: 'CuteBold', name: '粗体字体', price: 40, unlocked: unlockedFonts.includes('CuteBold'), current: currentFont === 'CuteBold' },
      { id: 'CutePlayful', name: '调皮字体', price: 50, unlocked: unlockedFonts.includes('CutePlayful'), current: currentFont === 'CutePlayful' },
      { id: 'CuteElegant', name: '优雅字体', price: 50, unlocked: unlockedFonts.includes('CuteElegant'), current: currentFont === 'CuteElegant' },
      { id: 'CuteFancy', name: '华丽字体', price: 60, unlocked: unlockedFonts.includes('CuteFancy'), current: currentFont === 'CuteFancy' },
      { id: 'CuteWhimsy', name: '梦幻字体', price: 60, unlocked: unlockedFonts.includes('CuteWhimsy'), current: currentFont === 'CuteWhimsy' }
    ]

    this.setData({ fonts })
  },

  // 切换标签
  switchTab(e) {
    const tab = e.currentTarget.dataset.tab
    utils.playSound('click')
    this.setData({ currentTab: tab })
  },

  // 显示商品详情
  showItemDetail(e) {
    const { type, category, id } = e.currentTarget.dataset
    utils.playSound('click')
    
    let item = null
    
    if (type === 'outfits') {
      item = this.data.outfits[category].find(i => i.id === id)
      item = { ...item, type, category }
    } else if (type === 'avatarFrames') {
      item = this.data.avatarFrames.find(i => i.id === id)
      item = { ...item, type }
    } else if (type === 'fonts') {
      item = this.data.fonts.find(i => i.id === id)
      item = { ...item, type }
    }
    
    if (item) {
      this.setData({
        showItemDetail: true,
        currentItem: item
      })
    }
  },

  // 关闭商品详情
  closeItemDetail() {
    utils.playSound('click')
    this.setData({
      showItemDetail: false,
      currentItem: null
    })
  },

  // 购买商品
  purchaseItem() {
    const { currentItem, userCoins } = this.data
    
    if (!currentItem) return
    
    // 检查是否已购买
    if (currentItem.unlocked || currentItem.current) {
      utils.showToast('您已经拥有这个商品了', 'error')
      return
    }
    
    // 检查金币是否足够
    if (userCoins < currentItem.price) {
      utils.showToast('金币不足，快去完成任务赚取金币吧！', 'error')
      return
    }
    
    wx.showModal({
      title: '购买商品',
      content: `确定花费 ${currentItem.price} 金币购买 ${currentItem.name} 吗？`,
      success: (res) => {
        if (res.confirm) {
          this.processPurchase()
        }
      }
    })
  },

  // 处理购买逻辑
  processPurchase() {
    const { currentItem, userCoins } = this.data
    utils.showLoading('购买中...')
    
    // 扣除金币
    const newCoins = userCoins - currentItem.price
    
    // 更新用户数据
    const userInfo = utils.getUserData()
    let updateData = { coins: newCoins }
    
    if (currentItem.type === 'outfits') {
      // 更新装扮
      const unlockedOutfits = userInfo.unlockedOutfits || {
        head: ['default-head-120'],
        body: ['default-body-150'],
        accessory: ['default-accessory-100']
      }
      
      if (!unlockedOutfits[currentItem.category].includes(currentItem.id)) {
        unlockedOutfits[currentItem.category].push(currentItem.id)
      }
      
      updateData.unlockedOutfits = unlockedOutfits
    } else if (currentItem.type === 'avatarFrames') {
      // 更新头像框
      const unlockedFrames = userInfo.unlockedAvatarFrames || ['default-frame-96']
      
      if (!unlockedFrames.includes(currentItem.id)) {
        unlockedFrames.push(currentItem.id)
      }
      
      updateData.unlockedAvatarFrames = unlockedFrames
    } else if (currentItem.type === 'fonts') {
      // 更新字体
      const unlockedFonts = userInfo.unlockedFonts || ['CuteRound']
      
      if (!unlockedFonts.includes(currentItem.id)) {
        unlockedFonts.push(currentItem.id)
      }
      
      updateData.unlockedFonts = unlockedFonts
    }
    
    // 保存更新
    utils.updateUserData(updateData)
    
    // 更新页面数据
    this.setData({ userCoins: newCoins })
    
    // 重新加载商品数据
    this.loadShopItems()
    
    utils.hideLoading()
    utils.showToast('购买成功！', 'success')
    utils.playSound('success')
    this.closeItemDetail()
  },

  // 使用商品（字体）
  useFont() {
    const { currentItem } = this.data
    
    if (!currentItem || currentItem.type !== 'fonts') return
    
    // 更新用户设置中的字体
    utils.updateUserData({
      settings: {
        ...this.data.userInfo.settings,
        fontFace: currentItem.id
      }
    })
    
    // 更新页面数据
    this.setData({
      fontClass: currentItem.id.replace('Cute', 'font-cute-').toLowerCase()
    })
    
    // 重新加载字体数据
    this.loadFonts()
    
    utils.showToast(`已切换到${currentItem.name}`, 'success')
    utils.playSound('success')
    this.closeItemDetail()
  },

  // 使用商品（头像框）
  useAvatarFrame() {
    const { currentItem } = this.data
    
    if (!currentItem || currentItem.type !== 'avatarFrames') return
    
    // 更新用户头像框
    utils.updateUserData({
      avatarFrame: currentItem.id
    })
    
    // 更新页面数据
    this.setData({
      userInfo: {
        ...this.data.userInfo,
        avatarFrame: currentItem.id
      }
    })
    
    utils.showToast(`已切换到${currentItem.name}`, 'success')
    utils.playSound('success')
    this.closeItemDetail()
  },

  // 返回首页
  goHome() {
    utils.playSound('click')
    wx.switchTab({
      url: '/pages/home/home'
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