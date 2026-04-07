/**
 * API 接口服务层
 * 封装所有后端 API 调用
 */
const request = require('./request.js')

const API = {
  /**
   * 获取期数列表
   * @param {Number} limit 获取数量，默认15
   */
  getPeriodsList(limit = 15) {
    return request.get('/api/lottery/periods', { limit }, { loading: true })
  },

  /**
   * 获取期数详情（含9宫格）
   * @param {String} issue 期号
   */
  getPeriodDetail(issue) {
    if (!issue) {
      return Promise.reject(new Error('期号不能为空'))
    }
    return request.get('/api/periods/detail', { issue }, { loading: true })
  },

  /**
   * 获取最新预测
   */
  getLatestPrediction() {
    return request.get('/api/prediction/latest', {}, { loading: false })
  },

  /**
   * 获取历史预测记录
   * @param {Number} limit 获取数量，默认15
   */
  getPredictionHistory(limit = 15) {
    return request.get('/api/prediction/history', { limit }, { loading: false })
  },

  /**
   * 获取开奖数据
   * @param {Number} limit 获取数量，默认30
   */
  getLotteryData(limit = 30) {
    return request.get('/api/lottery/data', { limit }, { loading: false })
  },

  /**
   * 获取回测统计
   */
  getBacktestStats() {
    return request.get('/api/analysis/backtest', {}, { loading: false })
  },

  /**
   * 获取周期性分析
   */
  getPeriodicityAnalysis() {
    return request.get('/api/analysis/periodicity', {}, { loading: false })
  },

  /**
   * 生成新的预测
   */
  generatePrediction() {
    return request.post('/api/prediction/generate', {}, { loading: true })
  },

  /**
   * 获取所有数据（一次性返回）
   */
  getAllData() {
    return request.get('/api/all-data', {}, { loading: true })
  },

  /**
   * 健康检查
   */
  healthCheck() {
    return request.get('/api/health', {}, { loading: false })
  }
}

module.exports = API
