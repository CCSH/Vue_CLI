<template>
	<div class="home">
		<el-card shadow="never">
			<h2 class="home__title">你好，{{ nickname }} 👋</h2>
			<p class="home__desc">
				这是一个 Vue2 + Element UI 的基础框架，已内置请求封装、路由鉴权、状态管理与本地 Mock，
				可以直接在此之上开发业务页面。
			</p>
		</el-card>

		<el-row :gutter="16" class="home__list">
			<el-col :xs="24" :sm="12" :md="8">
				<el-card shadow="hover" class="feature">
					<h3>请求封装</h3>
					<p>统一拦截器、错误提示、401 处理，见 <code>src/utils/request.js</code>。</p>
				</el-card>
			</el-col>
			<el-col :xs="24" :sm="12" :md="8">
				<el-card shadow="hover" class="feature">
					<h3>路由鉴权</h3>
					<p>登录态校验与页面标题自动维护，见 <code>src/router/permission.js</code>。</p>
				</el-card>
			</el-col>
			<el-col :xs="24" :sm="12" :md="8">
				<el-card shadow="hover" class="feature">
					<h3>接口 Mock</h3>
					<p>开启 <code>VUE_APP_USE_MOCK</code> 即可脱离后端开发。</p>
				</el-card>
			</el-col>
		</el-row>

		<el-card shadow="never">
			<div slot="header">数据列表示例</div>
			<el-table v-loading="loading" :data="list" border stripe>
				<el-table-column prop="id" label="ID" width="70" />
				<el-table-column prop="name" label="姓名" min-width="100" />
				<el-table-column prop="amount" label="金额（元）" min-width="110" align="right">
					<template slot-scope="{ row }">{{ row.amount | currency }}</template>
				</el-table-column>
				<el-table-column prop="time" label="创建时间" min-width="170" />
			</el-table>
		</el-card>
	</div>
</template>

<script>
import { listApi } from '@/api'

export default {
	name: 'Home',
	data() {
		return {
			loading: false,
			list: [],
		}
	},
	computed: {
		nickname() {
			return this.$store.getters['user/nickname']
		},
	},
	created() {
		this.loadList()
	},
	methods: {
		async loadList() {
			this.loading = true
			try {
				const res = await listApi.requestList()
				this.list = (res && res.list) || []
			} catch (e) {
				this.list = []
			} finally {
				this.loading = false
			}
		},
	},
}
</script>

<style lang="less" scoped>
.home {
	&__title {
		margin: 0 0 8px;
		font-size: 20px;
		color: #303133;
	}

	&__desc {
		margin: 0;
		color: #606266;
		font-size: 13px;
		line-height: 1.7;
	}

	&__list {
		margin: 16px 0;
	}
}

.feature {
	margin-bottom: 16px;

	h3 {
		margin: 0 0 8px;
		font-size: 15px;
		color: #303133;
	}

	p {
		margin: 0;
		color: #909399;
		font-size: 13px;
		line-height: 1.6;
	}
}
</style>
