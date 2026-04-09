<template>
	<view class="container">
		<view class="header">
			<button type="default" plain class="service-btn" @tap="reorder" v-if="order.id">
				<image src="/static/images/order/order_icon_service.png" />
				<text>再来一单</text>
			</button>
		</view>
		<view class="content" v-if="order.id">
			<view class="order-box">
				<image src="/static/images/order/icon_making.png" class="status-icon" />
				<view class="text-color-primary font-size-lg font-weight-bold mb-10">{{ order.statusText }}</view>
				<view class="text-color-assist font-size-sm">
					{{ order.status === 'done' ? '这餐已经归档，可继续再来一单。' : '订单已提交，家里人现在可以看到这份餐单。' }}
				</view>
			</view>
			<view class="flex-fill overflow-auto">
				<view class="order-info">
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
								<view class="flex-shrink-0 font-weight-bold ml-40">￥{{ item.price }}</view>
							</view>
							<view class="d-flex justify-content-between align-items-center mt-40 pb-30 border-dashed">
								<view>商品总价</view>
								<view>￥{{ order.payment }}</view>
							</view>
							<view class="d-flex justify-content-between align-items-center font-size-lg font-weight-bold mt-30 mb-40">
								<view>合计</view>
								<view>￥{{ order.total_fee }}</view>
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
				<view class="order-invoice font-size-base d-flex justify-content-between align-items-center" @tap="markDone" v-if="order.status !== 'done'">
					<view>这餐已经做完</view>
					<view class="text-color-primary d-flex align-items-center">
						<view>标记完成</view>
						<image src="/static/images/common/black_arrow_right.png" class="jump-icon"></image>
					</view>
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
import family from '@/common/family.js'

export default {
	data() {
		return {
			orderId: '',
			order: {}
		}
	},
	computed: {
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
		materialsText() {
			return materials => {
				if (!materials || !materials.length) {
					return '默认做法'
				}
				return materials.map(item => item.name).join(', ')
			}
		}
	},
	onLoad(options) {
		this.orderId = options.id
		this.loadOrder()
	},
	onShow() {
		if (this.orderId) {
			this.loadOrder()
		}
	},
	methods: {
		loadOrder() {
			this.order = family.getOrderById(this.orderId) || {}
		},
		markDone() {
			const next = family.updateOrderStatus(this.orderId, 'done')
			if (next) {
				this.order = next
				uni.showToast({
					title: '已归档到已完成',
					icon: 'success'
				})
			}
		},
		reorder() {
			if (!this.order.id) return
			const cart = this.order.items.map(item => ({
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

	.status-icon {
		width: 100rpx;
		height: 100rpx;
		margin-bottom: 30rpx;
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
}

.order-invoice {
	padding: 30rpx 40rpx;
	border-radius: 30rpx;
	box-shadow: 0 0 10rpx 0 rgba($color: #333, $alpha: 0.1);
	margin-bottom: 60rpx;
	background-color: #f6f6f6;
}

.jump-icon {
	width: 24rpx;
	height: 48rpx;
	margin-left: 20rpx;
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
