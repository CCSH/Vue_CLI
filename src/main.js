import Vue from 'vue'
import App from './App.vue'
import ElementUI from 'element-ui'
import 'element-ui/lib/theme-chalk/index.css'
import '@/assets/css/global.css'
import '@/assets/css/common.css'
import router from './router'
import store from './store'
import utils from './utils/tool'
import './router/permission'

Vue.use(ElementUI, { size: 'medium' })
Vue.use(utils)

Vue.config.productionTip = false

/**
 * 先完成 Mock 初始化再挂载应用，避免首屏请求绕过 mock 打到真实接口。
 * 关闭 mock 时构建阶段会替换为空实现，不会打包 mockjs。
 */
async function bootstrap() {
	if (String(process.env.VUE_APP_USE_MOCK) === 'true') {
		const { setupMockApi } = await import('@/api/mock')
		setupMockApi()
	}

	new Vue({
		router,
		store,
		render: h => h(App),
	}).$mount('#app')
}

bootstrap()
