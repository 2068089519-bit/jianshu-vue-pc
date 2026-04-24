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

app.listen(PORT, () => {
  console.log(`后端服务已启动: http://localhost:${PORT}`)
  console.log('可用测试账号:')
  console.log('  账号: admin, 密码: 123456')
  console.log('  账号: test, 密码: 123456')
  console.log('  账号: user, 密码: 123456')
})
