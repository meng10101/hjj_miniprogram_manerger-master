<template>
	<view class="container" v-if="show">
		
		<view class="kt-view">
			<view class="row-view-b">
				<view style="color: #666;">年份</view>
				<picker @change="chooseYear" :range="yearList">
					<view style="width: 500rpx; display: flex;flex-direction: row-reverse; align-items: center;">
						<image class="icon-img" src="/static/right_back.png"></image>
						<view style="color: #25C86F;">{{info.year || "全部"}}</view>
					</view>
				</picker>
			</view>
			<view class="row-view-b" style="margin-top: 20rpx;">
				<view style="color: #666;">季节</view>
				<picker @change="chooseJj" :range="cJJList">
					<view style="width: 500rpx; display: flex;flex-direction: row-reverse; align-items: center;">
						<image class="icon-img" src="/static/right_back.png"></image>
						<view style="color: #25C86F;">{{info.jj || "全部"}}</view>
					</view>
				</picker>
			</view>
			<view class="row-view-b" style="margin-top: 20rpx;">
				<view style="color: #666;">校区</view>
				<picker @change="chooseSchool" :range="cSchoolList">
					<view style="width: 500rpx; display: flex;flex-direction: row-reverse; align-items: center;">
						<image class="icon-img" src="/static/right_back.png"></image>
						<view style="color: #25C86F;">{{info.school || "全部"}}</view>
					</view>
				</picker>
			</view>
			
			<view class="row-view-b" style="margin-top: 20rpx;">
				<view style="color: #666;">班型</view>
				<picker @change="chooseClassType" :range="cCList">
					<view style="width: 500rpx; display: flex;flex-direction: row-reverse; align-items: center;">
						<image class="icon-img" src="/static/right_back.png"></image>
						<view style="color: #25C86F;">{{info.classType || "全部"}}</view>
					</view>
				</picker>
			</view>
			
			<view class="row-view-b" style="margin-top: 20rpx;">
				<view style="color: #666;">收费老师</view>
				<picker @change="chooseTeacher" :range="cTeacherList">
					<view style="width: 500rpx; display: flex;flex-direction: row-reverse; align-items: center;">
						<image class="icon-img" src="/static/right_back.png"></image>
						<view style="color: #25C86F;">{{info.teacher || "全部"}}</view>
					</view>
				</picker>
			</view>
			
			<view class="row-view-b" style="margin-top: 20rpx;">
				<view style="color: #666;">学生姓名</view>
				<input :value="info.student" class="login-input" @input="onStudentInput" maxlength="10" placeholder="填写学生姓名" type="text"/>
			</view>
		</view>
		
		<view>
			<view class="empty-item" v-if="orderList.length == 0">
				<image class="empty-image" src="/static/null.png"></image>
				<view style="margin-top: 10rpx;">暂无信息</view>
			</view>
			
			<view class="cls-view-c" v-else v-for="(item, index) in orderList" :key="index">
				<view class="cls-view">
					<view class="row-view-center" @click="goDetail(item)">
						<view>
							<view class="row-item">
								<view class="row-item-left">缴费项目</view>
								<view class="color-333">{{item.paymentName}}</view>
							</view>
							<view class="row-item">
								<view class="row-item-left">班级</view>
								<view class="color-333">{{item.title}}</view>
							</view>
							<view class="row-item">
								<view class="row-item-left">姓名</view>
								<view class="color-333">{{item.studentName}}</view>
							</view>
							<view class="row-item">
								<view class="row-item-left">咨询老师</view>
								<view class="color-333">{{item.teacherName}}</view>
							</view>
							<view class="row-item">
								<view class="row-item-left">金额</view>
								<view class="color-333" style="color: #25C86F; font-weight: 600;">{{item.amount}}元</view>
							</view>
							<view class="row-item">
								<view class="row-item-left">付款时间</view>
								<view class="color-333">{{item.cTime}}</view>
							</view>
						</view>
					</view>
					
					<view class="row-item" style="flex-direction: row-reverse;" v-if="false">
						<view class="btn-view" @click="goDetail(item)">查看详情</view>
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
				
				orderList: [],
				ps: 40,
				pi: 1,
				
				pages: 0,
				
				info: {
					year: "",
					yearId: "",
					jj: "",
					jjId: "",
					school: "",
					schoolId: "",
					classType: "",
					classTypeId: "",
					teacher: "",
					teacherId: "",
					student: ""
				},
				
				cList: [],
				cCList: [],
				schoolList: [],
				cSchoolList: [],
				jjList: [],
				cJJList: [],
				yearList: [],
				cTeacherList: []
			}
		},
		onLoad() {

		},
		mounted() {
			let year = parseInt(this.getDate())
			let list = []
			list.push("全部")
			for(var i = year; i > (year - 3); i--){
				list.push(i)
			}
			this.yearList = list
			
			uni.showLoading()
			this.getSchoolList()
			this.getJjist()
			this.getOrderInfo()
		},
		onShow() {
			
		},
		methods: {
			getDate() {
				const date = new Date();
				let year = date.getFullYear();
				
				return year
			},
			getJjist(){
				let that = this
				reqyestHttp("open.api.system.dictdata.selectbytype", "school_payment_season").then((res) => {
					let info = res.data
					console.log("获取季节", info)
					
					this.jjList = info
					
					let list = []
					list.push("全部")
					this.jjList.map((item) => {
						list.push(item.dictLabel)
					})
					this.cJJList = list
				})
			},
			onStudentInput(val){
				 this.info.student = val.target.value
				 
				 this.reLoadOrderInfo()
			},
			chooseSchool(val){
				let index = val.detail.value
				if(index == 0){
					this.info.school = "全部"
					this.info.schoolId = ""
				}else{
					this.info.school = this.schoolList[index - 1].name
					this.info.schoolId = this.schoolList[index - 1].campusId
				}
				
				this.reLoadOrderInfo()
			},
			chooseTeacher(val){
				let index = val.detail.value
				if(index == 0){
					this.info.teacher = "全部"
					this.info.teacherId = ""
				}else{
					this.info.teacher = this.schoolList[index - 1].user.nickName
					this.info.teacherId = this.schoolList[index - 1].user.userId
				}
				
				this.reLoadOrderInfo()
			},
			chooseClassType(val){
				let index = val.detail.value
				if(index == 0){
					this.info.classType = "全部"
					this.info.classTypeId = ""
				}else{
					this.info.classType = this.cList[index - 1].classtypeTitle
					this.info.classTypeId = this.cList[index - 1].classtypeId
				}
				
				this.reLoadOrderInfo()
			},
			chooseJj(val){
				let index = val.detail.value
				if(index == 0){
					this.info.jj = "全部"
					this.info.jjId = ""
				}else{
					this.info.jj = this.jjList[index - 1].dictLabel
					this.info.jjId = this.jjList[index - 1].dictValue
				}
				
				this.reLoadOrderInfo()
			},
			chooseYear(val){
				let index = val.detail.value
				if(index == 0){
					this.info.year = "全部"
					this.info.yearId = ""
				}else{
					this.info.year = this.yearList[index]
					this.info.yearId = this.yearList[index]
				}
				
				this.reLoadOrderInfo()
			},
			getSchoolList(){ //获取校区
				let param = {
					status: "0",
					pageNum: "1",
					pageSize: "30",
					name: ""
				}
				reqyestHttp("open.api.school.campus.selectpagecampuslist", param).then((res) => {
					let info = res.data
					console.log("获取校区", info)
					
					this.schoolList = info.rows
					
					let list = []
					let teacherList = []
					list.push("全部")
					teacherList.push("全部")
					this.schoolList.map((item) => {
						list.push(item.name)
						teacherList.push(item.user.nickName)
					})
					
					this.cSchoolList = list
					this.cTeacherList = teacherList
					
					this.getClassList()
				})
			},
			getClassList(){
				let param = {
					status: "0",
					pageNum: "1",
					pageSize: "30",
					name: ""
				}
				reqyestHttp("open.api.school.classtype.querypagelist", param).then((res) => {
					let info = res.data
					console.log("获取班型项目", info)
					this.show = true
					this.cList = info.rows
					
					let list = []
					list.push("全部")
					this.cList.map((item) => {
						list.push(item.classtypeTitle)
					})
					
					this.cCList = list
				}).finally((res) => {
					uni.hideLoading()
				})
			},
			getOrderInfo(){
				let param = {
					paymentYear: this.info.yearId,
					paymentSeason: this.info.jjId,
					campusId: this.info.schoolId,
					classtypeId: this.info.classTypeId,
					userid: this.info.teacherId,
					studentName: this.info.student,
					pageSize: this.ps,
					pageNum: this.pi
				}
				let that = this
				uni.showLoading()
				reqyestHttp("open.api.school.wx.order", param).then((res) => {
					let info = res.data
					console.log("获取订单列表", info)
					this.show = true
					
					this.pages = info.total > this.ps ? Math.ceil(info.total % this.ps) : 1
					
					let list = info.records
					let lists = []
					list.map((item) => {
						item.cTime = formatterDate(item.createTime)
						lists.push(item)
					})
					if(parseInt(this.pages) >= this.pi){
						this.pi ++
						this.orderList = this.orderList.concat(lists)
					}else{
						
					}
				}).finally((res) => {
					uni.hideLoading()
				})
			},
			goDetail(item){
				uni.navigateTo({
					url: '/pages/home/kt-order-detail?info=' + JSON.stringify(item)
				})
			},
			reLoadOrderInfo(){
				this.pi = 1
				this.orderList = []
				this.getOrderInfo()
			}
		},
		onPullDownRefresh() {
			this.pi = 1
			this.orderList = []
			this.getOrderInfo()
			uni.stopPullDownRefresh()
		},
		onReachBottom(){
			console.log("加载更多")
			this.getOrderInfo()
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
	.row-view-b{
		display: flex;
		flex-direction: row;
		justify-content: space-between;
	}
	.cls-view-c{
		background: #F6F7FA;
		padding: 0 24rpx 24rpx 24rpx;
	}
	.cls-view{
		display: flex;
		flex-direction: column;
		border-radius: 24rpx;
		background: #FFFFFF;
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
	.row-item-left{
		width: 140rpx;
	}
	.color-333{
		color: #333;
		margin-left: 40rpx;
	}
	.head-img{
		width: 180rpx;
		height: 240rpx;
	}
	
	
	
	.row-view{
		display: flex;
		flex-direction: row;
		align-items: center;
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
	
	.btn-view{
		padding: 12rpx 20rpx;
		font-size: 24rpx;
		border-radius: 10rpx;
		color: #333;
		border: solid 1rpx #25C86F;
		text-align: center;
	}
	
	.login-input{
		font-size: 28rpx;
		color: #333333;
		text-align: right;
	}
	
	.icon-img{
		width: 18rpx;
		height: 30rpx;
		margin-left: 10rpx;
	}
</style>
