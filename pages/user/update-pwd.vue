<template>
	<view class="container">
		<view class="phone-item">
		  <view class="phone-code">
		    <view class="phone-code-left">
		      <view>原密码</view>
		      <input :value="info.oldPwd" style="margin-left: 90rpx;" class="login-input" @input="onOldPwdInput" maxlength="20" placeholder="填写原密码" password/>
		    </view>
		  </view>
		</view>
		
		<view class="phone-item">
		  <view class="phone-code">
		    <view class="phone-code-left">
		      <view>新密码</view>
		      <input :value="info.newPwd" style="margin-left: 90rpx;" class="login-input" @input="onNewPwdInput" maxlength="20" placeholder="填写新密码" password/>
		    </view>
		  </view>
		</view>
		
		<view class="phone-item">
		  <view class="phone-code">
		    <view class="phone-code-left">
		      <view>确认新密码</view>
		      <input :value="info.oNewPwd" style="margin-left: 30rpx;" class="login-input" @input="onONewPwdInput" maxlength="20" placeholder="再次填写新密码" password/>
		    </view>
		  </view>
		</view>
		
		<view class="row-view" style="margin: 24rpx;">
			<view class="btn-view" @click="sure">确定</view>
		</view>
	</view>
</template>

<script>
	import {reqyestHttp} from "@/api/request.js"
	export default {
		data() {
			return {
				info: {
					teacherId: "",
					oldPwd: "",
					newPwd: "",
					oNewPwd: ""
				}
			}
		},
		onLoad(option) {
			this.info.teacherId = option.id
		},
		methods: {
			onOldPwdInput(val){
			  this.info.oldPwd = val.target.value
			},
			onNewPwdInput(val){
			  this.info.newPwd = val.target.value
			},
			onONewPwdInput(val){
			  this.info.oNewPwd = val.target.value
			},
			sure(){
				if(this.info.oldPwd.length == 0){
					uni.showToast({
						title: '请输入原密码',
						icon: 'none'
					});
					return;
				}
				if(this.info.newPwd.length == 0){
					uni.showToast({
						title: '请输入新密码',
						icon: 'none'
					});
					return;
				}
				if(this.info.oNewPwd.length == 0){
					uni.showToast({
						title: '请再次输入新密码',
						icon: 'none'
					});
					return;
				}
				if(this.info.newPwd != this.info.oNewPwd){
					uni.showToast({
						title: '两次新密码不一致',
						icon: 'none'
					});
					return;
				}
				let param = {
					teacherId: this.info.teacherId,
					originalPassword: this.info.oldPwd,
					newPassword: this.info.newPwd,
					confirmPassword: this.info.oNewPwd
				}
				uni.showLoading()
				reqyestHttp("open.api.school.wx.teacher.owner.reset.pwd", param).then((res) => {
					let info = res.data || ""
					console.log("密码修改成功", info)

					let msg = "密码修改成功"
					if(info.length > 0){
						msg = info + ""
					}
					uni.showModal({
						title: '提示',
						content: msg,
						showCancel: false,
						success: function (res) {
							if (res.confirm) {
								uni.navigateBack()
							}
						}
					});
				}).finally((res) => {
					uni.hideLoading()
				})
			},
		}
	}
</script>

<style>
	.container{
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		background: #FFFFFF;
		box-sizing: border-box;
	}
	
	.login-input{
		font-size: 28rpx;
		color: #333333;
		margin-left: 30rpx;
	}
	.phone-item{
		color: #333333;
		padding: 30rpx;
		border-bottom: solid 1rpx #edeef0;
	}
	.phone-code{
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		font-size: 28rpx;
		align-items: center;
	}
	.phone-code-left{
		display: flex;
		flex-direction: row;
		align-items: center;
	}
	.row-view{
		display: flex;
		flex-direction: row;
		justify-content: space-around;
		font-size: 28rpx;
		color: #333;
		padding: 24rpx 0;
	}
	.btn-view{
		width: 36%;
		padding: 24rpx;
		font-size: 28rpx;
		border-radius: 10rpx;
		color: #FFF;
		border: solid 1rpx #25C86F;
		background: #25C86F;
		text-align: center;
	}
	.icon-img{
		width: 18rpx;
		height: 30rpx;
	}
</style>
