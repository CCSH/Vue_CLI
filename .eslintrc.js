module.exports = {
	root: true,
	env: {
		node: true,
		browser: true,
		es2021: true,
	},
	extends: ['plugin:vue/recommended', 'eslint:recommended'],
	parserOptions: {
		parser: '@babel/eslint-parser',
		requireConfigFile: false,
		ecmaVersion: 2021,
		sourceType: 'module',
	},
	rules: {
		'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
		'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
		'vue/multi-word-component-names': 'off',
		// 模板换行与缩进仅做提示，避免与现有 Tab 风格冲突
		'vue/html-indent': ['warn', 'tab'],
		'vue/max-attributes-per-line': 'off',
		'vue/singleline-html-element-content-newline': 'off',
		'vue/html-closing-bracket-newline': 'off',
		'vue/html-self-closing': 'off',
	},
}
