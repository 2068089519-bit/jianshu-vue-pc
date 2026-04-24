const express = require('express')

const app = express()
const PORT = 7002

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*')
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
  res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept, Authorization, x-csrf-token')
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200)
  }
  next()
})

const users = [
  {
    id: 1,
    username: 'admin',
    password: '123456',
    nickname: '管理员',
    mobilePhone: '13800138000',
    avatar: ''
  },
  {
    id: 2,
    username: 'test',
    password: '123456',
    nickname: '测试用户',
    mobilePhone: '13800138001',
    avatar: ''
  },
  {
    id: 3,
    username: 'user',
    password: '123456',
    nickname: '普通用户',
    mobilePhone: '13800138002',
    avatar: ''
  }
]

let nextUserId = 4

app.post('/login', (req, res) => {
  console.log('收到登录请求:', req.body)
  
  const { username, password } = req.body
  
  if (!username || !password) {
    return res.json({
      success: false,
      code: 400,
      msg: '用户名和密码不能为空'
    })
  }
  
  const user = users.find(u => u.username === username && u.password === password)
  
  if (!user) {
    return res.json({
      success: false,
      code: 401,
      msg: '用户名或密码错误'
    })
  }
  
  const token = `token_${user.id}_${Date.now()}`
  
  res.json({
    success: true,
    code: 0,
    data: {
      token: token,
      uid: user.id,
      username: user.username,
      nickname: user.nickname,
      mobilePhone: user.mobilePhone,
      avatar: user.avatar
    }
  })
})

app.post('/register', (req, res) => {
  console.log('收到注册请求:', req.body)
  
  const { username, mobilePhone, password, nickname } = req.body
  
  if (!username || !password) {
    return res.json({
      success: false,
      code: 400,
      msg: '用户名和密码不能为空'
    })
  }
  
  const existingUser = users.find(u => u.username === username)
  if (existingUser) {
    return res.json({
      success: false,
      code: 400,
      msg: '用户名已存在'
    })
  }
  
  if (mobilePhone) {
    const existingPhone = users.find(u => u.mobilePhone === mobilePhone)
    if (existingPhone) {
      return res.json({
        success: false,
        code: 400,
        msg: '手机号已被注册'
      })
    }
  }
  
  const newUser = {
    id: nextUserId++,
    username: username,
    password: password,
    nickname: nickname || username,
    mobilePhone: mobilePhone || '',
    avatar: ''
  }
  
  users.push(newUser)
  
  const token = `token_${newUser.id}_${Date.now()}`
  
  res.json({
    success: true,
    code: 0,
    data: {
      token: token,
      uid: newUser.id,
      username: newUser.username,
      nickname: newUser.nickname,
      mobilePhone: newUser.mobilePhone,
      avatar: newUser.avatar
    }
  })
})

app.get('/user/info', (req, res) => {
  const authHeader = req.headers.authorization
  console.log('获取用户信息，token:', authHeader)
  
  if (!authHeader) {
    return res.json({
      success: false,
      code: 401,
      msg: '未登录'
    })
  }
  
  const tokenParts = authHeader.split('_')
  if (tokenParts.length < 2) {
    return res.json({
      success: false,
      code: 401,
      msg: '无效的token'
    })
  }
  
  const userId = parseInt(tokenParts[1])
  const user = users.find(u => u.id === userId)
  
  if (!user) {
    return res.json({
      success: false,
      code: 401,
      msg: '用户不存在'
    })
  }
  
  res.json({
    success: true,
    code: 0,
    data: {
      uid: user.id,
      username: user.username,
      nickname: user.nickname,
      mobilePhone: user.mobilePhone,
      avatar: user.avatar
    }
  })
})

app.get('/health', (req, res) => {
  res.json({ status: 'ok', port: PORT })
})

const sampleArticles = [
  { id: 1, title: 'Vue.js 入门教程', text: 'Vue.js 是一套用于构建用户界面的渐进式 JavaScript 框架...', images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Vue.js%20framework%20logo%20and%20concept%20illustration%2C%20modern%20web%20development%2C%20green%20theme&image_size=square'], t_user: { username: '前端开发者' }, comment_num: 12, like_num: 156 },
  { id: 2, title: 'JavaScript 异步编程详解', text: '本文详细介绍 JavaScript 中的异步编程模式，包括回调函数、Promise、async/await 等...', images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=JavaScript%20code%20on%20screen%2C%20asynchronous%20programming%20concept%2C%20digital%20technology&image_size=square'], t_user: { username: '技术达人' }, comment_num: 34, like_num: 289 },
  { id: 3, title: 'React vs Vue 框架对比', text: '深入分析 React 和 Vue 两大前端框架的优缺点，帮助开发者选择合适的技术栈...', images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=React%20vs%20Vue%20comparison%2C%20two%20frameworks%20face%20off%2C%20web%20development%20tools&image_size=square'], t_user: { username: '架构师' }, comment_num: 56, like_num: 423 },
  { id: 4, title: 'Node.js 后端开发最佳实践', text: '分享 Node.js 后端开发中的最佳实践，包括项目结构、错误处理、性能优化等...', images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Node.js%20server%20concept%2C%20backend%20development%2C%20server%20room%20aesthetic&image_size=square'], t_user: { username: '后端专家' }, comment_num: 28, like_num: 198 },
  { id: 5, title: 'CSS Grid 布局完全指南', text: '全面介绍 CSS Grid 布局，从基础概念到高级技巧，助你掌握现代网页布局...', images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=CSS%20Grid%20layout%20design%2C%20web%20page%20grid%20system%2C%20colorful%20blocks&image_size=square'], t_user: { username: '设计师' }, comment_num: 15, like_num: 167 },
  { id: 6, title: 'TypeScript 类型系统详解', text: '深入理解 TypeScript 的类型系统，包括类型推断、泛型、类型守卫等高级特性...', images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=TypeScript%20logo%20and%20code%2C%20static%20typing%20concept%2C%20blue%20tech%20theme&image_size=square'], t_user: { username: '类型大师' }, comment_num: 42, like_num: 312 },
  { id: 7, title: 'Webpack 5 配置优化', text: '学习如何优化 Webpack 5 配置，提升构建速度，减少打包体积...', images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Webpack%20module%20bundler%20concept%2C%20modules%20connected%2C%20build%20process&image_size=square'], t_user: { username: '构建专家' }, comment_num: 23, like_num: 178 },
  { id: 8, title: '前端性能优化实战', text: '从实际项目出发，分享前端性能优化的实用技巧和工具使用...', images: ['https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Performance%20optimization%20speedometer%2C%20fast%20loading%20concept%2C%20web%20speed&image_size=square'], t_user: { username: '性能控' }, comment_num: 31, like_num: 245 }
]

app.get('/search', (req, res) => {
  console.log('收到搜索请求:', req.query)
  
  const keyword = (req.query.keyword || '').toLowerCase().trim()
  const page = parseInt(req.query.page) || 1
  const limit = parseInt(req.query.limit) || 10
  
  if (!keyword) {
    return res.json({
      success: false,
      code: 400,
      msg: '搜索关键词不能为空'
    })
  }
  
  let results = sampleArticles.filter(article => 
    article.title.toLowerCase().includes(keyword) ||
    article.text.toLowerCase().includes(keyword) ||
    article.t_user.username.toLowerCase().includes(keyword)
  )
  
  const total = results.length
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit
  const paginatedResults = results.slice(startIndex, endIndex)
  
  res.json({
    success: true,
    code: 0,
    data: {
      rows: paginatedResults,
      total: total,
      page: page,
      limit: limit,
      hasMore: endIndex < total
    }
  })
})

const allHotTopics = [
  { name: '人文社科', src: '' },
  { name: '@IT·互联网', src: '' },
  { name: '读书', src: '' },
  { name: '手绘', src: '' },
  { name: '旅行·在路上', src: '' },
  { name: '故事', src: '' },
  { name: '历史', src: '' },
  { name: '心理学', src: '' },
  { name: '哲学', src: '' },
  { name: '艺术', src: '' },
  { name: '音乐', src: '' },
  { name: '电影', src: '' },
  { name: '美食', src: '' },
  { name: '健身', src: '' },
  { name: '摄影', src: '' },
  { name: '时尚', src: '' },
  { name: '财经', src: '' },
  { name: '职场', src: '' },
  { name: '教育', src: '' },
  { name: '健康', src: '' }
]

app.get('/hot-topics', (req, res) => {
  const page = parseInt(req.query.page) || 1
  const limit = parseInt(req.query.limit) || 10
  
  const total = allHotTopics.length
  const startIndex = (page - 1) * limit
  const endIndex = startIndex + limit
  const paginatedTopics = allHotTopics.slice(startIndex, endIndex)
  
  res.json({
    success: true,
    code: 0,
    data: {
      rows: paginatedTopics,
      total: total,
      page: page,
      limit: limit,
      hasMore: endIndex < total
    }
  })
})

app.listen(PORT, () => {
  console.log(`后端服务已启动: http://localhost:${PORT}`)
  console.log('可用测试账号:')
  console.log('  账号: admin, 密码: 123456')
  console.log('  账号: test, 密码: 123456')
  console.log('  账号: user, 密码: 123456')
})
