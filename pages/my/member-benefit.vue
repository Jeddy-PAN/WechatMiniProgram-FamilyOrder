<template>
	<view class="container">
		<swiper :indicator-dots="true" :autoplay="true" :interval="3000" :duration="1000">
			<swiper-item>
				<view class="swiper-item"></view>
			</swiper-item>
		</swiper>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				images: [
					'/static/images/mall/me_img_banner_mall.png',
					'/static/images/my/b3d3a98e3c7f450aaa32fbec6aecdfaf.png',
					'/static/images/logo.png',
					'/static/images/mall/me_img_banner_mall.png',
					'/static/images/my/b3d3a98e3c7f450aaa32fbec6aecdfaf.png',
					'/static/images/logo.png',
				]
			}
		}
	}
</script>

<style lang="scss" scoped>

</style>
