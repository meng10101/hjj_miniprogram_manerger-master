<template>
	<view class="container">
		<view class="detail-view">
			<view class="detail-status">
				<view v-if="info.payStatus">已支付</view>
				<view v-else style="color: #FF0000;">待支付</view>
			</view>
			<view class="order-item-look">
				<view>ID</view>
				<view class="black">{{info.studentPaymentId}}</view>
			</view>
			<view class="order-item-look">
				<view>缴费项目</view>
				<view class="black">{{info.payment.paymentName}}</view>
			</view>
			<view class="order-item-look">
				<view>校区</view>
				<view class="black">{{info.campus.name}}</view>
			</view>
			<view class="order-item-look">
				<view>班级</view>
				<view class="black">{{info.classtype.classtypeTitle}}</view>
			</view>
			<view class="order-item-look">
				<view>地址</view>
				<view class="black">{{info.campus.address}}</view>
			</view>
			<view class="order-item-look">
				<view>学生姓名</view>
				<view class="black">{{info.studentName}}</view>
			</view>
			<view class="order-item-look">
				<view>家长电话</view>
				<view class="black">{{info.mobile}}</view>
			</view>
			<view class="order-item-look">
				<view>价格</view>
				<view class="orange" style="font-weight: 600; font-size: 32rpx;">{{ info.payment.paymentPrice}} <text style="font-size: 24rpx;">元</text></view>
			</view>
			
		</view>
		
		<view class="row-view" style="margin: 24rpx;" v-if="!info.payStatus">
			<view class="btn-view" @click="submitPay">去支付</view>
		</view>
	</view>
</template>

<script>
	import {reqyestHttp} from "@/api/request.js"
	export default {
		data() {
			return {
				info: {}
			}
		},
		onLoad(option) {
			this.info = JSON.parse(option.info)
		},
		methods: {
			submitPay(){
				let orderNo = this.info.payOrderid
				let that = this
				let params = {
					id: orderNo,
					channelCode: "wx_lite"
				}
				uni.showLoading()
				reqyestHttp("open.api.school.pay.submitorder", params).then((res) => {
					let info = res.data
					console.log("支付", info)
					let result = JSON.parse(info.displayContent)
					console.log("支付参数", result)
					uni.requestPayment({
						provider: "wxpay",
						appId: result.appId,
						timeStamp: result.timeStamp,
						nonceStr: result.nonceStr,
						package: result.packageValue,
						signType: result.signType,
						paySign: result.paySign,
								
						success: (res) => {
							//支付成功
							uni.showToast({
								title: '充值成功!',
								icon: 'none'
							});
							
							that.info.payStatus = true
						},
						fail: (errData) => {
							console.log("-------支付失败-----", errData);
						},
						complete: (errData) => {
							
						}
					})
				}).catch((res) => {
					if(res.code == 61001){
						
					}
				}).finally((res) => {
					uni.hideLoading()
				})
			}
		}
	}
</script>

<style>
	.container{
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		background: #F6F7FA;
		padding: 24rpx;
		box-sizing: border-box;
	}
	
	.order-item-look{
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		align-items: center;
		padding: 10rpx 20rpx;
		font-size: 26rpx;
		color: #999999;
		box-sizing: border-box;
	}
	.orange{
		color: #F7691E;
	}
	.black{
		color: #333;
	}
	
	.detail-view{
		background: #FFF;
		border-radius: 24rpx;
		padding-bottom: 24rpx;
	}
	
	.detail-status{
		padding: 28rpx 24rpx;
		font-size: 28rpx;
		color: #25C86F;
		font-weight: 600;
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
		width: 96%;
		padding: 24rpx;
		font-size: 28rpx;
		border-radius: 10rpx;
		color: #FFF;
		border: solid 1rpx #25C86F;
		background: #25C86F;
		text-align: center;
	}
</style>
