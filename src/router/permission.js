import router from './index'
import store from '@/store'
import { getToken } from '@/utils/cookie'

const APP_TITLE = process.env.VUE_APP_TITLE || 'CCSH'

router.beforeEach(async (to, from, next) => {
	document.title = to.meta && to.meta.title ? `${to.meta.title} - ${APP_TITLE}` : APP_TITLE

	const token = getToken()

	if (!token) {
		// 未登录：白名单页面直接放行，其余跳转登录并记住目标地址
		if (to.meta && to.meta.noAuth) return next()
		return next(`/login?redirect=${encodeURIComponent(to.fullPath)}`)
	}

	if (to.path === '/login') return next({ path: '/home' })

	// 刷新页面后恢复用户信息
	if (!Object.keys(store.state.user.userInfo).length) {
		try {
			await store.dispatch('user/fetchUserInfo')
		} catch (e) {
			await store.dispatch('user/logout')
			return next(`/login?redirect=${encodeURIComponent(to.fullPath)}`)
		}
	}

	next()
})

router.afterEach(() => {
	// 路由切换后统一复位全局 loading，避免异常中断后一直处于加载态
	store.commit('app/STOP_LOADING')
})
