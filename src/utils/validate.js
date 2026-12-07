/**
 * 常用校验规则与输入过滤工具。
 * FORM_RULES 可直接用于 el-form 的 :rules。
 */
export const PATTERNS = {
	account: /^\w+$/,
	chineseAlphaNum: /^[\u4e00-\u9fa5a-zA-Z0-9]+$/,
	amount: /^(0|[1-9]\d*)(\.\d{1,2})?$/,
	chineseOrAlpha: /^[\u4e00-\u9fa5a-zA-Z]+$/,
	chinese: /^[\u4e00-\u9fa5]+$/,
	noChinese: /^[^\u4e00-\u9fa5]*$/,
	digits: /^\d+$/,
	integer: /^-?[1-9]\d*$/,
	number: /^-?\d+(\.\d+)?$/,
	positiveInteger: /^[1-9]\d*$/,
	phone: /^1[3-9]\d{9}$/,
	telephone: /^((0\d{2,3}-\d{7,8})|(1[3-9]\d{9}))$/,
	idCard: /(^\d{15}$)|(^\d{18}$)|(^\d{17}(\d|X|x)$)/,
	email: /^([a-zA-Z0-9]+[-_.]?)+@[a-zA-Z0-9]+\.[a-z]+$/,
	password: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d!@#$%^&*]{8,20}$/,
}

const messages = {
	account: '请输入字母/数字/下划线',
	chineseAlphaNum: '请输入中英文/数字/下划线',
	amount: '请输入正确金额（最多两位小数）',
	chineseOrAlpha: '请输入中文/英文',
	chinese: '请输入中文',
	noChinese: '不能输入中文',
	digits: '请输入数字',
	integer: '请输入整数',
	number: '请输入数字（可正负）',
	positiveInteger: '请输入正整数',
	phone: '请输入正确的手机号',
	telephone: '请输入正确的号码',
	idCard: '请输入正确的身份证号',
	email: '请输入正确的邮箱',
	password: '8-20 位，需包含大小写字母和数字',
}

/**
 * 生成 el-form 单项校验规则
 * @param {keyof PATTERNS} type 规则类型
 * @param {object} [extra] 额外规则配置，如 { required: true, message: '必填' }
 */
export function formRule(type, extra = {}) {
	const pattern = PATTERNS[type]
	if (!pattern) return { ...extra }
	return {
		pattern,
		message: messages[type] || '格式不正确',
		trigger: 'blur',
		...extra,
	}
}

/**
 * 输入过滤：在 @input 中返回过滤后的值
 * @param {string} value 原始输入
 * @param {'noSpecial'|'alphaNum'|'digits'|'amount'|'noChinese'|'noSpace'|'capitalize'} type
 */
export function filterInput(value, type = 'noSpecial') {
	const str = String(value == null ? '' : value)
	switch (type) {
		case 'noSpecial':
			return str.replace(/[^0-9A-Za-z，。；‘’“”：\u4e00-\u9fa5]/g, '')
		case 'alphaNum':
			return str.replace(/[^\w]/g, '')
		case 'digits':
			return str.replace(/[^\d]/g, '')
		case 'amount': {
			const matched = str.replace(/[^\d.]/g, '').match(/^\d*(\.?\d{0,2})/)
			const result = matched ? matched[0] : ''
			return result.replace(/^0+(\d)/, '$1')
		}
		case 'noChinese':
			return str.replace(/[\u4E00-\u9FA5]/g, '')
		case 'noSpace':
			return str.replace(/\s+/g, '')
		case 'capitalize':
			return str.charAt(0).toUpperCase() + str.slice(1)
		default:
			return str
	}
}

/** 判断是否为合法手机号 */
export const isPhone = value => PATTERNS.phone.test(value)

/** 判断是否为合法邮箱 */
export const isEmail = value => PATTERNS.email.test(value)
