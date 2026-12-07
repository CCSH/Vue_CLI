<template>
	<div class="login">
		<div class="login__card">
			<h2 class="login__title">{{ title }}</h2>
			<p class="login__subtitle">欢迎回来，请登录你的账号</p>
			<el-form
				ref="form"
				:model="form"
				:rules="rules"
				label-position="top"
				@submit.native.prevent="submit"
			>
				<el-form-item label="账号" prop="username">
					<el-input
						v-model.trim="form.username"
						prefix-icon="el-icon-user"
						placeholder="请输入账号"
						clearable
					/>
				</el-form-item>
				<el-form-item label="密码" prop="password">
					<el-input
						v-model.trim="form.password"
						type="password"
						prefix-icon="el-icon-lock"
						placeholder="请输入密码"
						show-password
						@keyup.enter.native="submit"
					/>
				</el-form-item>
				<el-button type="primary" class="login__submit" :loading="loading" native-type="submit">
					登 录
				</el-button>
			</el-form>
			<p v-if="isMock" class="login__tip">演示账号：admin / 123456</p>
		</div>
	</div>
</template>

<script>
export default {
	name: 'Login',
	data() {
		return {
			title: process.env.VUE_APP_TITLE || 'CCSH',
			loading: false,
			form: { username: 'admin', password: '123456' },
			rules: {
				username: [{ required: true, message: '请输入账号', trigger: 'blur' }],
				password: [{ required: true, message: '请输入密码', trigger: 'blur' }],
			},
		}
	},
	computed: {
		isMock() {
			return String(process.env.VUE_APP_USE_MOCK) === 'true'
		},
	},
	methods: {
		submit() {
			this.$refs.form.validate(async valid => {
				if (!valid) return
				this.loading = true
				try {
					await this.$store.dispatch('user/login', this.form)
					const redirect = this.$route.query.redirect
					this.$router.replace(redirect || '/home')
					this.$message.success('登录成功')
				} catch (e) {
					// 错误提示已在请求拦截器中统一处理
				} finally {
					this.loading = false
				}
			})
		},
	},
}
</script>

<style lang="less" scoped>
.login {
	display: flex;
	align-items: center;
	justify-content: center;
	height: 100vh;
	background: linear-gradient(135deg, #1f2d3d 0%, #409eff 100%);

	&__card {
		width: 380px;
		padding: 36px 32px;
		background: #fff;
		border-radius: 12px;
		box-shadow: 0 12px 40px rgba(0, 0, 0, 0.18);
	}

	&__title {
		margin: 0;
		font-size: 24px;
		color: #303133;
		text-align: center;
	}

	&__subtitle {
		margin: 8px 0 24px;
		color: #909399;
		font-size: 13px;
		text-align: center;
	}

	&__submit {
		width: 100%;
	}

	&__tip {
		margin: 16px 0 0;
		font-size: 12px;
		color: #909399;
		text-align: center;
	}
}
</style>
