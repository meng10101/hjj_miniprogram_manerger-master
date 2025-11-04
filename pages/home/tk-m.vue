<template>
	<view class="container" v-if="show">
		
		<view class="kt-view">
			<view class="row-view-b">
				<view style="color: #666;">校区</view>
				<picker @change="chooseSchool" :range="cSchoolList">
					<view style="width: 560rpx; display: flex;flex-direction: row-reverse; align-items: center;">
						<image class="icon-img" src="/static/right_back.png"></image>
						<view style="color: #25C86F;">{{info.school || "全部"}}</view>
					</view>
				</picker>
			</view>
			
			<view class="row-view-b" style="margin-top: 20rpx;">
				<view style="color: #666;">班型</view>
				<picker @change="chooseClassType" :range="cCList">
					<view style="width: 560rpx; display: flex;flex-direction: row-reverse; align-items: center;">
						<image class="icon-img" src="/static/right_back.png"></image>
						<view style="color: #25C86F;">{{info.classType || "全部"}}</view>
					</view>
				</picker>
			</view>
			
			<view class="row-view-b" style="margin-top: 20rpx;">
				<view style="color: #666;">班级</view>
				<picker @change="chooseClass" :range="cClassList">
					<view style="width: 560rpx; display: flex;flex-direction: row-reverse; align-items: center;">
						<image class="icon-img" src="/static/right_back.png"></image>
						<view style="color: #25C86F;">{{info.class || "全部"}}</view>
					</view>
				</picker>
			</view>
			
			<view class="row-view-b" style="margin-top: 20rpx;">
				<view style="color: #666;">上课时间</view>
				<view class="row-view">
					<picker :value="info.startDate" @change="bindStartDateChange" mode="date">
						<text>{{info.startDate || '请选择'}}</text>
					</picker>
					<text style="margin: 0 12rpx;">至</text>
					<picker :value="info.endDate" @change="bindEndDateChange" mode="date">
						<text>{{info.endDate || '请选择'}}</text>
					</picker>
				</view>
			</view>
		</view>
		
		<view>
			<view class="empty-item" v-if="ktList.length == 0">
				<image class="empty-image" src="/static/null.png"></image>
				<view style="margin-top: 10rpx;">暂无信息</view>
			</view>
			
			<view class="cls-view-c" v-else v-for="(item, index) in ktList" :key="index">
				<view class="cls-view">
					<view class="row-view-center">
						<view>
							<view class="row-item">
								<view class="row-item-left">课堂名称</view>
								<view class="color-333">{{item.title}}</view>
							</view>
							<view class="row-item">
								<view class="row-item-left">班型</view>
								<view class="color-333">{{item.classType}}</view>
							</view>
							<view class="row-item">
								<view class="row-item-left">班级</view>
								<view class="color-333">{{item.className}}</view>
							</view>
							<view class="row-item">
								<view class="row-item-left">课程时间</view>
								<view class="color-333">{{item.classTime}}</view>
							</view>
							
							<view class="row-item">
								<view class="row-item-left">课程顺序</view>
								<view class="color-333">第{{item.classOrder}}节</view>
							</view>
							
						</view>
					</view>
					
					<view class="row-item" style="flex-direction: row-reverse;">
						<view class="btn-view" @click="onTk(item)">学员调课</view>
						<view class="order-btn-left" @click="onQj(item)">学员请假</view>
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import {reqyestHttp} from "@/api/request.js"
	import {getDate, formatterDate, getQMonthDate} from "@/utils/formatter.js"
	export default {
		data() {
			return {
				show: false,
				list: [],
				
				student: {},
				
				ktList: [],
				ps: 40,
				pi: 1,
				
				pages: 0,
				
				info: {
					school: "",
					schoolId: "",
					classType: "",
					classTypeId: "",
					class: "",
					classId: "",
					startDate: "",
					endDate: ""
				},
				
				cList: [],
				cCList: [],
				schoolList: [],
				cSchoolList: [],
				classList: [],
				cClassList: []
			}
		},
		onLoad() {

		},
		mounted() {
			this.student = uni.getStorageSync("student-info")
			this.info.endDate = this.getDate("date")
			this.info.startDate = getQMonthDate(this.info.endDate)
			
			uni.showLoading()
			this.getSchoolList()
			this.getClassDataList()
			this.getKtInfo()
		},
		onShow() {
			
		},
		methods: {
			getDate(type) {
				const date = new Date();
				let year = date.getFullYear();
				let month = date.getMonth() + 1;
				let day = date.getDate();
				
				let Hour = (date.getHours() < 10 ? '0' + date.getHours() : date.getHours());
				let Minute = (date.getMinutes() < 10 ? '0' + date.getMinutes() : date.getMinutes());
				
				if (type === 'date') {
					month = month > 9 ? month : '0' + month;
					day = day > 9 ? day : '0' + day;
					return  `${year}-${month}-${day}`;
				} else if (type === 'time') {
					return `${Hour}:${Minute}`;
				}
			},
			getClassDataList(){
				let param = {
					className: "",
					campusId: "",   //this.info.schoolId,
					classtypeId: "",   //this.info.classTypeId,
					actualStartTime: "",   //this.info.classId,
					actualEndTime: "",   //this.info.startDate,
					timePeriodStart: "",   //this.info.endDate,
					timePeriodEnd: "",
					startDate: "",
					endDate: "",
					pageSize: this.ps,
					pageNum: 1
				}
				reqyestHttp("open.api.school.wx.myCourse.class.page", param).then((res) => {
					let info = res.data.rows || []
					console.log("获取班级", info)
					
					this.classList = info
					
					let list = []
					list.push("全部")
					this.classList.map((item) => {
						list.push(item.className)
					})
					this.cClassList = list
				})
			},
			bindStartDateChange(e){
				console.log(e)
				this.info.startDate = e.detail.value
				
				this.reLoadKtInfo()
			},
			bindEndDateChange(e){
				console.log(e)
				this.info.endDate = e.detail.value
				
				this.reLoadKtInfo()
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
				
				this.reLoadKtInfo()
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
				
				this.reLoadKtInfo()
			},
			chooseClass(val){
				let index = val.detail.value
				
				if(index == 0){
					this.info.class = "全部"
					this.info.classId = ""
				}else{
					this.info.class = this.classList[index - 1].className
					this.info.classId = this.classList[index - 1].classId
				}
				
				this.reLoadKtInfo()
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
					list.push("全部")
					this.schoolList.map((item) => {
						list.push(item.name)
					})
					
					this.cSchoolList = list
					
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
			getKtInfo(){
				let param = {
					campusId: this.info.schoolId,
					classtypeId: this.info.classTypeId,
					classId: this.info.classId,
					actualStartTime: this.info.startDate,
					actualEndTime: this.info.endDate,
					pageSize: this.ps,
					pageNum: this.pi
				}
				let that = this
				uni.showLoading()
				reqyestHttp("open.api.school.wx.myCourse", param).then((res) => {
					let info = res.data
					console.log("获取课堂列表", info)
					this.show = true
					
					this.pages = info.total > this.ps ? Math.ceil(info.total % this.ps) : 1
					
					let list = info.records
					let lists = []
					list.map((item) => {
						item.sDate = formatterDate(item.actualStartTime)
						item.eDate = formatterDate(item.actualEndTime)
						
						lists.push(item)
					})
					if(parseInt(this.pages) >= this.pi){
						this.pi ++
						this.ktList = this.ktList.concat(lists)
					}else{
						
					}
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
			onTk(item){
				uni.navigateTo({
					url: '/pages/home/tk-list'
				})
			},
			onQj(item){
				
			},
			reLoadKtInfo(){
				this.pi = 1
				this.ktList = []
				this.getKtInfo()
			}
		},
		onPullDownRefresh() {
			this.pi = 1
			this.ktList = []
			this.getKtInfo()
			uni.stopPullDownRefresh()
		},
		onReachBottom(){
			console.log("加载更多")
			this.getKtInfo()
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
		width: 180rpx;
	}
	.color-333{
		color: #333;
		width: 76%;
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
		font-size: 28rpx;
	}
	.ite-views{
		width: 20%;
		text-align: center;
		font-size: 28rpx;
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
		font-size: 26rpx;
		border-radius: 10rpx;
		color: #FFF;
		background: #25C86F;
		border: solid 1rpx #25C86F;
		text-align: center;
	}
	.order-btn-left{
		font-size: 26rpx;
		color: #25C86F;
		border-radius: 10rpx;
		padding: 12rpx 20rpx;
		margin-right: 20rpx;
		background: #FFF;
		border: solid 1rpx #25C86F;
	}
	.icon-img{
		width: 18rpx;
		height: 30rpx;
		margin-left: 10rpx;
	}
</style>
