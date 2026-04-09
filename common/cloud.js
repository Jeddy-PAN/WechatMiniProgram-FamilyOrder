const CLOUD_ENV_ID = 'cloud1-8g6v5y9sfb21ad2a'

let initialized = false

function initCloud() {
	// #ifdef MP-WEIXIN
	if (!initialized && typeof wx !== 'undefined' && wx.cloud) {
		wx.cloud.init({
			env: CLOUD_ENV_ID,
			traceUser: true
		})
		initialized = true
	}
	return initialized
	// #endif

	// #ifndef MP-WEIXIN
	return false
	// #endif
}

function getDatabase() {
	if (!initCloud()) {
		return null
	}
	return wx.cloud.database()
}

async function callCloudFunction(name, data = {}) {
	if (!initCloud()) {
		throw new Error('Cloud environment is not available')
	}

	const { result } = await wx.cloud.callFunction({
		name,
		data
	})

	return result
}

export {
	CLOUD_ENV_ID,
	initCloud,
	getDatabase,
	callCloudFunction
}
