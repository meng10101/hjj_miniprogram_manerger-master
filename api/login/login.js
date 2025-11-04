import {
	http
} from '@/common/http.js';

// 验证登录
export function getSocialAuth(params) {
	return http('/auth/login', params, 'POST')
}

// 微信登陆
export function wxloginFn(params) {
	return http('/oauth/noToken/socialLogin', params, 'POST')
}

// 获取协议
export function getAgreement(params) {
	return http('/auth/agreement', params, 'POST')
}