<template>
	<view class="container">
		<view class="brand">
			<image src="/static/images/logo.png" class="avatar"></image>
			<view class="username">{{ familyName }}</view>
		</view>
		<view class="user-form">
			<list-cell line-right padding="30rpx">
				<view class="form-item">
					<view class="label">家庭名称</view>
					<input type="text" v-model="form.familyName" />
				</view>
			</list-cell>
			<list-cell line-right padding="30rpx">
				<view class="form-item">
					<view class="label">成员名称</view>
					<input type="text" v-model="form.name" />
				</view>
			</list-cell>
			<list-cell line-right padding="30rpx">
				<view class="form-item">
					<view class="label">当前角色</view>
					<input type="text" v-model="form.role" />
				</view>
			</list-cell>
			<list-cell line-right padding="30rpx">
				<view class="form-item">
					<view class="label">联系电话</view>
					<input type="text" v-model="form.phone" />
				</view>
			</list-cell>
			<list-cell line-right padding="30rpx" last>
				<view class="form-item textarea-item">
					<view class="label">口味偏好</view>
					<textarea v-model="form.preferences" maxlength="80" />
				</view>
			</list-cell>
		</view>
		<view class="save-btn">
			<button type="info" @tap="save">保存</button>
		</view>
	</view>
</template>

<script>
import { useAppStore } from '@/store'

export default {
	data() {
		return {
			form: {
				familyName: '',
				name: '',
				role: '',
				phone: '',
				preferences: ''
			}
		}
	},
	computed: {
		appStore() {
			return useAppStore()
		},
		familyName() {
			return this.appStore.familyName
		},
		currentMember() {
			return this.appStore.currentMember
		}
	},
	onShow() {
		this.form = {
			familyName: this.familyName,
			name: this.currentMember ? this.currentMember.name : '',
			role: this.currentMember ? this.currentMember.role : '',
			phone: this.currentMember ? this.currentMember.phone : '',
			preferences: this.currentMember ? this.currentMember.preferences : ''
		}
	},
	methods: {
		save() {
			if (!this.currentMember) return

			this.appStore.SET_FAMILY_NAME(this.form.familyName || 'Family')
			this.appStore.SET_FAMILY_MEMBER({
				...this.currentMember,
				name: this.form.name || this.currentMember.name,
				role: this.form.role || this.currentMember.role,
				phone: this.form.phone,
				preferences: this.form.preferences || this.currentMember.preferences
			})

			uni.showToast({
				title: 'Saved',
				icon: 'success'
			})
		}
	}
}
</script>

<style lang="scss" scoped>
.brand {
	background-color: $bg-color-white;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	padding: 40rpx 0;
	margin-bottom: 20rpx;

	.avatar {
		width: 160rpx;
		height: 160rpx;
		border-radius: 100%;
		margin-bottom: 30rpx;
	}

	.username {
		font-size: $font-size-medium;
		font-weight: bold;
	}
}

.user-form {
	.form-item {
		width: 100%;
		display: flex;
		align-items: center;

		.label {
			width: 160rpx;
			flex-shrink: 0;
		}

		input,
		textarea {
			flex: 1;
		}
	}

	.textarea-item {
		align-items: flex-start;

		textarea {
			height: 180rpx;
		}
	}
}

.save-btn {
	padding: 0 30rpx;
	margin-top: 60rpx;

	button {
		width: 100%;
		font-size: $font-size-extra-lg;
	}
}
</style>
