<template>
	<view class="container" v-if="show">
		<scroll-view scroll-y style="height: 90vh;">
			<view class="stu-view">
				<view class="row-view-b">
					<view style="color: #666;">oj账号</view>
					<input :value="info.account" class="login-input" @input="onAccountInput" maxlength="10" placeholder="填写oj账号" type="text"/>
				</view>
				
				<view class="row-view-b" style="margin-top: 20rpx;">
					<view style="color: #666;">学生姓名</view>
					<input :value="info.name" class="login-input" @input="onNameInput" maxlength="10" placeholder="填写学生姓名" type="text"/>
				</view>
				
				<view class="row-view-b" style="margin-top: 20rpx;">
					<view style="color: #666;">家长电话</view>
					<input :value="info.phone" class="login-input" @input="onPhoneInput" maxlength="10" placeholder="填写手机号" type="text"/>
				</view>
			</view>
			
			<view class="empty-item" v-if="list.length != 0">
				<image class="empty-image" src="/static/null.png"></image>
				<view style="margin-top: 10rpx;">暂无信息</view>
			</view>
			
			<view class="cls-view" v-else>
				<view class="row-view-center">
					<view>
						<view class="row-item">
							<view>oj账号</view>
							<view class="color-333" style="margin-left: 110rpx;">1323213213</view>
						</view>
						<view class="row-item">
							<view>学生姓名</view>
							<view class="color-333">张三</view>
						</view>
						<view class="row-item">
							<view>性别</view>
							<view class="color-333" style="margin-left: 140rpx;">男</view>
						</view>
						<view class="row-item">
							<view>家长电话</view>
							<view class="color-333">13456896666</view>
						</view>
						<view class="row-item">
							<view>就读年级</view>
							<view class="color-333">三年级</view>
						</view>
						<view class="row-item">
							<view>密码</view>
							<view class="color-333" style="margin-left: 140rpx; color: #25C86F;">asdasd456456</view>
						</view>
						<view class="row-item">
							<view>就读状态</view>
							<view class="color-333" style="color: #25C86F;">在读</view>
						</view>
						<view class="row-item">
							<view>账号状态</view>
							<view class="color-333" style="color: #25C86F;">正常</view>
						</view>
					</view>
					
					<image class="head-img" :src="item.photoImg" @click="openImg(item)"></image>
				</view>
				
				<view class="row-item">
					<view class="item-left-view">备注</view>
					<view class="color-333" style="margin-left: 60rpx; width: 75%;">好好学习，天天向上</view>
				</view>
				
				<view class="row-btn">
					<view class="order-btn" @click="updateInfo(item)">修改信息</view>
					<view class="order-btn-left" @click="setPwd(item)">重置密码</view>
				</view>
			</view>
		</scroll-view>
		
		<view class="order-bottom">
			<view class="btn-view" @click="addInfo">新增学生</view>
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
				list: [],
				
				student: {},
				
				info: {
					account: "",
					name: "",
					phone: ""
				}
			}
		},
		onLoad() {

		},
		mounted() {
			this.student = uni.getStorageSync("student-info")
			// this.getClassList()
		},
		methods: {
			onAccountInput(val){
				 this.info.account = val.target.value
			},
			onNameInput(val){
				 this.info.name = val.target.value
			},
			onPhoneInput(val){
				 this.info.phone = val.target.value
			},
			getClassList(){
				let param = {
					studentId: this.student.studentId
				}
				let that = this
				uni.showLoading()
				reqyestHttp("open.api.school.classStudent.selectMyClass", param).then((res) => {
					let info = res.data
					console.log("获取班级", info)
					this.show = true
					
					let list = []
					info.map((item) => {
						item.startD = getDate(item.startDate)
						item.endD = getDate(item.endDate)
						list.push(item)
					})
					
					this.list = list
					
					list.map((ii) => {
						that.getPhotoImage(ii.introImage)
					})
				}).finally((res) => {
					uni.hideLoading()
				})
			},
			getPhotoImage(ossId){
				reqyestHttp("open.api.school.article.selectPhoto", ossId).then((res) => {
					let info = res.data
					console.log("获取老师头像", info)
					this.list.map((ii) => {
						if(ii.introImage == ossId){
							ii.photoImg = info.data.url
						}
					})
					
					this.$forceUpdate()
				})
			},
			openImg(item){
				uni.previewImage({
					urls: [item.photoImg]
				});
			},
			setPwd(item){
				
			},
			updateInfo(item){
				
			},
			addInfo(){
				uni.navigateTo({
					url: "/pages/home/student-update"
				})
			}
		},
		onPullDownRefresh() {
			this.list = []
			this.getClassList()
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
		background: #F6F7FA;
		box-sizing: border-box;
	}
	
	.cls-view{
		display: flex;
		flex-direction: column;
		border-radius: 24rpx;
		background: #FFFFFF;
		margin: 24rpx;
		padding: 24rpx;
	}
	.row-view-center{
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		align-items: center;
	}
	.row-view-b{
		display: flex;
		flex-direction: row;
		justify-content: space-between;
	}
	.row-item{
		display: flex;
		flex-direction: row;
		align-items: center;
		font-size: 28rpx;
		color: #666;
		padding: 10rpx 0;
	}
	.row-btn{
		display: flex;
		flex-direction: row-reverse;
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
	
	.stu-view{
		display: flex;
		flex-direction: column;
		border-radius: 24rpx;
		background: #FFFFFF;
		margin: 24rpx;
		padding: 24rpx;
		font-size: 30rpx;
		color: #333;
	}
	.login-input{
		font-size: 28rpx;
		color: #333333;
		text-align: right;
	}
	
	.order-bottom{
		position: absolute;
		bottom: 0rpx;
		width: 100%;
		color: #333333;
		margin-top: 20rpx;
		background: #FFFFFF;
	}
	.order-btn-left{
		font-size: 28rpx;
		margin: 16rpx 24rpx 0 24rpx;
		color: #25C86F;
		border-radius: 10rpx;
		padding: 12rpx 24rpx;
		margin-right: 20rpx;
		background: #FFF;
		border: solid 1rpx #25C86F;
	}
	.order-btn{
		font-size: 28rpx;
		margin: 16rpx 24rpx 0 24rpx;
		color: #ffffff;
		border-radius: 10rpx;
		padding: 12rpx 24rpx;
		background: #25C86F;
		border: solid 1rpx #25C86F;
	}
	
	.btn-view{
		width: 100%;
		padding: 20rpx 0;
		font-size: 32rpx;
		color: #FFF;
		border: solid 1rpx #25C86F;
		background: #25C86F;
		text-align: center;
	}
</style>
