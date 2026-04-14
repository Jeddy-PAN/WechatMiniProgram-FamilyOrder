<template>
	<view class="container">
		<view class="header">
			<button type="default" plain class="service-btn" @tap="reorder" v-if="canReorder">
				<image src="/static/images/order/order_icon_service.png" />
				<text>再来一单</text>
			</button>
		</view>
		<view class="content" v-if="order.id">
			<view class="order-box" :class="statusClass">
				<image src="/static/images/order/icon_making.png" class="status-icon" />
				<view class="status-title font-size-lg font-weight-bold mb-10">{{ order.statusText }}</view>
				<view class="status-copy font-size-sm">{{ statusDescription }}</view>
			</view>
			<view class="flex-fill overflow-auto">
				<view class="order-info" :class="statusClass">
					<list-cell padding="50rpx 40rpx" line-right bgcolor="#f6f6f6">
						<view class="w-100 d-flex align-items-center">
							<view class="flex-fill d-flex flex-column overflow-hidden">
								<view class="font-size-lg mb-10">{{ diningSummary }}</view>
								<view class="font-size-extra-sm text-color-assist text-truncate">{{ diningPreferences }}</view>
							</view>
							<view class="d-flex align-items-center ml-20">
								<image src="/static/images/order/icon_phone.png" class="phone-icon"></image>
								<image src="/static/images/order/icon_map.png" class="map-icon"></image>
							</view>
						</view>
					</list-cell>
					<list-cell padding="0 40rpx" line-right bgcolor="#f6f6f6">
						<view class="w-100 d-flex flex-column">
							<view class="d-flex align-items-center mt-40" v-for="(item, index) in order.items" :key="index">
								<view class="flex-fill d-flex flex-column">
									<view class="font-size-base mb-10">{{ item.sname }}</view>
									<view class="font-size-extra-sm text-color-assist">{{ materialsText(item.materials) }}</view>
								</view>
								<view class="flex-shrink-0 font-weight-bold ml-40">x{{ item.quantity }}</view>
							</view>
							<view class="d-flex justify-content-between align-items-center mt-40 pb-30 border-dashed">
								<view>菜品份数</view>
								<view>{{ totalQuantity }} 份</view>
							</view>
							<view class="d-flex justify-content-between align-items-center font-size-lg font-weight-bold mt-30 mb-40">
								<view>用餐成员</view>
								<view>{{ order.dining_count || 1 }} 人</view>
							</view>
						</view>
					</list-cell>
					<list-cell padding="30rpx 40rpx" last bgcolor="#f6f6f6" style="border-radius: 0 0 30rpx 30rpx;">
						<view class="w-100 d-flex flex-column font-size-extra-sm text-color-assist">
							<view class="mb-10">下单时间：{{ order.created_at }}</view>
							<view class="mb-10">用餐方式：{{ order.pickup_type }}</view>
							<view class="mb-10">取餐号：{{ order.pickup_no }}</view>
							<view class="mb-10">订单编号：{{ order.no }}</view>
							<view class="mb-10">备注信息：{{ order.remarks || '无' }}</view>
						</view>
					</list-cell>
				</view>
				<view class="order-actions" v-if="canOperate">
					<button
						type="default"
						plain
						class="action-btn warn-btn"
						:disabled="submitting"
						@tap="submitAction('cancelled')"
					>
						取消订单
					</button>
					<button
						type="primary"
						plain
						class="action-btn primary-btn"
						:disabled="submitting"
						@tap="submitAction('done')"
					>
						标记完成
					</button>
				</view>
			</view>
		</view>
		<view v-else class="empty">
			<image src="/static/images/order/default_img_order.png"></image>
			<view>订单不存在或已经被清空</view>
		</view>
	</view>
</template>

<script>
import { getOrderDetail, updateOrder } from '@/common/cloud-data.js'
import { syncCart as syncStoredCart } from '@/common/cart.js'

export default {
	data() {
		return {
			orderId: '',
			order: {},
			submitting: false,
			hasInitialized: false
		}
	},
	computed: {
		canOperate() {
			return this.order.status === 'pending'
		},
		canReorder() {
			return !!this.order.id && (this.order.status === 'done' || this.order.status === 'cancelled')
		},
		statusClass() {
			if (this.order.status === 'cancelled') {
				return 'cancelled'
			}

			if (this.order.status === 'done') {
				return 'done'
			}

			return 'pending'
		},
		statusDescription() {
			if (this.order.status === 'done') {
				return '这笔订单已经安排完成，后续可以继续参考这份菜单。'
			}

			if (this.order.status === 'cancelled') {
				return '这笔订单已经取消，如有需要可以直接再来一单。'
			}

			return '订单已经提交，当前处于待安排状态。'
		},
		diningSummary() {
			if (this.order.dining_summary) {
				return `${this.order.dining_count || 1}人用餐：${this.order.dining_summary}`
			}
			return this.order.member ? this.order.member.name : '家庭订单'
		},
		diningPreferences() {
			if (Array.isArray(this.order.dining_members) && this.order.dining_members.length) {
				const preferences = this.order.dining_members.map(item => item.preferences).filter(Boolean)
				if (preferences.length) {
					return preferences.join('；')
				}
			}
			return this.order.member ? this.order.member.preferences : this.order.shop ? this.order.shop.address : ''
		},
		totalQuantity() {
			return Array.isArray(this.order.items)
				? this.order.items.reduce((sum, item) => sum + Number(item.quantity || 0), 0)
				: 0
		}
	},
	onLoad(options) {
		this.orderId = options.id
		this.loadOrder()
		this.hasInitialized = true
	},
	onShow() {
		if (!this.hasInitialized) {
			return
		}

		if (this.orderId) {
			this.loadOrder()
		}
	},
	methods: {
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
		materialsText(materials) {
			if (!materials || !materials.length) {
				return '默认做法'
			}
			return materials.map(item => item.name).join(', ')
		},
		async loadOrder() {
			this.order = await getOrderDetail(this.orderId)
		},
		async submitAction(action) {
			const title = action === 'done' ? '标记完成' : '取消订单'
			const content = action === 'done' ? '确认将这笔订单标记为已完成吗？' : '确认取消这笔订单吗？'
			const confirmed = await this.confirmAction({
				title,
				content
			})

			if (!confirmed) {
				return
			}

			this.submitting = true

			try {
				this.order = await updateOrder({
					orderId: this.orderId,
					action
				})
				uni.showToast({
					title: action === 'done' ? '已标记完成' : '订单已取消',
					icon: 'success'
				})
			} catch (error) {
				uni.showToast({
					title: error.message || '订单更新失败',
					icon: 'none'
				})
			} finally {
				this.submitting = false
			}
		},
		reorder() {
			if (!this.order.id) return

			const cart = this.order.items.map(item => ({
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
		}
	}
}
</script>

<style lang="scss" scoped>
.container {
	background-color: #eaeaea;
	padding: 0 40rpx;
	display: flex;
	flex-direction: column;
	min-height: 100vh;
}

.header {
	display: flex;
	justify-content: flex-end;
	align-items: center;
	padding: 20rpx 0;

	.service-btn {
		display: flex;
		align-items: center;
		justify-content: center;
		border-radius: 50rem !important;
		font-size: $font-size-sm;

		image {
			width: 30rpx;
			height: 30rpx;
			margin-right: 20rpx;
		}
	}
}

.content {
	flex: 1;
	display: flex;
	flex-direction: column;
	overflow: hidden;
}

.order-box {
	z-index: 10;
	height: 25vh;
	border-radius: 30rpx 30rpx 0 0;
	box-shadow: 0 0 20rpx 0 rgba($color: #333, $alpha: 0.1);
	display: flex;
	flex-direction: column;
	justify-content: center;
	align-items: center;
	background-color: $bg-color-white;
	flex-shrink: 0;

	&.pending {
		background: linear-gradient(180deg, #ffffff 0%, #f7fbf6 100%);
	}

	&.done {
		background: linear-gradient(180deg, #ffffff 0%, #f3faf2 100%);
	}

	&.cancelled {
		background: linear-gradient(180deg, #ffffff 0%, #f6f6f6 100%);
	}

	.status-icon {
		width: 100rpx;
		height: 100rpx;
		margin-bottom: 30rpx;
	}

	.status-title {
		color: #4d6d51;
	}

	.status-copy {
		color: $text-color-assist;
	}

	&.cancelled {
		.status-title {
			color: #8f8380;
		}

		.status-copy {
			color: #9e9491;
		}
	}
}

.phone-icon,
.map-icon {
	width: 64rpx;
	height: 64rpx;
}

.phone-icon {
	margin-right: 40rpx;
}

.border-dashed {
	border-bottom: 1rpx dashed $border-color;
}

.order-info {
	border-radius: 0 0 30rpx 30rpx;
	box-shadow: 0 0 10rpx 0 rgba($color: #333, $alpha: 0.1);
	margin-bottom: 30rpx;

	&.cancelled {
		opacity: 0.92;
	}
}

.order-actions {
	display: flex;
	gap: 20rpx;
	padding-bottom: 60rpx;

	.action-btn {
		flex: 1;
		height: 84rpx;
		line-height: 84rpx;
		border-radius: 999rpx !important;
		font-size: $font-size-base;
	}

	.warn-btn {
		color: #b46a55 !important;
		border-color: rgba(180, 106, 85, 0.35) !important;
		background-color: #fff !important;
	}

	.primary-btn {
		color: #7ead83 !important;
		border-color: rgba(126, 173, 131, 0.35) !important;
		background-color: #fff !important;
	}
}

.empty {
	flex: 1;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	color: $text-color-assist;

	image {
		width: 320rpx;
		height: 240rpx;
		margin-bottom: 30rpx;
	}
}
</style>
