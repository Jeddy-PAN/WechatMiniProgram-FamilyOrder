<template>
	<view class="container">
		<view class="tabbar">
			<view class="item" :class="{ active: !tabIndex }" @tap="switchTab(0)">待安排</view>
			<view class="item" :class="{ active: tabIndex }" @tap="switchTab(1)">已完成</view>
		</view>
		<scroll-view scroll-y class="orders-scroll">
			<view class="wrapper" v-if="currentList.length">
				<view class="order-list">
					<view class="order" v-for="order in currentList" :key="order.id">
						<view class="header" @tap="toDetail(order)">
							<view class="flex-fill font-size-medium">{{ diningSummary(order) }}</view>
							<view class="status">
								<view>{{ order.statusText }}</view>
								<image src="/static/images/common/black_arrow_right.png"></image>
							</view>
						</view>
						<view class="items-text">
							<view class="item-tag" v-for="(item, index) in order.items" :key="index">
								{{ item.sname }} x{{ item.quantity }}
							</view>
						</view>
						<view class="info">
							<view class="left">
								<view>订单编号：{{ order.no }}</view>
								<view>下单时间：{{ order.created_at }}</view>
								<view>用餐方式：{{ order.pickup_type }}</view>
							</view>
							<view class="right">￥{{ order.total_fee }}</view>
						</view>
						<view class="action">
							<button type="default" hover-class="none" @tap="toDetail(order)">查看详情</button>
							<button type="primary" plain hover-class="none" @tap="reorder(order)">再来一单</button>
						</view>
					</view>
				</view>
			</view>
			<view class="empty" v-else>
				<image src="/static/images/order/default_img_order.png"></image>
				<view>{{ tabIndex ? '还没有完成过的订单' : '还没有待处理订单' }}</view>
				<button type="primary" hover-class="none" @tap="goToOrder">去点餐</button>
			</view>
		</scroll-view>
	</view>
</template>

<script>
import family from '@/common/family.js'

export default {
	data() {
		return {
			tabIndex: 0,
			orders: []
		}
	},
	computed: {
		currentList() {
			return this.tabIndex ? this.doneOrders : this.pendingOrders
		},
		pendingOrders() {
			return this.orders.filter(item => item.status !== 'done')
		},
		doneOrders() {
			return this.orders.filter(item => item.status === 'done')
		}
	},
	onShow() {
		this.orders = family.getOrders()
	},
	methods: {
		diningSummary(order) {
			if (order.dining_summary) {
				return `${order.dining_count || 1}人用餐：${order.dining_summary}`
			}
			return order.member ? order.member.name : '家庭订单'
		},
		switchTab(index) {
			this.tabIndex = index
		},
		goToOrder() {
			uni.switchTab({
				url: '/pages/index/index'
			})
		},
		toDetail(order) {
			uni.navigateTo({
				url: `/pages/order/detail?id=${order.id}`
			})
		},
		reorder(order) {
			const cart = order.items.map(item => ({
				id: item.product_id,
				cate_id: item.category_id,
				name: item.name,
				price: item.price,
				number: item.quantity,
				image: item.image,
				is_single: !item.materials.length,
				materials_text: item.materials.map(material => material.name).join(', ')
			}))
			uni.setStorageSync('cart', cart)
			uni.switchTab({
				url: '/pages/index/index'
			})
		}
	}
}
</script>

<style lang="scss" scoped>
page {
	background-color: #f8fcf7;
}

.container {
	min-height: 100vh;
	padding-top: calc(var(--status-bar-height) + 18rpx);
	display: flex;
	flex-direction: column;
}

.tabbar {
	height: 100rpx;
	background-color: $bg-color-white;
	display: flex;
	align-items: center;
	justify-content: space-around;
	margin: 0 20rpx;
	border-radius: 24rpx;
	box-shadow: 0 10rpx 24rpx rgba(126, 173, 131, 0.08);

	.item {
		height: 100%;
		font-size: $font-size-lg;
		color: $text-color-assist;
		font-weight: 400 !important;
		display: flex;
		align-items: center;

		&.active {
			color: $text-color-base;
			border-bottom: 4rpx solid $text-color-base;
		}
	}
}

.orders-scroll {
	flex: 1;
	min-height: 0;
}

.wrapper {
	padding: 20rpx 0 40rpx;
}

.order-list {
	display: flex;
	width: 100%;
	flex-direction: column;
}

.order {
	background: linear-gradient(180deg, #ffffff 0%, #f9fcf8 100%);
	border: 1rpx solid rgba($color: $border-color, $alpha: 0.75);
	border-radius: 24rpx;
	box-shadow: 0 12rpx 24rpx rgba(126, 173, 131, 0.08);
	padding: 30rpx 40rpx;
	margin: 0 20rpx 18rpx;

	.header {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.status {
		font-size: $font-size-base;
		color: $text-color-grey;
		display: flex;
		align-items: center;

		image {
			width: 30rpx;
			height: 30rpx;
			margin-left: $spacing-row-sm;
		}
	}

	.items-text {
		display: flex;
		flex-wrap: wrap;
		padding: 26rpx 0 18rpx;
		gap: 12rpx;

		.item-tag {
			max-width: 100%;
			padding: 10rpx 18rpx;
			border-radius: 999rpx;
			background: #f1f7f0;
			color: #5f8166;
			font-size: $font-size-sm;
			line-height: 1.4;
		}
	}

	.info {
		display: flex;
		align-items: center;
		margin-bottom: 30rpx;

		.left {
			flex: 1;
			display: flex;
			flex-direction: column;
			font-size: $font-size-base;
			color: $text-color-grey;
			line-height: 1.7;
		}

		.right {
			font-size: $font-size-lg;
			color: $text-color-base;
		}
	}

	.action {
		display: flex;
		justify-content: flex-end;
		align-items: center;

		button {
			margin-left: 30rpx;
			font-size: $font-size-sm;
		}
	}
}

.empty {
	width: 100%;
	height: calc(100vh - 220rpx);
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	color: $text-color-assist;

	image {
		width: 300rpx;
		height: 240rpx;
		margin-bottom: 30rpx;
	}

	button {
		margin-top: 40rpx;
		width: 260rpx;
	}
}
</style>
