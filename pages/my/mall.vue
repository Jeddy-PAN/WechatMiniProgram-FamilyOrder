<template>
	<view class="container">
		<image src="/static/images/mall/me_img_banner_mall.png" class="banner" mode="widthFix"></image>
		<view class="content">
			<view class="title">家庭商城</view>
			<view class="subtitle">这里后续可以接入餐具周边、礼品卡、套餐券和家庭常备商品。</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				
			};
		}
	}
</script>

<style lang="scss" scoped>
.container {
	padding: 30rpx;
}

.banner {
	width: 100%;
	border-radius: 24rpx;
	margin-bottom: 30rpx;
}

.content {
	background-color: #ffffff;
	border-radius: 24rpx;
	padding: 30rpx;
}

.title {
	font-size: 40rpx;
	color: $text-color-base;
	margin-bottom: 12rpx;
}

.subtitle {
	font-size: $font-size-base;
	color: $text-color-assist;
	line-height: 1.6;
}
</style>
