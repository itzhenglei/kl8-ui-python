// utils/request.js
const API_CONFIG = require('../config.js')

class Request {
  constructor() {
    this.baseURL = API_CONFIG.baseURL || 'https://api.zhstpbf.cn'
    this.timeout = API_CONFIG.timeout || 10000
  }

  // 通用请求方法
  request(options) {
    const {
      url,
      method = 'GET',
      data = {},
      header = {},
      needToken = true
    } = options

    // 显示加载提示
    if (options.loading) {
      wx.showLoading({
        title: '加载中...',
        mask: true
      })
    }

    // 获取token
    const token = wx.getStorageSync('token') || ''

    // 设置请求头
    const defaultHeader = {
      'Content-Type': 'application/json',
      'Authorization': needToken ? `Bearer ${token}` : ''
    }

    return new Promise((resolve, reject) => {
      wx.request({
        url: `${this.baseURL}${url}`,
        method: method,
        data: data,
        header: {
          ...defaultHeader,
          ...header
        },
        timeout: this.timeout,
        enableHttp2: false,     // 禁用 HTTP/2
        enableQuic: false,      // 禁用 QUIC（你配置里有 listen 443 quic）
        success: (res) => {
          if (options.loading) {
            wx.hideLoading()
          }

          // 处理响应数据
          if (res.statusCode === 200) {
            // 兼容两种响应格式：
            // 格式1: {success: true, data: {...}}
            // 格式2: {code: 200, data: {...}}
            const { success, code, data, message } = res.data

            const isSuccess = success === true || code === 200
            const errorMessage = message || '请求失败'

            if (isSuccess) {
              resolve(data)
            } else {
              // 业务错误处理
              wx.showToast({
                title: errorMessage,
                icon: 'none',
                duration: 2000
              })
              reject(res.data)
            }
          } else {
            // HTTP错误处理 - 优先使用后端返回的message
            const serverMsg = res.data && res.data.message ? res.data.message : ''
            wx.showToast({
              title: serverMsg || '服务器请求失败',
              icon: 'none',
              duration: 2000
            })
            reject(res.data || res)
          }
        },
        fail: (err) => {
          console.error('【请求失败完整信息】', err);  // 打印更详细错误
          if (options.loading) {
            wx.hideLoading()
          }

          // 网络错误处理
          wx.showToast({
            title: '网络请求失败',
            icon: 'none',
            duration: 2000
          })
          reject(err)
        }
      })
    })
  }

  // GET请求
  get(url, data = {}, options = {}) {
    return this.request({
      url: url,
      method: 'GET',
      data: data,
      ...options
    })
  }

  // POST请求
  post(url, data = {}, options = {}) {
    return this.request({
      url: url,
      method: 'POST',
      data: data,
      ...options
    })
  }

  // PUT请求
  put(url, data = {}, options = {}) {
    return this.request({
      url: url,
      method: 'PUT',
      data: data,
      ...options
    })
  }

  // DELETE请求
  delete(url, data = {}, options = {}) {
    return this.request({
      url: url,
      method: 'DELETE',
      data: data,
      ...options
    })
  }
}

// 创建单例
const request = new Request()

module.exports = request