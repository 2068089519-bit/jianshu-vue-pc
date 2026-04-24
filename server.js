'use strict'
const express = require('express')
const webpack = require('webpack')
const webpackDevMiddleware = require('webpack-dev-middleware')
const webpackHotMiddleware = require('webpack-hot-middleware')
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
})
