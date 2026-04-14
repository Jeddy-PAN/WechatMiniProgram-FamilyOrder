<template>
	<uni-transition :mode-class="['slide-left']" :styles="tranStyles" :show="show">
		<view class="d-flex flex-column overflow-hidden">
			<view class="search-box">
				<view class="back-action" @tap="hide">
					<image src="/static/images/common/icon_black_back.png" class="back-icon"></image>
				</view>
				<view class="search-input">
					<image src="/static/images/common/search-icon.png" class="search-icon"></image>
					<input
						type="text"
						v-model="keyword"
						:focus="inputFocus"
						confirm-type="search"
						placeholder="搜一道菜试试"
						placeholder-class="placeholder"
						@input="handleKeywordInput"
						@confirm="submitSearch"
					/>
					<image v-if="keyword" src="/static/images/common/image-delete.png" class="close-icon" @tap="clear" />
				</view>
				<button type="default" class="search-btn" plain hover-class="none" @tap="submitSearch">搜索</button>
			</view>
			<scroll-view class="result" scroll-y>
				<template v-if="showRecommendSections">
					<view class="section" v-if="displayHistorySearch.length">
						<view class="header">
							<view class="title">历史搜索</view>
							<view class="subtitle clear-action" @tap="confirmClearHistory">
								<image src="/static/images/common/delete.png"></image>
								<view>清空</view>
							</view>
						</view>
						<view class="list">
							<view class="item" v-for="(item, index) in displayHistorySearch" :key="index" @tap="handleChoose(item, 'history')">
								{{ item.productName }}
							</view>
						</view>
					</view>
					<view class="section" v-if="hotSearch.length">
						<view class="header">
							<view class="title">热门推荐</view>
							<view class="subtitle">每日更新</view>
						</view>
						<view class="list">
							<view class="item" v-for="(item, index) in hotSearch" :key="index" @tap="handleChoose(item, 'hot')">
								<view class="name">{{ item.name }}</view>
							</view>
						</view>
					</view>
				</template>
				<template v-else-if="showEmptyState">
					<view class="empty-state">
						<view class="empty-title">未找到相关菜品</view>
						<view class="empty-copy">换个关键词试试，或者看看下面的热门推荐。</view>
					</view>
				</template>
				<template v-else>
					<view class="wrapper" style="padding: 0 30rpx 30rpx 0;">
						<view class="product" v-for="(item, index) in result" :key="index" @tap="handleChoose(item, 'search')">
							<view class="d-flex align-items-center">
								<image :src="item.images[0].url" class="pro-image" />
								<view class="pro-name">{{ item.name }}</view>
							</view>
							<view class="pro-price">{{ resultSummary(item) }}</view>
						</view>
					</view>
				</template>
			</scroll-view>
		</view>
	</uni-transition>
</template>

<script>
const HISTORY_STORAGE_KEY = 'search_history'
const HISTORY_LIMIT = 20
const HISTORY_DISPLAY_LIMIT = 8
const HOT_RECOMMEND_LIMIT = 6

export default {
	name: 'Search',
	props: {
		show: {
			type: Boolean,
			default: false
		},
		categories: {
			type: Array,
			default: () => []
		}
	},
	data() {
		return {
			tranStyles: {
				width: '100%',
				position: 'absolute',
				top: 0,
				left: 0,
				bottom: 0,
				backgroundColor: '#fff',
				zIndex: 998
			},
			historySearch: [],
			keyword: '',
			result: [],
			inputFocus: false,
			searchTimer: null
		}
	},
	computed: {
		trimmedKeyword() {
			return typeof this.keyword === 'string' ? this.keyword.trim() : ''
		},
		allProducts() {
			return this.categories.reduce((acc, category) => acc.concat(category.products || []), [])
		},
		displayHistorySearch() {
			return this.historySearch.slice(0, HISTORY_DISPLAY_LIMIT)
		},
		hotSearch() {
			const dateKey = this.getTodayKey()
			return this.allProducts
				.filter(product => product && product.id)
				.map((product, index) => ({
					product,
					seed: this.createSeed(`${dateKey}-${product.id}-${index}`)
				}))
				.sort((a, b) => a.seed - b.seed)
				.slice(0, HOT_RECOMMEND_LIMIT)
				.map(item => item.product)
		},
		showRecommendSections() {
			return !this.trimmedKeyword
		},
		showEmptyState() {
			return !!this.trimmedKeyword && !this.result.length
		}
	},
	watch: {
		show(val) {
			if (val) {
				this.refreshHistorySearch()
				this.$nextTick(() => {
					setTimeout(() => {
						this.inputFocus = true
					}, 50)
				})
				return
			}

			this.inputFocus = false
			this.clearSearchState()
		},
		categories() {
			if (this.trimmedKeyword) {
				this.scheduleSearch(this.trimmedKeyword)
			}
		}
	},
	beforeUnmount() {
		this.clearSearchTimer()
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
		clearSearchTimer() {
			if (this.searchTimer) {
				clearTimeout(this.searchTimer)
				this.searchTimer = null
			}
		},
		clearSearchState() {
			this.clearSearchTimer()
			this.keyword = ''
			this.result = []
		},
		refreshHistorySearch() {
			const history = uni.getStorageSync(HISTORY_STORAGE_KEY)
			this.historySearch = Array.isArray(history)
				? history
					.filter(item => item && item.productId && item.productName)
					.slice(0, HISTORY_LIMIT)
				: []
		},
		persistHistorySearch() {
			uni.setStorageSync(HISTORY_STORAGE_KEY, this.historySearch.slice(0, HISTORY_LIMIT))
		},
		findProductById(productId) {
			const targetId = `${productId || ''}`.trim()
			if (!targetId) {
				return null
			}

			return this.allProducts.find(product => `${product.id || ''}`.trim() === targetId) || null
		},
		saveHistory(product) {
			if (!product || !product.id || !product.name) {
				return
			}

			const historyRecord = {
				productId: `${product.id}`.trim(),
				productName: product.name,
				image: product.images && product.images[0] ? product.images[0].url : '',
				updatedAt: Date.now()
			}
			const nextHistory = this.historySearch.filter(item => item.productId !== historyRecord.productId)
			this.historySearch = [historyRecord, ...nextHistory].slice(0, HISTORY_LIMIT)
			this.persistHistorySearch()
		},
		hide() {
			this.inputFocus = false
			this.clearSearchState()
			this.$emit('hide')
		},
		handleChoose(item, source = 'search') {
			let targetProduct = null
			if (source === 'history') {
				targetProduct = this.findProductById(item.productId)
			} else {
				targetProduct = item
			}

			if (!targetProduct) {
				if (source === 'history') {
					this.historySearch = this.historySearch.filter(historyItem => historyItem.productId !== item.productId)
					this.persistHistorySearch()
				}
				uni.showToast({
					title: '菜品暂不可用',
					icon: 'none'
				})
				return
			}

			this.saveHistory(targetProduct)
			this.hide()
			this.$emit('choose', targetProduct)
		},
		handleKeywordInput(e) {
			const { value } = e.detail
			this.keyword = value
			this.scheduleSearch(value)
		},
		submitSearch() {
			if (!this.trimmedKeyword) {
				this.result = []
				return
			}

			this.clearSearchTimer()
			this.runSearch(this.trimmedKeyword)
		},
		scheduleSearch(keyword) {
			this.clearSearchTimer()
			const normalizedKeyword = `${keyword || ''}`.trim()
			if (!normalizedKeyword) {
				this.result = []
				return
			}

			this.searchTimer = setTimeout(() => {
				this.runSearch(normalizedKeyword)
			}, 120)
		},
		getSearchScore(product, keyword) {
			const normalizedKeyword = keyword.toLowerCase()
			const productName = `${product.name || ''}`.toLowerCase()
			const description = `${product.description || ''}`.toLowerCase()
			const recipeText = `${product.recipe_text || ''}`.toLowerCase()
			const labels = Array.isArray(product.labels)
				? product.labels.map(label => label.name).join(' ').toLowerCase()
				: ''
			const haystack = [productName, description, recipeText, labels].join(' ')

			if (!haystack.includes(normalizedKeyword)) {
				return 0
			}
			if (productName === normalizedKeyword) {
				return 400
			}
			if (productName.startsWith(normalizedKeyword)) {
				return 300
			}
			if (productName.includes(normalizedKeyword)) {
				return 200
			}
			if (labels.includes(normalizedKeyword)) {
				return 100
			}
			if (description.includes(normalizedKeyword)) {
				return 80
			}
			return 60
		},
		runSearch(keyword) {
			const normalizedKeyword = `${keyword || ''}`.trim()
			if (!normalizedKeyword) {
				this.result = []
				return
			}

			this.result = this.allProducts
				.map(product => ({
					product,
					score: this.getSearchScore(product, normalizedKeyword)
				}))
				.filter(item => item.score > 0)
				.sort((a, b) => b.score - a.score)
				.map(item => item.product)
		},
		confirmClearHistory() {
			if (!this.historySearch.length) {
				return
			}

			uni.showModal({
				title: '清空历史搜索',
				content: '确认清空所有历史搜索记录吗？',
				success: res => {
					if (!res.confirm) {
						return
					}
					this.historySearch = []
					uni.removeStorageSync(HISTORY_STORAGE_KEY)
				}
			})
		},
		clear() {
			this.clearSearchTimer()
			this.keyword = ''
			this.result = []
			this.$nextTick(() => {
				this.inputFocus = true
			})
		},
		resultSummary(item) {
			if (item.recipe_text) {
				return '查看做法'
			}
			if (Array.isArray(item.materials) && item.materials.length) {
				return '可调整'
			}
			return '家庭菜谱'
		}
	}
}
</script>

<style lang="scss" scoped>
.search-box {
	height: 100rpx;
	padding: 20rpx 30rpx;
	display: flex;
	align-items: center;
	border-bottom: 1rpx solid rgba($color: $border-color, $alpha: 0.6);

	.back-action {
		width: 52rpx;
		height: 52rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-right: 14rpx;
		flex-shrink: 0;

		.back-icon {
			width: 30rpx;
			height: 30rpx;
		}
	}

	.search-input {
		flex: 1;
		height: 60rpx;
		padding: 10rpx 20rpx;
		background-color: #f7f7f7;
		font-size: $font-size-base;
		border-radius: 50rem !important;
		display: flex;
		align-items: center;

		.search-icon {
			width: 30rpx;
			height: 30rpx;
			margin-right: 10rpx;
		}

		input {
			flex: 1;
		}

		.close-icon {
			width: 30rpx;
			height: 30rpx;
			margin-left: 20rpx;
		}
	}

	.search-btn {
		height: 60rpx;
		margin-left: 18rpx;
		padding: 0 24rpx;
		border-radius: 999rpx !important;
		border: 1rpx solid $border-color !important;
		background: linear-gradient(135deg, #7ead83 0%, #94bf97 100%) !important;
		color: #ffffff !important;
		font-size: $font-size-sm !important;
		line-height: 60rpx !important;
		flex-shrink: 0;

		&::after {
			border: 0 !important;
		}
	}
}

.section {
	padding: 30rpx;

	.header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		margin-bottom: 20rpx;

		.title {
			font-size: $font-size-medium;
			color: $text-color-base;
		}

		.subtitle {
			display: flex;
			align-items: center;
			font-size: $font-size-sm;
			color: $text-color-assist;

			image {
				width: 40rpx;
				height: 40rpx;
			}
		}

		.clear-action {
			padding: 6rpx 0;
		}
	}

	.list {
		display: flex;
		flex-wrap: wrap;

		.item {
			background-color: #f5f5f7;
			padding: 10rpx 20rpx;
			font-size: $font-size-sm;
			color: $text-color-grey;
			border-radius: 50rem !important;
			margin-right: 20rpx;
			margin-bottom: 20rpx;
			display: flex;
			align-items: center;
			justify-content: center;

			.name-image {
				width: 30rpx;
				height: 30rpx;
			}
		}
	}
}

.result {
	height: calc(100vh - 120rpx);
	overflow: hidden;

	.product {
		padding: 20rpx 0;
		display: flex;
		align-items: center;
		justify-content: space-between;
		font-size: $font-size-base;

		.pro-image {
			width: 144rpx;
			height: 108rpx;
		}

		.pro-name {
			margin-left: 20rpx;
		}

		.pro-price {
			font-weight: 500 !important;
		}
	}
}

.empty-state {
	padding: 80rpx 40rpx;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	color: $text-color-assist;

	.empty-title {
		font-size: $font-size-lg;
		color: $text-color-base;
		margin-bottom: 14rpx;
	}

	.empty-copy {
		font-size: $font-size-sm;
		line-height: 1.7;
	}
}
</style>
