// 首页页面逻辑
const utils = require('../../utils/utils.js')
const imageData = require('../../images/image-data.js')
const pageAnimation = require('../../utils/page-animation.js')

Page({
  data: {
    userInfo: {},
    characterOutfits: {
      head: 'default-head-120',
      body: 'default-body-150',
      accessory: 'default-accessory-100'
    },
    availableOutfits: {
      head: [
        { id: 'default-head-120', name: '默认头部', unlocked: true, price: 0, image: imageData.characterImages['default-head-120'] },
        { id: 'head-1-120', name: '可爱红发', unlocked: false, price: 50, image: imageData.characterImages['head-1-120'] },
        { id: 'head-2-120', name: '精灵耳朵', unlocked: false, price: 80, image: imageData.characterImages['head-2-120'] }
      ],
      body: [
        { id: 'default-body-150', name: '默认身体', unlocked: true, price: 0, image: imageData.characterImages['default-body-150'] },
        { id: 'body-1-150', name: '橙色套装', unlocked: false, price: 60, image: imageData.characterImages['body-1-150'] },
        { id: 'body-2-150', name: '紫色套装', unlocked: false, price: 80, image: imageData.characterImages['body-2-150'] }
      ],
      accessory: [
        { id: 'default-accessory-100', name: '默认配饰', unlocked: true, price: 0, image: imageData.characterImages['default-accessory-100'] },
        { id: 'accessory-1-100', name: '星星配饰', unlocked: false, price: 30, image: imageData.characterImages['accessory-1-100'] },
        { id: 'accessory-2-100', name: '魔法圆环', unlocked: false, price: 40, image: imageData.characterImages['accessory-2-100'] }
      ]
    },
    currentCategory: 'head',
    showOutfitPanel: false,
    fontClass: 'font-cute-round',
    pageTransition: false
  },

  onLoad() {
    this.getUserProfile()
    this.initCharacter()
    this.initUserUnlockedItems()
    // 页面加载时应用动画
    pageAnimation.applyAnimationToPage(this, pageAnimation.ANIMATION_TYPES.TREE_PART)
  },

  onShow() {
    // 页面显示时刷新数据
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

  // 初始化小人装扮
  initCharacter() {
    const userInfo = utils.getUserData()
    const savedOutfits = userInfo.outfits || {}
    
    this.setData({
      characterOutfits: {
        head: savedOutfits.head || 'default-head-120',
        body: savedOutfits.body || 'default-body-150',
        accessory: savedOutfits.accessory || 'default-accessory-100'
      }
    })
  },

  // 初始化已解锁的装扮
  initUserUnlockedItems() {
    const userInfo = utils.getUserData()
    const unlockedOutfits = userInfo.unlockedOutfits || {
      head: ['default-head-120'],
      body: ['default-body-150'],
      accessory: ['default-accessory-100']
    }
    
    // 更新可用装扮列表中的解锁状态
    const { availableOutfits } = this.data
    
    Object.keys(unlockedOutfits).forEach(category => {
      availableOutfits[category] = availableOutfits[category].map(item => ({
        ...item,
        unlocked: unlockedOutfits[category].includes(item.id)
      }))
    })
    
    this.setData({ availableOutfits })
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

  // 点击头像进入个人中心
  onAvatarTap() {
    utils.playSound('click')
    pageAnimation.navigateToPage('profile')
  },

  // 显示/隐藏装扮面板
  toggleOutfitPanel() {
    this.setData({
      showOutfitPanel: !this.data.showOutfitPanel
    })
  },

  // 切换装扮类别
  switchOutfitCategory(e) {
    const category = e.currentTarget.dataset.category
    utils.playSound('click')
    this.setData({
      currentCategory: category
    })
  },

  // 穿上装扮
  wearOutfit(e) {
    const { category, id } = e.currentTarget.dataset
    utils.playSound('success')
    
    const newOutfits = { ...this.data.characterOutfits }
    newOutfits[category] = id
    
    this.setData({
      characterOutfits: newOutfits
    })
    
    // 保存到用户数据
    utils.updateUserData({
      outfits: newOutfits
    })
    
    utils.showToast('装扮已更换', 'success')
  },

  // 前往商店购买装扮
  buyOutfit(e) {
    const { category, id } = e.currentTarget.dataset
    utils.playSound('click')
    
    // 查找对应装扮信息
    const outfit = this.data.availableOutfits[category].find(item => item.id === id)
    
    if (!outfit) return
    
    // 检查用户金币是否足够
    const userCoins = this.data.userInfo.coins || 0
    if (userCoins < outfit.price) {
      utils.showToast('金币不足，快去完成任务赚取金币吧！', 'error')
      return
    }
    
    wx.showModal({
      title: '购买装扮',
      content: `确定花费 ${outfit.price} 金币购买 ${outfit.name} 吗？`,
      success: (res) => {
        if (res.confirm) {
          this.processPurchase(category, id, outfit.price)
        }
      }
    })
  },

  // 处理购买逻辑
  processPurchase(category, id, price) {
    utils.showLoading('购买中...')
    
    // 扣除金币
    const newCoins = this.data.userInfo.coins - price
    
    // 更新已解锁列表
    const userInfo = utils.getUserData()
    const unlockedOutfits = userInfo.unlockedOutfits || {
      head: ['default-head-120'],
      body: ['default-body-150'],
      accessory: ['default-accessory-100']
    }
    
    if (!unlockedOutfits[category].includes(id)) {
      unlockedOutfits[category].push(id)
    }
    
    // 更新可用装扮列表
    const { availableOutfits } = this.data
    availableOutfits[category] = availableOutfits[category].map(item => ({
      ...item,
      unlocked: unlockedOutfits[category].includes(item.id)
    }))
    
    // 保存数据
    utils.updateUserData({
      coins: newCoins,
      unlockedOutfits: unlockedOutfits
    })
    
    // 更新页面数据
    this.setData({
      userInfo: { ...this.data.userInfo, coins: newCoins },
      availableOutfits
    })
    
    utils.hideLoading()
    utils.showToast('购买成功！快去换上新装扮吧', 'success')
    utils.playSound('success')
  },

  // 获取装扮图片URL
  getOutfitImageUrl(category, id) {
    // 先尝试从image-data.js获取
    let imageUrl = imageData.characterImages[id] || ''
    
    // 如果获取不到或者是Base64格式，则使用实际PNG文件路径
    if (!imageUrl || imageUrl.startsWith('data:')) {
      imageUrl = `/images/mine/${id}.png`
    }
    
    return imageUrl
  },

  // 获取图片URL - 直接从全局获取，确保在WXML中可用
  getImageUrl(category, name) {
    try {
      return getImageUrl(category, name) || ''
    } catch(e) {
      return imageData.getImageUrl(category, name) || ''
    }
  },

  // 随机小人动作
  triggerRandomAction() {
    const actions = ['wave', 'jump', 'spin', 'dance']
    const randomAction = actions[Math.floor(Math.random() * actions.length)]
    
    // 创建动画
    const animation = wx.createAnimation({
      duration: 1000,
      timingFunction: 'ease'
    })
    
    switch(randomAction) {
      case 'wave':
        animation.rotate(15).step().rotate(-15).step().rotate(0).step()
        break
      case 'jump':
        animation.translateY(-30).step().translateY(0).step()
        break
      case 'spin':
        animation.rotate(360).step()
        break
      case 'dance':
        animation.scale(1.1, 1.1).step().scale(0.9, 0.9).step().scale(1, 1).step()
        break
    }
    
    this.setData({
      characterAnimation: animation.export()
    })
    
    // 重置动画
    setTimeout(() => {
      this.setData({
        characterAnimation: null
      })
    }, 1000)
  },

  // 触摸小人触发互动
  onCharacterTap() {
    utils.playSound('click')
    this.triggerRandomAction()
    
    // 小概率触发特殊效果
    if (Math.random() > 0.8) {
      const messages = ['哇~好痒！', '我喜欢你！', '继续~继续~', '你真棒！', '森森爱你~']
      const randomMessage = messages[Math.floor(Math.random() * messages.length)]
      utils.showToast(randomMessage, 'none', 1500)
    }
  },

  // 转到商店页面
  goToShop() {
    utils.playSound('click')
    pageAnimation.switchTabWithAnimation('/pages/shop/shop', pageAnimation.createPageSpecificAnimation('shop'))
  },

  // 转到树洞广场
  goToTreehole() {
    utils.playSound('click')
    pageAnimation.switchTabWithAnimation('/pages/treehole/treehole', pageAnimation.createPageSpecificAnimation('treehole'))
  },

  // 转到森森回忆
  goToMemories() {
    utils.playSound('click')
    pageAnimation.switchTabWithAnimation('/pages/memories/memories', pageAnimation.createPageSpecificAnimation('memories'))
  },

  // 页面跳转动画完成
  onTransitionEnd() {
    // 动画完成后的回调
  }
})