// 页面切换动画工具
const utils = require('./utils.js')

// 页面动画状态
let animationInProgress = false
let animationQueue = []

// 动画类型
const ANIMATION_TYPES = {
  TREE_PART: 'tree-part',
  FADE_IN: 'fade-in',
  SLIDE_UP: 'slide-up',
  ZOOM_IN: 'zoom-in',
  ROTATE_IN: 'rotate-in'
}

// 获取动画配置
const getAnimationConfig = (type) => {
  switch (type) {
    case ANIMATION_TYPES.TREE_PART:
      return {
        duration: 1200,
        timingFunction: 'ease-in-out',
        enter: 'tree-enter',
        leave: 'tree-leave'
      }
    case ANIMATION_TYPES.FADE_IN:
      return {
        duration: 600,
        timingFunction: 'ease-in-out',
        enter: 'fade-enter',
        leave: 'fade-leave'
      }
    case ANIMATION_TYPES.SLIDE_UP:
      return {
        duration: 500,
        timingFunction: 'ease-out',
        enter: 'slide-up-enter',
        leave: 'slide-up-leave'
      }
    case ANIMATION_TYPES.ZOOM_IN:
      return {
        duration: 500,
        timingFunction: 'ease-out',
        enter: 'zoom-enter',
        leave: 'zoom-leave'
      }
    case ANIMATION_TYPES.ROTATE_IN:
      return {
        duration: 800,
        timingFunction: 'ease-out',
        enter: 'rotate-enter',
        leave: 'rotate-leave'
      }
    default:
      return {
        duration: 600,
        timingFunction: 'ease-in-out',
        enter: 'fade-enter',
        leave: 'fade-leave'
      }
  }
}

// 执行页面动画
const performPageAnimation = (fromPage, toPage, type = ANIMATION_TYPES.TREE_PART, callback) => {
  if (animationInProgress) {
    // 如果动画正在进行，将请求加入队列
    animationQueue.push({
      fromPage,
      toPage,
      type,
      callback
    })
    return
  }

  // 检查用户是否开启了动画
  const userInfo = utils.getUserData()
  if (userInfo.settings && userInfo.settings.animationEnabled === false) {
    if (typeof callback === 'function') {
      callback()
    }
    return
  }

  // 开始动画
  animationInProgress = true
  
  const config = getAnimationConfig(type)
  
  // 创建覆盖层
  const overlayId = createAnimationOverlay(type)
  
  // 播放音效
  utils.playSound('page')
  
  // 动画完成后清理
  setTimeout(() => {
    removeAnimationOverlay(overlayId)
    animationInProgress = false
    
    // 执行回调
    if (typeof callback === 'function') {
      callback()
    }
    
    // 处理队列中的下一个动画
    if (animationQueue.length > 0) {
      const nextAnimation = animationQueue.shift()
      performPageAnimation(
        nextAnimation.fromPage,
        nextAnimation.toPage,
        nextAnimation.type,
        nextAnimation.callback
      )
    }
  }, config.duration)
}

// 创建动画覆盖层
const createAnimationOverlay = (type) => {
  const overlayId = `animation-overlay-${Date.now()}`
  
  // 在实际小程序中，这里应该创建一个真实的视图元素
  // 这里简化处理，通过向全局变量中添加状态来模拟
  
  // 如果有全局动画状态管理器，可以使用它
  if (typeof getApp !== 'undefined') {
    const app = getApp()
    if (app.globalData) {
      app.globalData.animationStatus = {
        active: true,
        type: type,
        timestamp: Date.now()
      }
    }
  }
  
  return overlayId
}

// 移除动画覆盖层
const removeAnimationOverlay = (overlayId) => {
  // 在实际小程序中，这里应该移除真实的视图元素
  
  // 如果有全局动画状态管理器，可以使用它
  if (typeof getApp !== 'undefined') {
    const app = getApp()
    if (app.globalData) {
      app.globalData.animationStatus = {
        active: false,
        type: '',
        timestamp: Date.now()
      }
    }
  }
}

// 导航到指定页面并播放动画
const navigateToWithAnimation = (url, animationType = ANIMATION_TYPES.TREE_PART) => {
  performPageAnimation(null, url, animationType, () => {
    wx.navigateTo({ url })
  })
}

// 切换到指定标签页并播放动画
const switchTabWithAnimation = (url, animationType = ANIMATION_TYPES.TREE_PART) => {
  performPageAnimation(null, url, animationType, () => {
    wx.switchTab({ url })
  })
}

// 返回上一页并播放动画
const navigateBackWithAnimation = (delta = 1, animationType = ANIMATION_TYPES.TREE_PART) => {
  performPageAnimation(null, null, animationType, () => {
    wx.navigateBack({ delta })
  })
}

// 重定向到指定页面并播放动画
const redirectToWithAnimation = (url, animationType = ANIMATION_TYPES.TREE_PART) => {
  performPageAnimation(null, url, animationType, () => {
    wx.redirectTo({ url })
  })
}

// 获取随机动画类型
const getRandomAnimationType = () => {
  const types = Object.values(ANIMATION_TYPES)
  return types[Math.floor(Math.random() * types.length)]
}

// 创建页面特定的动画
const createPageSpecificAnimation = (pageName) => {
  // 根据页面名返回特定的动画类型
  switch (pageName) {
    case 'home':
      return ANIMATION_TYPES.TREE_PART
    case 'treehole':
      return ANIMATION_TYPES.ZOOM_IN
    case 'memories':
      return ANIMATION_TYPES.ROTATE_IN
    case 'shop':
      return ANIMATION_TYPES.SLIDE_UP
    case 'profile':
      return ANIMATION_TYPES.FADE_IN
    default:
      return ANIMATION_TYPES.TREE_PART
  }
}

// 应用动画到页面
const applyAnimationToPage = (page, animationType = ANIMATION_TYPES.TREE_PART) => {
  if (!page) return
  
  const config = getAnimationConfig(animationType)
  
  // 添加动画类
  page.setData({
    pageAnimationClass: config.enter,
    pageAnimationDuration: config.duration,
    pageAnimationTimingFunction: config.timingFunction
  })
  
  // 动画完成后移除类
  setTimeout(() => {
    page.setData({
      pageAnimationClass: ''
    })
  }, config.duration)
}

// 页面特定动画导航
const navigateToPage = (pageName) => {
  const animationType = createPageSpecificAnimation(pageName)
  const url = `/pages/${pageName}/${pageName}`
  
  // 根据页面类型决定使用哪种导航方法
  if (['home', 'treehole', 'memories', 'shop'].includes(pageName)) {
    switchTabWithAnimation(url, animationType)
  } else {
    navigateToWithAnimation(url, animationType)
  }
}

// 导出所有函数
module.exports = {
  ANIMATION_TYPES,
  performPageAnimation,
  navigateToWithAnimation,
  switchTabWithAnimation,
  navigateBackWithAnimation,
  redirectToWithAnimation,
  getRandomAnimationType,
  createPageSpecificAnimation,
  applyAnimationToPage,
  navigateToPage
}