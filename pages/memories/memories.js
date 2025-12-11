// 森森回忆页面逻辑
const utils = require('../../utils/utils.js')
const imageData = require('../../images/image-data.js')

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
    fontClass: 'font-cute-round',
    pageTransition: false,
    memories: [],
    currentFilter: 'all', // all, text, image, video
    showAddMemory: false,
    editingMemory: null,
    
    // 添加回忆表单
    memoryForm: {
      title: '',
      content: '',
      type: 'text',
      mediaPath: ''
    },
    
    // 回忆类型选项
    memoryTypes: [
      { id: 'text', name: '文字', icon: '📝' },
      { id: 'image', name: '图片', icon: '📷' },
      { id: 'video', name: '视频', icon: '🎬' }
    ],
    // 过滤后的回忆列表
    filteredMemories: [],
    // 当前过滤器的名称
    currentFilterName: ''
  },

  onLoad() {
    // 确保获取到app实例
    if (!app) {
      app = getApp()
    }
    this.getUserProfile()
    this.loadMemories()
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

  // 加载回忆
  loadMemories() {
    try {
      const savedMemories = wx.getStorageSync('memories') || []
      
      // 修复可能的错误图片路径
      const fixedMemories = savedMemories.map(memory => {
        // 检查并修复错误的图片路径
        if (memory.mediaPath && memory.mediaPath.includes('sample-memory')) {
          if (memory.type === 'image') {
            memory.mediaPath = '/images/mine/default-avatar-80x80.png'
          } else if (memory.type === 'video') {
            memory.mediaPath = '/images/mine/memories-bg-375x812.png'
          } else {
            memory.mediaPath = ''
          }
        }
        return memory
      })
      
      this.setData({ memories: fixedMemories })
      
      // 加载回忆后立即更新过滤后的列表
      this.getFilteredMemories()
      
      // 如果没有回忆，生成一些示例数据
      if (savedMemories.length === 0) {
        this.generateSampleMemories()
      } else {
        // 如果有旧数据，保存修复后的数据
        wx.setStorageSync('memories', fixedMemories)
      }
    } catch (e) {
      console.error('加载回忆失败:', e)
      this.generateSampleMemories()
    }
  },

  // 生成示例回忆
  generateSampleMemories() {
    const sampleMemories = [
      {
        id: utils.generateId(),
        title: '第一次来到森森世界',
        content: '今天第一次来到森森的世界，感觉好神奇！这里的树木都是彩色的，小人会动，好喜欢这里~',
        type: 'text',
        mediaPath: '',
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 5,
        likes: 5
      },
      {
        id: utils.generateId(),
        title: '可爱的装扮',
        content: '终于买到了心仪已久的装扮！换上后的小人超级可爱，忍不住拍张照留念~',
        type: 'image',
        mediaPath: '/images/mine/default-avatar-80x80.png',
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 3,
        likes: 8
      },
      {
        id: utils.generateId(),
        title: '树洞的倾诉',
        content: '今天在树洞里倾诉了我的心事，感受到了很多陌生人的温暖，森森真是个有爱的世界~',
        type: 'text',
        mediaPath: '',
        timestamp: Date.now() - 1000 * 60 * 60 * 24 * 2,
        likes: 12
      },
      {
        id: utils.generateId(),
        title: '广场的第一声回声',
        content: '今天在广场喊出了我的心声，收到了好多回应，好开心！记录下这个时刻~',
        type: 'video',
        mediaPath: '/images/mine/memories-bg-375x812.png',
        timestamp: Date.now() - 1000 * 60 * 60 * 24,
        likes: 6
      },
      {
        id: utils.generateId(),
        title: '收集金币的快乐',
        content: '今天通过完成任务收集了好多金币，可以买更多喜欢的装扮啦！森森的世界真有趣~',
        type: 'text',
        mediaPath: '',
        timestamp: Date.now() - 1000 * 60 * 60 * 12,
        likes: 3
      }
    ]
    
    this.setData({ memories: sampleMemories })
    wx.setStorageSync('memories', sampleMemories)
  },

  // 显示添加回忆表单
  showAddMemory() {
    utils.playSound('click')
    this.setData({
      showAddMemory: true,
      memoryForm: {
        title: '',
        content: '',
        type: 'text',
        mediaPath: ''
      },
      editingMemory: null
    })
  },

  // 关闭添加回忆表单
  closeAddMemory() {
    utils.playSound('click')
    this.setData({
      showAddMemory: false,
      editingMemory: null
    })
  },

  // 表单输入变化
  onFormInput(e) {
    const { field } = e.currentTarget.dataset
    const value = e.detail.value
    const memoryForm = { ...this.data.memoryForm }
    memoryForm[field] = value
    this.setData({ memoryForm })
  },

  // 选择回忆类型
  selectMemoryType(e) {
    const { type } = e.currentTarget.dataset
    utils.playSound('click')
    
    const memoryForm = { ...this.data.memoryForm }
    memoryForm.type = type
    
    this.setData({ memoryForm })
  },

  // 选择媒体文件
  chooseMedia() {
    const { type } = this.data.memoryForm
    
    if (type === 'image') {
      wx.chooseImage({
        count: 1,
        sizeType: ['original', 'compressed'],
        sourceType: ['album', 'camera'],
        success: (res) => {
          const tempPath = res.tempFilePaths[0]
          this.handleMediaSelect(tempPath)
        },
        fail: (err) => {
          console.error('选择图片失败:', err)
          utils.showToast('选择图片失败', 'error')
        }
      })
    } else if (type === 'video') {
      wx.chooseVideo({
        maxDuration: 60,
        camera: 'back',
        success: (res) => {
          const tempPath = res.tempFilePath
          this.handleMediaSelect(tempPath)
        },
        fail: (err) => {
          console.error('选择视频失败:', err)
          utils.showToast('选择视频失败', 'error')
        }
      })
    }
  },

  // 处理媒体选择
  handleMediaSelect(tempPath) {
    utils.showLoading('处理中...')
    
    // 在实际应用中，这里应该将文件保存到本地或上传到服务器
    // 这里简化处理，直接使用临时路径
    setTimeout(() => {
      const memoryForm = { ...this.data.memoryForm }
      memoryForm.mediaPath = tempPath
      this.setData({ memoryForm })
      utils.hideLoading()
      utils.showToast('媒体选择成功', 'success')
    }, 1000)
  },

  // 保存回忆
  saveMemory() {
    const { memoryForm, editingMemory } = this.data
    
    // 验证表单
    if (!memoryForm.title.trim()) {
      utils.showToast('请输入回忆标题', 'error')
      return
    }
    
    if (!memoryForm.content.trim()) {
      utils.showToast('请输入回忆内容', 'error')
      return
    }
    
    if ((memoryForm.type === 'image' || memoryForm.type === 'video') && !memoryForm.mediaPath) {
      utils.showToast('请选择媒体文件', 'error')
      return
    }
    
    utils.showLoading('保存中...')
    
    // 如果是编辑模式，更新现有回忆；否则添加新回忆
    const memories = [...this.data.memories]
    
    if (editingMemory) {
      // 编辑模式
      const index = memories.findIndex(m => m.id === editingMemory.id)
      if (index !== -1) {
        memories[index] = {
          ...editingMemory,
          ...memoryForm,
          updateTimestamp: Date.now()
        }
      }
    } else {
      // 添加新模式
      const newMemory = {
        id: utils.generateId(),
        ...memoryForm,
        timestamp: Date.now(),
        likes: 0
      }
      memories.unshift(newMemory)
    }
    
    // 保存到本地存储
    wx.setStorageSync('memories', memories)
    
    // 更新用户数据
    if (!editingMemory) {
      const userInfo = utils.getUserData()
      const updatedMemories = [memories[0], ...(userInfo.memories || [])]
      utils.updateUserData({ memories: updatedMemories })
    }
    
    this.setData({
      memories,
      showAddMemory: false,
      editingMemory: null
    })
    
    utils.hideLoading()
    utils.showToast(editingMemory ? '回忆已更新' : '回忆已保存', 'success')
    utils.playSound('success')
  },

  // 编辑回忆
  editMemory(e) {
    const { id } = e.currentTarget.dataset
    const memory = this.data.memories.find(m => m.id === id)
    
    if (memory) {
      utils.playSound('click')
      this.setData({
        showAddMemory: true,
        editingMemory: memory,
        memoryForm: {
          title: memory.title,
          content: memory.content,
          type: memory.type,
          mediaPath: memory.mediaPath || ''
        }
      })
    }
  },

  // 删除回忆
  deleteMemory(e) {
    const { id } = e.currentTarget.dataset
    const memory = this.data.memories.find(m => m.id === id)
    
    if (!memory) return
    
    wx.showModal({
      title: '删除回忆',
      content: `确定要删除「${memory.title}」这个回忆吗？`,
      success: (res) => {
        if (res.confirm) {
          utils.playSound('click')
          this.performDeleteMemory(id)
        }
      }
    })
  },

  // 执行删除回忆
  performDeleteMemory(id) {
    utils.showLoading('删除中...')
    
    const memories = this.data.memories.filter(m => m.id !== id)
    this.setData({ memories })
    wx.setStorageSync('memories', memories)
    
    // 更新用户数据
    const userInfo = utils.getUserData()
    const updatedMemories = userInfo.memories ? userInfo.memories.filter(m => m.id !== id) : []
    utils.updateUserData({ memories: updatedMemories })
    
    utils.hideLoading()
    utils.showToast('回忆已删除', 'success')
    utils.playSound('success')
  },

  // 点赞回忆
  likeMemory(e) {
    const { id } = e.currentTarget.dataset
    utils.playSound('click')
    
    const memories = this.data.memories.map(memory => {
      if (memory.id === id) {
        return { ...memory, likes: memory.likes + 1 }
      }
      return memory
    })
    
    this.setData({ memories })
    wx.setStorageSync('memories', memories)
    
    utils.showToast('已点赞这个回忆', 'success')
  },

  // 预览媒体
  previewMedia(e) {
    const { id } = e.currentTarget.dataset
    const memory = this.data.memories.find(m => m.id === id)
    
    if (!memory || !memory.mediaPath) return
    
    if (memory.type === 'image') {
      // 预览图片
      wx.previewImage({
        urls: [memory.mediaPath],
        current: memory.mediaPath
      })
    } else if (memory.type === 'video') {
      // 播放视频
      wx.openVideoEditor({
        filePath: memory.mediaPath,
        success: () => {
          console.log('视频播放成功')
        },
        fail: (err) => {
          console.error('视频播放失败:', err)
          utils.showToast('视频播放失败', 'error')
        }
      })
    }
  },

  // 过滤回忆
  filterMemories(e) {
    const { filter } = e.currentTarget.dataset
    utils.playSound('click')
    this.setData({ currentFilter: filter })
    // 更新过滤后的回忆列表
    this.getFilteredMemories()
  },

  // 获取过滤后的回忆
  getFilteredMemories() {
    const { memories, currentFilter, memoryTypes } = this.data
    
    // 为每个回忆添加类型图标和相对时间
    const enrichedMemories = memories.map(memory => {
      const typeInfo = memoryTypes.find(type => type.id === memory.type)
      return {
        ...memory,
        typeIcon: typeInfo ? typeInfo.icon : '📝',
        relativeTime: utils.getRelativeTime(new Date(memory.timestamp))
      }
    })
    
    // 获取当前过滤器的名称
    const currentFilterName = currentFilter === 'all' 
      ? '' 
      : memoryTypes.find(type => type.id === currentFilter)?.name || ''
    
    // 根据过滤器返回回忆列表
    const filteredMemories = currentFilter === 'all' 
      ? enrichedMemories 
      : enrichedMemories.filter(memory => memory.type === currentFilter)
    
    this.setData({ 
      filteredMemories,
      currentFilterName
    })
    
    return filteredMemories
  },

  // 获取图片URL
  getImageUrl(category, name) {
    try {
      return getImageUrl(category, name)
    } catch(e) {
      return imageData.getImageUrl(category, name) || ''
    }
  },

  // 图片加载错误处理
  onImageError(e) {
    console.warn('图片加载失败:', e.detail.errMsg)
    // 尝试使用默认图片替代
    const { id } = e.currentTarget.dataset
    const { memories } = this.data
    
    // 找到对应的回忆并更新图片路径
    const updatedMemories = memories.map(memory => {
      if (memory.id === id) {
        if (memory.type === 'image') {
          return { ...memory, mediaPath: '/images/mine/default-avatar-80x80.png' }
        } else if (memory.type === 'video') {
          return { ...memory, mediaPath: '/images/mine/memories-bg-375x812.png' }
        }
      }
      return memory
    })
    
    this.setData({ memories: updatedMemories })
    wx.setStorageSync('memories', updatedMemories)
  },

  // 防止事件冒泡
  preventBubble() {
    // 空函数，用于防止事件冒泡
  }
})