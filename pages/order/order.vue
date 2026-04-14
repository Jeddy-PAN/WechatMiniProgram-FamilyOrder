<template>
	<view class="container">
		<view class="page-head">
			<view class="page-title">订单</view>
			<view class="page-subtitle">查看待安排与已安排订单</view>
		</view>
		<view class="tabbar">
			<view
				v-for="(tab, index) in tabs"
				:key="tab.key"
				class="item"
				:class="{ active: tabIndex === index }"
				@tap="switchTab(index)"
			>
				{{ tab.label }}
			</view>
		</view>
		<scroll-view scroll-y class="orders-scroll">
			<view class="wrapper" v-if="currentList.length">
				<view class="order-list">
					<view
						class="order"
						:class="{ cancelled: order.status === 'cancelled' }"
						v-for="order in currentList"
						:key="order.id"
					>
						<view class="header" @tap="toDetail(order)">
							<view class="flex-fill font-size-medium">{{ diningSummary(order) }}</view>
							<view class="status" :class="statusClass(order.status)">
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
							<view class="right">{{ orderDishSummary(order) }}</view>
						</view>
						<view class="action">
							<button type="default" hover-class="none" @tap.stop="toDetail(order)">查看详情</button>
							<template v-if="order.status === 'pending'">
								<button
									type="default"
									plain
									hover-class="none"
									class="warn-btn"
									:disabled="isUpdating(order.id)"
									@tap.stop="changeOrderStatus(order, 'cancelled')"
								>
									取消订单
								</button>
								<button
									type="primary"
									plain
									hover-class="none"
									class="primary-btn"
									:disabled="isUpdating(order.id)"
									@tap.stop="changeOrderStatus(order, 'done')"
								>
									标记完成
								</button>
							</template>
							<button
								v-else
								type="primary"
								plain
								hover-class="none"
								class="primary-btn"
								@tap.stop="reorder(order)"
							>
								再来一单
							</button>
						</view>
					</view>
				</view>
			</view>
			<view class="empty" v-else>
				<image src="/static/images/order/default_img_order.png"></image>
				<view>{{ emptyText }}</view>
				<button type="primary" hover-class="none" @tap="goToOrder">去点餐</button>
			</view>
		</scroll-view>
	</view>
</template>

<script>
import { listOrders, updateOrder } from '@/common/cloud-data.js'
import { syncCart as syncStoredCart } from '@/common/cart.js'

const ORDER_TAB_STORAGE_KEY = 'order_tab_key'

const TABS = [
	{ key: 'all', label: '全部' },
	{ key: 'pending', label: '待安排' },
	{ key: 'arranged', label: '已安排' }
]

export default {
	data() {
		return {
			tabs: TABS,
			tabIndex: 0,
			orders: [],
			updatingOrderIds: []
		}
	},
	computed: {
		currentTabKey() {
			return this.tabs[this.tabIndex] ? this.tabs[this.tabIndex].key : 'all'
		},
		currentList() {
			if (this.currentTabKey === 'pending') {
				return this.pendingOrders
			}

			if (this.currentTabKey === 'arranged') {
				return this.arrangedOrders
			}

			return this.orders
		},
		pendingOrders() {
			return this.orders.filter(item => item.status === 'pending')
		},
		arrangedOrders() {
			return this.orders.filter(item => item.status === 'done' || item.status === 'cancelled')
		},
		emptyText() {
			if (this.currentTabKey === 'pending') {
				return '还没有待安排的订单'
			}

			if (this.currentTabKey === 'arranged') {
				return '还没有已安排的订单'
			}

			return '还没有任何订单记录'
		}
	},
	async onShow() {
		this.restoreTabSelection()
		await this.loadOrders()
	},
	methods: {
		restoreTabSelection() {
			const targetTabKey = uni.getStorageSync(ORDER_TAB_STORAGE_KEY)
			if (!targetTabKey) {
				return
			}

			const targetIndex = this.tabs.findIndex(tab => tab.key === targetTabKey)
			if (targetIndex > -1) {
				this.tabIndex = targetIndex
			}

			uni.removeStorageSync(ORDER_TAB_STORAGE_KEY)
		},
		confirmAction({ title, content }) {
			return new Promise(resolve => {
				uni.showModal({
					title,
					content,
					success: res => resolve(!!res.confirm),
					fail: () => resolve(false)
				})
			})
		},
		statusClass(status) {
			if (status === 'cancelled') {
				return 'cancelled'
			}

			if (status === 'done') {
				return 'done'
			}

			return 'pending'
		},
		async loadOrders() {
			this.orders = await listOrders()
		},
		isUpdating(orderId) {
			return this.updatingOrderIds.includes(orderId)
		},
		diningSummary(order) {
			if (order.dining_summary) {
				return `${order.dining_count || 1}人用餐：${order.dining_summary}`
			}
			return order.member ? order.member.name : '家庭订单'
		},
		orderDishSummary(order) {
			const total = Array.isArray(order.items)
				? order.items.reduce((sum, item) => sum + Number(item.quantity || 0), 0)
				: 0
			return `${total || 0}份菜品`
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
			if (!order || !Array.isArray(order.items) || !order.items.length) {
				return
			}

			const cart = order.items.map(item => ({
				id: item.product_id,
				cate_id: item.category_id,
				name: item.name,
				price: item.price || '0',
				number: item.quantity,
				image: item.image,
				is_single: !item.materials.length,
				materials_text: item.materials.map(material => material.name).join(', ')
			}))

			syncStoredCart(cart)
			uni.switchTab({
				url: '/pages/index/index'
			})
		},
		async changeOrderStatus(order, action) {
			const content = action === 'done' ? '确认将这笔订单标记为已完成吗？' : '确认取消这笔订单吗？'
			const title = action === 'done' ? '标记完成' : '取消订单'
			const confirmed = await this.confirmAction({
				title,
				content
			})

			if (!confirmed) {
				return
			}

			this.updatingOrderIds = [...this.updatingOrderIds, order.id]

			try {
				await updateOrder({
					orderId: order.id,
					action
				})
				uni.showToast({
					title: action === 'done' ? '已标记完成' : '订单已取消',
					icon: 'success'
				})
				await this.loadOrders()
			} catch (error) {
				uni.showToast({
					title: error.message || '订单更新失败',
					icon: 'none'
				})
			} finally {
				this.updatingOrderIds = this.updatingOrderIds.filter(id => id !== order.id)
			}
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

.page-head {
	padding: 0 24rpx 18rpx;

	.page-title {
		font-size: 44rpx;
		font-weight: 700;
		color: $text-color-base;
		line-height: 1.2;
	}

	.page-subtitle {
		margin-top: 10rpx;
		font-size: 24rpx;
		color: $text-color-assist;
		line-height: 1.5;
	}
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
		padding: 0 20rpx;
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

	&.cancelled {
		background: linear-gradient(180deg, #ffffff 0%, #f7f7f7 100%);
		border-color: rgba(179, 179, 179, 0.5);
		box-shadow: 0 10rpx 18rpx rgba(153, 153, 153, 0.08);
	}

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

		&.pending {
			color: #6f8b72;
		}

		&.done {
			color: #4e7a56;
		}

		&.cancelled {
			color: #9b8f8b;
		}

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
		flex-wrap: wrap;
		gap: 20rpx;

		button {
			margin-left: 0;
			font-size: $font-size-sm;
			border-radius: 999rpx !important;
			padding: 0 28rpx;
		}

		.warn-btn {
			color: #b46a55 !important;
			border-color: rgba(180, 106, 85, 0.35) !important;
		}

		.primary-btn {
			color: #7ead83 !important;
			border-color: rgba(126, 173, 131, 0.35) !important;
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
