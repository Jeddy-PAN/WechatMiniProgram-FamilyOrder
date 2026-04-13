<template>
	<view class="container">
		<view class="header">
			<view class="search-box">
				<view class="search-input" @tap="showSearch = true">
					<image src="/static/images/common/search-icon.png" class="search-icon"></image>
					<view>搜索菜名</view>
				</view>
			</view>
			<view class="center">
				<view class="store">
					<view class="title" @tap="selectDiningMembers">
						<image
							:src="orderType === 'takein' ? '/static/images/common/star_normal.png' : '/static/images/order/order_icon_address.png'"
							class="left-icon"
						/>
						<view class="address">
							{{ diningSummary }}
						</view>
						<image src="/static/images/common/black_arrow_right.png" class="right-icon"></image>
					</view>
					<view class="buttons">
						<button type="default" class="button" :class="{ active: orderType === 'takein' }" plain hover-class="none" @tap="switchOrderType('takein')">
							在家吃
						</button>
						<button type="default" class="button" :class="{ active: orderType === 'takeout' }" plain hover-class="none" @tap="switchOrderType('takeout')">
							打包带走
						</button>
					</view>
				</view>
			</view>
			<view class="notices">
				<swiper class="swiper" autoplay vertical :interval="3000" :duration="1000" circular>
					<swiper-item v-for="(notice, index) in notices" :key="index">
						<view class="swiper-item">
							<image :src="notice.image" class="image"></image>
							<view class="content">{{ notice.content }}</view>
						</view>
					</swiper-item>
				</swiper>
			</view>
		</view>
		<view class="main">
			<scroll-view class="menu-bar" scroll-y scroll-with-animation>
				<view class="wrapper">
					<view class="menu-item" @tap="handleMenuSelected(category.id)" :class="{ active: currentCategoryId === category.id }" v-for="(category, index) in categories" :key="index">
						<image :src="category.category_image_url" class="image" mode="widthFix"></image>
						<view class="title">{{ category.name }}</view>
					</view>
				</view>
			</scroll-view>
			<scroll-view class="product-section" scroll-y scroll-with-animation :scroll-top="productsScrollTop" @scroll="productsScroll">
				<view class="wrapper">
					<view id="ads">
						<swiper class="ads1" :indicator-dots="true" :autoplay="true" :interval="3000" :duration="1000" circular>
							<swiper-item v-for="(ad, index) in ads" :key="index">
								<image :src="ad" class="w-100" mode="widthFix"></image>
							</swiper-item>
						</swiper>
					</view>
					<view class="products-list" v-for="(category, index) in categories" :key="index" :id="'products-' + category.id">
						<view class="category-name">{{ category.name }}</view>
						<view class="products">
							<view class="product" v-for="(product, key) in category.products" :key="key" @tap="showProductDetailModal(product)">
								<image :src="product.images[0].url" mode="widthFix" class="image"></image>
								<view class="content">
									<view class="name">{{ product.name }}</view>
									<view class="labels">
										<view
											class="label"
											:style="{ color: label.label_color, background: $util.hexToRgba(label.label_color, 0.2) }"
											v-for="label in product.labels"
											:key="label.id"
										>
											{{ label.name }}
										</view>
									</view>
									<view class="description">{{ product.description }}</view>
									<view class="price">
										<view class="summary-text">{{ productSummary(product) }}</view>
										<actions
											:materials-btn="!product.is_single"
											@materials="showProductDetailModal(product)"
											:number="productCartNum(product.id)"
											@add="handleAddToCart(product)"
											@minus="handleMinusFromCart(product)"
										/>
									</view>
								</view>
							</view>
						</view>
					</view>
				</view>
			</scroll-view>
		</view>
		<product-modal :product="product" :visible="productModalVisible" @cancel="closeProductDetailModal" @add-to-cart="handleAddToCartInModal" />
		<cart-bar :cart="cart" @add="handleAddToCart" @minus="handleMinusFromCart" @clear="clearCart" @pay="pay" />
		<search :show="showSearch" :categories="categories" @hide="showSearch = false" @choose="showProductDetailModal"></search>
	</view>
</template>

<script>
import { useAppStore } from '@/store'
import Actions from './components/actions/actions.vue'
import ProductModal from './components/product-modal/product-modal.vue'
import CartBar from './components/cartbar/cartbar.vue'
import Search from './components/search/search.vue'

export default {
	components: {
		Actions,
		ProductModal,
		CartBar,
		Search
	},
	data() {
		return {
			categories: [],
			cart: [],
			product: {},
			currentCategoryId: 0,
			notices: [],
			ads: ['/static/images/home/home_pic_meal1.jpg', '/static/images/home/home_pic_meal2.jpg', '/static/images/home/home_pic_meal3.jpg'],
			productModalVisible: false,
			productsScrollTop: 0,
			showSearch: false
		}
	},
	computed: {
		appStore() {
			return useAppStore()
		},
		orderType() {
			return this.appStore.orderType
		},
		selectedDiningMembers() {
			return this.appStore.familyMembers.filter(member => this.appStore.selectedDiningMemberIds.includes(member.id))
		},
		diningSummary() {
			const names = this.selectedDiningMembers.map(member => member.name)
			if (!names.length) {
				return `1人用餐：${this.appStore.currentMember ? this.appStore.currentMember.name : '微信用户'}`
			}
			return `${names.length}人用餐：${names.join('、')}`
		},
		productCartNum() {
			return id =>
				this.cart.reduce((acc, cur) => {
					if (cur.id === id) {
						return acc + cur.number
					}
					return acc
				}, 0)
		}
	},
	async onLoad() {
		this.notices = await this.$api('notices')
		await this.loadCategories()
		this.restoreCart()
		this.$nextTick(() => this.calcSize())
	},
	async onShow() {
		await this.loadCategories()
		this.restoreCart()
	},
	methods: {
		async loadCategories() {
			this.categories = await this.$api('categories')
			if (!this.categories.length) {
				this.currentCategoryId = 0
				return
			}

			if (!this.categories.some(category => category.id === this.currentCategoryId)) {
				this.currentCategoryId = this.categories[0].id
			}

			this.$nextTick(() => this.calcSize())
		},
		restoreCart() {
			const cart = uni.getStorageSync('cart')
			this.cart = Array.isArray(cart) ? cart : []
		},
		syncCart() {
			uni.setStorageSync('cart', this.cart)
		},
		selectDiningMembers() {
			uni.navigateTo({
				url: '/pages/addresses/addresses?mode=select-dining'
			})
		},
		switchOrderType(type) {
			this.appStore.SET_ORDER_TYPE(type)
		},
		handleAddToCart(product) {
			const index = this.cart.findIndex(item => {
				if (!product.is_single) {
					return item.id === product.id && item.materials_text === product.materials_text
				}
				return item.id === product.id
			})

			if (index > -1) {
				this.cart[index].number += product.number || 1
				this.syncCart()
				return
			}

			this.cart.push({
				id: product.id,
				cate_id: product.category_id,
				name: product.name,
				price: product.price,
				number: product.number || 1,
				image: product.images[0].url,
				is_single: product.is_single,
				materials_text: product.materials_text || ''
			})
			this.syncCart()
		},
		handleMinusFromCart(product) {
			let index
			if (product.is_single) {
				index = this.cart.findIndex(item => item.id === product.id)
			} else {
				index = this.cart.findIndex(item => item.id === product.id && item.materials_text === product.materials_text)
			}

			if (index < 0) return
			this.cart[index].number -= 1
			if (this.cart[index].number <= 0) {
				this.cart.splice(index, 1)
			}
			this.syncCart()
		},
		showProductDetailModal(product) {
			this.product = product
			this.productModalVisible = true
		},
		handleAddToCartInModal(product) {
			this.handleAddToCart(product)
			this.closeProductDetailModal()
		},
		closeProductDetailModal() {
			this.productModalVisible = false
			this.product = {}
		},
		clearCart() {
			this.cart = []
			this.syncCart()
		},
		productSummary(product) {
			if (product.recipe_text) {
				return '查看用料与做法'
			}
			if (Array.isArray(product.materials) && product.materials.length) {
				return '可调整做法'
			}
			return '家庭菜谱'
		},
		handleMenuSelected(id) {
			const current = this.categories.find(item => item.id === id)
			if (!current) return
			this.productsScrollTop = current.top
			this.$nextTick(() => {
				this.currentCategoryId = id
			})
		},
		productsScroll({ detail }) {
			const { scrollTop } = detail
			const tabs = this.categories.filter(item => item.top <= scrollTop).reverse()
			if (tabs.length > 0) {
				this.currentCategoryId = tabs[0].id
			}
		},
		calcSize() {
			let height = 0
			const adsView = uni.createSelectorQuery().select('#ads')
			adsView
				.fields(
					{
						size: true
					},
					data => {
						height += Math.floor(data.height)
					}
				)
				.exec()

			this.categories.forEach(item => {
				const view = uni.createSelectorQuery().select(`#products-${item.id}`)
				view
					.fields(
						{
							size: true
						},
						data => {
							item.top = height
							height += Math.floor(data.height)
							item.bottom = height
						}
					)
					.exec()
			})
		},
		pay() {
			if (!this.cart.length) {
				uni.showToast({
					title: '先选几道菜',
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

			this.syncCart()
			uni.navigateTo({
				url: '/pages/pay/pay'
			})
		}
	}
}
</script>

<style lang="scss">
@import './index.scss';
</style>
