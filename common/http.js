import {
	store
} from '@/store/index.js';
import base from '@/config/baseUrl';

let header = {
	'Content-Type': 'application/json',
	'Authorization': 'Basic c2NfdHJhZmZpY193ZWI6c2NfdHJhZmZpY193ZWJfc2VjcmV0',
}

let whiteArr = []
export function http(url, data, method = 'GET', headerOther) {
	// 处理url
	const fullUrl = base.baseUrl + url
	const resultUrl = dealUrl(fullUrl)
	// 处理header
	const headerTok = dealHeader(header)
	const headData = {
		...headerTok,
		...headerOther
	}
	
	return new Promise((resolved, rejected) => {
		console.log("请求地址", resultUrl)
		console.log("请求头", headData)
		console.log("请求参数", data)
		uni.request({
			url: resultUrl,
			data,
			header: headData,
			method,
			success: (res) => {
				console.log("返回数据", res)
				if (res.statusCode == 200) {
					if (res.data.code == 200) {
						resolved(res.data)
					} else {
						uni.hideLoading()
						let code = res.data.code
						console.log("重新登录", resultUrl, code, headData)
						if(code == 401 || code == 40001){
							uni.showModal({
								title:"提示",
								content: "登录信息已过期，请重新登录",
								showCancel: false,
								confirmColor: "#25C86F",
								success: function(res){
									uni.navigateTo({
										url: '/pages/login/login'
									})
								}
							})
							return
						}
						
						uni.showToast({
							title: res.data.msg,
							icon: 'none',
							duration: 1000
						})

						setTimeout(() => {
							rejected(res.data)
						}, 1000)
					}
				} else {
					uni.showToast({
						title: res.data.msg,
						icon: 'none',
						duration: 1000
					})
					setTimeout(() => {
						rejected(res.data)
					}, 1000)
				}
			},
			fail: (res) => {
				uni.showToast({
					title: '服务器请求异常',
					icon: 'none',
					duration: 1000
				})
			},
			complete(res) {
			}
		});
	})
}


function dealUrl(fullUrl) {
	const del = fullUrl.match(/\/dev_api\/[A-Za-z0-9]+/)
	const resultUrl = fullUrl.replace(del, '')
	return resultUrl
}

function dealHeader(header) {
	const token = uni.getStorageSync('token')
	const clientId = uni.getStorageSync('client_id')
	let newHeader = {
		...header
	};
	if (token) {
		newHeader = {
			...newHeader,
			'Authorization': 'Bearer ' + token
		}
	}
	if (clientId) {
		newHeader = {
			...newHeader,
			'Clientid': clientId
		}
	}
	return newHeader
}