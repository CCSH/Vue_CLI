import http from '@/utils/http.js'

/** 业务接口模块，按领域拆分后统一在此汇总导出 */
export const userApi = {
	login(data) {
		return http.post('/login', data)
	},
	logout() {
		return http.post('/logout')
	},
	getUserInfo() {
		return http.get('/user/info')
	},
}

export const listApi = {
	requestList(params) {
		return http.get('/list.json', params)
	},
}

export default {
	...userApi,
	...listApi,
}
