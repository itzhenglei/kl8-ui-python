# KL8 UI - 微信小程序

## 项目说明

这是快乐 8 智能预测系统的微信小程序前端项目，连接到后端 API 服务器获取数据。

## 项目结构

```
KL8_ui/
├── app.js                    # 小程序主入口
├── app.json                  # 小程序配置
├── app.wxss                  # 全局样式
├── config.js                 # API 配置
├── .eslintrc.js            # ESLint 配置
├── project.config.json       # 项目配置
├── project.private.config.json # 私有配置
├── sitemap.json            # 站点地图
├── components/             # 组件目录
│   └── navigation-bar/    # 导航栏组件
├── pages/                 # 页面目录
│   ├── index/            # 首页
│   ├── lottery/          # 期数列表页
│   └── detail/          # 期数详情页
└── utils/               # 工具类目录
    ├── request.js        # 请求工具
    └── api.js           # API 接口层
```

## 配置说明

### 环境配置

编辑 `config.js` 切换环境：

```javascript
// 开发环境（连接本地后端）
const IS_PRODUCTION = false

// 生产环境（连接线上后端）
const IS_PRODUCTION = true
```

### API 地址

- **开发环境**：`http://localhost:8000`
- **生产环境**：`https://api.zhstpbf.cn`（需替换为实际域名）

## 使用方法

### 1. 启动后端服务器

```bash
cd ../kl8_chengxu
python3 kl8_api_server.py
```

后端将在 `http://localhost:8000` 运行

### 2. 配置小程序

在微信开发者工具中：
1. 导入 `KL8_ui` 项目
2. 点击右上角"详情"
3. 选择"本地设置"
4. 勾选"不校验合法域名、web-view（业务域名）、TLS 版本以及 HTTPS 证书"

### 3. 编译运行

点击"编译"按钮即可运行小程序

## 功能说明

### 期数列表页（pages/lottery）

- 显示最近 15 期数据
- 支持下拉刷新
- 点击期数卡片跳转到详情页

### 期数详情页（pages/detail）

- 显示 9 宫格号码分布
- 显示开奖号码、试机号、金码、关注号、对应码
- 显示命中统计
- 显示高频推荐号

## API 接口

前端通过 `utils/api.js` 调用以下接口：

- `getPeriodsList(limit)` - 获取期数列表
- `getPeriodDetail(issue)` - 获取期数详情
- `getLatestPrediction()` - 获取最新预测
- `getPredictionHistory(limit)` - 获取历史预测
- `getLotteryData(limit)` - 获取开奖数据
- `getBacktestStats()` - 获取回测统计
- `getPeriodicityAnalysis()` - 获取周期性分析
- `generatePrediction()` - 生成新预测
- `getAllData()` - 获取所有数据
- `healthCheck()` - 健康检查

## 注意事项

### 开发环境

- 使用 HTTP 协议
- 连接到本地后端服务器
- 需要在开发者工具中关闭域名校验

### 生产环境

- 使用 HTTPS 协议
- 连接到线上后端服务器
- 需要在微信公众平台配置服务器域名白名单

### 真机调试

- 必须使用 HTTPS 协议
- 需要在微信公众平台配置服务器域名白名单
- 不能关闭域名校验

## 技术栈

- 微信小程序原生开发
- CommonJS 模块化
- WXML 模板
- WXSS 样式

## 维护记录

### 2026-03-31
- 清理了重复的页面文件
- 移除了模拟后端目录
- 统一使用 CommonJS 模块化
- 连接到真实后端 API 服务器
