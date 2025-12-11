// AI内容审核与智能回声模块

const longcatAPI = require('./longcat-ai.js')
const utils = require('./utils.js')

/**
 * AI内容审核模块
 * 负责检测和过滤广场上的不良言论
 */
const aiModerator = {
  
  /**
   * 审核喊话内容
   * @param {string} content - 待审核的内容
   * @param {Function} callback - 审核结果回调
   */
  moderateContent(content, callback) {
    console.log('开始审核内容:', content)
    
    // 先进行本地关键词快速过滤
    if (this.quickFilter(content)) {
      callback({ allowed: false, reason: '包含不当关键词' })
      return
    }
    
    // 调用龙猫API进行深度审核
    longcatAPI.callLongCatAPI(
      longcatAPI.REQUEST_TYPES.CONTENT_MODERATION,
      { content },
      (result) => {
        try {
          // 解析JSON响应
          const moderationResult = typeof result.choices === 'string' 
            ? JSON.parse(result.choices[0].message.content)
            : result.choices[0].message.content
            
          callback(moderationResult)
        } catch (e) {
          console.error('解析审核结果失败:', e)
          // 解析失败时，为安全起见拒绝内容
          callback({ allowed: false, reason: '内容审核服务异常' })
        }
      },
      (err) => {
        console.error('内容审核API调用失败:', err)
        // API调用失败时，为安全起见拒绝内容
        callback({ allowed: false, reason: '无法连接到内容审核服务' })
      }
    )
  },
  
  /**
   * 生成智能回声
   * @param {string} content - 原始喊话内容
   * @param {Function} callback - 回声生成结果回调
   */
  generateEcho(content, callback) {
    console.log('生成智能回声:', content)
    
    longcatAPI.callLongCatAPI(
      longcatAPI.REQUEST_TYPES.ECHO_GENERATION,
      { content },
      (result) => {
        try {
          // 提取AI生成的回声内容
          const echoContent = result.choices[0].message.content.trim()
          callback({ success: true, echo: echoContent })
        } catch (e) {
          console.error('解析回声结果失败:', e)
          callback({ success: false, reason: '回声生成服务异常' })
        }
      },
      (err) => {
        console.error('回声生成API调用失败:', err)
        callback({ success: false, reason: '无法连接到回声生成服务' })
      }
    )
  },
  
  /**
   * 回答用户问题
   * @param {string} question - 用户问题
   * @param {Function} callback - 回答结果回调
   */
  answerQuestion(question, callback) {
    console.log('AI回答问题:', question)
    
    longcatAPI.callLongCatAPI(
      longcatAPI.REQUEST_TYPES.QA_RESPONSE,
      { question },
      (result) => {
        try {
          // 提取AI生成的回答
          const answer = result.choices[0].message.content.trim()
          callback({ success: true, answer })
        } catch (e) {
          console.error('解析回答结果失败:', e)
          callback({ success: false, reason: '问答服务异常' })
        }
      },
      (err) => {
        console.error('问答API调用失败:', err)
        callback({ success: false, reason: '无法连接到问答服务' })
      }
    )
  },
  
  /**
   * 快速关键词过滤
   * @param {string} content - 待过滤的内容
   * @returns {boolean} 是否包含不当内容
   */
  quickFilter(content) {
    // 简单的不当关键词列表（可扩展）
    const forbiddenKeywords = [
      '垃圾', '傻逼', '操', '死', '滚', '草泥马', 'TMD', 'SB',
      '傻B', '废物', '脑残', '白痴', '弱智', '二逼',
      '毒品', '赌博', '色情', '暴力', '自杀'
    ]
    
    // 检查是否包含不当关键词（不区分大小写）
    const lowerContent = content.toLowerCase()
    return forbiddenKeywords.some(keyword => lowerContent.includes(keyword.toLowerCase()))
  }
}

module.exports = aiModerator