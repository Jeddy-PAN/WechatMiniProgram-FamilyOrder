<template>
	<view class="container">
		<view class="brand">
			<image :src="avatarUrl" class="avatar"></image>
			<view class="username">{{ displayName }}</view>
			<view class="brand-tip">当前成员设置</view>
		</view>
		<view class="user-form">
			<list-cell line-right padding="30rpx">
				<view class="form-item">
					<view class="label">家庭名称</view>
					<input type="text" v-model="form.familyName" placeholder="请输入家庭名称" />
				</view>
			</list-cell>
			<list-cell line-right padding="30rpx" @click="openAvatarDialog">
				<view class="form-item clickable">
					<view class="label">个人头像</view>
					<view class="form-value avatar-value">
						<image :src="avatarUrl" class="inline-avatar"></image>
					</view>
				</view>
			</list-cell>
			<list-cell line-right padding="30rpx" @click="openNicknameDialog">
				<view class="form-item clickable">
					<view class="label">成员名称</view>
					<view class="form-value">{{ form.name || '微信用户' }}</view>
				</view>
			</list-cell>
			<list-cell line-right padding="30rpx">
				<view class="form-item">
					<view class="label">当前角色</view>
					<input type="text" v-model="form.role" placeholder="请输入当前角色" />
				</view>
			</list-cell>
			<list-cell line-right padding="30rpx">
				<view class="form-item">
					<view class="label">联系电话</view>
					<input type="number" maxlength="11" v-model="form.phone" placeholder="请输入联系电话" />
				</view>
			</list-cell>
			<list-cell line-right padding="30rpx" last>
				<view class="form-item textarea-item">
					<view class="label">口味偏好</view>
					<textarea v-model="form.preferences" maxlength="80" placeholder="比如少辣、少油、不要香菜等" />
				</view>
			</list-cell>
		</view>
		<view class="save-btn">
			<button type="info" @tap="save">保存</button>
		</view>
		<view class="danger-zone">
			<button class="danger-btn" @tap="confirmDeleteAccount">注销自己</button>
			<view class="danger-tip">注销后将从当前家庭移除，下次重新进入小程序时会自动再次加入。</view>
		</view>

		<view class="dialog-mask" v-if="avatarDialogVisible" @tap="closeAvatarDialog">
			<view class="dialog-card" @tap.stop>
				<view class="dialog-title">修改个人头像</view>
				<view class="dialog-desc">可以直接使用微信头像，也可以从相册或拍照上传新的头像。</view>
				<button class="dialog-button primary" open-type="chooseAvatar" @chooseavatar="onChooseAvatar">使用微信头像</button>
				<button class="dialog-button" @tap="chooseLocalAvatar">上传新头像</button>
				<button class="dialog-button plain" @tap="closeAvatarDialog">取消</button>
			</view>
		</view>

		<view class="dialog-mask" v-if="nicknameDialogVisible" @tap="closeNicknameDialog">
			<view class="dialog-card" @tap.stop>
				<view class="dialog-title">修改成员名称</view>
				<view class="dialog-desc">可以手动输入，也可以直接使用微信昵称。</view>
				<button class="dialog-button primary" @tap="useWechatNickname">使用微信昵称</button>
				<input
					class="nickname-input"
					type="nickname"
					:value="nicknameDraft"
					placeholder="请输入成员名称"
					@input="handleNicknameInput"
				/>
				<view class="dialog-actions">
					<button class="dialog-half plain" @tap="closeNicknameDialog">取消</button>
					<button class="dialog-half primary" @tap="confirmNickname">确认</button>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
import { useAppStore } from '@/store'
import { initCloud } from '@/common/cloud.js'
import { updateMyProfile, deleteMyAccount } from '@/common/cloud-data.js'
import { DEFAULT_MEMBER_AVATAR } from '@/common/family.js'

const DEFAULT_FAMILY_NAME = '我们家'
const DEFAULT_MEMBER_NAME = '微信用户'
const DEFAULT_ROLE = '家庭成员'

export default {
	data() {
		return {
			avatarDialogVisible: false,
			nicknameDialogVisible: false,
			nicknameDraft: '',
			isSaving: false,
			isDeleting: false,
			form: {
				familyName: '',
				name: '',
				role: '',
				avatarFileId: '',
				avatar: DEFAULT_MEMBER_AVATAR,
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
		},
		userInfo() {
			return this.appStore.userInfo || {}
		},
		avatarUrl() {
			return this.form.avatar || DEFAULT_MEMBER_AVATAR
		},
		displayName() {
			return this.form.name || DEFAULT_MEMBER_NAME
		}
	},
	onShow() {
		this.resetForm()
	},
	methods: {
		confirmAction({ title, content, confirmText = '确认' }) {
			return new Promise(resolve => {
				uni.showModal({
					title,
					content,
					confirmText,
					success: res => resolve(!!res.confirm),
					fail: () => resolve(false)
				})
			})
		},
		resetForm() {
			this.form = {
				familyName: this.familyName || DEFAULT_FAMILY_NAME,
				name: this.currentMember ? this.currentMember.name : DEFAULT_MEMBER_NAME,
				role: this.currentMember ? this.currentMember.role : DEFAULT_ROLE,
				avatarFileId: this.currentMember && this.currentMember.avatarFileId ? this.currentMember.avatarFileId : '',
				avatar: this.currentMember && this.currentMember.avatar ? this.currentMember.avatar : DEFAULT_MEMBER_AVATAR,
				phone: this.currentMember ? this.currentMember.phone : '',
				preferences: this.currentMember ? this.currentMember.preferences : ''
			}
			this.nicknameDraft = this.form.name
		},
		openAvatarDialog() {
			this.avatarDialogVisible = true
		},
		closeAvatarDialog() {
			this.avatarDialogVisible = false
		},
		onChooseAvatar({ detail }) {
			if (detail && detail.avatarUrl) {
				this.form.avatarFileId = ''
				this.form.avatar = detail.avatarUrl
			}
			this.closeAvatarDialog()
		},
		chooseLocalAvatar() {
			uni.chooseImage({
				count: 1,
				sizeType: ['compressed'],
				sourceType: ['album', 'camera'],
				success: ({ tempFilePaths = [] }) => {
					if (tempFilePaths.length) {
						this.form.avatarFileId = ''
						this.form.avatar = tempFilePaths[0]
					}
				},
				complete: () => {
					this.closeAvatarDialog()
				}
			})
		},
		openNicknameDialog() {
			this.nicknameDraft = this.form.name || DEFAULT_MEMBER_NAME
			this.nicknameDialogVisible = true
		},
		closeNicknameDialog() {
			this.nicknameDialogVisible = false
		},
		handleNicknameInput({ detail }) {
			this.nicknameDraft = detail.value
		},
		useWechatNickname() {
			this.nicknameDraft = this.userInfo.nickName || this.userInfo.nickname || DEFAULT_MEMBER_NAME
		},
		confirmNickname() {
			this.form.name = this.nicknameDraft || DEFAULT_MEMBER_NAME
			this.closeNicknameDialog()
		},
		getAvatarExtension(filePath = '') {
			const match = /\.([A-Za-z0-9]+)(?:\?|$)/.exec(filePath)
			return match ? `.${match[1]}` : '.png'
		},
		async prepareAvatarPayload() {
			const avatar = this.form.avatar || DEFAULT_MEMBER_AVATAR
			const avatarFileId = this.form.avatarFileId || ''

			if (avatar === DEFAULT_MEMBER_AVATAR || avatar.startsWith('/static/')) {
				return {
					avatarFileId: '',
					avatarUrl: avatar
				}
			}

			if (avatarFileId) {
				return {
					avatarFileId,
					avatarUrl: avatarFileId
				}
			}

			if (avatar.startsWith('cloud://')) {
				return {
					avatarFileId: avatar,
					avatarUrl: avatar
				}
			}

			if (avatar.startsWith('http://') || avatar.startsWith('https://')) {
				return {
					avatarFileId: '',
					avatarUrl: avatar
				}
			}

			initCloud()
			const cloudPath = `avatars/${Date.now()}-${Math.random().toString(36).slice(2)}${this.getAvatarExtension(avatar)}`
			const { fileID } = await wx.cloud.uploadFile({
				cloudPath,
				filePath: avatar
			})

			return {
				avatarFileId: fileID,
				avatarUrl: fileID
			}
		},
		async save() {
			if (!this.currentMember || this.isSaving || this.isDeleting) {
				return
			}

			this.isSaving = true
			uni.showLoading({
				title: '保存中'
			})

			try {
				const preservedDiningMemberIds = [...this.appStore.selectedDiningMemberIds]
				const avatarPayload = await this.prepareAvatarPayload()
				const context = await updateMyProfile({
					familyName: this.form.familyName || DEFAULT_FAMILY_NAME,
					displayName: this.form.name || DEFAULT_MEMBER_NAME,
					role: this.form.role || DEFAULT_ROLE,
					avatarFileId: avatarPayload.avatarFileId,
					avatarUrl: avatarPayload.avatarUrl,
					phone: this.form.phone || '',
					preferences: this.form.preferences || ''
				})

				if (!context) {
					throw new Error('Update profile returned empty context')
				}

				const validMemberIds = Array.isArray(context.familyMembers)
					? context.familyMembers.map(member => member.id).filter(Boolean)
					: []
				const nextDiningMemberIds = preservedDiningMemberIds.filter(id => validMemberIds.includes(id))
				context.selectedDiningMemberIds = nextDiningMemberIds.length
					? nextDiningMemberIds
					: context.currentMemberId
						? [context.currentMemberId]
						: []

				this.appStore.APPLY_BOOTSTRAP_CONTEXT(context)
				this.resetForm()
				uni.showToast({
					title: '保存成功',
					icon: 'success'
				})
			} catch (error) {
				uni.showToast({
					title: '保存失败',
					icon: 'none'
				})
			} finally {
				this.isSaving = false
				uni.hideLoading()
			}
		},
		async confirmDeleteAccount() {
			if (this.isSaving || this.isDeleting) {
				return
			}

			const confirmed = await this.confirmAction({
				title: '注销自己',
				content: '确认注销自己吗？注销后你会从当前家庭成员列表中移除，下次重新进入小程序时会自动再次加入。',
				confirmText: '确认注销'
			})

			if (!confirmed) {
				return
			}

			this.isDeleting = true
			uni.showLoading({
				title: '处理中'
			})

			try {
				await deleteMyAccount()
				this.appStore.RESET_LOCAL_CONTEXT()
				uni.hideLoading()
				const acknowledged = await this.confirmAction({
					title: '已注销',
					content: '当前账号已从家庭中移除。现在会尝试关闭小程序；下次重新进入时会自动再次加入。',
					confirmText: '我知道了'
				})

				if (acknowledged && typeof wx !== 'undefined' && typeof wx.exitMiniProgram === 'function') {
					wx.exitMiniProgram({
						fail: () => {
							uni.reLaunch({
								url: '/pages/home/home'
							})
						}
					})
					return
				}

				uni.reLaunch({
					url: '/pages/home/home'
				})
			} catch (error) {
				uni.hideLoading()
				uni.showToast({
					title: '注销失败',
					icon: 'none'
				})
			} finally {
				this.isDeleting = false
			}
		}
	}
}
</script>

<style lang="scss" scoped>
.container {
	min-height: 100vh;
	background: #f8fcf7;
}

.brand {
	background-color: $bg-color-white;
	display: flex;
	flex-direction: column;
	align-items: center;
	justify-content: center;
	padding: 50rpx 0 40rpx;
	margin-bottom: 20rpx;

	.avatar {
		width: 160rpx;
		height: 160rpx;
		border-radius: 100%;
		margin-bottom: 24rpx;
		background: #eef4ee;
	}

	.username {
		font-size: $font-size-medium;
		font-weight: bold;
		color: $text-color-base;
	}

	.brand-tip {
		font-size: $font-size-sm;
		color: $text-color-grey;
		margin-top: 10rpx;
	}
}

.user-form {
	.form-item {
		width: 100%;
		display: flex;
		align-items: center;

		&.clickable {
			cursor: pointer;
		}

		.label {
			width: 160rpx;
			flex-shrink: 0;
			color: $text-color-base;
		}

		input,
		textarea {
			flex: 1;
		}
	}

	.form-value {
		flex: 1;
		display: flex;
		align-items: center;
		justify-content: flex-start;
		color: $text-color-base;
		text-align: left;
	}

	.avatar-value {
		padding-left: 2rpx;
	}

	.inline-avatar {
		width: 84rpx;
		height: 84rpx;
		border-radius: 50%;
		background: #eef4ee;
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

.danger-zone {
	padding: 24rpx 30rpx 60rpx;

	.danger-btn {
		width: 100%;
		height: 84rpx;
		line-height: 84rpx;
		border-radius: 24rpx !important;
		background: #fff4f1 !important;
		color: #b46a55 !important;
		border: 1rpx solid rgba(180, 106, 85, 0.35) !important;

		&::after {
			border: 0 !important;
		}
	}

	.danger-tip {
		margin-top: 18rpx;
		font-size: 22rpx;
		line-height: 1.6;
		color: #8f7c74;
		text-align: center;
	}
}

.dialog-mask {
	position: fixed;
	inset: 0;
	background: rgba(15, 23, 15, 0.45);
	display: flex;
	align-items: center;
	justify-content: center;
	padding: 32rpx;
	z-index: 100;
}

.dialog-card {
	width: 100%;
	background: #ffffff;
	border-radius: 28rpx;
	padding: 36rpx 30rpx 30rpx;
}

.dialog-title {
	font-size: 34rpx;
	font-weight: 600;
	color: #264436;
	text-align: center;
}

.dialog-desc {
	font-size: 26rpx;
	line-height: 1.6;
	color: #6f8b72;
	text-align: center;
	margin: 18rpx 0 30rpx;
}

.dialog-button,
.dialog-half {
	display: flex;
	align-items: center;
	justify-content: center;
	height: 88rpx;
	border-radius: 24rpx;
	font-size: 28rpx;
	line-height: 1;
}

.dialog-button {
	width: 320rpx;
	margin: 0 auto 18rpx;
}

.dialog-button,
.dialog-half.plain {
	background: #edf6ed;
	color: #345c40;
}

.dialog-button.primary,
.dialog-half.primary {
	background: #345c40;
	color: #ffffff;
}

.dialog-button.plain {
	background: #f5f7f5;
	color: #607763;
}

.nickname-input {
	height: 88rpx;
	background: #f5f8f5;
	border-radius: 20rpx;
	padding: 0 24rpx;
	margin-bottom: 24rpx;
}

.dialog-actions {
	display: flex;
	gap: 20rpx;
}

.dialog-half {
	flex: 1;
}
</style>
