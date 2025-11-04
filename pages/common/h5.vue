<template>
	<view><web-view :src="url" width="500"></web-view></view>
</template>

<script>
	export default {
		data() {
			return {
				title: "",
			};
		},
		onLoad({ title, url }) {
			this.url = url
			console.log(this.url)
			uni.setNavigationBarTitle({ title });
		},
		onReady() {
			
		},
		methods:{
			
		}
	};
</script>
