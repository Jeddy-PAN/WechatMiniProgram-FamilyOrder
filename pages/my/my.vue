<template>
	<view class="container">
		<view class="content">
			<navigator class="member-focus-card" open-type="navigate" url="/pages/my/info" hover-class="none">
				<view class="member-card-head">
					<view class="member-label">家庭成员卡</view>
				</view>
				<view class="member-main">
					<view class="member-avatar">
						<image v-if="currentMember && currentMember.avatar" :src="currentMember.avatar" class="member-avatar-image"></image>
						<view v-else>{{ currentMember ? currentMember.name.slice(0, 1) : '我' }}</view>
					</view>
					<view class="member-copy">
						<view class="member-name-row">
							<view class="member-name">{{ currentMember ? currentMember.name : '微信用户' }}</view>
							<view class="member-role" v-if="currentMember">{{ currentMember.role }}</view>
						</view>
						<view class="member-family">{{ familyName || '我们家' }}</view>
					</view>
				</view>
				<view class="member-tags">
					<view class="tag" v-if="currentMember && currentMember.preferences">{{ currentMember.preferences }}</view>
					<view class="tag soft">点击查看和修改我的资料</view>
				</view>
			</navigator>
			<view class="member-card">
				<view class="info">
					<view class="title">
						<view class="wenyue-font">家庭概览</view>
					</view>
					<image :src="currentMember && currentMember.avatar ? currentMember.avatar : '/static/images/tabbar/my.png'" class="avatar"></image>
					<view class="badage">{{ activeOrders }}</view>
				</view>
				<view class="row">
					<view class="grid" @tap="openFamilyMembers">
						<image src="/static/images/my/me_icon_points.png"></image>
						<view class="value">{{ familyMembers.length }}</view>
						<view class="title">家庭成员</view>
					</view>
					<view class="grid">
						<image src="/static/images/my/me_icon_quan.png"></image>
						<view class="value">{{ orderType === 'takeout' ? '打包带走' : '在家吃' }}</view>
						<view class="title">当前模式</view>
					</view>
					<view class="grid">
						<image src="/static/images/my/me_icon_wallet.png"></image>
						<view class="value">{{ activeOrders }}</view>
						<view class="title">待安排</view>
					</view>
					<view class="grid" @tap="openOrders">
						<image src="/static/images/my/me_icon_gift_card.png"></image>
						<view class="value">{{ allOrders }}</view>
						<view class="title">全部订单</view>
					</view>
				</view>
			</view>
			<view class="task-center" @tap="goStart">
				<view class="intro">
					<view class="title">开始点餐</view>
					<view class="subtitle">MENU START</view>
				</view>
				<view class="image-wrapper">
					<image src="/static/images/my/b3d3a98e3c7f450aaa32fbec6aecdfaf.png"></image>
				</view>
			</view>
		</view>

		<view class="open-gift">
			<view class="header">
				<view class="title">家庭习惯</view>
				<view class="subtitle" @tap="openRecommend">查看推荐</view>
			</view>
			<view class="row">
				<view class="grid" @tap="goStart">
					<image src="/static/images/my/member_benefits/me_rights_icon_free.png"></image>
					<view class="title">家常快手</view>
				</view>
				<view class="grid" @tap="goStart">
					<image src="/static/images/my/member_benefits/me_rights_icon_1jia1.png"></image>
					<view class="title">硬菜主菜</view>
				</view>
				<view class="grid" @tap="goStart">
					<image src="/static/images/my/member_benefits/me_rights_icon_2jia1.png"></image>
					<view class="title">汤和小食</view>
				</view>
				<view class="grid" @tap="goStart">
					<image src="/static/images/my/member_benefits/me_rights_icon_qingshi.png"></image>
					<view class="title">饮品甜口</view>
				</view>
				<view class="grid" @tap="openFamilyMembers">
					<image src="/static/images/my/member_benefits/me_rights_icon_youxian_new.png"></image>
					<view class="title">家庭成员</view>
				</view>
				<view class="grid" @tap="openOrders">
					<image src="/static/images/my/member_benefits/me_rights_icon_waimai_new.png"></image>
					<view class="title">订单管理</view>
				</view>
			</view>
		</view>

		<list-cell hover arrow @click="openInfo">
			<view class="list-cell-wrapper">
				<view class="title">当前成员设置</view>
				<view class="subtitle">{{ currentMember ? currentMember.name : '微信用户' }}</view>
			</view>
		</list-cell>
		<list-cell hover arrow @click="openFamilyMembers">
			<view class="list-cell-wrapper">
				<view class="title">家庭成员</view>
				<view class="subtitle">查看已注册的家庭成员</view>
			</view>
		</list-cell>
		<list-cell hover arrow @click="openOrders">
			<view class="list-cell-wrapper">
				<view class="title">订单管理</view>
				<view class="subtitle">查看全部订单，并删除已安排订单</view>
			</view>
		</list-cell>
		<list-cell v-if="false" hover arrow last @click="openRecommend">
			<view class="list-cell-wrapper">
				<view class="title">推荐页</view>
				<view class="subtitle">不知道吃什么时先来看看</view>
			</view>
		</list-cell>
		<list-cell hover arrow last @click="openRecommend">
			<view class="list-cell-wrapper">
				<view class="title">菜品管理</view>
				<view class="subtitle">查看、编辑、新增和删除家庭菜品</view>
			</view>
		</list-cell>
	</view>
</template>

<script>
import { useAppStore } from '@/store'
import { listOrders } from '@/common/cloud-data.js'

export default {
	data() {
		return {
			orders: []
		}
	},
	computed: {
		appStore() {
			return useAppStore()
		},
		familyName() {
			return this.appStore.familyName
		},
		familyMembers() {
			return this.appStore.familyMembers
		},
		currentMember() {
			return this.appStore.currentMember
		},
		orderType() {
			return this.appStore.orderType
		},
		activeOrders() {
			return this.orders.filter(item => item.status === 'pending').length
		},
		allOrders() {
			return this.orders.length
		}
	},
	async onShow() {
		this.orders = await listOrders()
	},
	methods: {
		goStart() {
			uni.switchTab({
				url: '/pages/index/index'
			})
		},
		openFamilyMembers() {
			uni.navigateTo({
				url: '/pages/addresses/addresses'
			})
		},
		openInfo() {
			uni.navigateTo({
				url: '/pages/my/info'
			})
		},
		openOrders() {
			uni.navigateTo({
				url: '/pages/my/order-manage'
			})
		},
		openRecommend() {
			uni.navigateTo({
				url: '/pages/my/menu-manage'
			})
		}
	}
}
</script>

<style lang="scss" scoped>
.container {
	min-height: 100vh;
	background: #f8fcf7;
	padding-top: calc(var(--status-bar-height) + 18rpx);
}

.content {
	padding: 30rpx;
}

.member-focus-card {
	display: flex;
	flex-direction: column;
	background: linear-gradient(180deg, #ffffff 0%, #f7fbf6 100%);
	border-radius: 28rpx;
	padding: 30rpx;
	margin-bottom: 30rpx;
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
		margin-bottom: 24rpx;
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
		overflow: hidden;
	}

	.member-avatar-image {
		width: 100%;
		height: 100%;
		border-radius: 50%;
	}

	.member-copy {
		flex: 1;
		overflow: hidden;
	}

	.member-name-row {
		display: flex;
		align-items: center;
		margin-bottom: 10rpx;
	}

	.member-name {
		font-size: 38rpx;
		color: #264436;
		font-weight: 700;
		margin-right: 14rpx;
	}

	.member-role {
		font-size: 22rpx;
		color: #6e8f73;
		background-color: #eef5ee;
		padding: 6rpx 14rpx;
		border-radius: 999rpx;
	}

	.member-family {
		font-size: 26rpx;
		color: #7c8e7f;
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.member-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 14rpx;
	}

	.tag {
		font-size: 22rpx;
		color: #3d6548;
		background-color: #edf6ed;
		padding: 10rpx 18rpx;
		border-radius: 999rpx;

		&.soft {
			color: #6f8b72;
			background-color: #f4f8f4;
		}
	}
}

.member-card {
	background-color: $bg-color-white;
	padding: 20rpx;
	display: flex;
	flex-direction: column;
	border-radius: $border-radius-base;
	margin-bottom: 40rpx;

	.info {
		position: relative;
		display: flex;
		align-items: center;
		padding: 20rpx 0;
		border-bottom: 1rpx solid rgba($color: $border-color, $alpha: 0.3);

		.title {
			flex: 1;
			font-size: 40rpx;
			color: $text-color-base;
			display: flex;
			align-items: center;
		}

		.avatar {
			width: 150rpx;
			height: 150rpx;
			border-radius: 100%;
		}

		.badage {
			font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif;
			position: absolute;
			bottom: 20rpx;
			left: 0;
			border: 2rpx solid $text-color-base;
			padding: 2rpx 20rpx;
			border-radius: $border-radius-lg;
			font-size: $font-size-base;
		}
	}

	.row {
		margin-top: $spacing-row-base;
		width: 100%;
		display: flex;
		align-items: center;

		.grid {
			flex: 1;
			flex-shrink: 0;
			display: flex;
			flex-direction: column;
			align-items: center;

			image {
				width: 100rpx;
				height: 100rpx;
			}

			.value {
				font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif;
				margin-bottom: $spacing-col-sm;
				font-size: $font-size-lg;
				text-align: center;
			}

			.title {
				font-size: $font-size-sm;
				color: $text-color-grey;
				text-align: center;
			}
		}
	}
}

.task-center {
	margin: 40rpx 0;
	background-color: $bg-color-white;
	padding: 10rpx 0;
	display: flex;
	align-items: center;
	border-radius: $border-radius-lg;

	.intro {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: center;
		align-items: center;

		.title {
			font-size: $font-size-lg;
			color: $text-color-base;
		}

		.subtitle {
			font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif;
			font-size: $font-size-sm;
		}
	}

	.image-wrapper {
		flex: 1;
		display: flex;
		justify-content: center;
		align-items: center;

		image {
			width: 200rpx;
			height: 200rpx;
		}
	}
}

.open-gift {
	width: 100%;
	background-color: $bg-color-white;
	padding: 30rpx 40rpx;
	margin-bottom: 20rpx;

	.header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 20rpx;

		.title {
			font-size: $font-size-lg;
			font-weight: 500;
		}

		.subtitle {
			font-size: $font-size-base;
			color: transparent;
			position: relative;

			&::after {
				content: '菜品管理';
				position: absolute;
				right: 0;
				top: 0;
				color: $text-color-grey;
			}
		}
	}

	.row {
		display: flex;
		flex-wrap: wrap;

		.grid {
			width: 33.3333%;
			display: flex;
			flex-direction: column;
			align-items: center;
			padding: 20rpx;

			image {
				width: 70rpx;
				height: 70rpx;
				margin-bottom: $spacing-row-base;
			}

			.title {
				font-size: $font-size-base;
				color: $text-color-base;
				text-align: center;
			}
		}
	}
}

.list-cell-wrapper {
	width: 100%;
	display: flex;
	justify-content: space-between;
	align-items: center;

	.title {
		font-size: $font-size-lg;
	}

	.subtitle {
		font-size: $font-size-sm;
		color: $text-color-assist;
	}
}
</style>
