<template>
	<el-container class="layout">
		<el-aside :width="isCollapsed ? '64px' : '210px'" class="layout__aside">
			<div class="logo">
				<img :src="logo" alt="logo" class="logo__img" />
				<span v-show="!isCollapsed" class="logo__text">{{ title }}</span>
			</div>
			<el-menu
				:default-active="$route.path"
				:collapse="isCollapsed"
				:collapse-transition="false"
				background-color="#1f2d3d"
				text-color="#bfcbd9"
				active-text-color="#409eff"
				router
			>
				<el-menu-item v-for="item in menus" :key="item.path" :index="item.path">
					<i :class="item.icon"></i>
					<span slot="title">{{ item.title }}</span>
				</el-menu-item>
			</el-menu>
		</el-aside>

		<el-container>
			<el-header class="layout__header">
				<div class="layout__header-left">
					<i
						:class="isCollapsed ? 'el-icon-s-unfold' : 'el-icon-s-fold'"
						class="collapse-btn"
						@click="toggleSidebar"
					></i>
					<el-breadcrumb separator="/">
						<el-breadcrumb-item :to="{ path: '/home' }">首页</el-breadcrumb-item>
						<el-breadcrumb-item v-if="$route.path !== '/home'">
							{{ $route.meta.title }}
						</el-breadcrumb-item>
					</el-breadcrumb>
				</div>
				<el-dropdown trigger="click" @command="handleCommand">
					<span class="user-info">
						<el-avatar :size="28" icon="el-icon-user-solid"></el-avatar>
						<span class="user-info__name">{{ nickname }}</span>
						<i class="el-icon-arrow-down"></i>
					</span>
					<el-dropdown-menu slot="dropdown">
						<el-dropdown-item command="home">返回首页</el-dropdown-item>
						<el-dropdown-item command="logout" divided>退出登录</el-dropdown-item>
					</el-dropdown-menu>
				</el-dropdown>
			</el-header>

			<el-main class="layout__main">
				<transition name="fade" mode="out-in">
					<router-view />
				</transition>
			</el-main>
		</el-container>
	</el-container>
</template>

<script>
import logo from '@/assets/logo.png'

export default {
	name: 'Layout',
	data() {
		return {
			logo,
			title: process.env.VUE_APP_TITLE || 'CCSH',
			menus: [],
		}
	},
	computed: {
		isCollapsed() {
			return this.$store.state.app.sidebarCollapsed
		},
		nickname() {
			return this.$store.getters['user/nickname']
		},
	},
	created() {
		this.menus = this.buildMenus()
	},
	methods: {
		buildMenus() {
			const layoutRoute = this.$router.options.routes.find(
				route => Array.isArray(route.children) && route.children.length,
			)
			if (!layoutRoute) return []
			return layoutRoute.children
				.filter(item => !item.meta || !item.meta.hidden)
				.map(item => ({
					path: `/${item.path}`,
					title: (item.meta && item.meta.title) || item.name,
					icon: (item.meta && item.meta.icon) || 'el-icon-menu',
				}))
		},
		toggleSidebar() {
			this.$store.commit('app/TOGGLE_SIDEBAR')
		},
		async handleCommand(command) {
			if (command === 'home') {
				this.$router.push('/home')
				return
			}
			if (command === 'logout') {
				try {
					await this.$confirm('确定要退出登录吗？', '提示', { type: 'warning' })
				} catch (e) {
					return
				}
				await this.$store.dispatch('user/logout')
				this.$router.push('/login')
			}
		},
	},
}
</script>

<style lang="less" scoped>
.layout {
	height: 100vh;

	&__aside {
		background-color: #1f2d3d;
		transition: width 0.2s;
		overflow-x: hidden;
	}

	&__header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		background: #fff;
		border-bottom: 1px solid #ebeef5;
	}

	&__header-left {
		display: flex;
		align-items: center;
		gap: 16px;
	}

	&__main {
		background: #f5f7fa;
		padding: 16px;
		overflow: auto;
	}
}

.logo {
	display: flex;
	align-items: center;
	gap: 10px;
	height: 60px;
	padding: 0 16px;
	overflow: hidden;
	white-space: nowrap;

	&__img {
		width: 28px;
		height: 28px;
	}

	&__text {
		color: #fff;
		font-size: 16px;
		font-weight: 600;
	}
}

.collapse-btn {
	font-size: 20px;
	cursor: pointer;
	color: #606266;

	&:hover {
		color: #409eff;
	}
}

.user-info {
	display: flex;
	align-items: center;
	gap: 8px;
	cursor: pointer;
	color: #303133;

	&__name {
		max-width: 120px;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
}

.fade-enter-active,
.fade-leave-active {
	transition: opacity 0.15s;
}

.fade-enter,
.fade-leave-to {
	opacity: 0;
}
</style>
