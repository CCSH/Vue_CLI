/**
 * 本地 Mock 数据。
 * 仅在 VUE_APP_USE_MOCK 为 true 时启用，且不会打包进生产环境接口逻辑。
 */
import Mock from 'mockjs'

const baseApi = (process.env.VUE_APP_BASE_API || '').trim()
const enableMock = String(process.env.VUE_APP_USE_MOCK) === 'true'

const ok = data => ({ code: 200, data, message: 'success' })
const fail = (message, code = 400) => ({ code, message })

const users = {
	admin: { password: '123456', nickname: '超级管理员', roles: ['admin'] },
}

const handlers = {
	'/login': options => {
		let body = {}
		try {
			body = JSON.parse(options.body || '{}')
		} catch (e) {
			return fail('请求参数格式错误')
		}
		const user = users[body.username]
		if (!user || user.password !== body.password) {
			return fail('用户名或密码错误', 401)
		}
		return ok({
			token: `mock-token-${Date.now()}`,
			userInfo: { username: body.username, nickname: user.nickname, roles: user.roles },
		})
	},
	'/logout': () => ok(null),
	'/user/info': () => ok({ username: 'admin', nickname: '超级管理员', roles: ['admin'] }),
	'/list.json': () =>
		ok(
			Mock.mock({
				'list|8-15': [
					{
						'id|+1': 1,
						name: '@cname',
						'amount|1-1000.2': 1,
						status: '@pick(["待处理", "处理中", "已完成"])',
						time: '@datetime("yyyy-MM-dd HH:mm:ss")',
					},
				],
			}),
		),
}

function escapeRegExp(str) {
	return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function setupMockApi() {
	if (!enableMock || typeof window === 'undefined') return

	// 统一模拟接口延迟，避免响应过快导致 loading 闪烁
	Mock.setup({ timeout: '200-500' })

	Object.keys(handlers).forEach(path => {
		const prefix = baseApi ? escapeRegExp(baseApi) : ''
		const pattern = new RegExp(`^(https?:\\/\\/[^/]+)?${prefix}${escapeRegExp(path)}(?:\\?.*)?$`)
		// 同时拦截 GET / POST（mockjs 的 rtype 支持正则）
		Mock.mock(pattern, /^(get|post)$/i, options => {
			try {
				return handlers[path](options)
			} catch (error) {
				return fail(error.message || '模拟接口请求失败')
			}
		})
	})
}

export default setupMockApi
