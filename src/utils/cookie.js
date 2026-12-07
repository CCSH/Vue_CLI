/**
 * 轻量 Cookie 读写工具，避免为少量需求引入额外依赖。
 */
export function setCookie(name, value, options = {}) {
	if (typeof document === 'undefined') return
	const { expires, path = '/', domain, secure, sameSite } = options
	let cookie = `${encodeURIComponent(name)}=${encodeURIComponent(value)}`

	if (expires) {
		const date = expires instanceof Date ? expires : new Date(Date.now() + expires * 1000)
		cookie += `; expires=${date.toUTCString()}`
	}
	if (path) cookie += `; path=${path}`
	if (domain) cookie += `; domain=${domain}`
	if (secure) cookie += '; secure'
	if (sameSite) cookie += `; samesite=${sameSite}`

	document.cookie = cookie
}

export function getCookie(name) {
	if (typeof document === 'undefined') return ''
	const target = `${encodeURIComponent(name)}=`
	const found = document.cookie
		.split(';')
		.map(item => item.trim())
		.find(item => item.indexOf(target) === 0)

	if (!found) return ''
	return decodeURIComponent(found.slice(target.length))
}

export function removeCookie(name, options = {}) {
	setCookie(name, '', { ...options, expires: new Date(0) })
}

/** 清空当前域下所有 Cookie，返回被清理的数量 */
export function clearCookie() {
	if (typeof document === 'undefined') return 0
	const cookies = document.cookie ? document.cookie.split(';') : []
	cookies.forEach(item => {
		const name = item.split('=')[0].trim()
		if (name) setCookie(name, '', { expires: new Date(0), path: '/' })
	})
	return cookies.length
}

/* ------------------------------------------------------------------
 * 登录凭证读写
 * Cookie 仅作为持久化载体（保留 7 天，关闭浏览器后仍免登录）；
 * token 是否过期完全由服务端校验，前端不做任何有效期判断。
 * ------------------------------------------------------------------ */
const TOKEN_KEY = 'token'
const USER_KEY = 'userInfo'

const CREDENTIAL_OPTIONS = {
	expires: 7 * 24 * 60 * 60,
	sameSite: 'Lax',
}

export function getToken() {
	return getCookie(TOKEN_KEY)
}

export function setToken(token) {
	if (!token) return
	setCookie(TOKEN_KEY, token, CREDENTIAL_OPTIONS)
}

export function removeToken() {
	removeCookie(TOKEN_KEY)
}

/** 读取本地缓存的用户信息，解析失败时返回 null */
export function getCachedUser() {
	const raw = getCookie(USER_KEY)
	if (!raw) return null
	try {
		return JSON.parse(raw)
	} catch (e) {
		removeCookie(USER_KEY)
		return null
	}
}

export function setCachedUser(userInfo) {
	if (!userInfo) return
	setCookie(USER_KEY, JSON.stringify(userInfo), CREDENTIAL_OPTIONS)
}

export function removeCachedUser() {
	removeCookie(USER_KEY)
}
