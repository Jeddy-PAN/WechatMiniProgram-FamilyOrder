<template>
	<view class="container">
		<view class="content">
			<list-cell v-for="(member, index) in familyMembers" :key="index" :line-left="false" @tap="choose(member)">
				<view class="address">
					<view class="info">
						<view class="user-row">
							{{ member.name }}
							<text class="tag" v-if="currentMember && currentMember.id === member.id">当前</text>
						</view>
						<view class="address-row">
							<view class="is-default">{{ member.role }}</view>
							<view class="address">{{ member.preferences }}</view>
						</view>
					</view>
					<image src="/static/images/common/edit.png" @tap.stop="edit(member)" class="edit-btn"></image>
				</view>
			</list-cell>
		</view>
		<view class="footer">
			<button type="info" @tap="editCurrent">编辑当前成员偏好</button>
		</view>
	</view>
</template>

<script>
import { useAppStore } from '@/store'

export default {
	computed: {
		appStore() {
			return useAppStore()
		},
		familyMembers() {
			return this.appStore.familyMembers
		},
		currentMember() {
			return this.appStore.currentMember
		}
	},
	methods: {
		edit(member) {
			this.appStore.SET_CURRENT_MEMBER(member)
			uni.navigateTo({
				url: '/pages/my/info'
			})
		},
		editCurrent() {
			uni.navigateTo({
				url: '/pages/my/info'
			})
		},
		choose(member) {
			this.appStore.SET_CURRENT_MEMBER(member)
			const pages = getCurrentPages()
			if (pages.length > 1) {
				uni.navigateBack()
				return
			}
			uni.switchTab({
				url: '/pages/index/index'
			})
		}
	}
}
</script>

<style lang="scss" scoped>
.content {
	height: auto;
	margin-top: 20rpx;
	padding-bottom: 170rpx;
}

.address {
	width: 100%;
	display: flex;
	align-items: center;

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

			.tag {
				font-size: $font-size-sm;
				color: #ffffff;
				background: $color-primary;
				padding: 4rpx 12rpx;
				margin-left: 14rpx;
				border-radius: 20rpx;
			}
		}

		.address-row {
			display: flex;
			align-items: center;

			.is-default {
				background-color: #faf5ef;
				font-size: 16rpx;
				color: $color-primary;
				padding: 4rpx;
				flex-shrink: 0;
				margin-right: 6rpx;
			}

			.address {
				font-size: $font-size-base;
				overflow: hidden;
				white-space: nowrap;
				text-overflow: ellipsis;
			}
		}
	}

	.edit-btn {
		width: 45rpx;
		height: 45rpx;
		margin-right: 20rpx;
	}
}

.footer {
	position: fixed;
	bottom: 0;
	width: 100%;
	z-index: 10;
	background-color: $bg-color;
	display: flex;
	align-items: center;
	justify-content: center;
	height: 150rpx;
	padding: 0 30rpx;

	button {
		width: 100%;
		font-size: $font-size-extra-lg;
	}
}
</style>
