import { createSSRApp } from 'vue'
import App from './App.vue'
import pinia from './store'
import api from './api'
import util from './common/util.js'

export function createApp() {
	const app = createSSRApp(App)
	app.use(pinia)
	app.config.globalProperties.$api = api
	app.config.globalProperties.$util = util

	return {
		app,
		pinia
	}
}
