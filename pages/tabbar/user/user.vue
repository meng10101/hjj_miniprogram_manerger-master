<template>
	<view class="container" v-if="show">
		<view style="height: 280rpx;" class="head-view" @click="toUserInfo">
			<view class="head-view" v-if="token">
				<u-avatar size="60" :src="(teacherInfo.photoUrl || userData.avatar) || '/static/defaul_h.png'" />
				<text class="text-16 text-bold mb-4">{{teacherInfo.realName || userData.nikeName}}</text>
			</view>
			
			<view class="login" v-else>立即登录</view>
		</view>
		
		<u-cell-group>
			<u-cell title="个人信息" :isLink="true" @click="gotoUserInfo"></u-cell>
			<u-cell title="修改密码" :isLink="true" @click="updatePwd"></u-cell>
			<u-cell title="查看账号信息" :isLink="true" @click="gotoAccount"></u-cell>
			<u-cell title="关于我们" :isLink="true" @click="gotoAboutUs"></u-cell>
		</u-cell-group>
		
		<view>
			<view class="btn-view" @click="exitLogin"  v-if="token">退出登录</view>
		</view>
	</view>
</template>

<script>
	import {reqyestHttp} from "@/api/request.js"
	import { hideMobile } from '@/utils/formatter.js'
	export default {
		data() {
			return {
				show: true,
				token: "",
				userData: {},
				
				teacherInfo: {}
			}
		},
		onLoad() {
			
		},
		onShow() {
			this.token = uni.getStorageSync("token")
			this.userData = uni.getStorageSync("user-info")
			console.log("用户信息", this.userData)
			
			this.getTeacherInfo()
		},
		methods: {
			getTeacherInfo(){
				let that = this
				uni.showLoading()
				reqyestHttp("open.api.school.wx.teacher.owner.info", "").then((res) => {
					let info = res.data
					console.log("老师信息", info)
					
					this.teacherInfo = info
					
					if(info.avatar){
						this.getPhotoImage(info.avatar)
					}else{
						if(this.userData.avatar){
							this.getPhotoImage(this.userData.avatar)
						}
					}
				}).finally((res) => {
					uni.hideLoading()
				})
			},
			toUserInfo(){
				if(this.token.length > 0){
					return
				}
				uni.navigateTo({
					url: '/pages/login/login'
				})
			},
			gotoUserInfo(){
				uni.navigateTo({
					url: '/pages/user/user'
				})
			},
			updatePwd(){
				uni.navigateTo({
					url: '/pages/user/update-pwd?id=' + this.teacherInfo.teacherId
				})
			},
			getPhotoImage(ossId){
				reqyestHttp("open.api.school.article.selectPhoto", ossId).then((res) => {
					let info = res.data
					console.log("获取学生头像", info)
					this.teacherInfo.photoUrl = info.data.url
					this.$forceUpdate()
				})
			},
			gotoAccount(){
				let msg = "OJ系统网址：https://oj.hjjoi.com" +  "\n账号：" + this.teacherInfo.accountName
				uni.showModal({
					title: '提示',
					content: msg,
					success: function (res) {
						if (res.confirm) {
							
						} 
					}
				});
			},
			gotoAboutUs(){
				uni.navigateTo({
					url: '/pages/common/comm-view'
				})
			},
			exitLogin(){
				let that = this
				uni.showModal({
					title: '提示',
					content: "确定退出登录吗？",
					success: function (res) {
						if (res.confirm) {
							uni.removeStorageSync("user-openid")
							uni.removeStorageSync("token")
							uni.removeStorageSync("client_id")
							uni.removeStorageSync("user-role")
							uni.removeStorageSync("user-info")
							
							uni.navigateTo({
								url: '/pages/login/login'
							})
						}
					}
				});
			}
		},
		onPullDownRefresh() {
			uni.stopPullDownRefresh()
		},
	}
</script>

<style>
	.container{
		width: 100vw;
		display: flex;
		flex-direction: column;
		background: #ffffff;
		box-sizing: border-box;
	}
	.head-view {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.login{
		font-size: 28rpx;
		color: #25C86F;
		font-weight: 600;
		padding: 16rpx 24rpx;
		border-radius: 10rpx;
		border: solid 2rpx #25C86F;
	}
	
	.btn-view{
		width: 42%;
		padding: 24rpx;
		font-size: 28rpx;
		border-radius: 10rpx;
		color: #FFF;
		border: solid 1rpx #25C86F;
		background: #25C86F;
		text-align: center;
		margin: 200rpx auto;
	}
</style>
