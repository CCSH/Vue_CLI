import Vue from 'vue'
import { filterInput, formRule, PATTERNS } from './validate'

/** 根据 value 从选项中取 label */
export function displayName(value, options = []) {
	const item = (options || []).find(option => option.value == value)
	return item ? item.label : value
}

/** 格式化时间，支持 Date / 时间戳 / 字符串 */
export function formatDate(value, fmt = 'YYYY-MM-DD HH:mm:ss') {
	if (value === null || value === undefined || value === '') return '-'
	const date = value instanceof Date ? value : new Date(value)
	if (Number.isNaN(date.getTime())) return '-'

	const pad = n => String(n).padStart(2, '0')
	const map = {
		YYYY: date.getFullYear(),
		MM: pad(date.getMonth() + 1),
		DD: pad(date.getDate()),
		HH: pad(date.getHours()),
		mm: pad(date.getMinutes()),
		ss: pad(date.getSeconds()),
	}
	return Object.keys(map).reduce((acc, key) => acc.replace(key, map[key]), fmt)
}

/** 金额格式化：保留两位小数并加千分位 */
export function formatCurrency(value, prefix = '') {
	const num = Number(value)
	if (!Number.isFinite(num)) return '-'
	return `${prefix}${num.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`
}

/** 防抖：只在乎结果 */
export function debounce(fn, delay = 300) {
	let timer = null
	return function (...args) {
		clearTimeout(timer)
		timer = setTimeout(() => fn.apply(this, args), delay)
	}
}

/** 节流：需要过程 */ 
export function throttle(fn, interval = 300) {
	let last = 0
	return function (...args) {
		const now = Date.now()
		if (now - last >= interval) {
			last = now
			fn.apply(this, args)
		}
	}
}

/** 浏览器下载 Blob */
export function downloadBlob(blob, filename = 'download') {
	const url = window.URL.createObjectURL(blob)
	const link = document.createElement('a')
	link.href = url
	link.download = filename
	document.body.appendChild(link)
	link.click()
	document.body.removeChild(link)
	window.URL.revokeObjectURL(url)
}

const utils = {
	displayName,
	formatDate,
	formatCurrency,
	debounce,
	throttle,
	filterInput,
	formRule,
	downloadBlob,
	PATTERNS,
}

/**
 * 全局工具插件：
 * - this.$utils.xxx 使用工具方法
 * - 注册常用 filter（如 {{ amount | currency }}）
 */
export default {
	install(VueInstance) {
		VueInstance.prototype.$utils = utils
		VueInstance.filter('displayName', displayName)
		VueInstance.filter('formatDate', formatDate)
		VueInstance.filter('currency', formatCurrency)
	},
}

// 便于非组件环境（如单独引入 utils 工具函数）直接使用
Vue.prototype.$utils = Vue.prototype.$utils || utils
