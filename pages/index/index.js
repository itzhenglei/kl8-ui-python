// pages/index/index.js
Page({
  /**
   * 页面的初始数据
   */
  data: {
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log('欢迎页面加载')
  },

  /**
   * 跳转到列表页
   */
  goToLottery() {
    wx.redirectTo({
      url: '/pages/lottery/lottery',
      success: function() {
        console.log('跳转到列表页成功')
      },
      fail: function(err) {
        console.error('跳转失败', err)
        wx.showToast({
          title: '跳转失败',
          icon: 'none'
        })
      }
    })
  },

  /**
   * 跳转到奖金计算器
   */
  goToCalculator() {
    wx.redirectTo({
      url: '/pages/calculator/calculator',
      success: function() {
        console.log('跳转到计算器成功')
      },
      fail: function(err) {
        console.error('跳转失败', err)
        wx.showToast({
          title: '跳转失败',
          icon: 'none'
        })
      }
    })
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {
    console.log('页面初次渲染完成')
  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    console.log('页面显示')
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {
    console.log('页面隐藏')
  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {
    console.log('页面卸载')
  }
})
