import { userApi } from '@/api'
import {
	getToken,
	setToken,
	removeToken,
	getCachedUser,
	setCachedUser,
	removeCachedUser,
} from '@/utils/cookie'

const state = {
	token: getToken(),
	userInfo: getCachedUser() || {},
}

const mutations = {
	SET_TOKEN(state, token) {
		state.token = token
	},
	SET_USER_INFO(state, info) {
		state.userInfo = info || {}
	},
	CLEAR_USER(state) {
		state.token = ''
		state.userInfo = {}
	},
}

const actions = {
	async login({ commit }, payload) {
		const { token, userInfo } = await userApi.login(payload)
		setToken(token)
		setCachedUser(userInfo)
		commit('SET_TOKEN', token)
		commit('SET_USER_INFO', userInfo)
		return userInfo
	},

	async fetchUserInfo({ commit }) {
		const info = await userApi.getUserInfo()
		setCachedUser(info)
		commit('SET_USER_INFO', info)
		return info
	},

	async logout({ commit }) {
		try {
			await userApi.logout()
		} catch (e) {
			// 退出接口失败不应阻塞本地清理
		}
		removeToken()
		removeCachedUser()
		commit('CLEAR_USER')
	},
}

const getters = {
	isLogin: state => Boolean(state.token),
	nickname: state => state.userInfo.nickname || state.userInfo.username || '未登录',
	roles: state => state.userInfo.roles || [],
}

export default {
	namespaced: true,
	state,
	mutations,
	actions,
	getters,
}
