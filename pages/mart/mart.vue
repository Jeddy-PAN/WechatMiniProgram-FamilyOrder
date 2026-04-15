<template>
	<view class="container">
		<view class="hero">
			<view class="hero-title">今天可以试试</view>
			<view class="hero-subtitle">不知道吃什么时，就从这里选一份灵感</view>
		</view>
		<view class="content-section">
			<view class="section-header">
				<view class="title">推荐清单</view>
				<view class="subtitle">TODAY IDEAS</view>
			</view>
		</view>
		<view class="you-may-also-like">
			<view class="product" v-for="(product, index) in recommendList" :key="index" @tap="showProductDetailModal(product)">
				<image :src="product.images[0].url" mode="aspectFill" class="product-image"></image>
				<view class="info">
					<view class="desc">
						<view class="title">{{ product.name }}</view>
						<view class="sub">{{ product.description }}</view>
					</view>
					<view class="extra">
						<view class="action">
							<view class="add-btn" @tap.stop="handleRecommendAction(product)">+</view>
						</view>
					</view>
				</view>
			</view>
		</view>
		<nomore text="暂时没有更多推荐了，去点餐页看看完整菜单吧" visible></nomore>
		<product-modal :product="product" :visible="productModalVisible" @cancel="closeProductDetailModal" @add-to-cart="handleAddToCartInModal" />
		<cart-bar :cart="cart" @add="handleAddToCart" @minus="handleMinusFromCart" @clear="clearCart" @pay="pay" />
	</view>
</template>

<script>
import { restoreCart as restoreStoredCart, syncCart as syncStoredCart, addToCart, minusFromCart, clearCart as createEmptyCart } from '@/common/cart.js'
import ProductModal from '../index/components/product-modal/product-modal.vue'
import CartBar from '../index/components/cartbar/cartbar.vue'

export default {
	components: {
		ProductModal,
		CartBar
	},
	data() {
		return {
			recommendList: [],
			cart: [],
			product: {},
			productModalVisible: false
		}
	},
	async onLoad() {
		await this.loadRecommendList()
		this.restoreCart()
	},
	async onShow() {
		await this.loadRecommendList()
		this.restoreCart()
	},
	methods: {
		getTodayKey() {
			const now = new Date()
			const year = now.getFullYear()
			const month = `${now.getMonth() + 1}`.padStart(2, '0')
			const day = `${now.getDate()}`.padStart(2, '0')
			return `${year}-${month}-${day}`
		},
		createSeed(text = '') {
			let hash = 0
			for (let index = 0; index < text.length; index += 1) {
				hash = (hash * 131 + text.charCodeAt(index)) % 2147483647
			}
			return hash
		},
		async loadRecommendList() {
			const categories = await this.$api('categories')
			const dateKey = this.getTodayKey()
			const products = categories.reduce((acc, category) => acc.concat(category.products || []), [])
			this.recommendList = products
				.filter(product => product && product.id)
				.map((product, index) => ({
					product,
					seed: this.createSeed(`${dateKey}-${product.id}-${index}`)
				}))
				.sort((a, b) => a.seed - b.seed)
				.slice(0, 6)
				.map(item => item.product)
		},
		restoreCart() {
			this.cart = restoreStoredCart()
		},
		syncCart() {
			this.cart = syncStoredCart(this.cart)
		},
		getProductImage(product) {
			if (product.images && product.images.length) {
				return product.images[0].url
			}
			return product.image || ''
		},
		showProductDetailModal(product) {
			this.product = product
			this.productModalVisible = true
		},
		closeProductDetailModal() {
			this.productModalVisible = false
			this.product = {}
		},
		handleRecommendAction(product) {
			if (product.is_single) {
				this.handleAddToCart(product)
				uni.showToast({
					title: '已加入购物车',
					icon: 'success'
				})
				return
			}
			this.showProductDetailModal(product)
		},
		handleAddToCart(product) {
			const nextProduct = {
				...product,
				images: product.images && product.images.length
					? product.images
					: [{ url: this.getProductImage(product) }]
			}
			this.cart = addToCart(this.cart, nextProduct)
			this.syncCart()
		},
		handleAddToCartInModal(product) {
			this.handleAddToCart(product)
			this.closeProductDetailModal()
			uni.showToast({
				title: '已加入购物车',
				icon: 'success'
			})
		},
		handleMinusFromCart(product) {
			this.cart = minusFromCart(this.cart, product)
			this.syncCart()
		},
		clearCart() {
			this.cart = createEmptyCart()
			this.syncCart()
		},
		productSummary(product) {
			if (product.recipe_text) {
				return '查看做法'
			}
			if (Array.isArray(product.materials) && product.materials.length) {
				return '可调整'
			}
			return '家庭菜谱'
		},
		pay() {
			if (!this.cart.length) {
				uni.showToast({
					title: '先选几道菜',
					icon: 'none'
				})
				return
			}

			this.syncCart()
			uni.navigateTo({
				url: '/pages/pay/pay'
			})
		}
	}
}
</script>

<style lang="scss">
page {
	height: auto;
	background: #f8fcf7;
}

.hero {
	height: 320rpx;
	padding: 0 30rpx 34rpx;
	background: linear-gradient(135deg, #dbeedb 0%, #f4fbf3 100%);
	color: #264436;
	border-radius: 0 0 36rpx 36rpx;
	box-shadow: 0 14rpx 30rpx rgba(126, 173, 131, 0.12);
	display: flex;
	flex-direction: column;
	justify-content: flex-end;

	.hero-title {
		font-family: 'Avenir Next', 'Trebuchet MS', 'PingFang SC', 'Microsoft YaHei', sans-serif;
		font-size: 56rpx;
		font-weight: 700;
		margin-bottom: 10rpx;
	}

	.hero-subtitle {
		font-size: $font-size-base;
		color: #6f8f75;
	}
}

.section-header {
	display: flex;
	align-items: baseline;
	padding: 12rpx 0 20rpx;

	.title {
		font-family: 'Baskerville', 'Times New Roman', 'Noto Serif SC', 'Songti SC', serif;
		font-size: 44rpx;
		margin-right: 20rpx;
	}

	.subtitle {
		font-family: 'Avenir Next', 'Helvetica Neue', Arial, sans-serif;
		font-size: $font-size-sm;
		color: $text-color-assist;
	}
}

.content-section {
	background-color: #ffffff;
	padding: 0 30rpx;
}

.you-may-also-like {
	padding: 20rpx 30rpx 150rpx;
	display: flex;
	flex-wrap: wrap;
	justify-content: space-between;
	background: #f8fcf7;

	.product {
		background: linear-gradient(180deg, #ffffff 0%, #fbfdfb 100%);
		border: 1rpx solid #e8f1e7;
		box-shadow: 0 12rpx 24rpx rgba(126, 173, 131, 0.08);
		width: 335rpx;
		display: flex;
		flex-direction: column;
		border-radius: 24rpx;
		margin-bottom: 24rpx;

		image {
			width: 100%;
			border-radius: 24rpx 24rpx 0 0;
		}

		.product-image {
			height: 280rpx;
		}

		.info {
			padding: 20rpx;
			display: flex;
			flex-direction: column;
			overflow: hidden;
			min-height: 190rpx;

			.desc {
				display: flex;
				flex-direction: column;

				.title {
					font-size: $font-size-lg;
					line-height: 40rpx;
					min-height: 40rpx;
					color: #264436;
					overflow: hidden;
					text-overflow: ellipsis;
					white-space: nowrap;
					margin-bottom: 14rpx;
				}

				.sub {
					font-size: $font-size-sm;
					color: $text-color-assist;
					line-height: 32rpx;
					min-height: 64rpx;
					display: -webkit-box;
					-webkit-box-orient: vertical;
					-webkit-line-clamp: 2;
					overflow: hidden;
				}
			}

			.extra {
				margin-top: 20rpx;
				display: flex;
				align-items: center;
				justify-content: flex-end;
				min-height: 44rpx;
				margin-top: auto;

				.price {
					color: $color-primary;
					font-size: $font-size-lg;
					font-weight: 500 !important;
				}

				.action {
					.add-btn {
						width: 44rpx;
						height: 44rpx;
						border-radius: 50%;
						display: flex;
						align-items: center;
						justify-content: center;
						font-size: 34rpx;
						line-height: 1;
						color: #ffffff;
						background: linear-gradient(135deg, #7ead83 0%, #94bf97 100%);
						box-shadow: 0 10rpx 20rpx rgba(126, 173, 131, 0.22);
					}
				}
			}
		}
	}
}
</style>
