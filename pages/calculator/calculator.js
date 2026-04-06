// pages/calculator/calculator.js
Page({
  data: {
    betType: 'r4',  // r4: 任四, r3: 任三, r2: 任二
    selectedNumbers: [],
    betMultiples: 1,
    betAmount: 2,
    prize: 0
  },

  onLoad: function(options) {
    
  },

  // 选择号码
  selectNumber: function(e) {
    const num = e.currentTarget.dataset.number;
    const { selectedNumbers, betType } = this.data;
    const maxSelect = this.getMaxSelect(betType);
    
    const index = selectedNumbers.indexOf(num);
    if (index > -1) {
      selectedNumbers.splice(index, 1);
    } else {
      if (selectedNumbers.length < maxSelect) {
        selectedNumbers.push(num);
      } else {
        wx.showToast({
          title: `最多选${maxSelect}个号码`,
          icon: 'none'
        });
        return;
      }
    }
    
    this.setData({
      selectedNumbers: selectedNumbers.sort((a, b) => a - b),
      prize: this.calculatePrize(selectedNumbers, betType)
    });
  },

  // 获取最大可选数量
  getMaxSelect: function(type) {
    const map = { 'r2': 2, 'r3': 3, 'r4': 4 };
    return map[type] || 4;
  },

  // 切换玩法
  changeBetType: function(e) {
    const type = e.currentTarget.dataset.type;
    this.setData({
      betType: type,
      selectedNumbers: [],
      prize: 0
    });
  },

  // 倍数增删
  changeMultiple: function(e) {
    const type = e.currentTarget.dataset.type;
    let { betMultiples } = this.data;
    if (type === 'add') {
      betMultiples = Math.min(99, betMultiples + 1);
    } else {
      betMultiples = Math.max(1, betMultiples - 1);
    }
    this.setData({
      betMultiples: betMultiples,
      prize: this.data.prize > 0 ? this.calculatePrize(this.data.selectedNumbers, this.data.betType) * (betMultiples > 1 ? betMultiples : 1) : 0
    });
  },

  // 计算奖金
  calculatePrize: function(numbers, type) {
    if (numbers.length < 2) return 0;
    const odds = { 'r2': 23, 'r3': 80, 'r4': 500 };
    const base = odds[type] || 500;
    return base * this.data.betMultiples;
  },

  // 清空
  clearNumbers: function() {
    this.setData({
      selectedNumbers: [],
      prize: 0
    });
  }
});