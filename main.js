import App from './App'

// #ifndef VUE3
import Vue from 'vue'
// #endif

// #ifdef VUE3
import {
	createSSRApp
} from 'vue'
// #endif

import uView from 'uview-ui'

// 时间格式过滤器
import '@/common/filter.js'; //过滤器配置
// <div class="time">{{item.createtime |timeFilter(第二个参数,第三个参数)}} 至 {{item.endtime |timeFilter}}</div>


// 全局组件
import empty from '@/components/empty.vue'
Vue.component('empty', empty)

//引入vuex
import store from '@/store'
Vue.prototype.$store = store


import $mUtils from './common/utils.js'

// 全局引入http
import {
	http
} from '@/common/http.js'
Vue.prototype.$http = http

Vue.prototype.$mUtils = $mUtils;

Vue.use(uView)

// #ifndef VUE3
Vue.config.productionTip = false
App.mpType = 'app'
const app = new Vue({
	...App
})
app.$mount()
// #endif

// #ifdef VUE3
export function createApp() {
	const app = createSSRApp(App)
	return {
		app
	}
}
// #endif
