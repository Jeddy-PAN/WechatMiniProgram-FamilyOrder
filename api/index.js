import categories from './categories.js'
import productList from './productList.js'
import notices from './notices.js'
import productDetail from './productDetail.js'
import scores from './scores.js'
import martDetail from './martDetail.js'
import hotSearch from './hotSearch.js'
import historySearch from './historySearch.js'
import giftCards from './giftCards.js'
import { loadCategoriesFromCloud } from '../common/cloud-data.js'

const json = {
	categories,
	productList,
	notices,
	productDetail,
	scores,
	martDetail,
	hotSearch,
	historySearch,
	giftCards
}

const cloudLoaders = {
	categories: loadCategoriesFromCloud
}

export default async (name, options = {}, loading = true) => {
	let payload = {}
	let shouldShowLoading = loading

	if (typeof options === 'boolean') {
		shouldShowLoading = options
	} else if (options && typeof options === 'object') {
		payload = options
	}

	if (shouldShowLoading) {
		uni.showLoading()
	}

	try {
		if (cloudLoaders[name]) {
			const cloudResult = await cloudLoaders[name](payload)
			if (cloudResult) {
				return cloudResult
			}
		}

		return await new Promise(resolve => {
			setTimeout(() => {
				resolve(json[name])
			}, 200)
		})
	} finally {
		if (shouldShowLoading) {
			uni.hideLoading()
		}
	}
}
