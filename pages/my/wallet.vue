<template>
	<view class="container">
		<view class="hero">
			<image src="/static/images/mall/me_img_banner_mall.png" class="hero-image" mode="widthFix"></image>
		</view>
		<view class="content">
			<view class="how-to-use">
				<view class="biaoti-box">
					<image src="/static/images/logo.png" class="biaoti" mode="widthFix"></image>
				</view>
				<view class="article">
					家庭钱包用于统一管理点餐预算、记录常用支付方式，并帮助家人快速完成每次下单前的准备。
				</view>
				<view class="d-flex align-items-center">
					<view class="w-40 d-flex flex-column">
						<view class="font-size-extra-lg text-color-base font-weight-bold mb-20">线上点餐</view>
						<view>
							<view>先选成员与菜单</view>
							<view>再确认本次预算和备注</view>
						</view>
					</view>
					<image class="w-60 feature-image" src="/static/images/my/scan-qrcode.png" mode="widthFix"></image>
				</view>
				<view class="d-flex align-items-center">
					<image class="w-60 feature-image" src="/static/images/my/scan-qrcode.png" mode="widthFix"></image>
					<view class="w-40 d-flex flex-column align-items-end">
						<view class="font-size-extra-lg text-color-base font-weight-bold mb-20">线下准备</view>
						<view class="text-right">
							<view>查看成员码</view>
							<view>确认支付与取餐方式</view>
						</view>
					</view>
				</view>
			</view>

			<view class="use-description">
				<view class="biaoti-box">
					<image src="/static/images/logo.png" class="biaoti" mode="widthFix"></image>
				</view>
				<view class="title">家庭钱包使用流程</view>
				<view class="d-flex align-items-center justify-content-evenly steps">
					<image src="/static/images/my/me_icon_wallet.png" class="mr-40 step-icon" mode="widthFix"></image>
					<image src="/static/images/my/me_icon_quan.png" class="mr-40 step-icon" mode="widthFix"></image>
					<image src="/static/images/my/me_icon_points.png" class="step-icon" mode="widthFix"></image>
				</view>
				<view class="title">如何添加预算</view>
				<view class="article">先确定本次下单人数，再按家庭聚餐、工作日晚餐或临时加菜等场景设置预算。</view>
				<view class="title">如何约束消费</view>
				<view class="article">
					建议把预算拆成“主菜”“配菜”“饮品/零食”三个小项，这样后面接后端数据时也更容易扩展为真实账单。
				</view>
			</view>
		</view>
		<view class="footer" :class="{ show: footerShow }">
			<view class="agreement" @tap="agree = !agree">
				<image :src="!agree ? '/static/images/common/gouxuankuang.png' : '/static/images/common/round-black-selected.png'"></image>
				<view>同意家庭钱包使用说明</view>
			</view>
			<button type="info" :disabled="!agree" @tap="open">开启钱包</button>
		</view>
	</view>
</template>

<script>
export default {
	data() {
		return {
			agree: false,
			footerShow: false
		}
	},
	onPageScroll({ scrollTop }) {
		let top
		// #ifdef H5
		top = 66
		// #endif
		// #ifndef H5
		top = 100
		// #endif

		this.footerShow = scrollTop >= top
	},
	methods: {
		open() {
			uni.navigateBack()
		}
	}
}
</script>

<style lang="scss">
page {
	background-color: $bg-color-white;
}

.container {
	height: auto;
	font-size: $font-size-base;
	color: $text-color-assist;
	line-height: 1.2rem;
	padding-bottom: 200rpx;
}

.hero {
	padding: 60rpx 30rpx 20rpx;

	.hero-image {
		width: 100%;
		border-radius: 24rpx;
	}
}

.content {
	padding: 0 40rpx;
}

.feature-image {
	max-width: 240rpx;
}

.how-to-use {
	margin-bottom: 100rpx;

	.article {
		margin-bottom: 60rpx;
	}
}

.biaoti-box {
	padding: 40rpx 0;
	display: flex;
	justify-content: center;
	align-items: center;

	.biaoti {
		width: 220rpx;
	}
}

.use-description {
	.steps {
		padding: 20rpx 0 30rpx;
	}

	.step-icon {
		width: 120rpx;
	}

	.title {
		color: $text-color-base;
		margin: 20rpx 0;
		display: list-item;
		list-style-type: disc;
		list-style-position: inside;
		font-weight: 500;
	}

	.article {
		margin: 10rpx 0;
	}
}

.footer {
	z-index: 10;
	background-color: $bg-color-white;
	position: fixed;
	bottom: -200rpx;
	width: 100%;
	height: 200rpx;
	padding: 20rpx 30rpx;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	font-size: $font-size-sm;
	color: $text-color-assist;
	border-top: 1rpx solid rgba($color: $border-color, $alpha: 1);
	transition: all 1s cubic-bezier(0, 1, 0.5, 1);

	&.show {
		bottom: 0;
	}

	.agreement {
		display: flex;
		align-items: center;

		image {
			width: 30rpx;
			height: 30rpx;
			margin-right: 10rpx;
		}
	}

	button {
		font-size: $font-size-lg;
		line-height: 3.2;
	}
}
</style>
