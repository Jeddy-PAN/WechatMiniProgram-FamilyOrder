<template>
	<view class="container">
		<view class="page-header">
			<view class="title">菜品管理</view>
			<view class="subtitle">按分类查看、编辑和维护家庭菜单</view>
		</view>

		<scroll-view class="category-scroll" scroll-x>
			<view class="category-row">
				<view class="category-pill" :class="{ active: currentCategoryId === '' }" @tap="selectCategory('')">全部</view>
				<view
					v-for="category in categories"
					:key="category.id"
					class="category-pill"
					:class="{ active: currentCategoryId === category.id }"
					@tap="selectCategory(category.id)"
				>
					{{ category.name }}
				</view>
			</view>
		</scroll-view>

		<scroll-view class="content-scroll" scroll-y>
			<view class="content-inner">
				<view v-if="loading" class="state-card">正在加载菜品...</view>
				<view v-else-if="!filteredProducts.length" class="state-card">
					<view class="empty-title">当前分类暂无菜品</view>
					<view class="empty-desc">可以先新增一道菜，后续再继续补充。</view>
				</view>
				<view v-else class="product-list">
					<view v-for="product in filteredProducts" :key="product.id" class="product-card">
						<image :src="product.imageUrl" class="product-image" mode="aspectFill"></image>
						<view class="product-body">
							<view class="product-head">
								<view class="product-name">{{ product.name }}</view>
								<view class="status-badge" :class="{ disabled: product.status !== 'enabled' }">
									{{ product.status === 'enabled' ? '启用中' : '已停用' }}
								</view>
							</view>
							<view class="product-meta">{{ product.categoryName || '未分类' }}</view>
							<view class="product-desc">{{ product.description || '暂无简介' }}</view>
							<view v-if="product.tagSummary" class="summary-line">标签：{{ product.tagSummary }}</view>
							<view v-if="product.optionSummary" class="summary-line">规格：{{ product.optionSummary }}</view>
							<view class="summary-line">排序：{{ product.sort }}</view>
						</view>
						<view class="product-actions">
							<button class="action-btn plain" @tap="editProduct(product.id)">编辑</button>
							<button class="action-btn plain" @tap="toggleStatus(product)">
								{{ product.status === 'enabled' ? '停用' : '启用' }}
							</button>
							<button class="action-btn danger" @tap="removeProduct(product)">删除</button>
						</view>
					</view>
				</view>
			</view>
		</scroll-view>

		<view class="footer">
			<button class="create-btn" @tap="createProduct">新增菜品</button>
		</view>
	</view>
</template>

<script>
import { listMenuCategories, listMenuProducts, updateMenuProductStatus, deleteMenuProduct } from '@/common/cloud-data.js'

export default {
	data() {
		return {
			loading: false,
			categories: [],
			products: [],
			currentCategoryId: ''
		}
	},
	computed: {
		filteredProducts() {
			const products = this.currentCategoryId
				? this.products.filter(product => product.categoryId === this.currentCategoryId)
				: this.products

			return [...products].sort((a, b) => {
				if ((a.sort || 0) !== (b.sort || 0)) {
					return (a.sort || 0) - (b.sort || 0)
				}
				return (a.name || '').localeCompare(b.name || '')
			})
		}
	},
	onShow() {
		this.loadData()
	},
	methods: {
		async loadData() {
			this.loading = true
			try {
				const [categories, products] = await Promise.all([
					listMenuCategories(),
					listMenuProducts()
				])
				this.categories = categories.filter(category => category.status === 'enabled')
				this.products = products

				if (this.currentCategoryId && !this.categories.some(category => category.id === this.currentCategoryId)) {
					this.currentCategoryId = ''
				}
			} finally {
				this.loading = false
			}
		},
		selectCategory(categoryId) {
			this.currentCategoryId = categoryId
		},
		createProduct() {
			uni.navigateTo({
				url: '/pages/my/menu-edit'
			})
		},
		editProduct(productId) {
			uni.navigateTo({
				url: `/pages/my/menu-edit?id=${productId}`
			})
		},
		async toggleStatus(product) {
			const nextStatus = product.status === 'enabled' ? 'disabled' : 'enabled'
			const confirmed = await new Promise(resolve => {
				uni.showModal({
					title: nextStatus === 'enabled' ? '启用菜品' : '停用菜品',
					content: nextStatus === 'enabled'
						? '启用后该菜品会重新出现在点餐页。'
						: '停用后该菜品不会出现在点餐页，但仍保留在管理页。',
					success: res => resolve(!!res.confirm),
					fail: () => resolve(false)
				})
			})

			if (!confirmed) {
				return
			}

			uni.showLoading({
				title: '正在处理'
			})

			try {
				await updateMenuProductStatus(product.id, nextStatus)
				await this.loadData()
				uni.showToast({
					title: nextStatus === 'enabled' ? '已启用' : '已停用',
					icon: 'success'
				})
			} catch (error) {
				uni.showToast({
					title: error.message || '状态更新失败',
					icon: 'none'
				})
			} finally {
				uni.hideLoading()
			}
		},
		async removeProduct(product) {
			const confirmed = await new Promise(resolve => {
				uni.showModal({
					title: '删除菜品',
					content: `确认删除“${product.name}”吗？删除后不可恢复。`,
					confirmColor: '#b46a55',
					success: res => resolve(!!res.confirm),
					fail: () => resolve(false)
				})
			})

			if (!confirmed) {
				return
			}

			uni.showLoading({
				title: '正在删除'
			})

			try {
				await deleteMenuProduct(product.id)
				await this.loadData()
				uni.showToast({
					title: '已删除',
					icon: 'success'
				})
			} catch (error) {
				uni.showToast({
					title: error.message || '删除失败',
					icon: 'none'
				})
			} finally {
				uni.hideLoading()
			}
		}
	}
}
</script>

<style lang="scss" scoped>
page {
	background: #f8fcf7;
}

.container {
	height: 100vh;
	display: flex;
	flex-direction: column;
	padding: 28rpx 24rpx 24rpx;
	background: #f8fcf7;
	box-sizing: border-box;
}

.page-header {
	padding: 12rpx 6rpx 20rpx;

	.title {
		font-size: 46rpx;
		font-weight: 700;
		color: #264436;
	}

	.subtitle {
		margin-top: 10rpx;
		font-size: 24rpx;
		color: #6f8b72;
	}
}

.category-scroll {
	white-space: nowrap;
	margin-bottom: 20rpx;
	flex-shrink: 0;
}

.category-row {
	display: inline-flex;
	padding-right: 24rpx;
}

.category-pill {
	flex-shrink: 0;
	margin-right: 16rpx;
	padding: 16rpx 28rpx;
	border-radius: 999rpx;
	background: #edf6ed;
	color: #4c6d55;
	font-size: 24rpx;

	&.active {
		background: linear-gradient(135deg, #7ead83 0%, #94bf97 100%);
		color: #ffffff;
		box-shadow: 0 10rpx 20rpx rgba(126, 173, 131, 0.18);
	}
}

.content-scroll {
	flex: 1;
	min-height: 0;
}

.content-inner {
	padding-bottom: 24rpx;
}

.state-card {
	background: #ffffff;
	border-radius: 28rpx;
	padding: 44rpx 30rpx;
	text-align: center;
	color: #6f8b72;
	box-shadow: 0 12rpx 28rpx rgba(126, 173, 131, 0.08);
}

.empty-title {
	font-size: 30rpx;
	color: #264436;
	font-weight: 600;
}

.empty-desc {
	margin-top: 12rpx;
	font-size: 24rpx;
	line-height: 1.6;
}

.product-list {
	display: flex;
	flex-direction: column;
	gap: 22rpx;
}

.product-card {
	background: linear-gradient(180deg, #ffffff 0%, #f8fcf7 100%);
	border: 1rpx solid #e4eee3;
	border-radius: 28rpx;
	padding: 22rpx;
	box-shadow: 0 12rpx 28rpx rgba(126, 173, 131, 0.08);
}

.product-image {
	width: 100%;
	height: 280rpx;
	border-radius: 22rpx;
	background: #eef4ee;
}

.product-body {
	padding-top: 22rpx;
}

.product-head {
	display: flex;
	align-items: flex-start;
	justify-content: space-between;
	gap: 18rpx;
}

.product-name {
	flex: 1;
	font-size: 32rpx;
	font-weight: 700;
	color: #264436;
	line-height: 1.4;
}

.status-badge {
	flex-shrink: 0;
	padding: 8rpx 16rpx;
	border-radius: 999rpx;
	background: #edf6ed;
	color: #3e6547;
	font-size: 22rpx;

	&.disabled {
		background: #f5f2ef;
		color: #8e786c;
	}
}

.product-meta,
.summary-line {
	margin-top: 12rpx;
	font-size: 24rpx;
	line-height: 1.6;
	color: #6f8b72;
}

.product-desc {
	margin-top: 12rpx;
	font-size: 26rpx;
	line-height: 1.7;
	color: #405d47;
}

.product-actions {
	display: flex;
	gap: 16rpx;
	margin-top: 24rpx;
}

.action-btn {
	flex: 1;
	height: 78rpx;
	line-height: 78rpx;
	padding: 0;
	border-radius: 22rpx !important;
	font-size: 26rpx;

	&::after {
		border: 0 !important;
	}

	&.plain {
		background: #edf6ed !important;
		color: #345c40 !important;
	}

	&.danger {
		background: #fff4f1 !important;
		color: #b46a55 !important;
	}
}

.footer {
	flex-shrink: 0;
	padding-top: 18rpx;
}

.create-btn {
	height: 86rpx;
	line-height: 86rpx;
	border-radius: 999rpx !important;
	background: linear-gradient(135deg, #7ead83 0%, #94bf97 100%) !important;
	color: #ffffff !important;
	border: 0 !important;
	font-size: 30rpx !important;
	box-shadow: 0 14rpx 28rpx rgba(126, 173, 131, 0.2);

	&::after {
		border: 0 !important;
	}
}
</style>
