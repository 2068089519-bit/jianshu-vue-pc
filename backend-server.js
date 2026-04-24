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

const sampleBooks = [
  {
    id: 1,
    title: '活着',
    author: '余华',
    rating: '9.4',
    views: '12.8万',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20literary%20novel%20book%20cover%20design%2C%20minimalist%20style%2C%20warm%20colors%2C%20Huozhe%20To%20Live%20by%20Yu%20Hua&image_size=portrait_4_3',
    description: '《活着》是作家余华的代表作之一，讲述了农村人福贵悲惨的人生遭遇。'
  },
  {
    id: 2,
    title: '百年孤独',
    author: '加西亚·马尔克斯',
    rating: '9.3',
    views: '10.5万',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=magic%20realism%20literature%20book%20cover%2C%20One%20Hundred%20Years%20of%20Solitude%20style%2C%20butterflies%20and%20flowers%2C%20romantic%20aesthetic&image_size=portrait_4_3',
    description: '《百年孤独》是魔幻现实主义文学的代表作，描写了布恩迪亚家族七代人的传奇故事。'
  },
  {
    id: 3,
    title: '三体',
    author: '刘慈欣',
    rating: '9.3',
    views: '18.2万',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20science%20fiction%20book%20cover%2C%20The%20Three%20Body%20Problem%20style%2C%20deep%20space%20universe%2C%20stars%20and%20planets%2C%20dark%20mysterious%20atmosphere&image_size=portrait_4_3',
    description: '《三体》是刘慈欣创作的系列长篇科幻小说，讲述了地球人类文明和三体文明的信息交流。'
  },
  {
    id: 4,
    title: '平凡的世界',
    author: '路遥',
    rating: '9.0',
    views: '8.7万',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20rural%20literature%20book%20cover%2C%20Ordinary%20World%20by%20Lu%20Yao%2C%20Loess%20Plateau%20scenery%2C%20warm%20earth%20tones%2C%20nostalgic%20style&image_size=portrait_4_3',
    description: '《平凡的世界》以中国70年代中期到80年代中期十年间为背景，展示了普通人在大时代历史进程中所走过的艰难曲折的道路。'
  },
  {
    id: 5,
    title: '围城',
    author: '钱钟书',
    rating: '9.1',
    views: '9.3万',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20modern%20literature%20book%20cover%2C%20Fortress%20Besieged%20by%20Qian%20Zhongshu%2C%20intellectual%20satire%20theme%2C%20elegant%20minimalist%20design%2C%20vintage%20style&image_size=portrait_4_3',
    description: '《围城》是钱钟书所著的长篇小说，是中国现代文学史上一部风格独特的讽刺小说。'
  },
  {
    id: 6,
    title: '解忧杂货店',
    author: '东野圭吾',
    rating: '8.6',
    views: '15.1万',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Japanese%20novel%20book%20cover%2C%20Miracles%20of%20the%20Namiya%20General%20Store%20style%2C%20cozy%20grocery%20store%20at%20night%2C%20warm%20lighting%2C%20heartwarming%20vibe&image_size=portrait_4_3',
    description: '《解忧杂货店》是日本作家东野圭吾写作的长篇小说，讲述了在僻静街道旁的一家杂货店，只要写下烦恼投进店前门卷帘门的投信口，第二天就会在店后的牛奶箱里得到回答。'
  },
  {
    id: 7,
    title: '红楼梦',
    author: '曹雪芹',
    rating: '9.6',
    views: '25.3万',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20classic%20novel%20Dream%20of%20the%20Red%20Chamber%20book%20cover%2C%20traditional%20Chinese%20art%20style%2C%20elegant%20peach%20blossom%20design&image_size=portrait_4_3',
    description: '《红楼梦》是中国古典四大名著之首，以贾宝玉、林黛玉、薛宝钗的爱情婚姻悲剧为主线，展现了封建社会的全景图。'
  },
  {
    id: 8,
    title: '白夜行',
    author: '东野圭吾',
    rating: '9.2',
    views: '20.8万',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Japanese%20mystery%20novel%20Journey%20Under%20the%20Midnight%20Sun%20book%20cover%2C%20dark%20mysterious%20atmosphere%2C%20moonlight%20shadow%20design&image_size=portrait_4_3',
    description: '《白夜行》是日本作家东野圭吾创作的长篇小说，故事围绕着一对有着不同寻常情愫的小学生展开。'
  },
  {
    id: 9,
    title: '嫌疑人X的献身',
    author: '东野圭吾',
    rating: '9.0',
    views: '18.5万',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Japanese%20mystery%20novel%20The%20Devotion%20of%20Suspect%20X%20book%20cover%2C%20mathematical%20equation%20theme%2C%20dramatic%20mystery%20aesthetic&image_size=portrait_4_3',
    description: '《嫌疑人X的献身》是日本作家东野圭吾的长篇推理小说，讲述一个数学天才为了帮助一对母女隐藏杀害前夫的罪行，和警方展开了一连串的斗智。'
  },
  {
    id: 10,
    title: '挪威的森林',
    author: '村上春树',
    rating: '8.8',
    views: '16.2万',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Japanese%20literary%20novel%20Norwegian%20Wood%20book%20cover%2C%20romantic%20melancholic%20style%2C%20forest%20green%20tones%2C%20nostalgic%20aesthetic&image_size=portrait_4_3',
    description: '《挪威的森林》是日本作家村上春树的一部长篇爱情小说，讲述主角渡边纠缠在情绪不稳定且患有精神疾病的直子和开朗活泼的小林绿子之间的故事。'
  },
  {
    id: 11,
    title: '追风筝的人',
    author: '卡勒德·胡赛尼',
    rating: '8.9',
    views: '14.7万',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Kite%20Runner%20book%20cover%2C%20Afghanistan%20sky%20with%20flying%20kites%2C%20warm%20sunset%20colors%2C%20emotional%20dramatic%20style&image_size=portrait_4_3',
    description: '《追风筝的人》是美籍阿富汗作家卡勒德·胡赛尼的第一部长篇小说，以阿富汗的历史为背景，讲述了关于友谊、背叛、赎罪的故事。'
  },
  {
    id: 12,
    title: '小王子',
    author: '圣埃克苏佩里',
    rating: '9.0',
    views: '22.1万',
    cover: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=The%20Little%20Prince%20book%20cover%2C%20whimsical%20children%27s%20literature%20style%2C%20stars%20and%20planets%2C%20rose%20flower%2C%20soft%20pastel%20colors&image_size=portrait_4_3',
    description: '《小王子》是法国作家安托万·德·圣埃克苏佩里于1942年写成的著名儿童文学短篇小说，讲述了来自外星球的小王子与飞行员的故事。'
  }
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
  
  let articleResults = sampleArticles.filter(article => 
    article.title.toLowerCase().includes(keyword) ||
    article.text.toLowerCase().includes(keyword) ||
    article.t_user.username.toLowerCase().includes(keyword)
  )
  
  let bookResults = sampleBooks.filter(book => 
    book.title.toLowerCase().includes(keyword) ||
    book.author.toLowerCase().includes(keyword) ||
    book.description.toLowerCase().includes(keyword)
  )
  
  const articleTotal = articleResults.length
  const bookTotal = bookResults.length
  
  const articleStartIndex = (page - 1) * limit
  const articleEndIndex = articleStartIndex + limit
  const paginatedArticles = articleResults.slice(articleStartIndex, articleEndIndex)
  
  const bookStartIndex = (page - 1) * limit
  const bookEndIndex = bookStartIndex + limit
  const paginatedBooks = bookResults.slice(bookStartIndex, bookEndIndex)
  
  res.json({
    success: true,
    code: 0,
    data: {
      articles: {
        rows: paginatedArticles,
        total: articleTotal,
        hasMore: articleEndIndex < articleTotal
      },
      books: {
        rows: paginatedBooks,
        total: bookTotal,
        hasMore: bookEndIndex < bookTotal
      }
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
