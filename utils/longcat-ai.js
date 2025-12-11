// 龙猫AI模型接口文档

/**
 * 龙猫AI模型接口服务
 * 提供广场智能体功能，包括内容审核、智能回声和网络问答
 */

// API配置
const LONGCAT_API_CONFIG = {
  baseUrl: 'https://api.longcat.chat/openai',
  apiKey: 'ak_1lq3VW2FJ7nU5em0tc4jg1N46TK27',
  model: 'gpt-3.5-turbo',  // 可根据需要调整为模型版本
  maxTokens: 500,  // 最大令牌数
  temperature: 0.7,  // 温度参数，控制创造性
  timeout: 10000  // 请求超时时间
}

// 请求类型定义
const REQUEST_TYPES = {
  CONTENT_MODERATION: 'content_moderation',  // 内容审核
  ECHO_GENERATION: 'echo_generation',    // 智能回声
  QA_RESPONSE: 'qa_response'             // 问答响应
}

/**
 * 龙猫AI API调用函数
 * @param {string} type - 请求类型 (REQUEST_TYPES)
 * @param {Object} data - 请求数据
 * @param {Function} success - 成功回调
 * @param {Function} fail - 失败回调
 */
function callLongCatAPI(type, data, success, fail) {
  // 构建请求URL
  const url = `${LONGCAT_API_CONFIG.baseUrl}`
  
  // 根据请求类型构建不同的prompt和参数
  let requestData = buildRequestData(type, data)
  
  // 发起请求
  wx.request({
    url: url,
    method: 'POST',
    header: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${LONGCAT_API_CONFIG.apiKey}`
    },
    data: requestData,
    timeout: LONGCAT_API_CONFIG.timeout,
    success: (res) => {
      if (res.statusCode === 200) {
        success(res.data)
      } else {
        console.error('龙猫API调用失败:', res)
        fail && fail(res)
      }
    },
    fail: (err) => {
      console.error('网络请求失败:', err)
      fail && fail(err)
    }
  })
}

/**
 * 根据请求类型构建请求数据
 * @param {string} type - 请求类型
 * @param {Object} data - 请求数据
 * @returns {Object} 构建好的请求体
 */
function buildRequestData(type, data) {
  switch (type) {
    case REQUEST_TYPES.CONTENT_MODERATION:
      return {
        model: LONGCAT_API_CONFIG.model,
        messages: [
          {
            role: "system",
            content: "你是一个内容审核助手，专门用于检测和过滤不良言论。请判断以下内容是否包含不当言论，返回JSON格式：{\"allowed\": true/false, \"reason\": \"不允许的原因（如有）\"}"
          },
          {
            role: "user",
            content: `请审核以下内容是否适合森森小程序广场环境：${data.content}`
          }
        ],
        temperature: 0.3, // 较低温度，确保一致性
        max_tokens: 100
      }
    
    case REQUEST_TYPES.ECHO_GENERATION:
      return {
        model: LONGCAT_API_CONFIG.model,
        messages: [
          {
            role: "system",
            content: "你是森森世界的智慧回声小精灵，擅长用温暖、可爱、有趣的语调回应广场上的喊话。你的回应应该简短、积极，并且体现森森世界的友爱氛围。不要超过30字。"
          },
          {
            role: "user",
            content: `请为以下广场喊话生成一个可爱的回声：${data.content}`
          }
        ],
        temperature: LONGCAT_API_CONFIG.temperature,
        max_tokens: 100
      }
    
    case REQUEST_TYPES.QA_RESPONSE:
      return {
        model: LONGCAT_API_CONFIG.model,
        messages: [
          {
            role: "system",
            content: "你是森森世界的智能向导龙猫，知识渊博，语气亲切友好，擅长回答各种问题。回答要简洁明了，适合森森小程序的风格，不要超过200字。"
          },
          {
            role: "user",
            content: data.question
          }
        ],
        temperature: LONGCAT_API_CONFIG.temperature,
        max_tokens: LONGCAT_API_CONFIG.maxTokens
      }
    
    default:
      throw new Error(`未知的请求类型: ${type}`)
  }
}

module.exports = {
  LONGCAT_API_CONFIG,
  REQUEST_TYPES,
  callLongCatAPI,
  buildRequestData
}