<template>
	<view class='null text-center u-p-b-50' :style="{marginTop:top+'rpx'}">
		<image src="../static/null.png" :style="{width:width+'rpx',height:height+'rpx'}" mode=""></image>
		<view class="u-font-30 text-center u-m-t-30">{{text}}</view>
	</view>
</template>

<script>
	export default {
		props:{
			top:{
				type:String,
				default: '370'
			},
			text:{
				type:String,
				default:'暂无数据'
			},
			width:{
				type:String,
				default:'186'
			},
			height:{
				type:String,
				default:'236'
			}
		},
		data() {
			return {
			
			}
		},
		onLoad() {

		},

		methods: {

		},

	}
</script>

<style scoped lang='scss'>
</style>
