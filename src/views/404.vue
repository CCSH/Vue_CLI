<template>
	<div class="not-found">
		<h1>404</h1>
		<p>抱歉，你访问的页面不存在</p>
		<el-button type="primary" @click="$router.replace('/home')">返回首页</el-button>
	</div>
</template>

<script>
export default {
	name: 'NotFound',
}
</script>

<style lang="less" scoped>
.not-found {
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	height: 100vh;
	background: #f5f7fa;
	color: #606266;

	h1 {
		margin: 0;
		font-size: 96px;
		color: #409eff;
	}

	p {
		margin: 8px 0 24px;
	}
}
</style>
