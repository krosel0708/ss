// AI服务管理器

const aiModerator = require('./ai-moderator.js')
const utils = require('./utils.js')

/**
 * AI服务管理器
 * 提供广场AI功能的统一接口
 */
const aiService = {
  
  /**
   * 处理喊话发布请求
   * @param {Object} page - 页面对象
   * @param {string} content - 喊话内容
   */
  processShoutRequest(page, content) {
    // 显示加载状态
    utils.showLoading('AI审核中...')
    
    // 进行内容审核
    aiModerator.moderateContent(content, (result) => {
      utils.hideLoading()
      
      if (!result.allowed) {
        wx.showModal({
          title: '内容审核',
          content: result.reason || '您的喊话包含不当内容，请修改后重试。',
          showCancel: false
        })
        return
      }
      
      // 内容审核通过，生成智能回声
      this.generateEchoAndPublish(page, content)
    })
  },
  
  /**
   * 生成智能回声并发布喊话
   * @param {Object} page - 页面对象
   * @param {string} content - 喊话内容
   */
  generateEchoAndPublish(page, content) {
    utils.showLoading('生成回声中...')
    
    // 生成智能回声
    aiModerator.generateEcho(content, (result) => {
      utils.hideLoading()
      
      if (!result.success) {
        wx.showToast({
          title: '回声生成失败',
          icon: 'none',
          duration: 2000
        })
        
        // 即使回声生成失败，也允许发布原喊话
        this.publishShout(page, content, null)
        return
      }
      
      // 发布喊话和回声
      this.publishShout(page, content, result.echo)
    })
  },
  
  /**
   * 发布喊话
   * @param {Object} page - 页面对象
   * @param {string} content - 喊话内容
   * @param {string} echo - AI生成的回声（可选）
   */
  publishShout(page, content, echo) {
    const { shouts, userInfo } = page.data
    
    // 创建新喊话对象
    const newShout = {
      id: utils.generateId(),
      content,
      authorId: userInfo.id,
      authorName: userInfo.nickname || '森森用户',
      timestamp: Date.now(),
      likes: 0,
      echo // 添加AI生成的回声
    }
    
    // 添加到喊话列表
    const updatedShouts = [newShout, ...shouts]
    page.setData({ shouts: updatedShouts })
    
    // 保存到本地存储
    wx.setStorageSync('shouts', updatedShouts)
    
    // 如果有回声，显示特殊提示
    if (echo) {
      wx.showToast({
        title: '喊话成功！龙猫小精灵听到了你的心声~',
        icon: 'success',
        duration: 2000
      })
    } else {
      wx.showToast({
        title: '喊话成功！',
        icon: 'success',
        duration: 2000
      })
    }
    
    // 播放成功音效
    utils.playSound('success')
    
    // 清空输入框
    page.setData({ messageContent: '' })
  },
  
  /**
   * 处理用户问题
   * @param {Object} page - 页面对象
   * @param {string} question - 用户问题
   */
  answerUserQuestion(page, question) {
    if (!question.trim()) {
      wx.showToast({
        title: '请输入问题',
        icon: 'none',
        duration: 2000
      })
      return
    }
    
    // 显示加载状态
    utils.showLoading('龙猫思考中...')
    
    // 调用AI问答
    aiModerator.answerQuestion(question, (result) => {
      utils.hideLoading()
      
      if (!result.success) {
        wx.showModal({
          title: '问答失败',
          content: result.reason || '龙猫暂时无法回答，请稍后再试。',
          showCancel: false
        })
        return
      }
      
      // 显示AI回答
      wx.showModal({
        title: '龙猫小精灵的回应',
        content: result.answer,
        showCancel: true,
        cancelText: '再问一个',
        confirmText: '知道了',
        success: (res) => {
          if (!res.confirm) {
            // 用户选择再问一个
            setTimeout(() => {
              this.promptUserQuestion(page)
            }, 500)
          }
        }
      })
    })
  },
  
  /**
   * 提示用户输入问题
   * @param {Object} page - 页面对象
   */
  promptUserQuestion(page) {
    wx.showModal({
      title: '向龙猫提问',
      editable: true,
      placeholderText: '问问龙猫关于森森世界的任何问题...',
      success: (res) => {
        if (res.confirm && res.content) {
          this.answerUserQuestion(page, res.content)
        }
      }
    })
  }
}

module.exports = aiService