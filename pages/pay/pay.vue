<template>
	<view class="container">
		<view class="summary-card member-card">
			<view class="member-copy">
				<view class="member-label">今日用餐成员</view>
				<view class="member-name">{{ diningCountText }}</view>
				<view class="member-summary">{{ diningNamesText }}</view>
			</view>
			<button type="primary" plain class="switch-btn" @tap="chooseDiningMembers">调整</button>
		</view>
		<view class="summary-card mb-20">
			<view class="section-title">用餐方式</view>
			<view class="mode-text">{{ modeText }}</view>
		</view>
		<view class="summary-card order-card mb-20">
			<view class="section-head">
				<view class="section-title">菜品清单</view>
				<view class="section-total">共 {{ cartNum }} 份</view>
			</view>
			<view class="order-items">
				<view class="order-item" v-for="(item, index) in cart" :key="index">
					<view class="item-main">
						<view class="item-name">{{ item.name }}</view>
						<view class="item-materials" v-if="materialsText(item)">{{ materialsText(item) }}</view>
					</view>
					<view class="item-meta">
						<view class="item-count">x{{ item.number }}</view>
					</view>
				</view>
			</view>
			<view class="remark-row" @tap="goRemark">
				<view class="remark-label">备注</view>
				<view class="remark-value">{{ remark || '写一下口味和特殊要求' }}</view>
			</view>
			<view class="subtotal-row">
				<text class="font-size-sm">共 {{ cartNum }} 份菜品，准备提交到家庭菜单</text>
			</view>
		</view>
		<view class="summary-card reminder-card">
			<view>口味偏好</view>
			<view class="text-color-assist reminder-text">{{ preferencesText }}</view>
		</view>
		<view class="footer">
			<view class="mr-30">
				共 <text class="font-size-lg font-weight-bold">{{ cartNum }}</text> 份
			</view>
			<button type="primary" :loading="submitting" @tap="submitOrder">提交订单</button>
		</view>
	</view>
</template>

<script>
import { useAppStore } from '@/store'
import { createOrder } from '@/common/cloud-data.js'
import { restoreCart as restoreStoredCart, CART_STORAGE_KEY } from '@/common/cart.js'

export default {
	data() {
		return {
			cart: [],
			submitting: false
		}
	},
	computed: {
		appStore() {
			return useAppStore()
		},
		currentMember() {
			return this.appStore.currentMember
		},
		selectedDiningMembers() {
			return this.appStore.familyMembers.filter(member => this.appStore.selectedDiningMemberIds.includes(member.id))
		},
		orderType() {
			return this.appStore.orderType
		},
		remark() {
			return this.appStore.remark
		},
		cartNum() {
			return this.cart.reduce((acc, cur) => acc + cur.number, 0)
		},
		modeText() {
			return this.orderType === 'takeout' ? '打包带走，适合晚点吃或顺手带走。' : '在家吃，默认按家庭用餐节奏准备。'
		},
		diningCountText() {
			return `${this.selectedDiningMembers.length || 1}人用餐`
		},
		diningNamesText() {
			if (!this.selectedDiningMembers.length) {
				return this.currentMember ? this.currentMember.name : '微信用户'
			}
			return this.selectedDiningMembers.map(member => member.name).join('、')
		},
		preferencesText() {
			const preferences = this.selectedDiningMembers.map(member => member.preferences).filter(Boolean)
			return preferences.length ? preferences.join('；') : '暂未设置'
		}
	},
	onShow() {
		this.cart = restoreStoredCart()
	},
	methods: {
		materialsText(item) {
			return item.materials_text || ''
		},
		chooseDiningMembers() {
			uni.navigateTo({
				url: '/pages/addresses/addresses?mode=select-dining'
			})
		},
		goRemark() {
			uni.navigateTo({
				url: '/pages/pay/remark'
			})
		},
		async submitOrder() {
			if (!this.cart.length) {
				uni.showToast({
					title: '购物车还是空的',
					icon: 'none'
				})
				return
			}

			if (!this.selectedDiningMembers.length) {
				uni.showToast({
					title: '先选择用餐成员',
					icon: 'none'
				})
				return
			}

			if (this.submitting) {
				return
			}

			this.submitting = true
			uni.showLoading({
				title: '提交中'
			})

			try {
				const order = await createOrder({
					cart: this.cart,
					diningMembers: this.selectedDiningMembers,
					remark: this.remark,
					diningMode: this.orderType
				})

				if (!order || !order.id) {
					throw new Error('订单创建失败')
				}

				this.appStore.SET_REMARK('')
				uni.removeStorageSync(CART_STORAGE_KEY)
				this.cart = []
				uni.showToast({
					title: '订单已提交',
					icon: 'success'
				})
				setTimeout(() => {
					uni.redirectTo({
						url: `/pages/order/detail?id=${order.id}`
					})
				}, 300)
			} catch (error) {
				uni.showToast({
					title: error.message || '提交订单失败',
					icon: 'none'
				})
			} finally {
				this.submitting = false
				uni.hideLoading()
			}
		}
	}
}
</script>

<style lang="scss" scoped>
.container {
	min-height: 100vh;
	padding: 24rpx 24rpx 140rpx;
	background: #f8fcf7;
}

.summary-card {
	background: linear-gradient(180deg, #ffffff 0%, #f8fcf7 100%);
	border: 1rpx solid $border-color;
	border-radius: 28rpx;
	box-shadow: 0 12rpx 28rpx rgba(126, 173, 131, 0.08);
	padding: 30rpx;
	margin-bottom: 20rpx;
}

.member-card {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.member-copy {
	display: flex;
	flex-direction: column;
	flex: 1;
	padding-right: 20rpx;
}

.member-label {
	font-size: 24rpx;
	color: #7b9180;
	margin-bottom: 10rpx;
}

.member-name {
	font-size: 34rpx;
	font-weight: 700;
	color: $text-color-base;
	line-height: 1.4;
}

.member-summary {
	margin-top: 10rpx;
	font-size: 24rpx;
	line-height: 1.6;
	color: #6f8b72;
}

.switch-btn {
	height: 72rpx;
	min-width: 148rpx;
	padding: 0 28rpx;
	border-radius: 24rpx !important;
	font-size: 24rpx !important;
	line-height: 72rpx !important;
	background: #ffffff !important;
	border: 1rpx solid $border-color !important;
	color: #7ead83 !important;

	&::after {
		border: 0 !important;
	}
}

.section-title {
	font-size: $font-size-medium;
	font-weight: 700;
	color: $text-color-base;
	margin-bottom: 18rpx;
}

.mode-text {
	color: #7ead83;
	line-height: 1.7;
}

.section-head {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 12rpx;
}

.section-total {
	font-size: 24rpx;
	color: #7b9180;
}

.order-items {
	display: flex;
	flex-direction: column;
}

.order-item {
	display: flex;
	align-items: flex-start;
	justify-content: space-between;
	padding: 24rpx 0;
	border-bottom: 1rpx solid rgba($color: $border-color, $alpha: 0.5);
}

.item-main {
	flex: 1;
	padding-right: 24rpx;
}

.item-name {
	font-size: $font-size-base;
	font-weight: 600;
	color: $text-color-base;
	line-height: 1.5;
}

.item-materials {
	margin-top: 8rpx;
	font-size: $font-size-sm;
	color: $text-color-assist;
	line-height: 1.5;
}

.item-meta {
	display: flex;
	align-items: center;
	flex-shrink: 0;
	padding-top: 2rpx;
}

.item-count {
	min-width: 90rpx;
	text-align: right;
	color: #7b9180;
}

.remark-row {
	display: flex;
	align-items: flex-start;
	justify-content: space-between;
	padding: 28rpx 0 24rpx;
	border-bottom: 1rpx solid rgba($color: $border-color, $alpha: 0.5);
}

.remark-label {
	flex-shrink: 0;
	color: $text-color-base;
}

.remark-value {
	flex: 1;
	margin-left: 30rpx;
	text-align: right;
	color: $text-color-assist;
	line-height: 1.6;
}

.subtotal-row {
	display: flex;
	justify-content: flex-end;
	align-items: center;
	padding-top: 26rpx;
}

.reminder-card {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.reminder-text {
	flex: 1;
	margin-left: 24rpx;
	text-align: right;
	line-height: 1.6;
}

.footer {
	background-color: rgba(255, 255, 255, 0.96);
	border-top: 1rpx solid $border-color;
	box-shadow: 0 -12rpx 30rpx rgba(126, 173, 131, 0.08);
	z-index: 10;
	position: fixed;
	bottom: 0;
	left: 0;
	width: 100%;
	height: 108rpx;
	display: flex;
	justify-content: flex-end;
	align-items: center;
	padding: 0 24rpx;

	button {
		width: 250rpx;
		text-align: center;
		padding: 0;
		height: 76rpx;
		line-height: 76rpx;
		border-radius: 999rpx !important;
		font-size: $font-size-lg;
		background: linear-gradient(135deg, #7ead83 0%, #94bf97 100%) !important;
		border: 0 !important;
		color: #ffffff !important;
		box-shadow: 0 12rpx 24rpx rgba(126, 173, 131, 0.2);
	}
}
</style>
