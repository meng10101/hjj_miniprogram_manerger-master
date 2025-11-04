<template>
	<view class="container" v-if="show">
		
		<view class="kt-view">
			<view class="row-view-b">校区<text style="margin-left: 12rpx;padding: 10rpx 0;">{{info.campusName}}</text></view>
			<view class="row-view-b" style="margin: 10rpx 0;">班型<text style="margin-left: 12rpx;">{{info.classtypeTitle}}</text></view>
			<view class="row-view-b">日期<text style="margin-left: 12rpx;">{{info.dateD}}</text></view>
			<view class="row-view-b" style="margin-top: 10rpx;">时段<text style="margin-left: 12rpx;">{{info.timeStart}}到{{info.timeEnd}}</text></view>
		</view>
		
		<view class="tips">调课申请</view>
		
		<view class="kt-view">
			<view class="row-view-b">调课学生
				<picker @change="chooseStudent" :range="pList">
					<view style="width: 460rpx; padding: 10rpx 0; display: flex;flex-direction: row-reverse; align-items: center;">
						<image class="icon-img" src="/static/right_back.png"></image>
						<text style="margin-left: 12rpx; color: #25C86F;"> {{queryInfo.school || "请选择"}}</text>
					</view>
				</picker>
			</view>
			<view class="row-view-b">校区 
				<picker @change="chooseClass" :range="pList">
					<view style="width: 460rpx; padding: 10rpx 0; display: flex;flex-direction: row-reverse; align-items: center;">
						<image class="icon-img" src="/static/right_back.png"></image>
						<text style="margin-left: 12rpx; color: #25C86F;"> {{queryInfo.school || "请选择"}}</text>
					</view>
				</picker>
			</view>
			<view class="row-view-b" style="margin-top: 10rpx;">班型 <text style="margin-left: 12rpx;">{{queryInfo.classtypeTitle}}</text></view>
			<view class="row-view-b" style="margin-top: 10rpx;">日期 <text style="margin-left: 12rpx;">{{queryInfo.dateD}}</text></view>
			<view class="row-view-b" style="margin-top: 10rpx;">时段<text style="margin-left: 12rpx;" v-if="queryInfo.timeStart">{{queryInfo.timeStart}}到{{queryInfo.timeEnd}}</text></view>
		</view>
		
		<view class="row-view" style="margin: 24rpx;">
			<view class="btn-view" @click="submitTk">确认调课</view>
			<view class="btn-view" style="background: #FFF; color: #25C86F;" @click="cancel">取消</view>
		</view>
	</view>
</template>

<script>
	import {reqyestHttp} from "@/api/request.js"
	import {getDate} from "@/utils/formatter.js"
	export default {
		data() {
			return {
				show: true,
				info: {},
				
				list: [],
				pList: [],
				
				queryInfo: {
					school: "",
					classtypeTitle: "",
					dateD: "",
					timeStart: "",
					timeEnd: "",
					
					studentId: "",
					classScheduleId: "",
					courseOrder: ""
				}
			}
		},
		onLoad(option) {
			// this.info = JSON.parse(decodeURIComponent(option.info))
		},
		mounted() {
			// this.getKtInfo()
		},
		methods: {
			getKtInfo(){
				let param = {
					classId: this.info.classId,
					classtypeId: this.info.classtypeId,
					courseOrder: this.info.courseOrder
				}
				uni.showLoading()
				reqyestHttp("open.api.school.classSchedule.selectCourseByClasstype", param).then((res) => {
					let info = res.data || []
					console.log("获取可调课时信息", info)
					this.show = true
					
					if(info.length == 0){
						let msg = "暂无可调课程"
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
						return
					}
					let list = []
					info.map((item) => {
						item.dateD = getDate(item.date)
						list.push(item)
					})
					
					this.list = list
					
					let slist = []
					this.list.map((item) => {
						slist.push(item.campusName)
					})
					
					this.pList = slist
					
					this.queryInfo.school = this.list[0].campusName
					this.queryInfo.classtypeTitle = this.list[0].classtypeTitle
					this.queryInfo.dateD = this.list[0].dateD
					this.queryInfo.timeStart = this.list[0].timeStart
					this.queryInfo.timeEnd = this.list[0].timeEnd
					
					this.queryInfo.studentId = this.list[0].studentId
					this.queryInfo.classScheduleId = this.list[0].classScheduleId
					this.queryInfo.courseOrder = this.list[0].courseOrder
				}).finally((res) => {
					uni.hideLoading()
				})
			},
			chooseClass(val){
				let index = val.detail.value
				
				this.queryInfo.school = this.list[index].campusName
				this.queryInfo.classtypeTitle = this.list[index].classtypeTitle
				this.queryInfo.dateD = this.list[index].dateD
				this.queryInfo.timeStart = this.list[index].timeStart
				this.queryInfo.timeEnd = this.list[index].timeEnd
				
				this.queryInfo.studentId = this.list[index].studentId
				this.queryInfo.classScheduleId = this.list[index].classScheduleId
				this.queryInfo.courseOrder = this.list[index].courseOrder
			},
			submitTk(){
				let that = this
				let msg = "确定是否需要调课?"
				uni.showModal({
					title: '提示',
					content: msg,
					success: function (res) {
						if (res.confirm) {
							that.changeKt()
						}
					}
				});
			},
			changeKt(){
				let param = {
					studentId: this.info.studentId,
					classScheduleId: this.info.classScheduleId, //原课程
					exchangeClassScheduleId: this.queryInfo.classScheduleId, //调课课程
					courseOrder: this.queryInfo.courseOrder
				}
				uni.showLoading()
				reqyestHttp("open.api.school.studentCourse.exchangeCourse", param).then((res) => {
					let info = res.data
					console.log("调课结果", info)
					let msg = info + ""
					uni.showModal({
						title: '提示',
						content: msg,
						showCancel: false,
						success: function (res) {
							if (res.confirm) {
								let pages = getCurrentPages()
								let curPage = pages[pages.length - 2]
								curPage.$vm.reLoad = true
								uni.navigateBack({
									delta: 1
								})
							}
						}
					});
				}).finally((res) => {
					uni.hideLoading()
				})
			},
			cancel(){
				uni.navigateBack()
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
		background: #F6F7FA;
		box-sizing: border-box;
	}
	.kt-view{
		display: flex;
		flex-direction: column;
		border-radius: 24rpx;
		background: #FFFFFF;
		margin: 24rpx;
		padding: 24rpx;
		font-size: 30rpx;
		color: #333;
	}
	.cls-view{
		display: flex;
		flex-direction: column;
		border-radius: 24rpx;
		background: #FFFFFF;
		margin: 24rpx;
	}
	.row-view-b{
		display: flex;
		flex-direction: row;
		justify-content: space-between;
	}
	.row-view{
		display: flex;
		flex-direction: row;
		justify-content: space-around;
		font-size: 28rpx;
		color: #333;
		padding: 24rpx 0;
	}
	.ite-view{
		width: 30%;
		text-align: center;
	}
	.ite-views{
		width: 20%;
		text-align: center;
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
	.tips{
		padding: 0 30rpx;
		font-size: 28rpx;
		color: #333;
	}
	.icon-img{
		width: 18rpx;
		height: 30rpx;
		margin-left: 10rpx;
	}
</style>
