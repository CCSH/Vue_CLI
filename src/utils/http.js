import request from './request'

/**
 * 统一请求方法。
 * params 支持两种形式：
 *   1. 直接传参数对象
 *   2. 传完整 axios config（或至少包含 params/data/silent/responseType 等字段），便于透传配置
 */
function create(method) {
	return (url, params = {}, extraConfig = {}) => {
		const config = { method, url, ...extraConfig }
		if (method === 'get' || method === 'delete' || method === 'head') {
			config.params = params
		} else {
			config.data = params
		}
		return request(config)
	}
}

const http = {
	get: create('get'),
	delete: create('delete'),
	post: create('post'),
	put: create('put'),
	patch: create('patch'),

	/** 下载文件，返回 Blob */
	download(url, params = {}, extraConfig = {}) {
		return request({ method: 'get', url, params, responseType: 'blob', ...extraConfig }).then(
			response => response.data,
		)
	},

	/** 上传文件，自动使用 multipart/form-data */
	upload(url, formData, extraConfig = {}) {
		return request({
			method: 'post',
			url,
			data: formData,
			headers: { 'Content-Type': 'multipart/form-data' },
			...extraConfig,
		})
	},
}

export default http
