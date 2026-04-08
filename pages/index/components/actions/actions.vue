<template>
	<view class="actions">
		<template v-if="!materialsBtn">
			<view v-show="number" class="minus-btn" @tap.stop="minus">-</view>
			<view v-show="number" class="number">{{ number }}</view>
			<view class="add-btn" @tap.stop="add">+</view>
		</template>
		<template v-else>
			<view class="materials-box">
				<button type="default" size="mini" class="materials-btn" plain hover-class="none" @tap="$emit('materials')">规格</button>
				<view class="number-badge" v-show="number">
					<view class="number">{{ number }}</view>
				</view>
			</view>
		</template>
	</view>
</template>

<script>
export default {
	name: 'Actions',
	props: {
		number: {
			type: Number,
			default: 0
		},
		materialsBtn: {
			type: Boolean,
			default: false
		}
	},
	methods: {
		add() {
			this.$emit('add')
		},
		minus() {
			this.$emit('minus')
		}
	}
}
</script>

<style lang="scss" scoped>
.actions {
	margin-right: 20rpx;
	display: flex;
	align-items: center;

	.add-btn,
	.minus-btn {
		width: 50rpx;
		height: 50rpx;
		border-radius: 50%;
		display: flex;
		align-items: center;
		justify-content: center;
		box-sizing: border-box;
		font-size: 34rpx;
		font-weight: 600;
		line-height: 1;
	}

	.add-btn {
		background: linear-gradient(135deg, #7ead83 0%, #94bf97 100%);
		color: #ffffff;
		box-shadow: 0 10rpx 20rpx rgba(126, 173, 131, 0.24);
	}

	.minus-btn {
		background: #ffffff;
		color: $color-primary;
		border: 2rpx solid $border-color;
	}

	.number {
		width: 44rpx;
		height: 44rpx;
		margin: 0 20rpx;
		display: flex;
		justify-content: center;
		align-items: center;
		font-size: $font-size-extra-lg;
		color: $text-color-base;
	}

	.materials-box {
		position: relative;
		display: flex;

		.materials-btn {
			height: 52rpx;
			padding: 0 24rpx;
			border-radius: 50rem !important;
			border: 1rpx solid $border-color !important;
			background: #ffffff !important;
			color: #7ead83 !important;
			font-size: 24rpx !important;
			line-height: 52rpx !important;
			box-shadow: 0 8rpx 18rpx rgba(126, 173, 131, 0.08);

			&::after {
				border: 0 !important;
			}
		}

		.number-badge {
			z-index: 4;
			position: absolute;
			right: -16rpx;
			top: -14rpx;
			background-color: $bg-color-white;
			border-radius: 100%;
			width: 1.1rem;
			height: 1.1rem;
			display: flex;
			align-items: center;
			justify-content: center;
			box-shadow: 0 6rpx 14rpx rgba(126, 173, 131, 0.12);

			.number {
				font-size: 20rpx;
				flex-shrink: 0;
				background: linear-gradient(135deg, #7ead83 0%, #94bf97 100%);
				color: $bg-color-white;
				width: 0.9rem;
				height: 0.9rem;
				line-height: 0.9rem;
				text-align: center;
				border-radius: 100%;
				margin: 0;
			}
		}
	}
}
</style>
