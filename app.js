// 森森小程序主入口文件
const globalFunctions = require('./utils/global-functions.js')

// 导入全局工具函数
const utils = require('./utils/utils.js')
const imageData = require('./images/image-data.js')

// 全局工具函数，使所有页面都能访问
const getImageUrl = (category, name) => {
  return imageData.getImageUrl(category, name) || ''
}

// 将全局函数添加到App实例中
App({
  getImageUrl,
  onLaunch() {
    console.log('森森小程序启动 🌱');
    
    // 初始化全局功能
    globalFunctions.dataManager.initAppData();
    
    // 清理过期数据
    globalFunctions.dataManager.cleanExpiredData();
    
    // 检查每日登录奖励
    const dailyReward = globalFunctions.rewardManager.checkDailyLoginReward();
    if (dailyReward.rewarded) {
      globalFunctions.notificationManager.showNotification(
        '每日登录奖励',
        `获得 ${dailyReward.coins} 金币，已连续登录 ${dailyReward.loginDays} 天`,
        'success'
      );
    }
    
    // 检查新通知
    if (globalFunctions.notificationManager.checkNewNotifications()) {
      globalFunctions.notificationManager.showNotification(
        '新消息',
        '您有新的消息和活动',
        'info'
      );
    }
    
    // 检查更新
    this.checkUpdate();
    
    // 初始化全局数据
    this.initGlobalData();
    
    // 初始化用户数据
    this.initUserData();
  },
  
  onShow() {
    // 小程序显示时执行
  },
  
  onHide() {
    // 小程序隐藏时执行
  },
  
  // 检查小程序更新
  checkUpdate() {
    if (wx.canIUse('getUpdateManager')) {
      const updateManager = wx.getUpdateManager();
      
      updateManager.onCheckForUpdate((res) => {
        if (res.hasUpdate) {
          updateManager.onUpdateReady(() => {
            wx.showModal({
              title: '更新提示',
              content: '新版本已准备好，是否立即更新？',
              success(res) {
                if (res.confirm) {
                  updateManager.applyUpdate();
                }
              }
            });
          });
          
          updateManager.onUpdateFailed(() => {
            wx.showModal({
              title: '更新失败',
              content: '新版本下载失败，请检查网络后重试',
              showCancel: false
            });
          });
        }
      });
    }
  },
  
  // 初始化全局数据
  initGlobalData() {
    this.globalData = {
      systemInfo: null,
      userLocation: null,
      fontFaces: [
        'CuteRound', 'CuteDefault', 'CuteGentle', 'CuteLively',
        'CuteSoft', 'CuteBold', 'CutePlayful', 'CuteElegant',
        'CuteFancy', 'CuteWhimsy'
      ],
      animations: {
        pageTransition: true
      }
    };
    
    // 获取系统信息
    wx.getSystemInfo({
      success: (res) => {
        this.globalData.systemInfo = res;
      }
    });
  },
  
  // 初始化用户数据
  initUserData() {
    const userData = wx.getStorageSync('userData');
    
    if (!userData) {
      // 创建默认用户数据
      const defaultUserData = {
        id: Date.now(),
        nickname: '森森新手',
        avatar: '/images/mine/default-avatar.png',
        avatarFrame: '/images/mine/default-frame.png',
        level: 1,
        exp: 0,
        coins: 100,
        outfits: {
          head: '/images/mine/default-head.png',
          body: '/images/mine/default-body.png',
          accessory: '/images/mine/default-accessory.png'
        },
        unlockedOutfits: {
          head: ['default'],
          body: ['default'],
          accessory: ['default']
        },
        achievements: [],
        memories: [],
        settings: {
          fontFace: 'CuteRound',
          animationEnabled: true,
          soundEnabled: true
        }
      };
      
      // 保存用户数据
      wx.setStorageSync('userData', defaultUserData);
      this.globalData.userData = defaultUserData;
    } else {
      this.globalData.userData = userData;
    }
  },
  
  // 获取当前字体
  getCurrentFont() {
    return this.globalData?.userData?.settings?.fontFace || 'CuteRound';
  },
  
  // 更新用户数据
  updateUserData(newData) {
    const userData = this.globalData.userData;
    Object.assign(userData, newData);
    wx.setStorageSync('userData', userData);
  }
});