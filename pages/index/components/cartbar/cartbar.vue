<template>
	<view>
		<uni-transition :mode-class="['slide-bottom']" :show="!!cartNum" :styles="cartBarStyles">
			<view class="left">
				<view class="detail-action" @tap="details">
					<image src="/static/images/index/icon_shopping_bag.png" class="shopbag-btn"></image>
					<view class="badge">{{ cartNum }}</view>
				</view>
				<view class="price">￥{{ cartPrice }}</view>
			</view>
			<button type="default" class="right" plain hover-class="none" @tap="pay">确认</button>
		</uni-transition>
		<cart-popup :cart="cart" ref="cartPopup" @add="add" @minus="minus" @clear="clear"></cart-popup>
	</view>
</template>

<script>
import CartPopup from '../cart-popup/cart-popup.vue'

export default {
	name: 'CartBar',
	components: {
		CartPopup
	},
	props: {
		cart: {
			type: Array,
			default: () => []
		}
	},
	computed: {
		cartNum() {
			return this.cart.reduce((acc, cur) => acc + cur.number, 0)
		},
		cartPrice() {
			return this.cart.reduce((acc, cur) => acc + cur.number * Number(cur.price), 0).toFixed(2)
		}
	},
	data() {
		return {
			cartBarStyles: {
				position: 'fixed',
				bottom: 0,
				width: '100%',
				zIndex: '995',
				height: '108rpx',
				backgroundColor: '#ffffff',
				borderTop: '1rpx solid #e6efe5',
				display: 'flex',
				justifyContent: 'space-between',
				alignItems: 'center',
				boxShadow: '0 -12rpx 30rpx rgba(126, 173, 131, 0.12)'
			}
		}
	},
	methods: {
		details() {
			this.$refs.cartPopup.open()
		},
		add(product) {
			this.$emit('add', { ...product, number: 1 })
		},
		minus(product) {
			this.$emit('minus', product)
		},
		clear() {
			this.$emit('clear')
		},
		pay() {
			this.$emit('pay')
		}
	},
	watch: {
		cartNum(val) {
			if (!val) {
				this.$refs.cartPopup.close()
			}
		}
	}
}
</script>

<style lang="scss" scoped>
.left {
	display: flex;
	align-items: center;

	.detail-action {
		height: 100%;
		border-radius: 100%;
		background-color: #ffffff;
		border: 1rpx solid #dfeadb;
		box-shadow: 0 12rpx 24rpx rgba(126, 173, 131, 0.14);
		position: relative;
		display: flex;
		align-items: center;
		justify-content: center;
		width: 100rpx;
		height: 100rpx;
		margin-top: -20rpx;
		margin-right: 20rpx;
		margin-left: 20rpx;

		.shopbag-btn {
			width: 70rpx;
			height: 70rpx;
		}

		.badge {
			background: linear-gradient(135deg, #7ead83 0%, #94bf97 100%);
			font-size: $font-size-sm;
			color: $bg-color-white;
			line-height: 1rem;
			width: 1rem;
			text-align: center;
			border-radius: 100%;
			position: absolute;
			right: 0;
			top: 0;
		}
	}

	.price {
		font-size: $font-size-extra-lg;
		font-weight: bold;
		color: $text-color-base;
	}
}

.right {
	display: flex;
	justify-content: center;
	align-items: center;
	height: 76rpx;
	margin-right: 20rpx;
	padding: 0 38rpx;
	border-radius: 999rpx !important;
	border: 1rpx solid $border-color !important;
	background: linear-gradient(135deg, #7ead83 0%, #94bf97 100%) !important;
	color: #ffffff !important;
	font-size: $font-size-lg;
	line-height: 76rpx;
	box-shadow: 0 12rpx 24rpx rgba(126, 173, 131, 0.22);
}
</style>
