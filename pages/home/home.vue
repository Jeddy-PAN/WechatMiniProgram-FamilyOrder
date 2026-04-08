<template>
	<view class="container">
		<swiper class="banner-swiper" circular autoplay :interval="5000" :duration="1000">
			<swiper-item class="banner-swiper-item" v-for="(item, index) in banners" :key="index">
				<view class="banner-card">
					<image class="banner-bg" :src="item.image" mode="aspectFill"></image>
					<view class="banner-overlay" :class="'banner-' + index"></view>
					<view class="banner-copy">
						<view class="banner-title">{{ item.title }}</view>
						<view class="banner-subtitle" v-if="item.subtitle">{{ item.subtitle }}</view>
					</view>
				</view>
			</swiper-item>
		</swiper>
		<view class="content">
			<view class="section-1">
				<navigator class="entry-card entry-card-large" open-type="switchTab" url="/pages/index/index" hover-class="none">
					<view class="entry-badge">MENU</view>
					<image src="/static/images/home/home_icon_ziqu1.png" mode="widthFix"></image>
					<view class="entry-title">开始点餐</view>
					<view class="entry-desc">按分类快速选菜</view>
				</navigator>
				<navigator class="entry-card entry-card-large" open-type="navigate" url="/pages/addresses/addresses" hover-class="none">
					<view class="entry-badge">FAMILY</view>
					<image src="/static/images/home/home_icon_waimai1.png" mode="widthFix"></image>
					<view class="entry-title">选择成员</view>
					<view class="entry-desc">先决定今天谁来吃</view>
				</navigator>
			</view>
			<view class="section-2">
				<navigator class="entry-card entry-card-small" open-type="switchTab" url="/pages/mart/mart" hover-class="none">
					<view class="entry-badge">IDEAS</view>
					<view class="entry-title-row">
						<image src="/static/images/home/home_icon_baihuo1.png"></image>
						<view class="entry-title">今日推荐</view>
					</view>
					<view class="entry-desc">不知道吃什么时先来这里</view>
				</navigator>
				<navigator class="entry-card entry-card-small" open-type="switchTab" url="/pages/order/order" hover-class="none">
					<view class="entry-badge">ORDERS</view>
					<view class="entry-title-row">
						<image src="/static/images/home/home_icon_qiye1.png"></image>
						<view class="entry-title">订单进度</view>
					</view>
					<view class="entry-desc">已提交的订单都会在这里显示</view>
				</navigator>
			</view>
			<view class="section-3">
				<view class="my-integral">
					<view class="member-card-head">
						<view class="member-label">家庭成员卡</view>
					</view>
					<view class="member-main">
						<view class="member-avatar">
							{{ currentMember ? currentMember.name.slice(0, 1) : '家' }}
						</view>
						<view class="member-copy">
							<view class="member-name-row">
								<view class="member-name">{{ currentMember ? currentMember.name : '未选择成员' }}</view>
							</view>
							<view class="member-family">{{ familyName || 'Jeddy 的家庭餐桌' }}</view>
						</view>
					</view>
					<view class="member-note">
						{{ currentMember && currentMember.preferences ? currentMember.preferences : '今天的家庭菜单由你来决定' }}
					</view>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
import { useAppStore } from '@/store'

export default {
	data() {
		return {
			banners: [
				{
					title: '欢迎来到Jeddy的家庭点餐小程序',
					subtitle: this.formatDate(new Date()),
					image: '/static/images/home/home_pic_meal1.jpg'
				},
				{
					title: '今天吃什么？',
					subtitle: '',
					image: '/static/images/home/home_pic_meal2.jpg'
				},
				{
					title: '请点击下列按钮或底部菜单开始！',
					subtitle: '',
					image: '/static/images/home/home_pic_meal3.jpg'
				}
			]
		}
	},
	methods: {
		formatDate(date) {
			const weekdays = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
			const year = date.getFullYear()
			const month = `${date.getMonth() + 1}`.padStart(2, '0')
			const day = `${date.getDate()}`.padStart(2, '0')
			return `今天是${year}年${month}月${day}日 ${weekdays[date.getDay()]}`
		}
	},
	computed: {
		appStore() {
			return useAppStore()
		},
		familyName() {
			return this.appStore.familyName
		},
		currentMember() {
			return this.appStore.currentMember
		}
	}
}
</script>

<style lang="scss" scoped>
page {
	max-height: 100%;
	background: #f8fcf7;
}

.banner-swiper {
	width: 100%;
	height: 600rpx;

	.banner-swiper-item {
		padding: 0;
	}
}

.banner-card {
	height: 100%;
	border-radius: 0 0 40rpx 40rpx;
	color: #264436;
	position: relative;
	overflow: hidden;
	box-shadow: 0 20rpx 40rpx rgba(0, 0, 0, 0.08);

	.banner-bg,
	.banner-overlay {
		position: absolute;
		inset: 0;
	}

	.banner-bg {
		width: 100%;
		height: 100%;
	}

	.banner-overlay {
		&.banner-0 {
			background: linear-gradient(135deg, rgba(44, 95, 70, 0.34) 0%, rgba(255, 255, 255, 0.06) 100%);
		}

		&.banner-1 {
			background: linear-gradient(135deg, rgba(86, 120, 88, 0.28) 0%, rgba(255, 255, 255, 0.1) 100%);
		}

		&.banner-2 {
			background: linear-gradient(135deg, rgba(60, 90, 68, 0.3) 0%, rgba(255, 255, 255, 0.08) 100%);
		}
	}

	.banner-copy {
		position: relative;
		z-index: 1;
		height: 100%;
		padding: 70rpx 50rpx;
		display: flex;
		flex-direction: column;
		justify-content: flex-end;
	}

	.banner-title {
		font-size: 36rpx;
		font-family: 'Avenir Next', 'Trebuchet MS', 'PingFang SC', 'Microsoft YaHei', sans-serif;
		font-weight: 700;
		letter-spacing: 1rpx;
		margin-bottom: 12rpx;
		color: #264436;
		text-shadow: 0 6rpx 18rpx rgba(255, 255, 255, 0.2);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
		padding: 14rpx 22rpx;
		align-self: flex-start;
		border-radius: 999rpx;
		background: rgba(255, 255, 255, 0.5);
		backdrop-filter: blur(8rpx);
	}

	.banner-subtitle {
		font-size: 24rpx;
		line-height: 1.5;
		color: #345843;
		text-shadow: 0 4rpx 12rpx rgba(255, 255, 255, 0.18);
		padding: 10rpx 18rpx;
		margin-left: 8rpx;
		align-self: flex-start;
		border-radius: 999rpx;
		background: rgba(255, 255, 255, 0.46);
		backdrop-filter: blur(8rpx);
	}
}

.content {
	width: 100%;
	padding: 0 30rpx 30rpx;
	position: relative;
}

.section-1 {
	display: flex;
	gap: 24rpx;
	margin-top: -60rpx;
	margin-bottom: 30rpx;
}

.section-2 {
	display: flex;
	align-items: stretch;
	margin-bottom: 30rpx;
	gap: 24rpx;
}

.entry-card {
	background: linear-gradient(180deg, #ffffff 0%, #f7fbf6 100%);
	border: 1rpx solid #e8f1e7;
	box-shadow: 0 12rpx 28rpx rgba(128, 164, 132, 0.1);
	border-radius: 28rpx;
	display: flex;
	flex-direction: column;
	position: relative;
	overflow: hidden;

	&::after {
		content: '';
		position: absolute;
		right: -26rpx;
		top: -26rpx;
		width: 120rpx;
		height: 120rpx;
		border-radius: 50%;
		background: radial-gradient(circle, rgba(202, 231, 204, 0.45) 0%, rgba(202, 231, 204, 0) 72%);
	}

	&.entry-card-large {
		flex: 1;
		min-height: 248rpx;
		align-items: center;
		justify-content: center;
		padding: 36rpx 24rpx 28rpx;
		text-align: center;

		image {
			width: 100rpx;
			margin-bottom: 18rpx;
		}
	}

	&.entry-card-small {
		flex: 1;
		min-height: 190rpx;
		padding: 32rpx 26rpx;
		justify-content: flex-start;

		.entry-title-row {
			display: flex;
			align-items: center;
			margin-bottom: 12rpx;
			min-height: 60rpx;

			image {
				width: 60rpx;
				height: 60rpx;
				margin-right: 12rpx;
				flex-shrink: 0;
			}
		}
	}
}

.entry-badge {
	align-self: flex-start;
	font-size: 20rpx;
	letter-spacing: 2rpx;
	color: #79a07d;
	background: #edf6ed;
	padding: 8rpx 14rpx;
	border-radius: 999rpx;
	margin-bottom: 18rpx;
}

.entry-title {
	font-family: 'Avenir Next', 'Trebuchet MS', 'PingFang SC', 'Microsoft YaHei', sans-serif;
	font-size: 34rpx;
	font-weight: 700;
	color: #264436;
	line-height: 1.25;
}

.entry-desc {
	font-size: 24rpx;
	color: #7b9180;
	line-height: 1.5;
	margin-top: 0;
	min-height: 72rpx;
}

.section-3 {
	margin-bottom: 30rpx;
	font-size: $font-size-base;
	color: $text-color-assist;
	padding: 0 10rpx;

	.my-integral {
		display: flex;
		flex-direction: column;
		background: linear-gradient(180deg, #ffffff 0%, #f7fbf6 100%);
		border-radius: 28rpx;
		padding: 30rpx;
		border: 1rpx solid #e8f1e7;
		box-shadow: 0 14rpx 36rpx rgba(128, 164, 132, 0.12);

		.member-card-head {
			display: flex;
			align-items: center;
			margin-bottom: 24rpx;
		}

		.member-label {
			font-size: 24rpx;
			color: #5b8463;
			background-color: #edf6ed;
			padding: 10rpx 18rpx;
			border-radius: 999rpx;
		}

		.member-main {
			display: flex;
			align-items: center;
			margin-bottom: 16rpx;
		}

		.member-avatar {
			width: 96rpx;
			height: 96rpx;
			border-radius: 50%;
			background: linear-gradient(135deg, #dbeedb 0%, #c4e4c8 100%);
			color: #2f5f3f;
			display: flex;
			align-items: center;
			justify-content: center;
			font-size: 42rpx;
			font-weight: 700;
			margin-right: 24rpx;
			flex-shrink: 0;
		}

		.member-copy {
			flex: 1;
			overflow: hidden;
		}

		.member-name-row {
			display: flex;
			align-items: center;
			margin-bottom: 8rpx;
		}

		.member-name {
			font-size: 38rpx;
			color: #264436;
			font-weight: 700;
		}

		.member-family {
			font-size: 26rpx;
			color: #7c8e7f;
			white-space: nowrap;
			overflow: hidden;
			text-overflow: ellipsis;
		}

		.member-note {
			font-size: 24rpx;
			color: #6f8b72;
			line-height: 1.6;
		}
	}
}
</style>
