import {
	store
} from '../store/index'

import base from '@/config/baseUrl';

/**
 *  count-- 可选张数
 * 	arr-- 最终结果   [{img1:'全路径',img2:'半路径'},{img1:'全路径',img2:'半路径'}]
 */
function dealHeader() {
	const header = {
		"content-type": "multipart/form-data"
	}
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

export let upload = (count = 1) => {
	const fullUrl = base.baseUrl + '/openapi/upload'
	const del = fullUrl.match(/\/dev_api\/[A-Za-z0-9]+/)
	const resultUrl = fullUrl.replace(del, '')
	return new Promise((resolve, reject) => {
		uni.chooseImage({
			count: count,
			sizeType: ['original', 'compressed'], //可以指定是原图还是压缩图，默认二者都有
			sourceType: ['album', 'camera'], //album 从相册选图，camera 使用相机，默认二者都有。如需直接开相机或直接选相册，请只使用一个选项
			success: function(res) {
				uni.showLoading({
					title: '上传中'
				})
				console.log('选择图片的所有信息', res)
				let imgarr = res.tempFilePaths
				let arr = []
				imgarr.forEach(item => {
					const header = dealHeader()
					console.log("请求地址", resultUrl)
					console.log("请求参数", item)
					console.log("请求头", header)
					uni.uploadFile({
						url: resultUrl,
						filePath: item,
						name: 'file',
						header,
						fileType: 'image',
						success: (imgres) => {
							console.log('imgres:', imgres)
							const res = JSON.parse(imgres.data)
							resolve(res)
						},
						fail: (res) => {
							uni.showToast({
								title: '上传失败',
								icon: 'none'
							})
						},
						complete: (res) => {
							uni.hideLoading()
						}
					});
				})

			}
		});
	})
}