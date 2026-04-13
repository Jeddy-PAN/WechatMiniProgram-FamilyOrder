<template>
	<modal :show="visible" custom padding="0" width="90%" radius="18rpx">
		<view class="header">
			<image src="/static/images/index/menupopup_btn_share_normal.png"></image>
			<image src="/static/images/index/round_close_btn.png" @tap="$emit('cancel')"></image>
		</view>
		<swiper :duration="1000" indicator-dots class="swiper" autoplay :interval="3000">
			<swiper-item v-for="(image, index) in productData.images" :key="index" class="swiper-item">
				<image :src="image.url" class="w-100 h-100"></image>
			</swiper-item>
		</swiper>
		<scroll-view scroll-y class="content">
			<view class="wrapper">
				<view class="title">{{ productData.name }}</view>
				<view class="labels">
					<view class="label" v-for="(label, index) in productData.labels" :key="index" :style="{ color: label.label_color, background: $util.hexToRgba(label.label_color, 0.2) }">
						{{ label.name }}
					</view>
				</view>
				<view class="mb-10">菜品说明</view>
				<view class="mb-20">{{ productData.description }}</view>
				<template v-if="productData.recipe_text">
					<view class="mb-10">用料与做法</view>
					<view class="recipe-text mb-20">{{ productData.recipe_text }}</view>
				</template>
				<view class="materials" v-for="(material, index) in productData.materials" :key="index">
					<view class="group-name">{{ material.group_name }}</view>
					<view class="values">
						<view class="value" :class="{ selected: value.is_selected }" @tap="changeMaterialSelected(index, key)" v-for="(value, key) in material.values" :key="key">
							{{ value.name }}
						</view>
					</view>
				</view>
			</view>
		</scroll-view>
		<view class="bottom" :style="{ height: !productData.is_single ? '250rpx' : '200rpx' }">
			<view class="d-flex align-items-center">
				<view class="price-and-materials">
					<view class="price">{{ modalSummary }}</view>
					<view class="materials" v-show="selectedMaterials">{{ selectedMaterials }}</view>
				</view>
				<actions :number="productData.number" @add="add" @minus="minus"></actions>
			</view>
			<button type="default" class="add-cart-btn" plain hover-class="none" @tap="addToCart">加入购物车</button>
		</view>
	</modal>
</template>

<script>
import Actions from '../actions/actions.vue'

export default {
	name: 'ProductModal',
	components: {
		Actions
	},
	props: {
		visible: {
			type: Boolean,
			default: false
		},
		product: {
			type: Object,
			default: () => ({})
		}
	},
	data() {
		return {
			productData: {}
		}
	},
	watch: {
		product(val) {
			this.productData = JSON.parse(JSON.stringify(val || {}))
			this.$set(this.productData, 'number', 1)
		}
	},
	computed: {
		hasMaterials() {
			return Array.isArray(this.productData.materials) && this.productData.materials.length > 0
		},
		selectedMaterials() {
			if (this.hasMaterials) {
				const materials = []
				this.productData.materials.forEach(({ values }) => {
					values.forEach(value => {
						if (value.is_selected) {
							materials.push(value.name)
						}
					})
				})
				return materials.length ? materials.join(', ') : ''
			}
			return ''
		},
		selectedExtraPrice() {
			if (!this.productData.materials) {
				return 0
			}

			let total = 0
			this.productData.materials.forEach(({ values }) => {
				values.forEach(value => {
					if (value.is_selected) {
						total += Number(value.price || 0)
					}
				})
			})
			return total
		},
		selectedPrice() {
			return (Number(this.productData.price || 0) + this.selectedExtraPrice).toFixed(2)
		},
		modalSummary() {
			if (this.productData.recipe_text) {
				return '家庭菜谱'
			}
			if (this.selectedMaterials) {
				return '已选做法'
			}
			return '默认做法'
		}
	},
	methods: {
		getSelectedCount(group = {}) {
			return Array.isArray(group.values)
				? group.values.filter(value => value.is_selected).length
				: 0
		},
		validateRequiredMaterials() {
			if (!this.hasMaterials) {
				return true
			}

			const invalidGroup = this.productData.materials.find(group => group.required && !this.getSelectedCount(group))
			if (!invalidGroup) {
				return true
			}

			uni.showToast({
				title: '\u8bf7\u9009\u62e9' + invalidGroup.group_name,
				icon: 'none'
			})
			return false
		},
		changeMaterialSelected(index, key) {
			const group = this.productData.materials[index]
			if (!group || !Array.isArray(group.values)) {
				return
			}

			const currentMaterial = group.values[key]
			if (!currentMaterial) {
				return
			}

			if (group.multiple) {
				if (currentMaterial.is_selected) {
					if (group.required && this.getSelectedCount(group) === 1) {
						return
					}

					currentMaterial.is_selected = false
					this.productData.number = 1
					return
				}

				const maxSelect = Math.max(1, Number(group.max_select) || group.values.length || 1)
				if (this.getSelectedCount(group) >= maxSelect) {
					uni.showToast({
						title: `\u6700\u591a\u9009\u62e9${maxSelect}\u9879`,
						icon: 'none'
					})
					return
				}

				currentMaterial.is_selected = true
				this.productData.number = 1
				return
			}

			if (currentMaterial.is_selected && !group.required) {
				currentMaterial.is_selected = false
				this.productData.number = 1
				return
			}

			if (currentMaterial.is_selected) {
				return
			}

			group.values.forEach(value => this.$set(value, 'is_selected', 0))
			currentMaterial.is_selected = 1
			this.productData.number = 1
		},
		add() {
			this.productData.number += 1
		},
		minus() {
			if (this.productData.number === 1) {
				return
			}
			this.productData.number -= 1
		},
		addToCart() {
			if (!this.validateRequiredMaterials()) {
				return
			}

			const product = {
				...this.productData,
				price: this.selectedPrice,
				materials_text: this.selectedMaterials
			}
			this.$emit('add-to-cart', product)
		}
	}
}
</script>

<style lang="scss" scoped>
.header {
	padding: 20rpx 30rpx;
	position: absolute;
	top: 0;
	left: 0;
	right: 0;
	display: flex;
	justify-content: flex-end;
	z-index: 11;

	image {
		width: 60rpx;
		height: 60rpx;

		&:nth-child(1) {
			margin-right: 30rpx;
		}
	}
}

.swiper {
	height: 426rpx;
}

.content {
	display: flex;
	flex-direction: column;
	font-size: $font-size-sm;
	color: $text-color-assist;
	min-height: 1vh;
	max-height: calc(100vh - 100rpx - 426rpx - 250rpx);

	.wrapper {
		width: 100%;
		height: 100%;
		overflow: hidden;
		padding: 30rpx 30rpx 20rpx;
	}

	.title {
		font-size: $font-size-extra-lg;
		color: $text-color-base;
		font-weight: bold;
		margin-bottom: 10rpx;
	}

	.labels {
		display: flex;
		font-size: 20rpx;
		margin-bottom: 10rpx;
		overflow: hidden;
		flex-wrap: wrap;

		.label {
			max-width: 40%;
			padding: 6rpx 10rpx;
			margin-right: 10rpx;
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}
	}

	.recipe-text {
		line-height: 1.7;
		white-space: pre-wrap;
	}

	.materials {
		width: 80%;
		margin-bottom: 20rpx;

		.group-name {
			padding: 10rpx 0;
			color: $text-color-base;
		}

		.values {
			display: flex;
			flex-wrap: wrap;
			overflow: hidden;

			.value {
				background-color: #f6fbf5;
				color: $color-primary;
				border: 1rpx solid $border-color;
				padding: 10rpx 20rpx;
				overflow: hidden;
				text-overflow: ellipsis;
				white-space: nowrap;
				margin-right: 20rpx;
				margin-bottom: 20rpx;
				border-radius: $border-radius-lg;

				&.selected {
					background: linear-gradient(135deg, #7ead83 0%, #94bf97 100%);
					color: $bg-color-white;
					border-color: transparent;
				}
			}
		}
	}
}

.bottom {
	padding: 20rpx 40rpx;
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	border-top: 1rpx solid rgba($color: $border-color, $alpha: 0.3);
	background-color: $bg-color-white;
	position: relative;
	z-index: 11;

	.price-and-materials {
		flex: 1;
		display: flex;
		flex-direction: column;
		overflow: hidden;
		margin-right: 10rpx;

		.price {
			color: $text-color-base;
			font-size: $font-size-medium;
			font-weight: 600;
		}

		.materials {
			font-size: $font-size-sm;
			color: $text-color-assist;
			display: -webkit-box;
			-webkit-box-orient: vertical;
			-webkit-line-clamp: 2;
			overflow: hidden;
			width: 100%;
			margin-bottom: 0;
		}
	}

	.add-cart-btn {
		margin-top: 20rpx;
		font-size: $font-size-lg;
		border-radius: 999rpx !important;
		background: linear-gradient(135deg, #7ead83 0%, #94bf97 100%) !important;
		color: #ffffff !important;
		border: 0 !important;
		box-shadow: 0 12rpx 24rpx rgba(126, 173, 131, 0.2);
	}
}
</style>
