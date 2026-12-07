const path = require('path')
const webpack = require('webpack')
const { defineConfig } = require('@vue/cli-service')

const resolve = dir => path.join(__dirname, dir)

const baseApi = (process.env.VUE_APP_BASE_API || '').trim()
const baseUrl = (process.env.VUE_APP_BASE_URL || '').trim()
const useMock = String(process.env.VUE_APP_USE_MOCK) === 'true'
const isProduction = process.env.NODE_ENV === 'production'

module.exports = defineConfig({
	publicPath: process.env.VUE_APP_PUBLIC_PATH,
	outputDir: 'dist',
	filenameHashing: true,
	productionSourceMap: false,
	transpileDependencies: true,
	lintOnSave: false,
	devServer: {
		port: 8080,
		open: true,
		client: { overlay: { warnings: false, errors: true } },
		// 配置了接口前缀与目标地址时才启用代理
		proxy:
			baseApi && baseUrl
				? {
						[baseApi]: {
							target: baseUrl,
							changeOrigin: true,
							pathRewrite: { [`^${baseApi}`]: '' },
						},
				  }
				: {},
	},
	chainWebpack(config) {
		config.resolve.alias.set('@', resolve('src'))

		// 未启用 mock 时直接从依赖图中剔除 mock 模块，mockjs 不会进入产物
		if (!useMock) {
			config.plugin('ignore-mock').use(webpack.IgnorePlugin, [
				{
					resourceRegExp: /^@\/api\/mock(\.js)?$/,
				},
			])
		}

		if (isProduction) {
			// element-ui 整包引入体积较大，放宽默认告警阈值
			config.performance
				.hints('warning')
				.maxEntrypointSize(1024 * 1024)
				.maxAssetSize(1024 * 1024)
		}
	},
})
