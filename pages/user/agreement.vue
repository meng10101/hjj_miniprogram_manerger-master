<template>
    <view class='container'>
		<view style="padding: 40rpx 24rpx;">
			<scroll-view scroll-y class="slot-content" style="height: 1000rpx;">
				<rich-text :nodes="pContent"></rich-text>
			</scroll-view>
		</view>
		
		<view>
			<view class="get-code" v-if="!isShow">{{time}}s后可点击</view>
			<view class="get-code check" v-else @click="sureAgreement">确定</view>
		</view>
	</view>
</template>

<script>
	import {getAgreement} from "@/api/login/login.js"
    export default {
        data() {
            return {
				isShow: false,
				pContent: "",
				time: 5,
            }
        },
		onLoad() {
			this.getAgreementInfo()
		},
		methods: {
			countDown() {
				if (this.time == 0) {
					this.isShow = true;
				} else {
					this.time--;
					setTimeout(() => {
					  this.countDown();
					}, 1000);
					this.time = this.time;
				}
			},
			getAgreementInfo(){
				getAgreement().then((res) => {
					let result = res.data
					console.log("获取协议信息", result)
					
					this.pContent = result
					
					this.countDown()
				})
			},
			sureAgreement(){
				let pages = getCurrentPages()
				let curPage = pages[pages.length - 2]
				curPage.$vm.isCheck = true
				uni.navigateBack({
					delta: 1
				})
			}
		}
    }
</script>

<style lang='scss' scoped>
	.container{
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		background: #F6F7FA;
		padding: 10rpx 0;
		box-sizing: border-box;
	}
	.get-code {
		position: absolute;
		bottom: 0;
		width: 100%;
		padding: 24rpx;
		background: #b0b0b0;
		display: flex;
		box-sizing: border-box;
		justify-content: center;
		font-size: 32rpx;
		color: #ffffff;
	}
	.check{
		background: #25C86F;
	}
</style>
