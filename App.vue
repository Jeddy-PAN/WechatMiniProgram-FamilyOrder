<script>
	import pinia, { useAppStore } from '@/store'
	import { initCloud } from '@/common/cloud.js'
	import { bootstrapUserContext } from '@/common/cloud-data.js'

	export default {
		onLaunch: async function() {
			initCloud()

			const appStore = useAppStore(pinia)
			const context = await bootstrapUserContext()
			if (context) {
				appStore.APPLY_BOOTSTRAP_CONTEXT(context)
			}
		},
		onShow: function() {
		},
		onHide: function() {
		}
	}
</script>

<style lang="scss">
	@import '~@/static/styles/app.scss';
</style>
