// pages/calculator/calculator.js

// 快乐8 奖金计算规则（单注奖金，单位：元）
// 普通投注：[中10, 中9, 中8, 中7, 中6, 中5, 中4, 中3, 中2, 中1, 中0]
const PRIZE_RULES = {
  10: { name: '选十', prizes: [5000000, 8000, 800, 80, 5, 3, 2, 0, 0, 0, 2] },
  9:  { name: '选九', prizes: [0, 300000, 2000, 200, 20, 5, 3, 2, 0, 0, 0] },
  8:  { name: '选八', prizes: [0, 0, 50000, 800, 88, 10, 3, 2, 0, 0, 0] },
  7:  { name: '选七', prizes: [0, 0, 0, 10000, 288, 28, 4, 2, 0, 0, 0] },
  6:  { name: '选六', prizes: [0, 0, 0, 0, 3000, 30, 10, 3, 0, 0, 0] },
  5:  { name: '选五', prizes: [0, 0, 0, 0, 0, 1000, 21, 3, 0, 0, 0] },
  4:  { name: '选四', prizes: [0, 0, 0, 0, 0, 0, 100, 5, 3, 0, 0] },
  3:  { name: '选三', prizes: [0, 0, 0, 0, 0, 0, 0, 53, 3, 0, 0] },
  2:  { name: '选二', prizes: [0, 0, 0, 0, 0, 0, 0, 0, 19, 0, 0] },
  1:  { name: '选一', prizes: [0, 0, 0, 0, 0, 0, 0, 0, 0, 4.5, 2] }
};

// 胆拖投注奖金规则（简化计算：胆码全中 + 拖码中N个）
// 胆拖计算方式：胆码必须全中，然后根据拖码命中的个数计算奖金
const DANTUO_PRIZE_RULES = {
  10: {
    name: '选十',
    // 胆码数 -> [拖码中10, 拖码中9, ... 拖码中0] 的奖金
    danMax: 9, // 最多9个胆
    prizes: {
      1: [5000000, 8000, 800, 80, 5, 3, 2, 0, 0, 0, 2],  // 1胆+9拖，中0个=2元
      2: [5000000, 8000, 800, 80, 5, 3, 2, 0, 0, 0, 2],  // 2胆+8拖，中0个=2元
      3: [5000000, 8000, 800, 80, 5, 3, 2, 0, 0, 0, 2],  // 3胆+7拖，中0个=2元
      4: [5000000, 8000, 800, 80, 5, 3, 2, 0, 0, 0, 2],  // 4胆+6拖，中0个=2元
      5: [5000000, 8000, 800, 80, 5, 3, 2, 0, 0, 0, 2],  // 5胆+5拖，中0个=2元
      6: [5000000, 8000, 800, 80, 5, 3, 2, 0, 0, 0, 2],  // 6胆+4拖，中0个=2元
      7: [5000000, 8000, 800, 80, 5, 3, 2, 0, 0, 0, 2],  // 7胆+3拖，中0个=2元
      8: [5000000, 8000, 800, 80, 5, 3, 2, 0, 0, 0, 2],  // 8胆+2拖，中0个=2元
      9: [5000000, 8000, 800, 80, 5, 3, 2, 0, 0, 0, 2],  // 9胆+1拖，中0个=2元
    }
  },
  9: {
    name: '选九',
    danMax: 8,
    prizes: {
      1: [0, 300000, 2000, 200, 20, 5, 3, 2, 0, 0, 0],
      2: [0, 300000, 2000, 200, 20, 5, 3, 2, 0, 0, 0],
      3: [0, 300000, 2000, 200, 20, 5, 3, 2, 0, 0, 0],
      4: [0, 300000, 2000, 200, 20, 5, 3, 2, 0, 0, 0],
      5: [0, 300000, 2000, 200, 20, 5, 3, 2, 0, 0, 0],
      6: [0, 300000, 2000, 200, 20, 5, 3, 2, 0, 0, 0],
      7: [0, 300000, 2000, 200, 20, 5, 3, 2, 0, 0, 0],
      8: [0, 300000, 2000, 200, 20, 5, 3, 2, 0, 0, 0],
    }
  },
  8: {
    name: '选八',
    danMax: 7,
    prizes: {
      1: [0, 0, 50000, 800, 88, 10, 3, 2, 0, 0, 0],
      2: [0, 0, 50000, 800, 88, 10, 3, 2, 0, 0, 0],
      3: [0, 0, 50000, 800, 88, 10, 3, 2, 0, 0, 0],
      4: [0, 0, 50000, 800, 88, 10, 3, 2, 0, 0, 0],
      5: [0, 0, 50000, 800, 88, 10, 3, 2, 0, 0, 0],
      6: [0, 0, 50000, 800, 88, 10, 3, 2, 0, 0, 0],
      7: [0, 0, 50000, 800, 88, 10, 3, 2, 0, 0, 0],
    }
  },
  7: {
    name: '选七',
    danMax: 6,
    prizes: {
      1: [0, 0, 0, 10000, 288, 28, 4, 2, 0, 0, 0],
      2: [0, 0, 0, 10000, 288, 28, 4, 2, 0, 0, 0],
      3: [0, 0, 0, 10000, 288, 28, 4, 2, 0, 0, 0],
      4: [0, 0, 0, 10000, 288, 28, 4, 2, 0, 0, 0],
      5: [0, 0, 0, 10000, 288, 28, 4, 2, 0, 0, 0],
      6: [0, 0, 0, 10000, 288, 28, 4, 2, 0, 0, 0],
    }
  },
  6: {
    name: '选六',
    danMax: 5,
    prizes: {
      1: [0, 0, 0, 0, 3000, 30, 10, 3, 0, 0, 0],
      2: [0, 0, 0, 0, 3000, 30, 10, 3, 0, 0, 0],
      3: [0, 0, 0, 0, 3000, 30, 10, 3, 0, 0, 0],
      4: [0, 0, 0, 0, 3000, 30, 10, 3, 0, 0, 0],
      5: [0, 0, 0, 0, 3000, 30, 10, 3, 0, 0, 0],
    }
  },
  5: {
    name: '选五',
    danMax: 4,
    prizes: {
      1: [0, 0, 0, 0, 0, 1000, 21, 3, 0, 0, 0],
      2: [0, 0, 0, 0, 0, 1000, 21, 3, 0, 0, 0],
      3: [0, 0, 0, 0, 0, 1000, 21, 3, 0, 0, 0],
      4: [0, 0, 0, 0, 0, 1000, 21, 3, 0, 0, 0],
    }
  },
  4: {
    name: '选四',
    danMax: 3,
    prizes: {
      1: [0, 0, 0, 0, 0, 0, 100, 5, 3, 0, 0],
      2: [0, 0, 0, 0, 0, 0, 100, 5, 3, 0, 0],
      3: [0, 0, 0, 0, 0, 0, 100, 5, 3, 0, 0],
    }
  },
  3: {
    name: '选三',
    danMax: 2,
    prizes: {
      1: [0, 0, 0, 0, 0, 0, 0, 53, 3, 0, 0],
      2: [0, 0, 0, 0, 0, 0, 0, 53, 3, 0, 0],
    }
  },
  2: {
    name: '选二',
    danMax: 1,
    prizes: {
      1: [0, 0, 0, 0, 0, 0, 0, 0, 19, 0, 0],
    }
  }
};

Page({
  data: {
    // 玩法选择
    types: [10, 9, 8, 7, 6, 5, 4, 3, 2, 1],
    currentIndex: 0,
    
    // 投注方式：0=普通投注，1=胆拖投注
    betType: 0,
    betTypeName: ['普通投注', '胆拖投注'],
    
    // 普通投注参数
    betCount: 10,      // 选择的号码个数
    betRange: [10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20],
    hitCount: 10,      // 实际命中的个数
    
    // 胆拖投注参数
    danCount: 1,       // 胆码个数
    danRange: [],      // 胆码可选范围
    tuoCount: 9,       // 拖码个数
    tuoRange: [],      // 拖码可选范围
    danHitCount: 1,    // 胆码命中个数
    tuoHitCount: 9,    // 拖码命中个数
    
    // 结果
    prize: 0,
    showResult: false,
    resultNote: '',
    prizeDetail: []    // 详细中奖说明
  },

  onLoad: function() {
    this.initBetRange();
    this.initDantuoRange();
  },

  // 初始化普通投注的号码个数范围
  initBetRange: function() {
    const selected = this.data.types[this.data.currentIndex];
    const range = [];
    for (let i = selected; i <= 20; i++) {
      range.push(i);
    }
    this.setData({ 
      betRange: range,
      betCount: selected,
      hitCount: selected
    });
  },

  // 初始化胆拖投注的范围
  initDantuoRange: function() {
    const selected = this.data.types[this.data.currentIndex];
    const danMax = selected - 1;  // 胆码最多选 selected-1 个
    const danRange = [];
    for (let i = 1; i <= danMax; i++) {
      danRange.push(i);
    }
    
    const tuoMax = 20 - danRange[danRange.length - 1]; // 剩余号码作为拖码
    const tuoRange = [];
    for (let i = selected - danRange[danRange.length - 1]; i <= tuoMax; i++) {
      if (i >= 1) tuoRange.push(i);
    }
    
    this.setData({
      danRange: danRange,
      tuoRange: tuoRange,
      danCount: 1,
      tuoCount: selected - 1
    });
  },

  // 选择玩法
  selectType: function(e) {
    const idx = e.currentTarget.dataset.index;
    const selected = this.data.types[idx];
    
    // 更新普通投注范围
    const range = [];
    for (let i = selected; i <= 20; i++) {
      range.push(i);
    }
    
    // 更新胆拖投注范围
    const danMax = selected - 1;
    const danRange = [];
    for (let i = 1; i <= danMax; i++) {
      danRange.push(i);
    }
    const tuoMax = 20 - danRange[danRange.length - 1];
    const tuoRange = [];
    for (let i = selected - danRange[danRange.length - 1]; i <= tuoMax; i++) {
      if (i >= 1) tuoRange.push(i);
    }
    
    this.setData({
      currentIndex: idx,
      betRange: range,
      betCount: selected,
      hitCount: selected,
      danRange: danRange,
      danCount: 1,
      tuoRange: tuoRange,
      tuoCount: selected - 1,
      danHitCount: 1,
      tuoHitCount: selected - 1,
      showResult: false,
      prize: 0
    });
  },

  // 切换投注方式
  switchBetType: function(e) {
    const type = parseInt(e.currentTarget.dataset.type);
    this.setData({
      betType: type,
      showResult: false,
      prize: 0
    });
  },

  // 选择普通投注的号码个数
  chooseBetCount: function() {
    wx.showActionSheet({
      itemList: this.data.betRange.map(n => n + '个'),
      success: (res) => {
        const betCount = this.data.betRange[res.tapIndex];
        this.setData({
          betCount: betCount,
          hitCount: betCount,
          showResult: false
        });
      }
    });
  },

  // 普通投注-减少命中
  subHit: function() {
    if (this.data.hitCount > 0) {
      this.setData({
        hitCount: this.data.hitCount - 1,
        showResult: false
      });
    }
  },

  // 普通投注-增加命中
  addHit: function() {
    const max = this.data.betCount;
    if (this.data.hitCount < max) {
      this.setData({
        hitCount: this.data.hitCount + 1,
        showResult: false
      });
    }
  },

  // 选择胆码个数
  chooseDanCount: function() {
    wx.showActionSheet({
      itemList: this.data.danRange.map(n => n + '个'),
      success: (res) => {
        const danCount = this.data.danRange[res.tapIndex];
        const selected = this.data.types[this.data.currentIndex];
        this.setData({
          danCount: danCount,
          tuoCount: selected - danCount,
          danHitCount: Math.min(danCount, 1), // 胆码默认全中
          tuoHitCount: selected - danCount,
          showResult: false
        });
      }
    });
  },

  // 胆拖投注-减少胆码命中
  subDanHit: function() {
    if (this.data.danHitCount > 0) {
      this.setData({
        danHitCount: this.data.danHitCount - 1,
        showResult: false
      });
    }
  },

  // 胆拖投注-增加胆码命中
  addDanHit: function() {
    if (this.data.danHitCount < this.data.danCount) {
      this.setData({
        danHitCount: this.data.danHitCount + 1,
        showResult: false
      });
    }
  },

  // 胆拖投注-减少拖码命中
  subTuoHit: function() {
    if (this.data.tuoHitCount > 0) {
      this.setData({
        tuoHitCount: this.data.tuoHitCount - 1,
        showResult: false
      });
    }
  },

  // 胆拖投注-增加拖码命中
  addTuoHit: function() {
    if (this.data.tuoHitCount < this.data.tuoCount) {
      this.setData({
        tuoHitCount: this.data.tuoHitCount + 1,
        showResult: false
      });
    }
  },

  // 计算奖金
  calcPrize: function() {
    const selected = this.data.types[this.data.currentIndex];
    
    if (this.data.betType === 0) {
      // 普通投注计算
      this.calcNormalPrize(selected);
    } else {
      // 胆拖投注计算
      this.calcDantuoPrize(selected);
    }
  },

  // 普通投注奖金计算
  calcNormalPrize: function(selected) {
    const rule = PRIZE_RULES[selected];
    const hit = this.data.hitCount;
    const betCount = this.data.betCount;
    
    // 实际命中 = 选中的号码中命中的个数
    // 奖金索引：中10个索引0，中9个索引1，...，中0个索引10
    const prizeIndex = 10 - hit;
    const prize = rule.prizes[prizeIndex];
    
    let note = '';
    if (prize > 0) {
      note = `普通投注 · ${rule.name} · 中${hit}个 · ${this.formatMoney(prize)}元`;
    } else {
      note = `普通投注 · ${rule.name} · 中${hit}个 · 未中奖`;
    }
    
    this.setData({
      prize: prize,
      showResult: true,
      resultNote: note,
      prizeDetail: [{
        type: '普通投注',
        play: rule.name,
        hit: hit,
        prize: prize,
        note: prize > 0 ? `中${hit}个，奖金${this.formatMoney(prize)}元` : '未中奖'
      }]
    });
  },

  // 胆拖投注奖金计算
  calcDantuoPrize: function(selected) {
    const rule = DANTUO_PRIZE_RULES[selected];
    const danCount = this.data.danCount;
    const tuoCount = this.data.tuoCount;
    const danHit = this.data.danHitCount;
    const tuoHit = this.data.tuoHitCount;
    
    // 胆拖中奖条件：胆码必须全中
    // 总命中 = 胆码命中 + 拖码命中
    const totalHit = danHit + tuoHit;
    
    let prize = 0;
    let note = '';
    
    // 检查胆码是否全中
    if (danHit < danCount) {
      // 胆码未全中，检查是否有安慰奖
      // 胆拖未中满，20个开奖号中胆码不全都中，拖码中2个也有2元
      if (tuoHit >= 2) {
        prize = 2;
        note = `胆拖 · ${rule.name} · 胆未全中 · 拖中${tuoHit}个 · ${this.formatMoney(prize)}元`;
      } else {
        prize = 0;
        note = `胆拖 · ${rule.name} · 胆未全中 · 未中奖`;
      }
    } else {
      // 胆码全中，根据拖码命中计算奖金
      // 拖码中N个，总命中 = danCount + tuoHit
      // 奖金表索引 = 10 - totalHit (但需要根据胆拖规则重新映射)
      
      const prizes = rule.prizes[danCount];
      // 计算有效拖码命中（用于查表）
      // 例如选十：1胆9拖，中10个=索引0，中9个=索引1，...
      const effectiveTuoHit = Math.min(tuoHit, 10 - danCount);
      const prizeIndex = 10 - (danCount + effectiveTuoHit);
      
      if (prizeIndex >= 0 && prizeIndex < prizes.length) {
        prize = prizes[prizeIndex];
      }
      
      if (prize > 0) {
        note = `胆拖 · ${rule.name} · 胆${danCount}中${danCount} · 拖${tuoCount}中${tuoHit} · ${this.formatMoney(prize)}元`;
      } else {
        note = `胆拖 · ${rule.name} · 胆${danCount}中${danCount} · 拖${tuoCount}中${tuoHit} · 未中奖`;
      }
    }
    
    this.setData({
      prize: prize,
      showResult: true,
      resultNote: note,
      prizeDetail: [{
        type: '胆拖投注',
        play: rule.name,
        danCount: danCount,
        tuoCount: tuoCount,
        danHit: danHit,
        tuoHit: tuoHit,
        totalHit: danHit + tuoHit,
        prize: prize,
        note: note
      }]
    });
  },

  // 格式化金额显示
  formatMoney: function(amount) {
    if (amount >= 10000) {
      return (amount / 10000).toFixed(1) + '万';
    }
    return amount.toString();
  },

  // 返回首页
  goHome: function() {
    wx.redirectTo({ url: '/pages/index/index' });
  }
});
