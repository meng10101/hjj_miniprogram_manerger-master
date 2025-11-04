<template>
	<view class="container" v-if="show">
		<view style="padding: 40rpx;">
			<view class="row-view-center">
				<view>
					<view class="row-item" v-if="orderInfo.no">
						<view>订单编号</view>
						<view class="color-333">{{orderInfo.no}}</view>
					</view>
					<view class="row-item">
						<view>缴费项目</view>
						<view class="color-333">{{orderInfo.paymentName}}</view>
					</view>
					<view class="row-item">
						<view>校区</view>
						<view class="color-333" style="margin-left: 134rpx;">{{orderInfo.campusName}}</view>
					</view>
					<view class="row-item">
						<view>班级</view>
						<view class="color-333" style="margin-left: 134rpx;">{{orderInfo.title}}</view>
					</view>
					<view class="row-item">
						<view>学生姓名</view>
						<view class="color-333">{{orderInfo.studentName}}</view>
					</view>
					<view class="row-item">
						<view>家长手机号</view>
						<view class="color-333" style="margin-left: 50rpx;">{{orderInfo.mobile}}</view>
					</view>
					<view class="row-item">
						<view>咨询老师</view>
						<view class="color-333">{{orderInfo.teacherName}}</view>
					</view>
					<view class="row-item">
						<view>订单金额</view>
						<view class="color-333" style="color: #25C86F;">{{orderInfo.amount}}元</view>
					</view>
					<view class="row-item">
						<view>订单方式</view>
						<view class="color-333">{{orderInfo.payChannelDisplay}}</view>
					</view>
					<view class="row-item">
						<view>订单状态</view>
						<view class="color-333">{{orderInfo.payStatusDisplay}}</view>
					</view>
					<view class="row-item">
						<view>创建时间</view>
						<view class="color-333">{{orderInfo.cTime}}</view>
					</view>
				</view>
				
			</view>
		</view>
		
		<view v-if="list.length > 0">
			<view style="font-size: 28rpx; color: #333; margin-left: 24rpx; font-weight: 600;">交易详情</view>
			<view class="cls-view" v-for="(item, index) in list" :key="index">
				<view class="row-view-center">
					<view>
						<view class="row-item">
							<view>支付方式</view>
							<view class="color-333">{{item.payChannelDisplay}}</view>
						</view>
						<view class="row-item">
							<view>支付金额</view>
							<view class="color-333" style="color: #25C86F;">{{item.amount}}元</view>
						</view>
						<view class="row-item">
							<view>支付状态</view>
							<view class="color-333">{{item.payStatusDisplay}}</view>
						</view>
						<view class="row-item">
							<view>创建时间</view>
							<view class="color-333">{{item.cTime}}</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		
	</view>
</template>

<script>
	import {reqyestHttp} from "@/api/request.js"
	import {formatterDate} from "@/utils/formatter.js"
	export default {
		data() {
			return {
				show: false,
				orderInfo: {},
				
				list: [],
				
			}
		},
		onLoad(option) {
			let info = JSON.parse(option.info)
			
			this.orderInfo = info
		},
		mounted() {
			this.getPayInfo()
		},
		methods: {
			getPayInfo(){
				let that = this
				uni.showLoading()
				reqyestHttp("open.api.school.wx.student.order", this.orderInfo.studentName).then((res) => {
					let info = res.data
					console.log("获取支付信息", info)
					this.show = true
					
					let rlist = []
					info.rows.map((ii) => {
						ii.cTime = formatterDate(ii.createTime)
						rlist.push(ii)
					})
					this.list = rlist
				}).finally((res) => {
					uni.hideLoading()
				})
			},
		},
		onPullDownRefresh() {
			uni.stopPullDownRefresh()
		}
	}
</script>

<style>
	.container{
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		background: #FFF;
		box-sizing: border-box;
	}
	
	.cls-view{
		display: flex;
		flex-direction: column;
		border-radius: 24rpx;
		background: #f8f8f8;
		margin: 24rpx;
		padding: 24rpx;
	}
	.row-view-center{
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		align-items: center;
	}
	.row-item{
		display: flex;
		flex-direction: row;
		align-items: center;
		font-size: 28rpx;
		color: #666;
		padding: 10rpx 0;
	}
	.item-left-view{
		width: 20%;
	}
	.color-333{
		color: #333;
		margin-left: 80rpx;
		font-weight: 600;
	}
	.head-img{
		width: 180rpx;
		height: 240rpx;
	}
	
	.row-view{
		display: flex;
		flex-direction: row;
		justify-content: space-around;
		align-items: center;
		font-size: 28rpx;
		color: #333;
		padding: 24rpx 0;
	}
	.ite-view{
		width: 30%;
		text-align: center;
		font-size: 24rpx;
	}
	.ite-views{
		width: 20%;
		text-align: center;
		font-size: 24rpx;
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
</style>
