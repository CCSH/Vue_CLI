import axios from 'axios'
import { Message } from 'element-ui'
import { getToken, removeToken } from './cookie'

const DEFAULT_TIMEOUT = Number(process.env.VUE_APP_REQUEST_TIMEOUT) || 15000

const service = axios.create({
	baseURL: process.env.VUE_APP_BASE_API || '',
	timeout: DEFAULT_TIMEOUT,
})

const STATUS_MESSAGE = {
	400: '请求参数错误',
	401: '登录状态已失效，请重新登录',
	403: '没有访问权限',
	404: '请求的资源不存在',
	405: '请求方法不被允许',
	408: '请求超时',
	500: '服务器内部错误',
	501: '服务未实现',
	502: '网关错误',
	503: '服务不可用',
	504: '网关超时',
}

let isRedirecting = false

/**
 * 凭证是否有效完全由服务端判断，这里只在收到 401 时做兜底：
 * 清除本地凭证并跳转登录，多个并发请求只处理一次。
 */
function handleUnauthorized() {
	removeToken()
	if (isRedirecting) return
	isRedirecting = true

	const current = window.location.hash.replace(/^#/, '')
	if (current.indexOf('/login') === 0) {
		isRedirecting = false
		return
	}

	Message.warning(STATUS_MESSAGE[401])
	const redirect = encodeURIComponent(current || '/home')
	window.location.hash = `#/login?redirect=${redirect}`
	// 交由路由跳转，不整页刷新，保留 SPA 状态
	setTimeout(() => {
		isRedirecting = false
	}, 1000)
}

service.interceptors.request.use(
	config => {
		const token = getToken()
		if (token) config.headers.Authorization = `Bearer ${token}`
		// FormData 的 Content-Type 由浏览器自动生成 boundary，不能覆盖
		if (config.data instanceof FormData) {
			delete config.headers['Content-Type']
		} else if (!config.headers['Content-Type']) {
			config.headers['Content-Type'] = 'application/json;charset=utf-8'
		}
		return config
	},
	error => Promise.reject(error),
)

service.interceptors.response.use(
	response => {
		const { data, config } = response
		// 下载类请求直接返回原始响应
		if (config.responseType === 'blob' || config.responseType === 'arraybuffer') return response

		// 兼容两种约定：{ code, data, message } 或直接返回业务数据
		if (data && typeof data === 'object' && 'code' in data) {
			const code = Number(data.code)
			if (code === 200 || code === 0) {
				return 'data' in data ? data.data : data
			}
			if (code === 401) {
				handleUnauthorized()
				return Promise.reject(new Error(data.message || STATUS_MESSAGE[401]))
			}
			const message = data.message || data.msg || '请求失败'
			if (!config.silent) Message.error(message)
			return Promise.reject(new Error(message))
		}
		return data
	},
	error => {
		// 主动取消的请求不提示
		if (axios.isCancel(error)) return Promise.reject(error)

		let message = '连接服务器失败'
		if (error.response) {
			const { status } = error.response
			message = STATUS_MESSAGE[status] || `请求失败（${status}）`
			if (status === 401) handleUnauthorized()
		} else if (error.code === 'ECONNABORTED' || /timeout/i.test(error.message || '')) {
			message = '请求超时，请稍后重试'
		}

		const silent = error.config && error.config.silent
		if (!silent) Message.error(message)
		error.message = message
		return Promise.reject(error)
	},
)

export default service
