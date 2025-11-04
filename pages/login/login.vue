<template>
	<view class="container">
		<view style="height: 60rpx;"></view>
		<view class="content">
			<view class="welcome">号家军家校管理系统</view>
			
			<view style="margin-top: 120rpx;">
				<input class="login-input" @input="onKeyInput" maxlength="11" placeholder="请输入账号" type="text"/>
			</view>
			
			<view>
				<input class="login-input" @input="onKeyInputPwd" maxlength="20" placeholder="请输入密码" password/>
			</view>
			
			<view class="pwd-login" @click="chooseRole">
				<image class="image-check" v-if="isMaster" src="/static/rb_checked.png"></image>
				<image class="image-check" v-else src="/static/rb_normal.png"></image>
				管理员
			</view>
			
			<view>
				<view class="get-code" v-if="!isShow">登录</view>
				<view class="get-code check" v-else @click="gotoLogin">登录</view>
			</view>
			<view class="agrement" v-if="false">
				<checkbox :checked="isCheck" style="transform:scale(0.6)" color="#F7691E" @click="getCheckStatus"></checkbox>已阅读并同意
				<view class="agrement-str" @click="gotoWebview">《信息服务协议》</view>及
				<view class="agrement-str" @click="gotoWebviews">《隐私协议》</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {getSocialAuth, getAgreement} from "@/api/login/login.js"
	import {reqyestHttp} from "@/api/request.js"
	import { Base64 } from "js-base64"
	export default {
		data() {
			return {
				isShow: false,
				photoShow: false,
				isCheck: false,
				flag: false,
				userInfo: {},
				info: {},
				
				avatarUrl: "",
				nickName: "",
				phone: "",
				
				show: false,
				
				isMaster: false
			}
		},
		onLoad() {
			
		},
		methods: {
			chooseRole(){
				this.isMaster = !this.isMaster
			},
			onKeyInput(val){
				this.phone = val.target.value
				if(this.phone.length > 0){
					this.isShow = true
				}else{
					this.isShow = false
				}
			},
			onKeyInputPwd(val){
				this.pwd = val.target.value
			},
			getAgreementInfo(){
				getAgreement().then((res) => {
					let result = res.data
					console.log("获取协议信息", result)
					
					this.pContent = result
					
					setTimeout(() => {
						this.show = true
					}, 100);
					
					setTimeout(() => {
						this.show = false
					}, 6 * 1000);
				})
			},	
			getCheckStatus(){
				this.isCheck = !this.isCheck
			},
			gotoLogin(){
				if(!this.phone){
					uni.showToast({
						title: '账号不能为空',
						icon: 'none'
					});
					return
				}
				if(!this.pwd){
					uni.showToast({
						title: '密码不能为空',
						icon: 'none'
					});
					return
				}
				this.getLoginCode()
			},
			getLoginCode(){
				let that = this
				uni.login({
					provider: "weixin",
					scopes: "auth_user",
					success: res => {
						console.log("授权数据", res)
						let code = res.code
						let params = {
							xcxCode: code,
							appid: "wxe141d0dd38e85055",
							clientId: "6512bd43d9caa6e02c990b0a82652dca",
							grantType: "xcx",
							tenantId: "000000",
							account: this.phone,
							password: Base64.encode(this.pwd),
							isAdmin: this.isMaster
						}
						
						getSocialAuth(params).then((res) => {
							console.log("授权数据换取code", res)
							this.info = res.data
							uni.setStorageSync("user-openid", res.data.openid)
							uni.setStorageSync("token", res.data.access_token)
							uni.setStorageSync("client_id", res.data.client_id)
							uni.setStorageSync("user-role", this.isMaster)
							
							let userInfo = {
								"avatar": res.data.avatar,
								"nikeName": res.data.nikeName,
								"phone": res.data.phoneNumber
							}
							uni.setStorageSync("user-info", userInfo)
							uni.navigateBack({
								delta: 1
							})
						})
					},
					fail: err => {
						console.log("授权数据错误", err)
					}
				})
			}
		}
	}
</script>

<style>
	.container {
		width: 100vw;
		height: 100vh;
		display: flex;
		background: #FFF;
		flex-direction: column;
		align-items: center;
	}
	.login-bg{
		width: 100vw;
		height: 100vh;
	}
	.login-view{
		display: flex;
		position: absolute;
		bottom: 240rpx;
		align-items: center;
	}
	.login{
		width: 90%;
		height: 80rpx;
		line-height: 80rpx;
		font-size: 28rpx;
		color: #333;
		text-align: center;
		font-weight: 600;
		background: #FFF;
		border-radius: 50rpx;
		margin: 20rpx 5%;
	}
	.column-view{
		display: flex;
		flex-direction: column;
	}
	.row-view{
		display: flex;
		flex-direction: row;
		font-size: 20rpx;
		color: #FFF;
	}


	.pop-btn{
		display: flex;
		flex-direction: row;
		margin-top: 24rpx;
	}
	.pop-btn-view{
		font-size: 28rpx;
		padding: 10rpx 64rpx;
	}
	.boxs {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		width: 76%;
		height: 320rpx;
		margin: 0 auto;
		background: #fff;
		position: absolute;
		top: 30%;
		left: 12%;
		border-radius: 24rpx;
		padding: 28rpx;
		font-size: 28rpx;
		font-weight: 600;
		color: #333;
	}
	.pop {
		position: fixed;
		top: 0;
		bottom: 0;
		background: rgba(0, 0, 0, .6);
		height: 100%;
		width: 100%;
	}
	
	.photo-boxs {
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		width: 76%;
		height: 520rpx;
		margin: 0 auto;
		background: #fff;
		position: absolute;
		top: 30%;
		left: 12%;
		border-radius: 24rpx;
		padding: 28rpx;
		font-size: 28rpx;
		font-weight: 600;
		color: #333;
	}

	.avatar-wrapper {
		padding: 0;
		width: 120rpx !important;
		border-radius: 12rpx;
		margin: 64rpx 32rpx 24rpx 64rpx;
		border: none;
	}
	
	.avatar {
		display: block;
		width: 120rpx;
		height: 120rpx;
	}
	
	.weui-input{
		margin-left: 64rpx;
	}
	
	.row-view-photo{
		display: flex;
		flex-direction: row;
		align-items: center;
		font-size: 24rpx;
		color: #333;
	}
	
	.content {
		width: 85%;
		display: flex;
		flex-direction: column;
		padding-left: 20rpx;
		padding-right: 20rpx;
		padding-top: 180rpx;
		box-sizing: border-box;
	}
	.welcome{
		text-align: center;
		font-size: 48rpx;
		color: #333333;
		font-weight: 600;
	}
	.welcome-desc{
		font-size: 28rpx;
		color: #b0b0b0;
	}
	.login-input{
		width: 100%;
		font-size: 36rpx;
		color: #333333;
		margin-top: 60rpx;
		border: solid 1rpx #b0b0b0;
		border-radius: 10rpx;
		height: 88rpx;
		line-height: 88rpx;
		padding: 0 20rpx;
		box-sizing: border-box;
	}
	.pwd-login {
		font-size: 32rpx;
		color: #527CFF;
		display: flex;
		flex-direction: row;
		align-items: center;
		padding: 24rpx 0;
	}
	
	.get-code {
		width: 100%;
		padding: 24rpx;
		margin-top: 60rpx;
		background: #b0b0b0;
		display: flex;
		box-sizing: border-box;
		justify-content: center;
		font-size: 32rpx;
		color: #ffffff;
		border-radius: 10rpx;
	}
	.check{
		background: #25C86F;
	}
	
	.image-check{
		width: 40rpx;
		height: 40rpx;
		margin-right: 16rpx;
	}
</style>
