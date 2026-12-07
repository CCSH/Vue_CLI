const state = {
	/** 侧边栏是否折叠 */
	sidebarCollapsed: false,
	/** 全局 loading 计数，供多请求共用 */
	loadingCount: 0,
}

const mutations = {
	TOGGLE_SIDEBAR(state) {
		state.sidebarCollapsed = !state.sidebarCollapsed
	},
	SET_SIDEBAR(state, collapsed) {
		state.sidebarCollapsed = Boolean(collapsed)
	},
	START_LOADING(state) {
		state.loadingCount += 1
	},
	STOP_LOADING(state) {
		state.loadingCount = Math.max(0, state.loadingCount - 1)
	},
}

const getters = {
	loading: state => state.loadingCount > 0,
}

export default {
	namespaced: true,
	state,
	mutations,
	getters,
}
