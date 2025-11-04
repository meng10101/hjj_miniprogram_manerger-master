<template>
	<view class="container">
		<view class="home-bottom" v-if="show">
			<view class="empty-item" v-if="list.length == 0">
				<image class="empty-image" src="/static/null.png"></image>
				<view style="margin-top: 10rpx;">暂无消息</view>
			</view>
			
			<view class="news-item" v-else v-for="(item, index) in list" :key="index" @click="gotoDetail(item)">
				<view class="news-date-view" v-if="item.createTime">
					<text class="news-date">{{item.createTime}}</text>
				</view>
				
				<view class="news-item-view">
					<view class="news-title">
						<view>{{ item.payment.paymentName}}</view>
						<view style="color: #F7691E; font-size: 36rpx;">{{ item.payment.paymentPrice}}元</view>
					</view>
					
					<view class="news-sb-title">{{ item.classtype.classtypeContent }}</view>
					
					<view class="news-look">{{item.campus.address}}</view>
					
					<view class="pay-view">
						<view v-if="item.payStatus">已支付</view>
						<view v-else class="news-pay" @click.stop="gotoPay(item)">去支付</view>
					</view>
					
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {reqyestHttp} from "@/api/request.js"
	export default {
		data() {
			return {
				show: false,
				list: [],
				driverId: "",
				
				ps: 10,
				pi: 1,
				
				pages: 0
			}
		},
		onLoad() {
	
		},
		mounted() {
			this.driverId = uni.getStorageSync('USER_ID')
		},
		onShow() {
			this.list = []
			this.pi = 1
			this.getOrderList()
		},
		methods: {
			getOrderList(){
				let param = {
					status: "0",
					pageNum: this.pi,
					pageSize: this.ps,
				}
				uni.showLoading()
				reqyestHttp("open.api.school.studentpayment.querypagemylist", param).then((res) => {
					let info = res.data
					console.log("获取订单列表", info)
					this.show = true
					
					this.pages = info.total > this.ps ? Math.ceil(info.total % this.ps) : 1
					
					let list = info.rows
					if(parseInt(this.pages) >= this.pi){
						this.pi ++
						this.list = this.list.concat(list)
					}else{
						
					}
				}).finally((res) => {
					uni.hideLoading()
				})
			},
			gotoPay(item){
				let orderNo = item.payOrderid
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
							
							that.getOrderList()
						},
						fail: (errData) => {
							console.log("-------支付失败-----", errData);
						},
						complete: (errData) => {
							
						}
					})
				}).catch((res) => {
					if(res.code == 61001){
						that.getOrderList()
					}
				}).finally((res) => {
					uni.hideLoading()
				})
			},
			gotoDetail(item){
				uni.navigateTo({
					url: "/pages/user/order-detail?info=" + JSON.stringify(item)
				})
			}
		},
		onPullDownRefresh() {
			this.pi = 1
			this.list = []
			this.getOrderList()
			uni.stopPullDownRefresh()
		},
		onReachBottom(){
			console.log("加载更多")
			this.getOrderList()
		}
	}
</script>

<style scoped>
	.container{
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		background: #F6F7FA;
		padding: 10rpx 0;
		box-sizing: border-box;
	}
	.empty-item{
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-top: 240rpx;
		font-size: 32rpx;
		color: #999999;
	}
	.empty-image{
		width: 132rpx;
		height: 153rpx;
	}
	
	.news-item{
		display: flex;
		flex-direction: column;
		font-size: 30rpx;
		color: #333333;
		font-weight: 600;
		padding: 10rpx 24rpx;
	}
	.news-item-view{
		display: flex;
		flex-direction: column;
		background: #ffffff;
		border-radius: 10rpx;
		margin-top: 20rpx;
		padding: 24rpx;
	}
	
	.news-date-view{
		display: flex;
		justify-content: center;
	}
	.news-date{
		background: #E4E5EA;
		color: #666666;
		font-size: 22rpx;
		padding: 4rpx 30rpx;
		border-radius: 40rpx;
		text-align: center;
	}
	.news-title{
		display: flex;
		flex-direction: row; 
		align-items: center;
		justify-content: space-between;
	}
	.news-sb-title{
		font-size: 24rpx;
		color: #999999;
	}
	.news-img{
		height: 196rpx;
		border-radius: 10rpx;
		margin-top: 4rpx;
		margin-left: 8rpx;
	}
	.point{
		margin-right: 10rpx;
	}
	.news-look{
		font-size: 24rpx;
		color: #4379FF;
		margin-top: 8rpx;
	}
	
	.pay-view{
		display: flex;
		flex-direction: row-reverse;
		font-size: 24rpx;
		color: #25C86F;
		font-weight: 600;
		margin-top: 8rpx;
	}
	.news-pay{
		font-size: 22rpx;
		color: #666;
		padding: 12rpx 32rpx;
		border: solid 1rpx #DEDEDE;
		border-radius: 10rpx;
	}
</style>
