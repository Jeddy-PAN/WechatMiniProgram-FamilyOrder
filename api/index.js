import categories from './categories.js'
import notices from './notices.js'
import hotSearch from './hotSearch.js'
import historySearch from './historySearch.js'
import { loadCategoriesFromCloud } from '../common/cloud-data.js'

const json = {
	categories,
	notices,
	hotSearch,
	historySearch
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
