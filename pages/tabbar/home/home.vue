<template>
	<view class="container">
		<view class="banner-view">
			<u-swiper
				height="186px"
				:list="bannerList"
				indicator	
				indicatorMode="dot"
				@click="openActivity"
			></u-swiper>
		</view>
		
		<view class="row-view" style="margin-top: 80rpx;">
			<view class="item-view" v-for="item in menuList" :key="item.text" @click="menuEvent(item)">
				<image :src="`/static/${item.img}.png`" mode="aspectFit" style="width: 60rpx;height: 60rpx;">
				</image>
				<text>{{ item.text }}</text>
			</view>
		</view>
		
		<view class="row-view" v-if="show">
			<view class="item-view" @click="gotoTk">
				<image src="/static/ic_user_activity.png" mode="aspectFit" style="width: 60rpx;height: 60rpx;">
				</image>
				<text>调课管理</text>
			</view>
			<view class="item-view" v-for="item in itemList" :key="item.text" @click="menuEvent(item)">
				<image :src="`/static/${item.img}.png`" mode="aspectFit" style="width: 60rpx;height: 60rpx;">
				</image>
				<text>{{ item.text }}</text>
			</view>
		</view>
	</view>
</template>

<script>
	import {reqyestHttp} from "@/api/request.js"
	export default {
		data() {
			return {
				oBannerList: [],
				bannerList: [],
				menuList: [
					{
						img: 'ic_user_service',
					    text: '我的课堂',
					    url: '/pages/home/kt-t',
					},
					{
						img: 'ic_user_change',
					    text: '学生管理',
					    url: '/pages/home/student-m',
					}
				],
				itemList: [],
				show: false,
				
				currentStudent: {},
				
				list: [],
			}
		},
		onLoad() {
			
		},
		onShow() {
			let role = uni.getStorageSync("user-role")
			this.itemList = []
			if(role){
				let data = {
					img: 'ic_user_setting',
					text: '订单管理',
					url: "/pages/home/kt-order",
				}
				this.itemList.push(data)
			}
			this.show = true
			this.getBanner()
		},
		methods: {
			getBanner(){
				reqyestHttp("open.api.school.article.selectCarouselChart", "").then((res) => {
					let info = res.data
					console.log("获取轮播图", info)
					
					this.oBannerList = info
					let list = []
					info.map((ii) => {
						list.push(ii.image)
					})
					
					this.bannerList = list
				})
			},
			getStudentList(){
				uni.showLoading()
				reqyestHttp("open.api.school.student.selectStudentByParentId", "").then((res) => {
					let info = res.data || []
					console.log("结果", info)
					if(info.length == 0){
						let msg = "您还未绑定学生，请先绑定"
						uni.showModal({
							title: '提示',
							content: msg,
							success: function (res) {
								if (res.confirm) {
									uni.navigateTo({
										url: '/pages/user/binduser'
									})
								}
							}
						});
						return
					}
					let student = uni.getStorageSync("student-info")
					if(!student){
						uni.setStorageSync("student-info", info[0])
						this.currentStudent = info[0]
					}else{
						info.map((ii) => {
							if(ii.studentId == student.studentId){
								uni.setStorageSync("student-info", ii)
								this.currentStudent = ii
							}
						})
					}
				}).finally((res) => {
					uni.hideLoading()
				})
			},
			getNewsList(){
				let param = {
					messageType: "1"
				}
				uni.showLoading()
				reqyestHttp("open.api.school.message.selectMessageList", param).then((res) => {
					let info = res.data || []
					console.log("获取消息", info)
					this.show = true
					
					this.list = info
					
					this.getStudentList()
					this.getBanner()
				}).finally((res) => {
					uni.hideLoading()
				})
			},
			openActivity(index){
				console.log("点击图片", index)
				let title = this.oBannerList[index].title
				let url = this.oBannerList[index].url
				uni.navigateTo({
					url: '/pages/common/h5?title=' + title + '&url=' + url
				})
			},
			menuEvent(item){
				console.log("功能模块", item)
				if(item.text == "学生管理"){
					uni.showToast({
						title: '功能开发中',
						icon: 'none'
					});
					return
				}
				
				uni.navigateTo({
					url: item.url
				})
			},
			gotoTk(){
				uni.showToast({
					title: '功能开发中',
					icon: 'none'
				});
				return
				
				uni.navigateTo({
					url: "/pages/home/tk-m"
				})
			}
		},
		onPullDownRefresh() {
			this.getBanner()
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
	.banner-view{
		width: 100%; 
		box-sizing: border-box;
	}
	
	.row-view {
		padding: 32rpx 24rpx;
		background: #ffffff;
		display: flex;
		flex-direction: row;
	}
	.item-view{
		width: 50%;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		font-weight: 400;
		font-size: 28rpx;
		color: #333;
	}
	
	.news-view{
		display: flex;
		flex-direction: column;
		padding: 24rpx 24rpx 0 24rpx;
	}
	
	.empty-item{
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-top: 120rpx;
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
		font-size: 26rpx;
		color: #333333;
		padding: 20rpx 0;
		border-bottom: solid 1rpx #DEDEDE;
	}
	
	.news-date-view{
		display: flex;
		justify-content: center;
	}
	.news-date{
		color: #999;
		font-size: 22rpx;
		margin-top: 4rpx;
		text-align: right;
	}
	.news-title{
		display: flex;
		flex-direction: row; 
		align-items: center;
		font-weight: 600;
	}
	.news-sb-title{
		font-size: 24rpx;
		color: #999999;
	}
</style>
