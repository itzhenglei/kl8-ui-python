/**
 * 后端API配置
 */
const CONFIG = {
  // 开发环境
  development: {
    baseURL: 'http://localhost:8000',
    timeout: 10000
  },

  // 生产环境 - 部署时替换为你的域名
  production: {
    baseURL: 'https://api.zhstpbf.cn',
    timeout: 10000
  }
}

// 环境配置：true 使用生产环境，false 使用开发环境
// 上传小程序时改为 true
const IS_PRODUCTION = false

const ENV = IS_PRODUCTION ? 'production' : 'development'

const API_CONFIG = {
  baseURL: CONFIG[ENV].baseURL,
  timeout: CONFIG[ENV].timeout,
  env: ENV
}

module.exports = API_CONFIG
