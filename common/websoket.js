import {
	wsUrl
} from './http.js'
import {
	store
} from '../store/index.js'
// #ifdef APP-PLUS
//持续定位插件对象
const loc = uni.requireNativePlugin('AMap-Loc');
// 提示性语音
let audio = uni.createInnerAudioContext();
//检查定位权限
loc.checkLocationPermission(function(res) {
	console.log(res, '定位权限');
});
//定位配置
loc.setLocationOption({
	needAddress: true, //定位是否需要解析地址
	enableHTTPS: true, //(ios）
	allowsBackgroundLocationUpdates: true, //(ios）开启后台定位
	pausesLocationUpdatesAutomatically: false, //(ios）开启后台定位
	//distanceFilter:0,//设置定位最小更新距离方法如下，单位米。当两次定位距离满足设置的最小更新距离时，SDK会返回符合要求的定位结果。
	//locationTimeout:5,//单次定位超时时间（ios）
	//reGeocodeTimeout:10,//单次定位地址解析超时时间（ios）
	// onceLocation:true,//定位一次（android）
	// onceLocationLatest:true, //（android）
	interval: 10000, //设置定位间隔,单位毫秒,默认为2000ms，最低1000ms。（android）
	httpTimeOut: 30000 //设置定位请求超时时间,单位是毫秒，默认30000毫秒，不要低于8000毫秒。（android）
	//mockEnable:true,//设置是否允许模拟位置,默认为true，允许模拟位置（android）
	//locationCacheEnable:false//设置是否开启定位缓存机制（android）
});

// 定位回调
loc.setLocationCallback(res => {
	if (res.code == 0) {
		const classId = uni.getStorageSync('classId');
		const stationId = uni.getStorageSync('stationId');
		const user = uni.getStorageSync('userInfo')
		const v = uni.getStorageSync('vehicleInfo')
		const str = [
			user.account,
			v.label,
			res.data.longitude,
			res.data.latitude,
			classId,
			stationId
		].toString()
		uni.sendSocketMessage({
			data: str,
			success: (val) => {
				console.log('发送消息成功...', str)
				// uni.showToast({
				// 	title: [res.data.longitude, res.data.latitude].toString(),
				// 	icon: 'none',
				// 	duration: 2000
				// })
			},
			fail: () => {
				console.log('发送消息失败...')
				// uni.showToast({
				// 	title: '发送消息失败...',
				// 	icon: 'none'
				// })
				webSocket()
			}
		});
		// 发送一次心跳
		uni.sendSocketMessage({
			data: 'heartbeat',
			success: () => {
				console.log('心跳发送成功')
			}
		})

	} else {
		//错误
		console.log(res.code, res.msg);
	}
});
//#endif
export function webSocket() {

	const token = uni.getStorageSync('token')
	const tenant = uni.getStorageSync('tenant')
	const header = {
		'tenant': btoa(encodeURIComponent(tenant)),
		'token': 'Bearer ' + token
	}
	const status = uni.getStorageSync('websocket');
	if (status == 'open') {
		webSocketClose()
	}

	if (store.state.driverStatus !== 'workOn' || !store.state.token) return;

	uni.connectSocket({
		url: wsUrl + '/0/' + store.state.driverId,
		// url: wsUrl + '/0/' + '1443175382080552960',
		header: {
			'content-type': 'application/json',
			...header
		},
		success: res => {
			console.log(wsUrl, '接口请求成功');
		}
	});

	uni.onSocketOpen(() => {
		uni.setStorageSync('websocket', 'open')
		console.log('服务已连接...', store.state.driverId)
		//开始持续定位
		// #ifdef APP-PLUS
		loc.startLocation()
		// #endif
	})

	uni.onSocketMessage((res) => {
		if (res) console.log(res.data, '服务器收到')
		const val = res.data !== 'success' && JSON.parse(res.data)
		// 消息类 success 心跳类heartbeat  登出类 loginOut
		switch (val.msg) {
			case 'success':
				if (val.isSuccess) setTimeout(() => {
					// uni.showToast({
					// 	title: '收到消息' + val.msg,
					// 	icon: 'none',
					// })
				}, 3000);
				break;
			case "loginOut": {
				webSocketClose()
				// 退出登录
				store.commit('exitLogin');
				uni.redirectTo({
					url: '/pages/home/index'
				});
				setTimeout(() => {
					uni.showToast({
						title: '账号已被迫下线，请重新登录！',
						icon: 'none'
					});
				}, 100);
			};
			break;
		case "heartbeat": {};
		break;
		case "newSchedule": {
			// 新订单提示
			playSound()
		};
		break;
		default:
			break;
		}
	})
	uni.onSocketClose(() => {
		console.log('websocket连接关闭...')
		setTimeout(() => webSocket(), 3000)
	})
	uni.onSocketError(function() {
		console.log('websocket连接出错...')
		setTimeout(() => webSocket(), 3000)
	})

}

function playSound() {
	audio.destroy()
	audio = uni.createInnerAudioContext();
	var src =
		'/static/voice/sound.mp3' //https://bjetxgzv.cdn.bspapp.com/VKCEYUGU-hello-uniapp/2cc220e0-c27a-11ea-9dfb-6da8e309e0d8.mp3
	audio.autoplay = true;
	audio.src = src;
	// audio.play()
	audio.onPlay(() => {
		console.log('开始播放');
	});
	audio.onError((res) => {
		console.log("errmsg:" + res.errMsg + ",errcode:" + res.errCode);
	});
	const routes = getCurrentPages()
	const curPage = routes[routes.length - 1].route;
	if (curPage == 'pages/home/index') {
		uni.redirectTo({
			url: '/pages/home/index'
		})
	}

}

export function webSocketClose() {
	// #ifdef APP-PLUS
	loc.stopLocation();
	// #endif
	uni.closeSocket();
	uni.setStorageSync('websocket', 'close')
}
export function destroy() {
	audio.destroy()
}

