<template>
	<view class="container">
		<view class="content">
			<view class="page-intro" v-if="isSelectMode">
				<view class="intro-title">今日用餐成员</view>
				<view class="intro-text">{{ selectedSummary }}</view>
			</view>
			<view class="page-intro" v-else>
				<view class="intro-title">家庭成员</view>
				<view class="intro-text">这里只查看已经注册并加入当前家庭的小程序成员。</view>
			</view>
			<list-cell v-for="(member, index) in displayFamilyMembers" :key="index" :line-left="false" @tap="handleMemberTap(member)">
				<view class="address">
					<image :src="member.avatar || '/static/images/tabbar/my.png'" class="member-avatar"></image>
					<view class="info">
						<view class="user-row">
							{{ member.name }}
							<text class="tag self" v-if="currentMember && currentMember.id === member.id">我</text>
							<text class="tag active" v-if="isSelectMode && isSelected(member.id)">已选</text>
						</view>
						<view class="address-row">
							<view class="is-default">{{ member.role || '家庭成员' }}</view>
							<view class="address">{{ member.preferences || '暂未设置口味偏好' }}</view>
						</view>
					</view>
					<view class="select-indicator" v-if="isSelectMode" :class="{ active: isSelected(member.id) }"></view>
				</view>
			</list-cell>
		</view>
		<view class="footer" v-if="isSelectMode">
			<button type="default" class="footer-btn secondary" @tap="selectAll">全选</button>
			<button type="primary" class="footer-btn primary" @tap="finishSelection">完成</button>
		</view>
		<view class="footer invite-footer" v-else>
			<button type="primary" open-type="share" class="footer-btn primary">邀请成员</button>
		</view>
	</view>
</template>

<script>
import { useAppStore } from '@/store'
import { resolveCloudFileUrl } from '@/common/cloud-data.js'
import { DEFAULT_MEMBER_AVATAR } from '@/common/family.js'

export default {
	data() {
		return {
			mode: 'view',
			tempSelectedDiningMemberIds: [],
			displayFamilyMembers: [],
			avatarResolveToken: 0
		}
	},
	computed: {
		appStore() {
			return useAppStore()
		},
		familyMembers() {
			return this.appStore.familyMembers
		},
		currentMember() {
			return this.appStore.currentMember
		},
		selectedDiningMemberIds() {
			return this.isSelectMode ? this.tempSelectedDiningMemberIds : this.appStore.selectedDiningMemberIds
		},
		selectedDiningMembers() {
			return this.familyMembers.filter(member => this.selectedDiningMemberIds.includes(member.id))
		},
		isSelectMode() {
			return this.mode === 'select-dining'
		},
		selectedSummary() {
			if (!this.selectedDiningMembers.length) {
				return '请选择今天要一起吃饭的家庭成员。'
			}

			const names = this.selectedDiningMembers.map(member => member.name).join('、')
			return `${this.selectedDiningMembers.length}人用餐：${names}`
		}
	},
	watch: {
		familyMembers: {
			immediate: true,
			deep: true,
			handler() {
				this.syncDisplayFamilyMembers()
			}
		}
	},
	onLoad(options) {
		this.mode = options.mode === 'select-dining' ? 'select-dining' : 'view'
		this.tempSelectedDiningMemberIds = [...this.appStore.selectedDiningMemberIds]
	},
	onShow() {
		this.syncDisplayFamilyMembers()
	},
	onShareAppMessage() {
		return {
			title: '邀请你加入我们家的家庭菜单',
			path: '/pages/home/home'
		}
	},
	methods: {
		async syncDisplayFamilyMembers() {
			const token = Date.now()
			this.avatarResolveToken = token

			const members = Array.isArray(this.familyMembers) ? this.familyMembers : []
			const nextMembers = await Promise.all(
				members.map(async member => {
					const avatar = await resolveCloudFileUrl(
						member.avatarFileId || member.avatar || '',
						member.avatar || DEFAULT_MEMBER_AVATAR
					)

					return {
						...member,
						avatar
					}
				})
			)

			if (this.avatarResolveToken !== token) {
				return
			}

			this.displayFamilyMembers = nextMembers
		},
		isSelected(memberId) {
			return this.selectedDiningMemberIds.includes(memberId)
		},
		handleMemberTap(member) {
			if (!this.isSelectMode) {
				return
			}

			const exists = this.tempSelectedDiningMemberIds.includes(member.id)
			if (exists) {
				const nextIds = this.tempSelectedDiningMemberIds.filter(id => id !== member.id)
				this.tempSelectedDiningMemberIds = nextIds.length ? nextIds : [this.currentMember.id]
				return
			}

			this.tempSelectedDiningMemberIds = [...this.tempSelectedDiningMemberIds, member.id]
		},
		selectAll() {
			this.tempSelectedDiningMemberIds = this.familyMembers.map(item => item.id)
		},
		finishSelection() {
			this.appStore.SET_DINING_MEMBER_IDS(this.tempSelectedDiningMemberIds)
			uni.navigateBack()
		}
	}
}
</script>

<style lang="scss" scoped>
.container {
	min-height: 100vh;
	background: #f8fcf7;
}

.content {
	height: auto;
	margin-top: 20rpx;
	padding-bottom: 170rpx;
}

.page-intro {
	margin: 0 24rpx 20rpx;
	padding: 26rpx 28rpx;
	border-radius: 24rpx;
	background: linear-gradient(180deg, #ffffff 0%, #f7fbf6 100%);
	border: 1rpx solid #e8f1e7;
	box-shadow: 0 12rpx 28rpx rgba(128, 164, 132, 0.08);
}

.intro-title {
	font-size: 28rpx;
	font-weight: 600;
	color: #264436;
	margin-bottom: 10rpx;
}

.intro-text {
	font-size: 24rpx;
	line-height: 1.6;
	color: #6f8b72;
}

.address {
	width: 100%;
	display: flex;
	align-items: center;
}

.member-avatar {
	width: 88rpx;
	height: 88rpx;
	border-radius: 50%;
	margin-right: 20rpx;
	flex-shrink: 0;
	background: #eef4ee;
}

.info {
	flex: 1;
	display: flex;
	flex-direction: column;
	margin-right: 20rpx;
	overflow: hidden;

	.user-row {
		font-size: $font-size-lg;
		font-weight: 500;
		margin-bottom: 10rpx;
		display: flex;
		align-items: center;
		flex-wrap: wrap;
	}

	.address-row {
		display: flex;
		align-items: center;
	}

	.is-default {
		background-color: #faf5ef;
		font-size: 16rpx;
		color: $color-primary;
		padding: 4rpx 10rpx;
		flex-shrink: 0;
		margin-right: 10rpx;
		border-radius: 8rpx;
	}

	.address {
		font-size: $font-size-base;
		overflow: hidden;
		white-space: nowrap;
		text-overflow: ellipsis;
		color: $text-color-grey;
	}
}

.tag {
	font-size: 20rpx;
	padding: 4rpx 12rpx;
	margin-left: 14rpx;
	border-radius: 20rpx;

	&.self {
		color: #355e42;
		background: #edf6ed;
	}

	&.active {
		color: #ffffff;
		background: #7ead83;
	}
}

.select-indicator {
	width: 36rpx;
	height: 36rpx;
	border-radius: 50%;
	border: 2rpx solid #c5d8c8;
	background: #ffffff;
	flex-shrink: 0;
	transition: all 0.2s ease;

	&.active {
		border-color: #7ead83;
		background: linear-gradient(135deg, #7ead83 0%, #94bf97 100%);
		box-shadow: inset 0 0 0 8rpx #ffffff;
	}
}

.footer {
	position: fixed;
	bottom: 0;
	width: 100%;
	z-index: 10;
	background-color: rgba(248, 252, 247, 0.98);
	display: flex;
	align-items: center;
	justify-content: center;
	gap: 20rpx;
	height: 150rpx;
	padding: 0 30rpx;
}

.invite-footer {
	gap: 0;
}

.footer-btn {
	flex: 1;
	height: 84rpx;
	line-height: 84rpx;
	border-radius: 24rpx !important;
	font-size: 28rpx !important;

	&::after {
		border: 0 !important;
	}

	&.secondary {
		background: #ffffff !important;
		color: #5f8166 !important;
		border: 1rpx solid #d9e6d8 !important;
	}

	&.primary {
		background: linear-gradient(135deg, #7ead83 0%, #94bf97 100%) !important;
		color: #ffffff !important;
		border: 0 !important;
	}
}
</style>
