<template>
	<view class="container" v-if="show">
		
		<view class="cls-view">
			<view class="row-view-center">
				<view>
					<view class="row-item">
						<view>学生姓名</view>
						<view class="color-333">{{student.studentProfile.realName}}</view>
					</view>
					<view class="row-item">
						<view>学生性别</view>
						<view class="color-333">{{student.studentProfile.sexDesc}}</view>
					</view>
					<view class="row-item">
						<view>就读年级</view>
						<view class="color-333">{{student.studentProfile.gradeDesc}}</view>
					</view>
				</view>
				
				<image class="head-img" :src="student.studentProfile.photoUrl || '/static/defaul_h.png'" @click="openImg"></image>
			</view>
			
			<view class="row-item">
				<view class="item-left-view">学生简介</view>
				<view class="color-333" style="margin-left: 50rpx;">{{student.studentProfile.intro || "暂无"}}</view>
			</view>
		</view>
		
		<view class="content-view">
			<view class="row-view-center line-view">
				<view class="row-view">
					<view style="color: #666;">课堂纪律：</view>
					<u-rate size="24" minCount="0" allowHalf active-color="#25C86F" inactive-color="#b2b2b2" v-model="info.ktScore"></u-rate>
				</view>
				<image class="question" src="/static/ic_question.png" @click="lookRule(1)"></image>
			</view>
			<view class="row-view-center line-view">
				<view class="row-view">
					<view style="color: #666;">学习效果：</view>
					<u-rate size="24" minCount="0" allowHalf active-color="#25C86F" inactive-color="#b2b2b2" v-model="info.xxScore"></u-rate>
				</view>
				<image class="question" src="/static/ic_question.png" @click="lookRule(2)"></image>
			</view>
			<view class="line-view">
				<text style="color: #666;">作业得分/满分：</text>
				<text class="score-view">{{student.commentData.contest.currentPoints}}分/{{student.commentData.contest.totalPoints}}分</text>
			</view>
			
			<view class="row-view line-view" style="align-items: center; justify-content: space-between;">
				<view class="row-view" style="align-items: center; width: 92%;">
					<view style="color: #666;">其他情况：</view>
					<input :value="info.other" style="width: 70%;" @input="onOtherInput" maxlength="60" placeholder="只填写重要的情况" type="text"/>
				</view>
				<image class="question" src="/static/ic_question.png" @click="lookRule(3)"></image>
			</view>
			
			<view class="row-view line-view" style="align-items: center;">
				<view style="color: #666;">老师建议：</view>
				<input :value="info.teacherSug" style="width: 70%;" @input="onSuggestionInput" maxlength="100" placeholder="填写学习建议" type="text"/>
			</view>
			
			<view class="row-view-center line-view">
				<view style="color: #666;">加分项：</view>
				<view class="row-view" style="align-items: center;" @click="chooseScore(1)">
					<text class="line-text" style="color: #25C86F;font-weight: 600;" v-if="info.addScore > 0">+{{info.addScore}}分</text>
					<text class="line-text" v-else>请选择加分项</text>
					<image class="icon-img" src="/static/right_back.png"></image>
				</view>
			</view>
			
			<view class="row-view-center line-view">
				<view style="color: #666;">减分项：</view>
				<view class="row-view" style="align-items: center;" @click="chooseScore(2)">
					<text class="line-text" style="color: #FF0000; font-weight: 600;" v-if="info.mScore > 0">-{{info.mScore}}分</text>
					<text class="line-text" v-else>请选择减分项</text>
					<image class="icon-img" src="/static/right_back.png"></image>
				</view>
			</view>
			
			<view class="row-view-center" style="justify-content: center;margin-top: 40rpx;">
				<view class="btn-view" @click="submitInfo">确认</view>
			</view>
		</view>
		
		<u-modal :show="showModal" :title="title" :content='content' @confirm="showModal = false"></u-modal>
		
		<view v-if="aShow">
			<u-overlay :show="aShow">
				<view class="kq-view">
					<view class="kq-title" v-if="currentIndex == 1">加分项</view>
					<view class="kq-title" v-else>减分项</view>
					<scroll-view scroll-y style="height: 800rpx;">
						<view class="phone-item" v-for="(it, ii) in currentList" :key="ii">
							<view class="item-title">{{it.classifyDisplay}}</view>
							<view class="money-r-view">
								<view style="width: 47%; margin-bottom: 24rpx;" v-for="(item, index) in it.items" :key="index" @click="chooceAddItem(item)">
									<view class="money-item" v-if="!item.check">
										<text v-if="currentIndex == 1">{{item.ruleName}}(+{{item.points}})</text>
										<text v-else>{{item.ruleName}}(-{{item.points}})</text>
									</view>
									<view class="money-item select" v-else>
										<text v-if="currentIndex == 1">{{item.ruleName}}(+{{item.points}})</text>
										<text v-else>{{item.ruleName}}(-{{item.points}})</text>
									</view>
								</view>
							</view>
						</view>
					</scroll-view>
					
					<view class="row-view-b" style="margin-top: 20rpx; padding: 0 80rpx;">
						<view class="order-btn-left" style="padding: 12rpx 80rpx;" @click="cancelAdd">取消</view>
						<view class="order-btn" style="padding: 12rpx 80rpx;" @click="sureAdd">确定</view>
					</view>
				</view>
			</u-overlay>
		</view>
	</view>
</template>

<script>
	import {reqyestHttp} from "@/api/request.js"
	export default {
		data() {
			return {
				show: false,
				stuId: "",
				teacherId: "",
				tDate: "",
				
				student: {},
				
				info: {
					studentId: "",
					ktScore: "",
					xxScore: "",
					other: "",
					teacherSug: "",
					addScore: "",
					mScore: ""
				},
				
				aShow: false,
				
				addScoreList: [],
				minScoreList: [],
				currentList: [],
				currentIndex: 1,
				chooseList: [],
				
				showModal: "",
				title: "",
				content: ""
			}
		},
		onLoad(option) {
			this.stuId = option.sId
			this.teacherId = option.tId
			this.tDate = option.date
		},
		mounted() {
			this.getStudentPFInfo()
		},
		methods: {
			onOtherInput(val){
			  this.info.other = val.target.value
			},
			onSuggestionInput(val){
			  this.info.teacherSug = val.target.value
			},
			getStudentPFInfo(){
				let param = {
					studentId: this.stuId,
					teacherCourseId: this.teacherId
				}
				let that = this
				uni.showLoading()
				reqyestHttp("open.api.school.wx.myCourse.students.comment.get", param).then((res) => {
					let info = res.data
					console.log("获取评分信息", info)
					this.student = info
				
					this.info.ktScore = parseFloat(info.commentData.discipline.score) / 2
					this.info.xxScore = parseFloat(info.commentData.efficiency.score) / 2
					this.info.other = info.commentData.other.text
					this.info.teacherSug = info.commentData.suggest.text
					
					this.getSexList()
					this.getAddRule()
				}).finally((res) => {
					uni.hideLoading()
				})
			},
			getSexList(){
				let that = this
				reqyestHttp("open.api.system.dictdata.selectbytype", "sys_user_sex").then((res) => {
					let info = res.data
					console.log("获取性别", info)
					
					info.map((item) => {
						if(item.dictValue == that.student.studentProfile.sex){
							that.student.studentProfile.sexDesc = item.dictLabel
						}
					})
					
					this.getGradeList()
				})
			},
			getGradeList(){
				let that = this
				reqyestHttp("open.api.system.dictdata.selectbytype", "school_student_grade").then((res) => {
					let info = res.data
					console.log("获取班级", info)
					this.show = true
					
					info.map((item) => {
						if(item.dictValue == that.student.studentProfile.grade){
							that.student.studentProfile.gradeDesc = item.dictLabel
						}
					})
					
					// if(that.student.studentProfile.photo){
					// 	that.getPhotoImage(that.student.studentProfile.photo)
					// }
					this.$forceUpdate()
				}).finally((res) => {
				})
			},
			getPhotoImage(ossId){
				reqyestHttp("open.api.school.article.selectPhoto", ossId).then((res) => {
					let info = res.data
					console.log("获取老师头像", info)

					this.student.studentProfile.photoUrl = info.data.url
					
					this.$forceUpdate()
				})
			},
			getAddRule(){
				let that = this
				let param = {
					transactionType: "income"
				}
				reqyestHttp("open.api.school.wx.point.rule.list", param).then((res) => {
					let info = res.data
					console.log("获取加分项目", info)
					this.addScoreList = info
					
					let list = this.student.commentData.income.ruleIds
					let incomeScore = 0
					if(list){
						list.map((ii) => {
							info.map((jj) => {
								jj.items.map((ite) => {
									if(ii == ite.pointRuleId){
										ite.check = true
										// that.info.addScore = jj.ruleName + "(+" + jj.points + ")"
										incomeScore += parseFloat(ite.points)
									}
								})
							})
						})
					}
					
					that.info.addScore = incomeScore
					
					this.getMinRule()
				})
			},
			getMinRule(){
				let that = this
				let param = {
					transactionType: "expense"
				}
				reqyestHttp("open.api.school.wx.point.rule.list", param).then((res) => {
					let info = res.data
					console.log("获取减分项目", info)
					this.minScoreList = info
					
					let list = this.student.commentData.expense.ruleIds
					let expenseScore = 0
					if(list){
						list.map((ii) => {
							info.map((jj) => {
								jj.items.map((ite) => {
									if(ii == ite.pointRuleId){
										ite.check = true
										// that.info.mScore = jj.ruleName + "(-" + jj.points + ")"
										expenseScore += parseFloat(ite.points)
									}
								})
							})
						})
					}
					that.info.mScore = expenseScore
				})
			},
			chooceAddItem(item){ //选择加分项
				console.log("点击加分项", item)
				let that = this
				this.currentList.map((ii) => {
					ii.items.map((jj) => {
						if(jj.pointRuleId == item.pointRuleId){
							jj.check = !jj.check
							that.chooseList.push(item)
						}
					})
				})
				
				this.$forceUpdate()
			},
			openImg(){
				if(!this.student.studentProfile.photoUrl){
					return
				}
				uni.previewImage({
					urls: [this.student.studentProfile.photoUrl]
				});
			},
			lookRule(index){
				if(index == 1){
					this.content = this.student.commentData.discipline.explain
					this.title = "评分标准"
				}else if(index == 2){
					this.content = this.student.commentData.efficiency.explain
					this.title = "评分标准"
				}else if(index == 3){
					this.content = "没有特殊情况不写，只写比较重要的情况。涉及非常严重或者隐私事情跟负责老师直接沟通。"
					this.title = "提示"
				}
				this.showModal = true
			},
			submitInfo(){
				let addIds = []
				let minIds = []
				
				this.addScoreList.map((ii) => {
					ii.items.map((jj) => {
						if(jj.check){
							addIds.push(jj.pointRuleId)
						}
					})
				})
				
				this.minScoreList.map((ii) => {
					ii.items.map((jj) => {
						if(jj.check){
							minIds.push(jj.pointRuleId)
						}
					})
				})
				
				let data = {
					discipline: { score: parseFloat(this.info.ktScore) * 2 },
					efficiency: { score: parseFloat(this.info.xxScore) * 2 },
					contest: { currentPoints: this.student.commentData.contest.currentPoints, totalPoints: this.student.commentData.contest.totalPoints },
					other: { text: this.info.other },
					suggest: { text: this.info.teacherSug },
					income: { ruleIds: addIds },
					expense: { ruleIds: minIds }
				}
				
				this.sureInfo(data)
			},
			sureInfo(data){
				let that = this
				let param = {
					studentId: this.stuId,
					teacherCourseId: this.teacherId,
					courseDate: this.student.courseDate,
					commentData: data
				}
				uni.showLoading()
				reqyestHttp("open.api.school.wx.myCourse.students.comment.set", param).then((res) => {
					let info = res.data
					console.log("提交评分信息", info)
					
					let msg = "评分成功"
					uni.showModal({
						title: '提示',
						content: msg,
						showCancel: false,
						success: function (res) {
							if (res.confirm) {
								// that.getStudentPFInfo()
								uni.navigateBack()
							}
						}
					});
				}).finally((res) => {
					uni.hideLoading()
				})
			},
			chooseScore(index){
				this.chooseList = []
				this.aShow = true
				if(index == 1){
					this.currentList = this.addScoreList
				}else{
					this.currentList = this.minScoreList
				}
				this.currentIndex = index
				
				this.$forceUpdate()
			},
			cancelAdd(){
				this.aShow = false
				this.chooseList.map((item) => {
					this.currentList.map((ii) => {
						ii.items.map((jj) => {
							if(item.pointRuleId == jj.pointRuleId){
								jj.check = !jj.check
							}
						})
					})
				})
				
				this.$forceUpdate()
			},
			sureAdd(){
				let msg = 0
				this.currentList.map((item) => {
					item.items.map((ii) => {
						if(ii.check){
							msg += parseFloat(ii.points)
						}
					})
				})
				
				if(this.currentIndex == 1){
					this.info.addScore = msg
				}else{
					this.info.mScore = msg
				}
				
				this.aShow = false
			}
		},
		onPullDownRefresh() {
			this.list = []
			this.getStudentPFInfo()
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
		background: #FFFFFF;
		margin-top: 20rpx;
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
		width: 150rpx;
		height: 200rpx;
	}
	
	.row-view-b{
		display: flex;
		flex-direction: row;
		justify-content: space-between;
	}
	
	.row-view{
		display: flex;
		flex-direction: row;
	}
	
	.content-view{
		display: flex;
		flex-direction: column;
		background: #FFFFFF;
		padding: 24rpx;
		margin-top: 20rpx;
	}
	.score-view{
		font-weight: 600;
		color: #25C86F;
		margin-left: 20rpx;
	}
	.line-view{
		line-height: 72rpx;
	}
	
	.question{
		width: 36rpx;
		height: 36rpx;
	}
	.icon-img{
		width: 18rpx;
		height: 30rpx;
		margin-left: 10rpx;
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
	
	.kq-view{
		width: 94%;
		background: #FFF;
		border-radius: 12rpx;
		margin: auto;
		display: flex;
		flex-direction: column;
		padding-bottom: 40rpx;
	}
	.kq-title{
		font-size: 32rpx;
		color: #333;
		height: 88rpx;
		line-height: 88rpx;
		text-align: center;
		font-weight: 600;
	}
	.phone-item{
		color: #333333;
		padding: 0 20rpx;
	}
	.item-title{
		font-size: 30rpx;
		color: #666;
		padding: 8rpx 0;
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
	
	.money-r-view{
		display: flex;
		flex-wrap: wrap;
		justify-content: space-between;
		color: #333;
		font-size: 24rpx;
		box-sizing: border-box;
	}
	.money-item{
		height: 60rpx;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;
		border-radius: 10rpx;
		background: #FFF;
		border: solid 1rpx #D0D0D0;
		position: relative;
		
		white-space: nowrap;
		overflow: hidden;
		text-overflow: clip;
	}
	.select{
		border: solid 1rpx #25C86F;
		color: #25C86F !important;
	}
	
	.line-text{
		white-space: nowrap;
		overflow: hidden;
		text-overflow: clip;
	}
</style>
