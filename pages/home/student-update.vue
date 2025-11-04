<template>
	<view class="container" v-if="show">
		<view class="phone-item">
		  <view class="phone-code">
		    <view class="phone-code-left">
		      <view>oj账号</view>
		      <input :value="info.account" style="margin-left: 120rpx;" class="login-input" @input="onAccountInput" maxlength="40" placeholder="填写oj账号" type="text"/>
		    </view>
		  </view>
		</view>
		
		<view class="phone-item">
		  <view class="phone-code">
		    <view class="phone-code-left">
		      <view>学生姓名</view>
		      <input :value="info.realName" style="margin-left: 90rpx;" class="login-input" @input="onNameInput" maxlength="10" placeholder="填写学生姓名" type="text"/>
		    </view>
		  </view>
		</view>
		
		<view class="phone-item">
		  <view class="phone-code">
		    <view class="phone-code-left">
				<view>性别</view>
				<picker @change="sureSexChange" :range="list">
					<input :value="info.sex" style="margin-left: 150rpx;" class="login-input" disabled maxlength="20" placeholder="请选择性别" type="text"/>
				</picker>
		    </view>
			<image class="icon-img" src="/static/right_back.png"></image>
		  </view>
		</view>
		
		<view class="phone-item">
		  <view class="phone-code">
		    <view class="phone-code-left">
		      <view>家长电话</view>
		      <input :value="info.mobile" style="margin-left: 90rpx;" class="login-input" @input="onPhoneInput" maxlength="11" placeholder="填写家长电话" type="number"/>
		    </view>
		  </view>
		</view>
		
		<view class="phone-item" v-if="false">
		  <view class="phone-code">
		    <view class="phone-code-left">
				<view>就读学校</view>
				<input :value="info.school" style="margin-left: 90rpx;" class="login-input" @input="onSchoolInput" maxlength="40" placeholder="请输入学校" type="text"/>
		    </view>
		  </view>
		</view>
		
		<view class="phone-item">
		  <view class="phone-code">
		    <view class="phone-code-left">
				<view>就读班级</view>
				<picker @change="chooseClass" :range="cCList">
					<input :value="info.grade" style="margin-left: 90rpx;" class="login-input" disabled maxlength="20" placeholder="请选择就读班级" type="text"/>
				</picker>
		    </view>
			<image class="icon-img" src="/static/right_back.png"></image>
		  </view>
		</view>
		
		<view class="phone-item">
		  <view class="phone-code">
		    <view class="phone-code-left">
		      <view>密码</view>
		      <input :value="info.pwd" style="margin-left: 150rpx;" class="login-input" disabled maxlength="20" placeholder="填写密码" type="text"/>
		    </view>
		  </view>
		</view>
		
		<view class="phone-item">
		  <view class="phone-code">
		    <view class="phone-code-left">
		      <view>学生照片</view>
			  <view style="margin-left: 90rpx;" @click="choosePhoto">
				<u--image width="120rpx" height="120rpx" radius="10" :src="info.photo || '/static/defaul_h.png'" />
			  </view>
		    </view>
		  </view>
		</view>
		
		<view class="phone-item">
		  <view class="phone-code">
		    <view class="phone-code-left">
				<view>就读状态</view>
				<picker @change="chooseStatus" :range="cCList">
					<input :value="info.status" style="margin-left: 90rpx;" class="login-input" disabled maxlength="20" placeholder="请选择就读状态" type="text"/>
				</picker>
		    </view>
			<image class="icon-img" src="/static/right_back.png"></image>
		  </view>
		</view>
		
		<view class="phone-item">
		  <view class="phone-code">
		    <view class="phone-code-left">
				<view>账号状态</view>
				<picker @change="chooseAStatus" :range="cCList">
					<input :value="info.aStatus" style="margin-left: 90rpx;" class="login-input" disabled maxlength="20" placeholder="请选择账号状态" type="text"/>
				</picker>
		    </view>
			<image class="icon-img" src="/static/right_back.png"></image>
		  </view>
		</view>
		
		<view class="phone-item">
		  <view class="phone-code">
		    <view class="phone-code-left">
		      <view>隐私备注</view>
		      <input :value="info.intro" style="margin-left: 90rpx;" class="login-input" @input="onIntroInput" maxlength="60" placeholder="填写学生简介" type="text"/>
		    </view>
		  </view>
		</view>
		
		<view class="row-view" style="margin: 24rpx;">
			<view class="btn-view" @click="submitInfo">确认</view>
		</view>
	</view>
</template>

<script>
	import {reqyestHttp} from "@/api/request.js"
	import {getNowYear} from"@/utils/formatter.js"
	import { upload } from '@/common/common.js'
	export default {
		data() {
			return {
				show: false,
				info: {
					account: "",
					realName: "",
					sex: "",
					sexId: "",
					grade: "",
					gradeId: "",
					idcard: "",
					mobile: "",
					pwd: "123456",
					photo: "",
					photoId: "",
					school: "",
					schoolYear: "",
					status: "在读",
					statusId: "2",
					aStatus: "正常",
					aStatusId: "0",
					intro: ""
				},
				
				list: [],
				sexList: [],
				
				cList: [],
				cCList: [],
				
				stuInfo: {}
			}
		},
		onLoad(option) {
			// let data = JSON.parse(option.info)
			// this.stuInfo = data
			// console.log("当前绑定学生信息", this.stuInfo)
			uni.setNavigationBarTitle({
				title: '新增学生'
			});
		},
		mounted() {
			this.getSexList()
		},
		methods: {
			onAccountInput(val){
				this.info.account = val.target.value
			},
			onNameInput(val){
			  this.info.realName = val.target.value
			},
			onPhoneInput(val){
			  this.info.mobile = val.target.value
			},
			onSchoolInput(val){
				this.info.idcard = val.target.value
			},
			onIDCardInput(val){
			  this.info.idcard = val.target.value
			},
			onIntroInput(val){
			  this.info.intro = val.target.value
			},
			sureSexChange(val){
				let index = val.detail.value
				this.info.sex = this.sexList[index].dictLabel
				this.info.sexId = this.sexList[index].dictValue
			},
			getSexList(){
				let that = this
				reqyestHttp("open.api.system.dictdata.selectbytype", "sys_user_sex").then((res) => {
					let info = res.data
					console.log("获取性别", info)
					
					this.sexList = info
					
					let list = []
					this.sexList.map((item) => {
						list.push(item.dictLabel)
						if(item.dictValue == that.stuInfo.sex){
							that.info.sex = item.dictLabel
						}
					})
					this.list = list
					
					this.getGradeList()
				})
			},
			getGradeList(){
				let that = this
				uni.showLoading()
				reqyestHttp("open.api.system.dictdata.selectbytype", "school_student_grade").then((res) => {
					let info = res.data
					console.log("获取班级", info)
					
					this.show = true
					this.cList = info
					
					let list = []
					this.cList.map((item) => {
						list.push(item.dictLabel)
						if(item.dictValue == that.stuInfo.grade){
							that.info.grade = item.dictLabel
						}
					})
					
					this.cCList = list
					
					this.info.realName = this.stuInfo.realName
					this.info.mobile = this.stuInfo.mobile
					this.info.sexId = this.stuInfo.sex
					this.info.gradeId = this.stuInfo.grade
					this.info.photoId = this.stuInfo.photo
					this.info.school = this.stuInfo.school
					// this.info.schoolYear = this.stuInfo.schoolYear
					this.info.intro = this.stuInfo.intro
					
					if(this.info.photoId && this.info.photoId != "null"){
						this.getPhotoImage(this.info.photoId)
					}
					this.$forceUpdate()
				}).finally((res) => {
					uni.hideLoading()
				})
			},
			chooseClass(val){
				let index = val.detail.value
				
				this.info.grade = this.cList[index].dictLabel
				this.info.gradeId = this.cList[index].dictValue
				
				// this.info.schoolYear = parseInt(getNowYear()) - parseInt(this.info.gradeId)
			},
			chooseStatus(val){
				
			},
			chooseAStatus(val){
				
			},
			submitInfo(){
				let param = {
					studentId: this.stuInfo.studentId,
					realName: this.info.realName,
					sex: this.info.sexId,
					grade: this.info.gradeId,
					schoolYear: this.info.schoolYear,
					school: this.info.school,
					mobile: this.info.mobile,
					photo: this.info.photoId,
					intro: this.info.intro
				}
				let that = this
				uni.showLoading()
				reqyestHttp("open.api.school.student.updateByStudentId", param).then((res) => {
					let info = res.data
					console.log("修改学生信息", info)
					
					let msg = "学生信息修改成功"
					if(info.length > 0){
						msg = info + ""
					}
					uni.showModal({
						title: '提示',
						content: msg,
						showCancel: false,
						success: function (res) {
							if (res.confirm) {
								that.getStudentList()
							}
						}
					});
				}).finally((res) => {
					uni.hideLoading()
				})
			},
			getStudentList(){
				let that = this
				reqyestHttp("open.api.school.student.selectStudentByParentId", "").then((res) => {
					let info = res.data
					console.log("学生信息", info)
					
					info.map((ii) => {
						if(ii.studentId == that.stuInfo.studentId){
							uni.setStorageSync("student-info", ii)
						}
					})
					
					uni.navigateBack()
				})
			},
			choosePhoto(){ //头像上传
				upload().then(res => {
					let result = res.data
					console.log("头像上传", result)
					this.getPhotoImage(result.ossId)
				});
			},
			getPhotoImage(ossId){
				reqyestHttp("open.api.school.article.selectPhoto", ossId).then((res) => {
					let info = res.data
					console.log("获取学生头像", info)
					this.info.photoId = ossId
					this.info.photo = info.data.url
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
		background: #FFFFFF;
		box-sizing: border-box;
	}
	
	.login-input{
		font-size: 28rpx;
		color: #333333;
		margin-left: 30rpx;
	}
	.phone-item{
		color: #333333;
		padding: 30rpx;
		border-bottom: solid 1rpx #edeef0;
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
		width: 36%;
		padding: 24rpx;
		font-size: 28rpx;
		border-radius: 10rpx;
		color: #FFF;
		border: solid 1rpx #25C86F;
		background: #25C86F;
		text-align: center;
	}
	.icon-img{
		width: 18rpx;
		height: 30rpx;
	}
</style>
