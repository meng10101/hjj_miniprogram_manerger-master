<template>
	<view class="container" v-if="show">
		
		<scroll-view scroll-y style="height: 90vh;">
			<view class="kt-view">
				<view class="row-view-b">
					<view style="color: #666;">课堂名称</view>
					<text style="width: 76%; color: #25C86F;">{{ktInfo.title}}</text>
				</view>
				
				<view class="row-view-b" style="margin-top: 20rpx;">
					<view style="color: #666;">课堂时间</view>
					<text>{{ktInfo.classTime}}</text>
				</view>
			</view>
			
			<view class="cls-view" v-for="(item, index) in ktList" :key="index">
				
				<view class="row-view-b" @click="chooseItem(item)">
					<view class="ite-views" style="display: flex; justify-content: center;align-items: center;">
						<image v-if="item.check" class="image-check" src="/static/rb_checked.png"></image>
						<image v-else class="image-check" src="/static/rb_normal.png"></image>
					</view>
					<view class="ite-views-r">
						<view class="row-view-b" style="align-items: center;">
							<view class="item-o-l">
								<view style="width: 180rpx;">学生姓名</view>
								<view class="ite-viewss">{{item.studentName}}</view>
							</view>
							
							<view v-if="item.exchangeScheduleInfo">
								<view v-if="item.exchangeScheduleInfo.participationStatus == 'OUT'">
									<text style="font-size: 30rpx; border-radius: 8rpx; background: #FF0000; padding: 2rpx 10rpx; font-weight: 600; color: #FFF;">调出</text>
								</view>
								
								<view v-if="item.exchangeScheduleInfo.participationStatus == 'JOIN'">
									<text style="font-size: 30rpx; border-radius: 8rpx; background: #25C86F; padding: 2rpx 10rpx; font-weight: 600; color: #FFF;">调入</text>
								</view>
							</view>
						</view>
						<view class="item-o-l" style="margin-top: 20rpx;">
							<view style="width: 130rpx;">出勤情况</view>
							<view class="ite-viewss" v-if="item.attendanceStatus">
								<text style="color: #25C86F;" v-if="item.attendanceStatus=='attendance'">{{item.attendanceStatusDesc}}</text>
								<text style="color: #FF0000;" v-else>{{item.attendanceStatusDesc}}</text>
							</view>
							<view class="ite-viewss" style="color: #FF0000;" v-else>未考勤</view>
						</view>
						<view class="item-o-l" style="margin-top: 20rpx;" v-if="false">
							<view style="width: 130rpx;">课堂点评</view>
							<view class="ite-viewss" v-if="item.courseComment">{{item.courseComment}}</view>
							<view class="ite-viewss" style="color: #FF0000;" v-else>未点评</view>
						</view>
						<view class="item-o-l" style="margin-top: 20rpx;">
							<view style="width: 130rpx;">课堂评分</view>
							<view class="ite-viewss" style="color: #25C86F;" v-if="item.points">{{item.points}}</view>
							<view class="ite-viewss" style="color: #FF0000;" v-else>未评分</view>
						</view>
						<view class="item-o-l" style="margin-top: 20rpx; font-size: 28rpx;" v-if="item.exchangeScheduleInfo">
							<view v-if="item.exchangeScheduleInfo && item.exchangeScheduleInfo.participationStatus == 'OUT'">
								<text style="font-size: 30rpx; border-radius: 8rpx; background: #FF0000; padding: 2rpx 10rpx; font-weight: 600; color: #FFF; margin-right: 20rpx;">调出到</text>{{item.exchangeScheduleInfo.exchangeClassSchedule.date}}日 第{{item.exchangeScheduleInfo.exchangeClassSchedule.courseOrder}}节 {{item.exchangeScheduleInfo.exchangeClassSchedule.className}}
							</view>
							
							<view v-if="item.exchangeScheduleInfo && item.exchangeScheduleInfo.participationStatus == 'JOIN'">
								从{{item.exchangeScheduleInfo.exchangeClassSchedule.date}}日 第{{item.exchangeScheduleInfo.exchangeClassSchedule.courseOrder}}节 {{item.exchangeScheduleInfo.exchangeClassSchedule.className}}
								<text style="font-size: 30rpx; border-radius: 8rpx; background: #25C86F; padding: 2rpx 10rpx; font-weight: 600; color: #FFF; margin-left: 20rpx;">调入</text>
							</view>
						</view>
						<view style="display: flex; flex-direction: row-reverse;" v-if="item.attendanceStatus && !item.exchangeScheduleInfo">
							<view class="order-btn-left" @click.stop="ktPf(item)">课堂评分</view>
						</view>
						<view style="display: flex; flex-direction: row-reverse;" v-if="item.attendanceStatus && (item.exchangeScheduleInfo && item.exchangeScheduleInfo.participationStatus == 'JOIN')">
							<view class="order-btn-left" @click.stop="ktPf(item)">课堂评分</view>
						</view>
					</view>
				</view>
			</view>
			<view style="height: 24rpx;"></view>
		</scroll-view>
		
		<view class="order-bottom">
			<view class="order-oper">
				<view class="order-all" @click="chooseAll">
					<image class="image-check" v-if="allCh" src="/static/rb_checked.png"></image>
					<image class="image-check" v-else src="/static/rb_normal.png"></image>
					<text style="margin-left: 20rpx;">全选</text>
				</view>
				<view class="row-view">
					<view class="order-btn-left" @click="ktKq">课堂考勤</view>
					<view class="order-btn" v-if="false" @click="ktDp">课堂点评</view>
				</view>
			</view>
		</view>
		
		<view v-if="showKq">
			<u-overlay :show="showKq">
				<view class="kq-view">
					<view class="kq-title">考勤</view>
					<view class="phone-item">
						<view class="phone-code">
							<view class="phone-code-left">
								<view>选择考勤</view>
								<picker @change="sureKqChange" :range="cKqList">
									<input :value="info.kqContent" class="login-input" disabled maxlength="20" placeholder="选择考勤" type="text"/>
								</picker>
							</view>
							<image class="icon-img" src="/static/right_back.png"></image>
						</view>
					</view>
					
					<view class="row-view-b" style="margin-top: 40rpx; padding: 0 40rpx;">
						<view class="order-btn-left" style="padding: 12rpx 80rpx;" @click="showKq = false">取消</view>
						<view class="order-btn" style="padding: 12rpx 80rpx;" @click="sureKq">确定</view>
					</view>
				</view>
			</u-overlay>
		</view>
		
		<view v-if="showDp">
			<u-overlay :show="showDp">
				<view class="dp-view">
					<view class="kq-title">课堂点评</view>
					<view class="phone-item">
						<view class="phone-code">
							<view class="phone-code-left">
								<view>课堂纪律</view>
								<picker @change="sureKtJLChange" :range="cKtZJList">
									<input :value="info.ktJL" class="login-input" disabled placeholder="选择课堂纪律" type="text"/>
								</picker>
							</view>
							<image class="icon-img" src="/static/right_back.png"></image>
						</view>
					</view>
					
					<view class="phone-item">
						<view class="phone-code">
							<view class="phone-code-left">
								<view>学习效果</view>
								<picker @change="sureKtXGChange" :range="cKtXGList">
									<input :value="info.ktXG" class="login-input" disabled placeholder="选择学习效果" type="text"/>
								</picker>
							</view>
							<image class="icon-img" src="/static/right_back.png"></image>
						</view>
					</view>
					
					<view class="phone-item">
						<view class="phone-code">
							<view class="phone-code-left">
								<view>作业情况</view>
								<picker @change="sureKtZYChange" :range="cKtZYList">
									<input :value="info.ktZY" class="login-input" disabled placeholder="选择作业情况" type="text"/>
								</picker>
							</view>
							<image class="icon-img" src="/static/right_back.png"></image>
						</view>
					</view>
					
					<view class="phone-item">
						<view class="phone-code">
							<view class="phone-code-left">
								<view>其他情况</view>
								<input :value="info.ktOther" class="login-input" @input="onOtherInput" maxlength="60" placeholder="其他情况" type="text"/>
							</view>
						</view>
					</view>
					
					<view class="phone-item">
						<view class="phone-code">
							<view class="phone-code-left">
								<view>老师建议</view>
								<input :value="info.ktSuggestion" class="login-input" @input="onSuggestionInput" maxlength="60" placeholder="老师建议" type="text"/>
							</view>
						</view>
					</view>
					
					<view class="row-view-b" style="margin-top: 40rpx; padding: 0 40rpx;">
						<view class="order-btn-left" style="padding: 12rpx 80rpx;" @click="showDp = false">取消</view>
						<view class="order-btn" style="padding: 12rpx 80rpx;" @click="sureDp">提交</view>
					</view>
				</view>
			</u-overlay>
		</view>
	</view>
</template>

<script>
	import {reqyestHttp} from "@/api/request.js"
	import {getDate, checkDate, formatterDate} from "@/utils/formatter.js"
	export default {
		data() {
			return {
				show: false,
				ktList: [],
				info: {
					kqContent: "",
					kqContentId: "",
					
					ktJL: "",
					ktJLId: "",
					ktXG: "",
					ktXGId: "",
					ktZY: "",
					ktZYId: "",
					ktOther: "",
					ktSuggestion: ""
				},
				
				ps: 40,
				pi: 1,
				
				pages: 0,
				
				ktInfo: {},
				ktId: "",
				
				allCh: false,
				
				showKq: false,
				kqList: [],
				cKqList: [],
				
				showDp: false,
				ktZJList: [],
				cKtZJList: [],
				ktXGList: [],
				cKtXGList: [],
				ktZYList: [],
				cKtZYList: []
			}
		},
		onLoad(option) {
			let data = JSON.parse(option.info)
			console.log("课堂信息", data)
			this.ktInfo = data
			this.ktId = data.teacherCourseId
		},
		mounted() {

		},
		onShow() {
			this.pi = 1
			this.ktList = []
			this.getKqResultList()
		},
		methods: {
			getKtInfo(){
				let that = this
				uni.showLoading()
				reqyestHttp("open.api.school.wx.myCourse.students", this.ktId).then((res) => {
					let info = res.data
					console.log("获取课堂学员", info)
					this.show = true
					
					this.pages = info.total > this.ps ? Math.ceil(info.total % this.ps) : 1
					
					let list = info.rows
					let lists = []
					list.map((item) => {
						that.kqList.map((ii) => {
							if(ii.dictValue == item.attendanceStatus){
								item.attendanceStatusDesc = ii.dictLabel
							}
						})
						item.check = false
						lists.push(item)
					})
					if(parseInt(this.pages) >= this.pi){
						this.pi ++
						this.ktList = this.ktList.concat(lists)
					}else{
						
					}
					this.$forceUpdate()
				}).finally((res) => {
					uni.hideLoading()
				})
			},
			getKqResultList(){
				let that = this
				reqyestHttp("open.api.system.dictdata.selectbytype", "student_attendance_status").then((res) => {
					let info = res.data
					console.log("获取考勤结果", info)
					
					this.kqList = info
					
					let list = []
					this.kqList.map((item) => {
						list.push(item.dictLabel)
					})
					this.cKqList = list
					
					// this.getKtJLList()
					this.getKtInfo()
				})
			},
			getKtJLList(){
				let that = this
				reqyestHttp("open.api.system.dictdata.selectbytype", "school_student_comment_discipline").then((res) => {
					let info = res.data
					console.log("获取课堂纪律结果", info)
					
					this.ktZJList = info
					
					let list = []
					this.ktZJList.map((item) => {
						list.push(item.dictLabel)
					})
					this.cKtZJList = list
					
					this.getKtXGList()
				})
			},
			getKtXGList(){
				let that = this
				reqyestHttp("open.api.system.dictdata.selectbytype", "school_student_comment_quality").then((res) => {
					let info = res.data
					console.log("获取课堂效果结果", info)
					
					this.ktXGList = info
					
					let list = []
					this.ktXGList.map((item) => {
						list.push(item.dictLabel)
					})
					this.cKtXGList = list
					
					this.getKtZYList()
				})
			},
			getKtZYList(){
				let that = this
				reqyestHttp("open.api.system.dictdata.selectbytype", "school_student_comment_exercises").then((res) => {
					let info = res.data
					console.log("获取课堂作业结果", info)
					
					this.ktZYList = info
					
					let list = []
					this.ktZYList.map((item) => {
						list.push(item.dictLabel)
					})
					this.cKtZYList = list
				})
			},
			onOtherInput(val){
			  this.info.ktOther = val.target.value
			},
			onSuggestionInput(val){
			  this.info.ktSuggestion = val.target.value
			},
			sureKtJLChange(val){
				let index = val.detail.value
				this.info.ktJL = this.ktZJList[index].dictLabel
				this.info.ktJLId = this.ktZJList[index].dictValue
			},
			sureKtXGChange(val){
				let index = val.detail.value
				this.info.ktXG = this.ktXGList[index].dictLabel
				this.info.ktXGId = this.ktXGList[index].dictValue
			},
			sureKtZYChange(val){
				let index = val.detail.value
				this.info.ktZY = this.ktZYList[index].dictLabel
				this.info.ktZYId = this.ktZYList[index].dictValue
			},
			sureKqChange(val){
				let index = val.detail.value
				this.info.kqContent = this.kqList[index].dictLabel
				this.info.kqContentId = this.kqList[index].dictValue
			},
			chooseItem(item){
				console.log("选择学员", item)
				if(item.exchangeScheduleInfo && item.exchangeScheduleInfo.participationStatus == "OUT"){
					return
				}
				this.ktList.map((ii)=>{
					if(ii.studentId == item.studentId){
						ii.check = !ii.check
					}
				})
				this.showContent()
			},
			chooseAll(){
				if(this.allCh){
					this.ktList.map((item)=>{
						item.check = false
					})
				}else{
					this.ktList.map((item)=>{
						item.check = true
						if(item.exchangeScheduleInfo && item.exchangeScheduleInfo.participationStatus == "OUT"){
							item.check = false
						}
					})
				}
				this.showContent()
			},
			showContent(){
				let cList = []
				let inList = []
				this.ktList.map((ii)=>{
					if(ii.exchangeScheduleInfo && ii.exchangeScheduleInfo.participationStatus == "OUT"){
					}else{
						inList.push(ii)
					}
					
					if(ii.check){
						cList.push(ii)
					}
				})
				
				if(inList.length == cList.length){
					this.allCh = true
				}else{
					this.allCh = false
				}
				
			},
			ktPf(item){ //评分
				uni.navigateTo({
					url: "/pages/home/kt-pf?sId=" + item.studentId + "&tId=" + this.ktId + "&date=" + item.courseDate
				})
			},
			ktKq(){
				let cList = []
				this.ktList.map((ii)=>{
					if(ii.check){
						cList.push(ii.studentId)
					}
				})
				
				if(cList.length == 0){
					uni.showToast({
						title: '请先选择需要考勤的学员',
						icon: 'none'
					});
					return;
				}
				this.showKq = true
			},
			sureKq(){
				this.kqApply()
			},
			ktDp(){
				let cList = []
				this.ktList.map((ii)=>{
					if(ii.check){
						cList.push(ii.studentId)
					}
				})
				
				let that = this
				if(cList.length == 0){
					uni.showToast({
						title: '请先选择需要考勤的学员',
						icon: 'none'
					});
					return;
				}
				this.showDp = true
			},
			sureDp(){
				this.dpApply()
			},
			kqApply(){
				let cList = []
				this.ktList.map((ii)=>{
					if(ii.check){
						cList.push(ii.studentId)
					}
				})
				
				let that = this
				if(cList.length == 0){
					uni.showToast({
						title: '请先选择需要考勤的学员',
						icon: 'none'
					});
					return;
				}
				if(this.info.kqContentId.length == 0){
					uni.showToast({
						title: '请选择考勤内容',
						icon: 'none'
					});
					return;
				}
				
				let param = {
					campusId: this.ktInfo.campusId,
					classId: this.ktInfo.classId,
					courseId: this.ktInfo.courseId,
					teacherId: this.ktInfo.teacherId,
					classtypeId: this.ktInfo.classtypeId,
					courseDate: this.ktInfo.date,
					courseOrder: this.ktInfo.classOrder,
					attendanceStatus: this.info.kqContentId,
					studentIds: cList
				}
				
				reqyestHttp("open.api.school.wx.myCourse.students.batchAttendance", param).then((res) => {
					let info = res.data
					console.log("考勤", info)
					this.showKq = false
					let msg = "考勤成功"
					uni.showModal({
						title: '提示',
						content: msg,
						showCancel: false,
						success: function (res) {
							if (res.confirm) {
								that.reLoadKtInfo()
							}
						}
					});
				}).finally((res) => {
					uni.hideLoading()
				})
			},
			dpApply(){
				let cList = []
				this.ktList.map((ii)=>{
					if(ii.check){
						cList.push(ii.studentId)
					}
				})
				
				let that = this
				if(cList.length == 0){
					uni.showToast({
						title: '请先选择需要考勤的学员',
						icon: 'none'
					});
					return;
				}
				
				if(this.info.ktJLId.length == 0){
					uni.showToast({
						title: '请选择课堂纪律',
						icon: 'none'
					});
					return;
				}
				if(this.info.ktXGId.length == 0){
					uni.showToast({
						title: '请选择课堂效果',
						icon: 'none'
					});
					return;
				}
				if(this.info.ktZYId.length == 0){
					uni.showToast({
						title: '请选择课堂作业',
						icon: 'none'
					});
					return;
				}
				
				let pData = {
					discipline: this.info.ktJLId,
					quality: this.info.ktXGId,
					exercises: this.info.ktZYId,
					other: this.info.ktOther,
					suggest: this.info.ktSuggestion
				}
				
				let param = {
					campusId: this.ktInfo.campusId,
					classId: this.ktInfo.classId,
					courseId: this.ktInfo.courseId,
					teacherId: this.ktInfo.teacherId,
					classtypeId: this.ktInfo.classtypeId,
					courseDate: this.ktInfo.date,
					courseOrder: this.ktInfo.classOrder,
					courseFields: pData,
					studentIds: cList
				}
				
				reqyestHttp("open.api.school.wx.myCourse.students.batchComment", param).then((res) => {
					let info = res.data
					console.log("点评", info)
					this.showDp = false
					let msg = "点评成功"
					uni.showModal({
						title: '提示',
						content: msg,
						showCancel: false,
						success: function (res) {
							if (res.confirm) {
								that.reLoadKtInfo()
							}
						}
					});
				}).finally((res) => {
					uni.hideLoading()
				})
			},
			reLoadKtInfo(){
				this.allCh = false
				this.pi = 1
				this.ktList = []
				this.getKtInfo()
			}
		},
		onPullDownRefresh() {
			this.ktList = []
			this.getKtInfo()
			uni.stopPullDownRefresh()
		},
	}
</script>

<style>
	.container{
		width: 100vw;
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
		border-radius: 10rpx;
		background: #FFFFFF;
		margin: 24rpx;
		padding: 24rpx;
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
		align-items: center;
		font-size: 28rpx;
		color: #333;
		padding: 24rpx 0;
	}
	.ite-view{
		width: 50%;
		text-align: center;
		font-size: 24rpx;
	}
	.ite-views{
		width: 10%;
		text-align: center;
		font-size: 24rpx;
	}
	.ite-viewss{
		width: 70%;
		color: #333;
		font-weight: 580;
		margin-left: 24rpx;
	}
	.ite-views-r{
		width: 86%;
		font-size: 28rpx;
	}
	.btn-view{
		padding: 12rpx 20rpx;
		font-size: 24rpx;
		border-radius: 10rpx;
		color: #333;
		border: solid 1rpx #25C86F;
		text-align: center;
	}
	
	.change-view{
		font-size: 24rpx;
		color: #FF0000;
	}
	.cancel-change{
		font-size: 22rpx;
		color: #FF0000;
		padding: 2rpx 12rpx;
		border-radius: 20rpx;
		border: solid 1rpx #FF0000;
	}
	
	.order-bottom{
		position: absolute;
		bottom: 0rpx;
		width: 100%;
		color: #333333;
		margin-top: 20rpx;
		background: #FFFFFF;
	}
	.order-oper{
		display: flex;
		flex-direction: row;
		justify-content: space-between;
		margin: 16rpx 24rpx;
	}
	.order-all{
		display: flex;
		flex-direction: row;
		align-items: center;
	}
	.order-btn-left{
		font-size: 28rpx;
		color: #25C86F;
		border-radius: 10rpx;
		padding: 12rpx 24rpx;
		margin-right: 20rpx;
		background: #FFF;
		border: solid 1rpx #25C86F;
	}
	.order-btn{
		font-size: 28rpx;
		color: #ffffff;
		border-radius: 10rpx;
		padding: 12rpx 24rpx;
		background: #25C86F;
		border: solid 1rpx #25C86F;
	}
	.image-check{
		width: 40rpx;
		height: 40rpx;
	}
	
	.order-image{
		padding: 24rpx;
	}
	
	.login-input{
		font-size: 28rpx;
		color: #333333;
		margin-left: 60rpx;
	}
	.phone-item{
		color: #333333;
		padding: 40rpx;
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
		justify-content: space-between;
	}
	.icon-img{
		width: 18rpx;
		height: 30rpx;
	}
	
	.dp-view{
		width: 80%;
		height: 880rpx;
		background: #FFF;
		border-radius: 12rpx;
		margin: auto;
		display: flex;
		flex-direction: column;
	}
	.kq-view{
		width: 80%;
		height: 380rpx;
		background: #FFF;
		border-radius: 12rpx;
		margin: auto;
		display: flex;
		flex-direction: column;
	}
	.kq-title{
		font-size: 32rpx;
		color: #333;
		height: 88rpx;
		font-weight: 600;
		line-height: 88rpx;
		text-align: center;
	}
	
	.item-o-l{
		display: flex;
		flex-direction: row;
		font-size: 30rpx;
		color: #666;
	}
</style>
