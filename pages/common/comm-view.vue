<template>
	<view style="padding: 40rpx 24rpx;">
		<view @click="lookAgreement"><u-parse :content="`${content}`" selectable></u-parse></view>
		
		<view >
			<u-modal :show="show" :title="pTitle" @confirm="show = false">
				<scroll-view scroll-y class="slot-content" style="height: 600rpx;">
					<rich-text :nodes="pContent"></rich-text>
				</scroll-view>
			</u-modal>
		</view>
	</view>
</template>

<script>
	import {getAgreement} from "@/api/login/login.js"
	import {reqyestHttp} from "@/api/request.js"
	export default {
		data() {
			return {
				content: "",
				title: "",
				
				show: false,
				pTitle: "隐私协议",
				pContent: ""
			};
		},
		onLoad({ title, content }) {
			this.getAboutContent()
		},
		methods:{
			getAgreementInfo(){
				getAgreement().then((res) => {
					let result = res.data
					console.log("获取协议信息", result)
					
					this.pContent = result
					this.show = true
				})
			},
			getAboutContent(){
				reqyestHttp("open.api.school.article.selectAboutUs", "").then((res) => {
					let info = res.data
					console.log("获取关于我们", info)
					
					let val = info[0]
					uni.setNavigationBarTitle({title: val.title});
					this.content = val.content
				})
			},
			lookAgreement(){
				this.getAgreementInfo()
			}
		}
	};
</script>
