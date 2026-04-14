<template>
	<view class="container">
		<view class="mb-40 font-size-medium">快捷备注</view>
		<view class="remarks">
			<view class="remark" :class="{ active: item.active }" v-for="(item, index) in remarks" :key="index" @tap="choose(index)">
				{{ item.label }}
			</view>
		</view>
		<view class="textarea-box">
			<textarea class="textarea" v-model="remark" placeholder="比如：少辣、不要香菜、米饭多一点" placeholder-class="placeholder" :maxlength="50" @input="handleTextareaInput"></textarea>
			<view class="tips">{{ remark.length }} / 50</view>
		</view>
		<button type="info" class="w-100 font-size-extra-lg border-radius-lg" style="margin-top: 50rpx;" @tap="submit">保存备注</button>
	</view>
</template>

<script>
import { useAppStore } from '@/store'

export default {
	data() {
		return {
			remarks: [
				{ label: '少辣', active: 0 },
				{ label: '不要香菜', active: 0 },
				{ label: '米饭多一点', active: 0 },
				{ label: '做好叫一声', active: 0 }
			],
			remark: ''
		}
	},
	onShow() {
		this.remark = useAppStore().remark
		this.syncRemarkTags()
	},
	methods: {
		syncRemarkTags() {
			this.remarks.forEach(item => {
				item.active = this.remark.includes(item.label) ? 1 : 0
			})
		},
		removeRemarkLabel(label) {
			const escapedLabel = label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
			const patterns = [
				new RegExp(`(^|[，,；;、\\s]+)${escapedLabel}(?=$|[，,；;、\\s]+)`, 'g'),
				new RegExp(escapedLabel, 'g')
			]

			let nextRemark = this.remark
			patterns.forEach(pattern => {
				nextRemark = nextRemark.replace(pattern, ' ')
			})

			return nextRemark
				.replace(/[，,；;、\s]+/g, '，')
				.replace(/^，+|，+$/g, '')
				.trim()
		},
		choose(index) {
			const current = this.remarks[index]
			if (!current) {
				return
			}

			if (current.active) {
				this.remark = this.removeRemarkLabel(current.label)
				this.syncRemarkTags()
				return
			}

			const trimmedRemark = this.remark.trim()
			this.remark = trimmedRemark ? `${trimmedRemark}，${current.label}` : current.label
			this.syncRemarkTags()
		},
		handleTextareaInput(e) {
			this.remark = e.detail.value
			this.syncRemarkTags()
			if (e.detail.value.length >= 50) {
				uni.showToast({
					icon: 'none',
					title: '最多输入50个字'
				})
			}
		},
		submit() {
			useAppStore().SET_REMARK(this.remark)
			uni.navigateBack()
		}
	}
}
</script>

<style lang="scss">
.container {
	background-color: #ffffff;
	padding: 40rpx;
}

.remarks {
	margin-bottom: 40rpx;
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	font-size: $font-size-base;

	.remark {
		color: $text-color-assist;
		padding: 10rpx 26rpx;
		border: 1rpx solid rgba($color: $border-color, $alpha: 0.6);
		margin-right: 20rpx;
		margin-bottom: 20rpx;

		&.active {
			color: #343434;
			border-color: #343434;
		}
	}
}

.textarea-box {
	.textarea {
		width: 100%;
		border: 1rpx solid rgba($color: $border-color, $alpha: 0.6);
		padding: 20rpx;
		font-size: $font-size-medium;
		height: 240rpx;
	}

	.tips {
		text-align: right;
		margin-top: 10rpx;
		color: $text-color-assist;
	}
}
</style>
