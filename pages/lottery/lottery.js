// pages/lottery/lottery.js
const API = require('../../utils/api.js')

Page({
  /**
   * 页面的初始数据
   */
  data: {
    periods: [],
    allPeriods: [],
    currentFilter: 'all',
    loading: false,
    refreshing: false
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log('列表页面加载完成')
    this.loadPeriods()
  },

  /**
   * 加载期数列表数据
   */
  async loadPeriods() {
    try {
      this.setData({ loading: true })
      const res = await API.getPeriodsList(15)
      
      if (res && res.periods) {
        const periods = res.periods.map((item, index) => {
          // 根据是否有开奖号码判断状态
          const hasLottery = item.lottery_numbers && item.lottery_numbers.length > 0
          const status = hasLottery ? 'open' : 'pending'
          const statusText = hasLottery ? '已开奖' : '待开奖'
          
          // 预览号码始终显示开奖号码，如果没有开奖则显示开机号/试机号
          let previewNumbers = []
          if (hasLottery && item.lottery_numbers.length > 0) {
            previewNumbers = item.lottery_numbers
          } else if (item.kaiji && item.kaiji.length > 0) {
            previewNumbers = item.kaiji
          } else if (item.shiji && item.shiji.length > 0) {
            previewNumbers = item.shiji
          }
          
          return {
            id: item.issue,
            periodNumber: `第 ${item.issue} 期`,
            periodDate: item.date || '',
            status: status,
            statusText: statusText,
            hitRate: item.hit_rate || 0, // 命中率
            previewNumbers: previewNumbers
          }
        })
        
        this.setData({ allPeriods: periods, periods: periods })
        console.log('期数列表加载成功', periods)
      }
    } catch (err) {
      console.error('加载期数列表失败', err)
      wx.showToast({
        title: '加载失败，请重试',
        icon: 'none',
        duration: 2000
      })
    } finally {
      this.setData({ loading: false })
    }
  },

  /**
   * 生成预览号码
   */
  generatePreviewNumbers(status) {
    const numbers = []
    const count = status === 'open' ? 6 : 6 // 显示前6个号码

    for (let i = 0; i < count; i++) {
      const num = Math.floor(Math.random() * 80) + 1
      numbers.push(num < 10 ? `0${num}` : `${num}`)
    }

    return numbers
  },

  /**
   * 点击期数卡片
   */
  onPeriodTap(e) {
    const period = e.currentTarget.dataset.period

    // 跳转到详情页面，传递期号
    wx.navigateTo({
      url: `/pages/detail/detail?issue=${period.id}`,
      success: function() {
        console.log('跳转到详情页面成功')
      },
      fail: function(err) {
        console.error('跳转到详情页面失败', err)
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
  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {
    console.log('下拉刷新')
    this.onRefresh()
  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {
    console.log('上拉触底')
  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {
    return {
      title: '数据统计分析',
      path: '/pages/lottery/lottery',
      imageUrl: '' // 可以设置分享图片
    }
  },

  /**
   * 刷新数据
   */
  async onRefresh() {
    try {
      this.setData({ refreshing: true })
      await this.loadPeriods()
      wx.showToast({
        title: '数据已更新',
        icon: 'success',
        duration: 1500
      })
    } catch (err) {
      console.error('刷新失败', err)
      wx.showToast({
        title: '刷新失败，请重试',
        icon: 'none',
        duration: 2000
      })
    } finally {
      this.setData({ refreshing: false })
      wx.stopPullDownRefresh()
    }
  },

  /**
   * 分享
   */
  onShare() {
    // 触发分享菜单
    wx.showShareMenu({
      withShareTicket: true,
      success: () => {
        console.log('分享菜单显示成功')
        wx.showToast({
          title: '请点击右上角分享按钮分享',
          icon: 'none',
          duration: 2000
        })
      },
      fail: (err) => {
        console.error('分享菜单显示失败', err)
        wx.showToast({
          title: '分享功能暂不可用',
          icon: 'none',
          duration: 2000
        })
      }
    })
  },

  /**
   * 筛选切换
   */
  onFilterTap(e) {
    const filter = e.currentTarget.dataset.filter
    if (filter === this.data.currentFilter) return

    const allPeriods = this.data.allPeriods
    let filtered = allPeriods

    if (filter === 'open') {
      filtered = allPeriods.filter(item => item.status === 'open')
    } else if (filter === 'pending') {
      filtered = allPeriods.filter(item => item.status === 'pending')
    }

    this.setData({
      currentFilter: filter,
      periods: filtered
    })
  }
})
