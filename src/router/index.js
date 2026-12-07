import Vue from 'vue'
import VueRouter from 'vue-router'
import Layout from '@/layouts/Layout.vue'

Vue.use(VueRouter)

const routes = [
	{ path: '/', redirect: '/home' },
	{
		path: '/login',
		name: 'login',
		component: () => import('@/views/Login.vue'),
		meta: { title: '登录', noAuth: true },
	},
	{
		path: '/',
		component: Layout,
		children: [
			{
				path: 'home',
				name: 'home',
				component: () => import('@/views/Home.vue'),
				meta: { title: '首页', icon: 'el-icon-s-home' },
			},
		],
	},
	{
		path: '/404',
		name: 'notFound',
		component: () => import('@/views/404.vue'),
		meta: { title: '页面不存在', noAuth: true },
	},
	{ path: '*', redirect: '/404' },
]

const router = new VueRouter({
	mode: 'history',
	base: process.env.BASE_URL,
	routes,
	scrollBehavior: () => ({ x: 0, y: 0 }),
})

// 避免重复导航产生 NavigationDuplicated 报错
const originalPush = VueRouter.prototype.push
VueRouter.prototype.push = function push(location, onResolve, onReject) {
	if (onResolve || onReject) return originalPush.call(this, location, onResolve, onReject)
	return originalPush.call(this, location).catch(err => {
		if (err && err.name !== 'NavigationDuplicated') throw err
	})
}

export default router
