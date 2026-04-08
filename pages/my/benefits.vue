<template>
	<view class="container">
		<view class="section">
			<view class="d-flex justify-content-between align-items-center pt-40 pb-40">
				<view class="font-size-extra-lg">{{ userInfo.nickName }}</view>
				<button type="primary" plain class="member-btn" @tap="member">查看成员详情</button>
			</view>
			<view class="experience-card">
				<view class="d-flex">
					<view class="level">Lv.1</view>
					<image src="/static/images/common/icon_about.png" class="about-icon"></image>
				</view>
				<view>
					<view class="font-size-base">当前成长值 60/299</view>
					<view class="process-box">
						 <progress :percent="60/299*100" border-radius="4px" :stroke-width="4" activeColor="#343434" backgroundColor="#D0D0D0"/>
					</view>
				</view>
			</view>
			<view class="benefit-card">
				<view class="header">
					<view class="title">已启用偏好</view>
				</view>
				<view class="grid">
					<view class="item" v-for="(item, index) in benefits" :key="index">
						<image :src="item.image" class="image"/>
						<view>{{ item.title }}</view>
					</view>
				</view>
			</view>
		</view>
		<view class="section">
			<view class="benefit-card">
				<view class="header">
					<view class="title">备选偏好</view>
				</view>
				<view class="grid">
					<view class="item" v-for="(item, index) in disBenefits" :key="index">
						<image :src="item.image" class="image"/>
						<view>{{ item.title }}</view>
					</view>
				</view>
			</view>
		</view>
		<view class="bg-white pb-30">
			<list-cell padding="30rpx 40rpx" last arrow hover @click="memberBenefit">
				<view class="w-100 d-flex align-items-center">
					查看成员偏好说明
				</view>
			</list-cell>
			<list-cell padding="30rpx 40rpx" last arrow hover>
				<view class="w-100 d-flex align-items-center">
					记录规则
				</view>
			</list-cell>
		</view>
	</view>
</template>

<script>
	import { useAppStore } from '@/store'
	
	export default {
		computed: {
			appStore() {
				return useAppStore()
			},
			userInfo() {
				return this.appStore.userInfo
			}
		},
		data() {
			return {
				benefits: [
					{ title: '少油少盐', image: '/static/images/my/member_benefits/me_rights_icon_1jia1.png' },
					{ title: '不吃香菜', image: '/static/images/my/member_benefits/me_rights_icon_qingshi.png' }
				],
				disBenefits: [
					{ title: '少辣', image: '/static/images/my/member_benefits/me_rights_icon_free_dis.png' },
					{ title: '微辣', image: '/static/images/my/member_benefits/me_rights_icon_1jia1_dis.png' },
					{ title: '多蔬菜', image: '/static/images/my/member_benefits/me_rights_icon_2jia1_dis.png' },
					{ title: '多汤汁', image: '/static/images/my/member_benefits/me_rights_icon_qingshi_dis.png' },
					{ title: '先上热菜', image: '/static/images/my/member_benefits/me_rights_icon_youxian_new_dis.png' },
					{ title: '打包带走', image: '/static/images/my/member_benefits/me_rights_icon_waimai_new_dis.png' }
				]
			}
		},
		methods: {
			member() {
				uni.navigateTo({
					url: '/pages/my/member'
				})
			},
			memberBenefit() {
				// uni.navigateTo({
				// 	url: '/pages/my/member-benefit'
				// })
			}
		}
	}
</script>

<style lang="scss" scoped>
.section {
	background-color: #ffffff;
	padding: 0 40rpx;
	margin-bottom: 20rpx;
}

.member-btn {
	font-size: $font-size-sm;
	line-height: 1.8888;
}

.about-icon {
	width: 50rpx;
	height: 50rpx;
}

.experience-card {
	width: 100%;
	height: 270rpx;
	background: linear-gradient(135deg, #f4ead8 0%, #fff8ef 55%, #f0e2c7 100%);
	border-radius: $border-radius-lg;
	box-shadow: 0 0 20rpx 0 rgba($color: $border-color, $alpha: 0.4);
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	padding: 40rpx;
	margin-bottom: 40rpx;
	
	.level {
		font-size: 40rpx;
		font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif;
		margin-right: 10rpx;
	}
	
	.process-box {
		margin-top: 10rpx;
		width: 50%;
	}
}

.benefit-card {
	padding-bottom: 30rpx;
	.header {
		padding: 20rpx 0;
		display: flex;
		align-items: center;
		
		.title {
			font-size: $font-size-lg;
			font-family: 'Baskerville', 'Times New Roman', 'Noto Serif SC', 'Songti SC', serif;
		}
	}
	
	.grid {
		display: flex;
		flex-wrap: wrap;
		
		.item {
			width: 33.3333%;
			display: flex;
			flex-direction: column;
			align-items: center;
			font-size: $font-size-sm;
			margin: 34rpx 0;
			
			.image {
				width: 64rpx;
				height: 64rpx;
				margin-bottom: 14rpx;
			}
		}
	}
}
</style>
