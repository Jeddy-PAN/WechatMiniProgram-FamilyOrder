<template>
	<uni-popup ref="popup" type="bottom" @change="change">
		<view class="cart-popup">
			<view class="header">
				<view class="order-type">
					<view class="font-weight-bold">本次点餐</view>
					<view class="extra">{{ orderType === 'takeout' ? '打包带走' : '在家吃' }}</view>
				</view>
				<view class="d-flex align-items-center" @tap="clear">
					<image src="/static/images/common/delete.png" class="delete-btn"></image>
					<view>清空购物车</view>
				</view>
			</view>
			<scroll-view scroll-y class="content">
				<view class="wrapper">
					<view class="list">
						<view class="item" v-for="(item, index) in cart" :key="index">
							<view class="left">
								<image :src="item.image" mode="widthFix" class="image"></image>
							</view>
							<view class="right">
								<view class="name-and-materials">
									<view class="name">{{ item.name }}</view>
									<view class="materials" v-if="item.materials_text">{{ item.materials_text }}</view>
								</view>
								<view class="price-and-actions">
									<view class="price">￥{{ item.price }}</view>
									<actions :number="item.number" @add="add(item)" @minus="minus(item)"></actions>
								</view>
							</view>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>
	</uni-popup>
</template>

<script>
import { useAppStore } from '@/store'
import Actions from '../actions/actions.vue'

export default {
	components: {
		Actions
	},
	props: {
		cart: {
			type: Array,
			default: () => []
		}
	},
	computed: {
		appStore() {
			return useAppStore()
		},
		orderType() {
			return this.appStore.orderType
		}
	},
	methods: {
		open() {
			this.$refs.popup.open()
		},
		close() {
			this.$refs.popup.close()
		},
		change({ show }) {
			this.$emit('change', show)
		},
		add(item) {
			this.$emit('add', item)
		},
		minus(item) {
			this.$emit('minus', item)
		},
		clear() {
			uni.showModal({
				content: '清空购物车？',
				confirmColor: '#7ead83',
				success: res => {
					if (res.confirm) {
						this.$emit('clear')
					}
				}
			})
		}
	}
}
</script>

<style lang="scss" scoped>
.cart-popup {
	background-color: $bg-color-white;
	padding-bottom: 100rpx;
}

.header {
	padding: 20rpx 30rpx;
	display: flex;
	justify-content: space-between;
	align-items: center;
	border-bottom: 1rpx solid rgba($color: $border-color, $alpha: 0.6);
	font-size: $font-size-sm;
	color: $text-color-assist;

	.order-type {
		display: flex;
		align-items: center;
		font-size: $font-size-sm;
		color: $text-color-base;

		.extra {
			margin-right: 10rpx;
			margin-left: 10rpx;
			border: 2rpx solid $border-color;
			font-size: 18rpx;
			padding: 4rpx 14rpx;
			color: #7ead83;
			border-radius: 999rpx;
			background: #f6fbf5;
		}
	}

	.delete-btn {
		width: 46rpx;
		height: 46rpx;
		margin-right: 10rpx;
	}
}

.content {
	max-height: calc(100vh - 600rpx);

	.wrapper {
		width: 100%;
		height: 100%;
		padding: 0 30rpx;
	}

	.list {
		display: flex;
		flex-direction: column;
		margin-bottom: 30rpx;

		.item {
			display: flex;
			align-items: stretch;
			padding: 30rpx 0;
			position: relative;

			&:after {
				content: ' ';
				position: absolute;
				bottom: 0;
				left: 208rpx;
				right: 0;
				border-bottom: 1rpx solid rgba($color: $border-color, $alpha: 0.6);
			}

			.left {
				flex-shrink: 0;
				display: flex;
				align-items: center;

				.image {
					width: 180rpx;
				}
			}

			.right {
				flex: 1;
				display: flex;
				flex-direction: column;
				justify-content: space-between;
				font-size: $font-size-medium;
				color: $text-color-base;
				padding-left: 24rpx;

				.name-and-materials {
					display: flex;
					flex-direction: column;
					margin-bottom: 20rpx;
					padding-right: 16rpx;

					.name {
						font-weight: bold;
						line-height: 1.5;
					}

					.materials {
						font-size: $font-size-sm;
						color: $text-color-assist;
						margin-top: 8rpx;
						line-height: 1.5;
					}
				}

				.price-and-actions {
					display: flex;
					justify-content: space-between;
					align-items: center;

					.price {
						color: #264436;
						font-weight: 600;
						padding-right: 20rpx;
					}
				}
			}
		}
	}
}
</style>
