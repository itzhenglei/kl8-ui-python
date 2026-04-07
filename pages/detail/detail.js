// pages/detail/detail.js
const API = require('../../utils/api.js')

Page({
  /**
   * 页面的初始数据
   */
  data: {
    issue: '',
    periodNumber: '',
    periodDate: '',
    periodStatus: '已开奖',
    numbersGrid: [],
    hotNumbers: [],
    recommendNumbers: [],
    recommendCount: 0,
    hitCount: 0,
    hitRate: 0,
    machineHitCount: 0,
    testHitCount: 0,
    goldHitCount: 0,
    focusHitCount: 0,
    correspondHitCount: 0,
    hotHitCount: 0,
    hotHitRate: 0,
    loading: false,
    refreshing: false,
    error: false,
    errorMessage: '',
    showDetail: false,
    showStats: false,
    // 开奖号码展示区数据
    lotteryBalls: [],        // 开奖号码红球
    kaijiNumbers: [],        // 开机号码 {num, isHit}
    shijiNumbers: [],        // 试机号码 {num, isHit}
    jinmaNumber: '',         // 金码
    guanzhuNumbers: [],     // 关注码 {num, isHit}
    duiyingNumbers: [],    // 对应码
    specialUniqueNumbers: [] // 开&试&关&对&金去重后号码列表
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    console.log('页面加载完成', options)

    // 获取传递过来的期号
    if (options.issue) {
      this.setData({
        issue: options.issue,
        periodNumber: `第 ${options.issue} 期`
      })
      this.loadPeriodDetail()
    }
  },

  /**
   * 加载期数详情数据
   */
  async loadPeriodDetail() {
    if (!this.data.issue) {
      this.setData({
        error: true,
        errorMessage: '期号不能为空'
      })
      return
    }

    try {
      this.setData({ loading: true, error: false, errorMessage: '' })
      const res = await API.getPeriodDetail(this.data.issue)

      if (res && res.period && res.grid) {
        // 格式化网格数据
        const numbersGrid = []
        for (let row = 0; row < 8; row++) {
          for (let col = 0; col < 10; col++) {
            const gridItem = res.grid[row][col]
            const num = gridItem.number
            const numberStr = num < 10 ? `0${num}` : `${num}`

            let type = 'normal'
            let label = ''
            let types = []

            // 根据类型标签设置显示
            if (gridItem.is_lottery) {
              types.push('开奖号码')
              // 开奖号优先显示为红色
              if (!type || type === 'normal') {
                type = 'lottery'
                label = '开奖'
              }
            }
            if (gridItem.type_labels.includes('开')) {
              types.push('开')
              if (!type || type === 'normal') {
                type = 'open'
                label = '开'
              }
            }
            if (gridItem.type_labels.includes('试')) {
              types.push('试')
              if (!type || type === 'normal') {
                type = 'test'
                label = '试'
              }
            }
            if (gridItem.type_labels.includes('金')) {
              types.push('金')
              if (!type || type === 'normal') {
                type = 'gold'
                label = '金'
              }
            }
            if (gridItem.type_labels.includes('关')) {
              types.push('关')
              if (!type || type === 'normal') {
                type = 'close'
                label = '关'
              }
            }
            if (gridItem.type_labels.includes('对')) {
              types.push('对')
              if (!type || type === 'normal') {
                type = 'match'
                label = '对'
              }
            }

            // 命中状态
            if (gridItem.is_hit) {
              type = 'hit'
              label = '命'
            }

            // 推荐状态
            if (gridItem.is_recommend && !gridItem.is_hit && !gridItem.is_lottery) {
              type = 'hot'
              label = '热'
            }

            numbersGrid.push({
              number: numberStr,
              type: type,
              label: label,
              tooltip: types.length > 0 ? types.join('、') : ''
            })
          }
        }

        // 格式化10个推荐号
        const recommendNumbers = (res.recommend_numbers || []).map(num => {
          const numInt = parseInt(num)
          const numStr = numInt < 10 ? `0${numInt}` : `${numInt}`
          const lotteryNumbers = res.period.lottery_numbers || []
          const isHit = lotteryNumbers.includes(numInt)

          return {
            number: numStr,
            source: '',
            is_hit: isHit
          }
        })

        // 格式化高频号码数据（热号 - 紫色，命中的用黄色）
        const hotNumbers = (res.high_freq_numbers || []).map(item => {
          const numInt = item.number
          const numStr = numInt < 10 ? `0${numInt}` : `${numInt}`

          return {
            number: numStr,
            count: item.count,
            is_hit: item.is_hit,
            isHot: true, // 标记为热号
            isHit: item.is_hit // 标记是否命中
          }
        })

        // 设置统计数据
        const stats = res.stats || {}
        // 解析开奖号码展示区数据
        const periodData = res.period || {}
        const lotteryNums = periodData.lottery_numbers || []
        // 开奖号红球
        const lotteryBalls = lotteryNums.map(n => n < 10 ? `0${n}` : `${n}`)

        // 从grid中提取各类特殊号码
        const kaijiNumbers = []
        const shijiNumbers = []
        let jinmaNumber = ''
        const guanzhuNumbers = []
        const duiyingNumbers = []

        if (res.grid) {
          for (let row = 0; row < res.grid.length; row++) {
            for (let col = 0; col < res.grid[row].length; col++) {
              const item = res.grid[row][col]
              const numStr = item.number < 10 ? `0${item.number}` : `${item.number}`
              const isHitLottery = item.is_lottery

              if (item.type_labels.includes('开') && !item.type_labels.includes('开奖')) {
                kaijiNumbers.push({ number: numStr, isHit: isHitLottery })
              }
              if (item.type_labels.includes('试')) {
                shijiNumbers.push({ number: numStr, isHit: isHitLottery })
              }
              if (item.type_labels.includes('金')) {
                jinmaNumber = numStr
              }
              if (item.type_labels.includes('关')) {
                guanzhuNumbers.push({ number: numStr, isHit: isHitLottery })
              }
              if (item.type_labels.includes('对')) {
                duiyingNumbers.push({ number: numStr, isHit: isHitLottery })
              }
            }
          }
        }

        // 计算开&试&关&对&金 去重统计
        const allSpecialNumbers = [
          ...kaijiNumbers,
          ...shijiNumbers,
          ...guanzhuNumbers,
          ...duiyingNumbers,
          ...(jinmaNumber ? [{ number: jinmaNumber, isHit: lotteryNums.includes(parseInt(jinmaNumber)) }] : [])
        ]
        const uniqueNumberMap = new Map()
        allSpecialNumbers.forEach(item => {
          if (!uniqueNumberMap.has(item.number)) {
            uniqueNumberMap.set(item.number, item.isHit)
          } else if (item.isHit) {
            // 如果已存在但之前未命中，更新为命中
            const existing = uniqueNumberMap.get(item.number)
            if (!existing) {
              uniqueNumberMap.set(item.number, true)
            }
          }
        })

        // 构建去重号码展示数组（按数字大小排序）
        const specialUniqueNumbers = Array.from(uniqueNumberMap.entries())
          .map(([number, isHit]) => ({ number, isHit }))
          .sort((a, b) => parseInt(a.number) - parseInt(b.number))

        const specialTotalCount = specialUniqueNumbers.length
        const specialHitCount = specialUniqueNumbers.filter(n => n.isHit).length

        // 统计五类号码中重复出现≥2次的号码
        const specialCountMap = new Map()
        allSpecialNumbers.forEach(item => {
          specialCountMap.set(item.number, (specialCountMap.get(item.number) || 0) + 1)
        })
        // 筛选出现次数≥2的，并判断是否命中
        const repeatSpecialNumbers = []
        specialCountMap.forEach((count, number) => {
          if (count >= 2) {
            repeatSpecialNumbers.push({
              number: number,
              count: count,
              is_hit: uniqueNumberMap.get(number)
            })
          }
        })
        repeatSpecialNumbers.sort((a, b) => parseInt(a.number) - parseInt(b.number))

        this.setData({
          periodDate: res.period.date || '',
          periodStatus: res.period.lottery_numbers && res.period.lottery_numbers.length > 0 ? '已开奖' : '待开奖',
          numbersGrid: numbersGrid,
          hotNumbers: repeatSpecialNumbers,
          recommendNumbers: recommendNumbers,
          recommendCount: specialTotalCount,
          hitCount: specialHitCount,
          specialUniqueNumbers: specialUniqueNumbers,
          hitRate: stats.hit_rate ? stats.hit_rate.toFixed(1) : 0,
          machineHitCount: stats.kaiji_hits || 0,
          testHitCount: stats.shiji_hits || 0,
          goldHitCount: stats.jin_hits || 0,
          focusHitCount: stats.guanzhu_hits || 0,
          correspondHitCount: stats.duiying_hits || 0,
          hotHitCount: repeatSpecialNumbers.filter(n => n.is_hit).length,
          hotHitRate: repeatSpecialNumbers.length > 0 ? ((repeatSpecialNumbers.filter(n => n.is_hit).length / repeatSpecialNumbers.length) * 100).toFixed(1) : 0,
          error: false,
          errorMessage: '',
          // 开奖号码展示区
          lotteryBalls: lotteryBalls,
          kaijiNumbers: kaijiNumbers,
          shijiNumbers: shijiNumbers,
          jinmaNumber: jinmaNumber,
          guanzhuNumbers: guanzhuNumbers,
          duiyingNumbers: duiyingNumbers
        })

        console.log('期数详情加载成功', res)
      } else {
        throw new Error('数据格式错误')
      }
    } catch (err) {
      console.error('加载期数详情失败', err)
      this.setData({
        error: true,
        errorMessage: err.message || '加载失败，请检查网络连接'
      })
    } finally {
      this.setData({ loading: false })
    }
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
      title: `数据统计分析 - ${this.data.periodNumber}`,
      path: '/pages/detail/detail',
      imageUrl: ''
    }
  },

  /**
   * 刷新数据
   */
  async onRefresh() {
    try {
      this.setData({ refreshing: true })
      await this.loadPeriodDetail()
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
   * 点击号码显示悬浮提示
   */
  onNumberTap(e) {
    const index = e.currentTarget.dataset.index
    const numbersGrid = this.data.numbersGrid

    // 切换当前号码的悬浮框显示状态
    numbersGrid[index].showTooltip = !numbersGrid[index].showTooltip

    // 关闭其他号码的悬浮框
    numbersGrid.forEach((item, i) => {
      if (i !== index) {
        item.showTooltip = false
      }
    })

    this.setData({
      numbersGrid: numbersGrid
    })
  },

  /**
   * 点击推荐号码显示悬浮提示
   */
  onRecommendNumberTap(e) {
    const index = e.currentTarget.dataset.index
    const recommendNumbers = this.data.recommendNumbers

    // 切换当前号码的悬浮框显示状态
    recommendNumbers[index].showTooltip = !recommendNumbers[index].showTooltip

    // 关闭其他号码的悬浮框
    recommendNumbers.forEach((item, i) => {
      if (i !== index) {
        item.showTooltip = false
      }
    })

    this.setData({
      recommendNumbers: recommendNumbers
    })
  },

  /**
   * 切换详情展示
   */
  toggleDetail() {
    this.setData({
      showDetail: !this.data.showDetail
    })
  },

  /**
   * 切换统计展示
   */
  toggleStats() {
    this.setData({
      showStats: !this.data.showStats
    })
  }
})