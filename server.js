'use strict'
const express = require('express')
const webpack = require('webpack')
const webpackDevMiddleware = require('webpack-dev-middleware')
const webpackHotMiddleware = require('webpack-hot-middleware')
const http = require('http')
const config = require('./config')
const devWebpackConfig = require('./build/webpack.dev.conf')

const app = express()
const compiler = webpack(devWebpackConfig)
const port = devWebpackConfig.devServer.port || 8080
const host = devWebpackConfig.devServer.host || 'localhost'

const devMiddleware = webpackDevMiddleware(compiler, {
  publicPath: devWebpackConfig.output.publicPath,
  stats: {
    colors: true,
    chunks: false
  }
})

const hotMiddleware = webpackHotMiddleware(compiler, {
  log: false,
  heartbeat: 2000
})

app.use('/api', (req, res) => {
  const targetPath = req.originalUrl.replace(/^\/api/, '')
  
  const options = {
    hostname: '127.0.0.1',
    port: 7002,
    path: targetPath,
    method: req.method,
    headers: {
      ...req.headers,
      host: '127.0.0.1:7002',
      connection: 'close'
    }
  }
  
  const proxyReq = http.request(options, (proxyRes) => {
    res.writeHead(proxyRes.statusCode, proxyRes.headers)
    proxyRes.pipe(res)
  })
  
  proxyReq.on('error', (err) => {
    console.error('Proxy error:', err)
    res.status(500).json({ success: false, msg: '代理请求失败，请确保后端服务已启动' })
  })
  
  req.pipe(proxyReq)
})
app.use(devMiddleware)
app.use(hotMiddleware)

const staticPath = config.dev.assetsPublicPath + config.dev.assetsSubDirectory
app.use(staticPath, express.static('./static'))

app.listen(port, host, (err) => {
  if (err) {
    console.log(err)
    return
  }
  console.log(`Your application is running here: http://${host}:${port}`)
  console.log(`API代理已配置: /api -> http://127.0.0.1:7002`)
})
