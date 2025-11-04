// import Pushy from '@limm/uni-pushy-client'
import Pushy from '@/uni_modules/limm-upushy-client'

const pushy = new Pushy({
	// 项目id(替换为自己的项目id)
	projectId: '58020166642180096',
	// 更新地址（地址为固定值，无需更改）
	updateUrl: 'http://www.test.scsoftware.cn:12010/prod_api/api/upushy/basic/update',
	// 主题色
	mainColor: '722ed1',
	// logo
	logo: '/static/images/update/ic_ar.png',
	// 是否打开检查更新
	update: true,
})

export {
	pushy
}
