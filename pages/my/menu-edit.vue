<template>
	<view class="container">
		<scroll-view scroll-y class="content-scroll">
		<view class="page-header">
			<view class="title">{{ isEdit ? '编辑菜品' : '新增菜品' }}</view>
			<view class="subtitle">维护名称、图片、标签和规格信息</view>
		</view>

		<view class="section-card">
			<view class="section-title">基础信息</view>
			<list-cell line-right padding="28rpx 0">
				<view class="form-row">
					<view class="label">分类</view>
					<picker class="picker-value" mode="selector" :range="categories" range-key="name" :value="categoryIndex" @change="handleCategoryChange">
						<view class="picker-text">{{ categoryName || '请选择分类' }}</view>
					</picker>
				</view>
			</list-cell>
			<list-cell line-right padding="28rpx 0">
				<view class="form-row">
					<view class="label">菜品名称</view>
					<input v-model="form.name" class="text-input" type="text" maxlength="30" placeholder="请输入菜品名称" />
				</view>
			</list-cell>
			<list-cell line-right padding="28rpx 0">
				<view class="form-row">
					<view class="label">简短描述</view>
					<input v-model="form.description" class="text-input" type="text" maxlength="80" placeholder="一句话介绍这道菜" />
				</view>
			</list-cell>
			<list-cell line-right padding="28rpx 0">
				<view class="form-row">
					<view class="label">排序</view>
					<input v-model="form.sort" class="text-input" type="number" placeholder="数字越小越靠前" />
				</view>
			</list-cell>
			<list-cell last padding="28rpx 0">
				<view class="form-row switch-row">
					<view class="label">启用状态</view>
					<switch :checked="form.status === 'enabled'" color="#7ead83" @change="handleStatusChange" />
				</view>
			</list-cell>
		</view>

		<view class="section-card">
			<view class="section-title">菜品图片</view>
			<view class="image-card">
				<image :src="coverPreview" class="cover-image" mode="aspectFill"></image>
				<view class="image-copy">
					<view class="image-title">封面图</view>
					<view class="image-desc">未上传时会使用默认图片</view>
				</view>
			</view>
			<view class="button-row">
				<button class="secondary-btn" @tap="chooseCoverImage">上传图片</button>
				<button class="secondary-btn" @tap="resetCoverImage">恢复默认图</button>
			</view>
		</view>

		<view class="section-card">
			<view class="section-title">原料与做法</view>
			<textarea v-model="form.recipeText" class="textarea" maxlength="-1" placeholder="可以写原料、分量、步骤、注意事项等"></textarea>
		</view>

		<view class="section-card">
			<view class="section-title">标签</view>
			<view class="tag-editor">
				<input v-model="tagInput" class="text-input" type="text" maxlength="12" placeholder="例如：家常、下饭、清淡" @confirm="addTag" />
				<button class="add-small-btn" @tap="addTag">添加</button>
			</view>
			<view v-if="form.tags.length" class="tag-list">
				<view v-for="(tag, index) in form.tags" :key="`${tag}-${index}`" class="tag-chip">
					<text>{{ tag }}</text>
					<text class="tag-remove" @tap="removeTag(index)">×</text>
				</view>
			</view>
		</view>

		<view class="section-card">
			<view class="section-head">
				<view class="section-title">规格组</view>
				<button class="add-link-btn" @tap="addOptionGroup">新增规格组</button>
			</view>
			<view v-if="!form.optionGroups.length" class="hint-text">不添加规格组时，这道菜将作为普通菜品直接加入菜单。</view>
			<view v-for="(group, groupIndex) in form.optionGroups" :key="group.localId" class="group-card">
				<view class="group-head">
					<view class="group-title">规格组 {{ groupIndex + 1 }}</view>
					<view class="group-delete" @tap="removeOptionGroup(groupIndex)">删除</view>
				</view>
				<view class="group-row">
					<view class="group-label">名称</view>
					<input v-model="group.groupName" class="text-input" type="text" maxlength="20" placeholder="例如：口味、辣度、配菜" />
				</view>
				<view class="group-row switch-row">
					<view class="group-label">多选</view>
					<switch :checked="group.multiple" color="#7ead83" @change="handleGroupMultipleChange(groupIndex, $event)" />
				</view>
				<view v-if="group.multiple" class="group-row">
					<view class="group-label">最多选择</view>
					<input :value="group.maxSelect" class="text-input" type="number" placeholder="请输入数量" @input="handleGroupMaxSelectInput(groupIndex, $event)" />
				</view>

				<view class="option-list">
					<view v-for="(item, itemIndex) in group.items" :key="item.localId" class="option-item">
						<input v-model="item.name" class="text-input option-input" type="text" maxlength="20" placeholder="请输入选项名称" />
						<view class="option-actions">
							<view class="default-flag" :class="{ active: item.isDefault }" @tap="toggleOptionDefault(groupIndex, itemIndex)">
								默认
							</view>
							<view class="delete-flag" @tap="removeOptionItem(groupIndex, itemIndex)">删除</view>
						</view>
					</view>
				</view>
				<button class="secondary-btn add-option-btn" @tap="addOptionItem(groupIndex)">新增选项</button>
			</view>
		</view>
		</scroll-view>

		<view class="footer">
			<button class="save-btn" :loading="saving" @tap="save">保存菜品</button>
		</view>
	</view>
</template>

<script>
import { initCloud } from '@/common/cloud.js'
import { DEFAULT_MENU_PRODUCT_IMAGE, listMenuCategories, getMenuProduct, saveMenuProduct } from '@/common/cloud-data.js'

function createLocalId(prefix = 'id') {
	return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`
}

function createEmptyGroup() {
	return {
		localId: createLocalId('group'),
		groupId: '',
		groupName: '',
		multiple: false,
		maxSelect: 1,
		items: [
			{
				localId: createLocalId('item'),
				itemId: '',
				name: '',
				isDefault: true,
				sort: 1
			}
		]
	}
}

export default {
	data() {
		return {
			productId: '',
			loading: false,
			saving: false,
			tagInput: '',
			categories: [],
			form: {
				id: '',
				categoryId: '',
				name: '',
				description: '',
				recipeText: '',
				coverImage: DEFAULT_MENU_PRODUCT_IMAGE,
				coverFileId: '',
				coverUrl: DEFAULT_MENU_PRODUCT_IMAGE,
				tags: [],
				optionGroups: [],
				sort: '0',
				status: 'enabled'
			}
		}
	},
	computed: {
		isEdit() {
			return !!this.productId
		},
		categoryIndex() {
			const index = this.categories.findIndex(category => category.id === this.form.categoryId)
			return index > -1 ? index : 0
		},
		categoryName() {
			const current = this.categories.find(category => category.id === this.form.categoryId)
			return current ? current.name : ''
		},
		coverPreview() {
			return this.form.coverImage || DEFAULT_MENU_PRODUCT_IMAGE
		}
	},
	async onLoad(options) {
		this.productId = options && options.id ? options.id : ''
		await this.loadPage()
	},
	methods: {
		createDefaultForm() {
			return {
				id: '',
				categoryId: this.categories.length ? this.categories[0].id : '',
				name: '',
				description: '',
				recipeText: '',
				coverImage: DEFAULT_MENU_PRODUCT_IMAGE,
				coverFileId: '',
				coverUrl: DEFAULT_MENU_PRODUCT_IMAGE,
				tags: [],
				optionGroups: [],
				sort: '0',
				status: 'enabled'
			}
		},
		normalizeGroups(groups = []) {
			return (Array.isArray(groups) ? groups : []).map((group, groupIndex) => ({
				localId: createLocalId('group'),
				groupId: group.groupId || '',
				groupName: group.groupName || '',
				multiple: !!group.multiple,
				maxSelect: String(group.multiple ? Math.max(1, Number(group.maxSelect) || (group.items || []).length || 1) : 1),
				items: Array.isArray(group.items) && group.items.length
					? group.items.map((item, itemIndex) => ({
						localId: createLocalId('item'),
						itemId: item.itemId || '',
						name: item.name || '',
						isDefault: !!item.isDefault,
						sort: Number(item.sort) || itemIndex + 1
					}))
					: [
						{
							localId: createLocalId('item'),
							itemId: '',
							name: '',
							isDefault: true,
							sort: 1
						}
					]
			}))
		},
		async loadPage() {
			this.loading = true
			try {
				const categories = await listMenuCategories()
				this.categories = categories.filter(category => category.status === 'enabled')
				this.form = this.createDefaultForm()

				if (this.productId) {
					const product = await getMenuProduct(this.productId)
					if (!product) {
						uni.showToast({
							title: '菜品不存在',
							icon: 'none'
						})
						setTimeout(() => {
							uni.navigateBack()
						}, 300)
						return
					}

					this.form = {
						id: product.id,
						categoryId: product.categoryId || (this.categories.length ? this.categories[0].id : ''),
						name: product.name || '',
						description: product.description || '',
						recipeText: product.recipeText || '',
						coverImage: product.imageUrl || DEFAULT_MENU_PRODUCT_IMAGE,
						coverFileId: product.coverFileId || '',
						coverUrl: product.coverUrl || DEFAULT_MENU_PRODUCT_IMAGE,
						tags: Array.isArray(product.tags) ? product.tags.map(tag => tag.name).filter(Boolean) : [],
						optionGroups: this.normalizeGroups(product.optionGroups),
						sort: String(product.sort || 0),
						status: product.status === 'disabled' ? 'disabled' : 'enabled'
					}
					return
				}

				this.form = this.createDefaultForm()
			} finally {
				this.loading = false
			}
		},
		handleCategoryChange({ detail }) {
			const index = Number(detail.value)
			if (Number.isNaN(index) || !this.categories[index]) {
				return
			}
			this.form.categoryId = this.categories[index].id
		},
		handleStatusChange({ detail }) {
			this.form.status = detail.value ? 'enabled' : 'disabled'
		},
		chooseCoverImage() {
			uni.chooseImage({
				count: 1,
				sizeType: ['compressed'],
				sourceType: ['album', 'camera'],
				success: ({ tempFilePaths = [] }) => {
					if (!tempFilePaths.length) {
						return
					}
					this.form.coverImage = tempFilePaths[0]
					this.form.coverFileId = ''
					this.form.coverUrl = ''
				}
			})
		},
		resetCoverImage() {
			this.form.coverImage = DEFAULT_MENU_PRODUCT_IMAGE
			this.form.coverFileId = ''
			this.form.coverUrl = DEFAULT_MENU_PRODUCT_IMAGE
		},
		addTag() {
			const value = (this.tagInput || '').trim()
			if (!value) {
				return
			}
			if (!this.form.tags.includes(value)) {
				this.form.tags = [...this.form.tags, value]
			}
			this.tagInput = ''
		},
		removeTag(index) {
			this.form.tags.splice(index, 1)
		},
		addOptionGroup() {
			this.form.optionGroups.push(createEmptyGroup())
		},
		removeOptionGroup(index) {
			this.form.optionGroups.splice(index, 1)
		},
		handleGroupMultipleChange(groupIndex, { detail }) {
			const group = this.form.optionGroups[groupIndex]
			if (!group) {
				return
			}

			group.multiple = !!detail.value
			if (!group.multiple) {
				group.maxSelect = '1'
				let foundDefault = false
				group.items.forEach(item => {
					if (item.isDefault && !foundDefault) {
						foundDefault = true
						return
					}
					item.isDefault = false
				})
			}
		},
		handleGroupMaxSelectInput(groupIndex, { detail }) {
			const group = this.form.optionGroups[groupIndex]
			if (!group) {
				return
			}

			const nextValue = Math.max(1, Number(detail.value) || 1)
			group.maxSelect = String(nextValue)
			const defaultItems = group.items.filter(item => item.isDefault)
			if (defaultItems.length <= nextValue) {
				return
			}

			let remain = nextValue
			group.items.forEach(item => {
				if (!item.isDefault) {
					return
				}
				if (remain > 0) {
					remain -= 1
					return
				}
				item.isDefault = false
			})
		},
		addOptionItem(groupIndex) {
			const group = this.form.optionGroups[groupIndex]
			if (!group) {
				return
			}

			group.items.push({
				localId: createLocalId('item'),
				itemId: '',
				name: '',
				isDefault: false,
				sort: group.items.length + 1
			})
		},
		removeOptionItem(groupIndex, itemIndex) {
			const group = this.form.optionGroups[groupIndex]
			if (!group) {
				return
			}

			group.items.splice(itemIndex, 1)
			if (!group.items.length) {
				this.addOptionItem(groupIndex)
			}

			if (!group.multiple && !group.items.some(item => item.isDefault) && group.items.length) {
				group.items[0].isDefault = true
			}
		},
		toggleOptionDefault(groupIndex, itemIndex) {
			const group = this.form.optionGroups[groupIndex]
			if (!group || !group.items[itemIndex]) {
				return
			}

			const item = group.items[itemIndex]
			if (group.multiple) {
				if (item.isDefault) {
					item.isDefault = false
					return
				}

				const maxSelect = Math.max(1, Number(group.maxSelect) || group.items.length || 1)
				if (group.items.filter(option => option.isDefault).length >= maxSelect) {
					uni.showToast({
						title: `最多设置${maxSelect}个默认项`,
						icon: 'none'
					})
					return
				}
				item.isDefault = true
				return
			}

			group.items.forEach((option, index) => {
				option.isDefault = index === itemIndex
			})
		},
		getFileExtension(filePath = '') {
			const match = /\.([A-Za-z0-9]+)(?:\?|$)/.exec(filePath)
			return match ? `.${match[1]}` : '.png'
		},
		async prepareCoverPayload() {
			const coverImage = this.form.coverImage || DEFAULT_MENU_PRODUCT_IMAGE
			const coverFileId = this.form.coverFileId || ''

			if (coverImage === DEFAULT_MENU_PRODUCT_IMAGE || coverImage.startsWith('/static/')) {
				return {
					coverFileId: '',
					coverUrl: coverImage
				}
			}

			if (coverFileId) {
				return {
					coverFileId,
					coverUrl: this.form.coverUrl || coverFileId
				}
			}

			if (coverImage.startsWith('cloud://')) {
				return {
					coverFileId: coverImage,
					coverUrl: coverImage
				}
			}

			if (coverImage.startsWith('http://') || coverImage.startsWith('https://')) {
				return {
					coverFileId: '',
					coverUrl: coverImage
				}
			}

			initCloud()
			const cloudPath = `menu-products/${Date.now()}-${Math.random().toString(36).slice(2)}${this.getFileExtension(coverImage)}`
			const { fileID } = await wx.cloud.uploadFile({
				cloudPath,
				filePath: coverImage
			})

			return {
				coverFileId: fileID,
				coverUrl: fileID
			}
		},
		buildOptionGroupsPayload() {
			return this.form.optionGroups
				.map((group, groupIndex) => ({
					groupId: group.groupId || '',
					groupName: (group.groupName || '').trim(),
					multiple: !!group.multiple,
					maxSelect: group.multiple ? Math.max(1, Number(group.maxSelect) || group.items.length || 1) : 1,
					sort: groupIndex + 1,
					items: group.items
						.map((item, itemIndex) => ({
							itemId: item.itemId || '',
							name: (item.name || '').trim(),
							isDefault: !!item.isDefault,
							sort: itemIndex + 1
						}))
						.filter(item => item.name)
				}))
				.filter(group => group.groupName && group.items.length)
		},
		validateForm() {
			if (!(this.form.name || '').trim()) {
				uni.showToast({
					title: '请输入菜品名称',
					icon: 'none'
				})
				return false
			}

			if (!this.form.categoryId) {
				uni.showToast({
					title: '请选择分类',
					icon: 'none'
				})
				return false
			}

			const groups = this.buildOptionGroupsPayload()
			const invalidGroup = groups.find(group => {
				const defaultCount = group.items.filter(item => item.isDefault).length
				return group.multiple ? defaultCount > group.maxSelect : defaultCount > 1
			})

			if (invalidGroup) {
				uni.showToast({
					title: `${invalidGroup.groupName}的默认项设置不合法`,
					icon: 'none'
				})
				return false
			}

			return true
		},
		async save() {
			if (this.saving || !this.validateForm()) {
				return
			}

			this.saving = true
			uni.showLoading({
				title: '正在保存'
			})

			try {
				const coverPayload = await this.prepareCoverPayload()
				const saved = await saveMenuProduct({
					id: this.form.id,
					categoryId: this.form.categoryId,
					name: this.form.name,
					description: this.form.description,
					recipeText: this.form.recipeText,
					coverFileId: coverPayload.coverFileId,
					coverUrl: coverPayload.coverUrl,
					tags: this.form.tags,
					optionGroups: this.buildOptionGroupsPayload(),
					sort: this.form.sort,
					status: this.form.status
				})

				if (!saved || !saved.id) {
					throw new Error('Save menu product returned empty result')
				}

				uni.showToast({
					title: '保存成功',
					icon: 'success'
				})
				setTimeout(() => {
					uni.navigateBack()
				}, 300)
			} catch (error) {
				uni.showToast({
					title: '保存失败',
					icon: 'none'
				})
			} finally {
				this.saving = false
				uni.hideLoading()
			}
		}
	}
}
</script>

<style lang="scss" scoped>
.container {
	height: 100vh;
	display: flex;
	flex-direction: column;
	overflow: hidden;
	background: #f8fcf7;
}

.content-scroll {
	flex: 1;
	min-height: 0;
	box-sizing: border-box;
	padding: 28rpx 24rpx 32rpx;
}

.page-header {
	padding: 14rpx 6rpx 22rpx;

	.title {
		font-size: 44rpx;
		font-weight: 700;
		color: #264436;
	}

	.subtitle {
		margin-top: 10rpx;
		font-size: 24rpx;
		color: #6f8b72;
	}
}

.section-card {
	background: linear-gradient(180deg, #ffffff 0%, #f8fcf7 100%);
	border: 1rpx solid #e4eee3;
	border-radius: 28rpx;
	padding: 0 24rpx 24rpx;
	margin-bottom: 24rpx;
	box-shadow: 0 12rpx 28rpx rgba(126, 173, 131, 0.08);
}

.section-title {
	padding: 28rpx 0 12rpx;
	font-size: 30rpx;
	font-weight: 700;
	color: #264436;
}

.section-head {
	display: flex;
	align-items: center;
	justify-content: space-between;
}

.form-row,
.group-row {
	display: flex;
	align-items: center;
	width: 100%;
	gap: 20rpx;
}

.switch-row {
	justify-content: space-between;
}

.label,
.group-label {
	width: 148rpx;
	flex-shrink: 0;
	color: #345c40;
	font-size: 26rpx;
}

.picker-value,
.text-input {
	flex: 1;
}

.picker-text,
.text-input {
	min-height: 72rpx;
	display: flex;
	align-items: center;
	font-size: 26rpx;
	color: #264436;
}

.image-card {
	display: flex;
	align-items: center;
	padding: 8rpx 0 18rpx;
}

.cover-image {
	width: 168rpx;
	height: 168rpx;
	border-radius: 24rpx;
	background: #eef4ee;
	flex-shrink: 0;
}

.image-copy {
	margin-left: 24rpx;
}

.image-title {
	font-size: 28rpx;
	font-weight: 600;
	color: #264436;
}

.image-desc {
	margin-top: 10rpx;
	font-size: 24rpx;
	line-height: 1.6;
	color: #6f8b72;
}

.button-row {
	display: flex;
	gap: 16rpx;
}

.secondary-btn,
.add-small-btn,
.add-link-btn,
.add-option-btn {
	display: flex;
	align-items: center;
	justify-content: center;
	border-radius: 22rpx !important;
	font-size: 26rpx !important;

	&::after {
		border: 0 !important;
	}
}

.secondary-btn,
.add-option-btn {
	flex: 1;
	height: 78rpx;
	line-height: 78rpx;
	background: #edf6ed !important;
	color: #345c40 !important;
}

.textarea {
	width: 100%;
	min-height: 260rpx;
	background: #f5f8f5;
	border-radius: 22rpx;
	padding: 24rpx;
	box-sizing: border-box;
	font-size: 26rpx;
	line-height: 1.7;
	color: #264436;
}

.tag-editor {
	display: flex;
	gap: 16rpx;
	align-items: center;
}

.add-small-btn {
	width: 156rpx;
	height: 76rpx;
	line-height: 76rpx;
	background: #345c40 !important;
	color: #ffffff !important;
	flex-shrink: 0;
}

.tag-list {
	display: flex;
	flex-wrap: wrap;
	gap: 14rpx;
	margin-top: 20rpx;
}

.tag-chip {
	display: inline-flex;
	align-items: center;
	padding: 12rpx 18rpx;
	border-radius: 999rpx;
	background: #edf6ed;
	color: #345c40;
	font-size: 24rpx;
}

.tag-remove {
	margin-left: 12rpx;
	font-size: 28rpx;
	line-height: 1;
}

.hint-text {
	padding: 10rpx 0 6rpx;
	font-size: 24rpx;
	line-height: 1.7;
	color: #6f8b72;
}

.add-link-btn {
	height: 60rpx;
	padding: 0 22rpx;
	line-height: 60rpx;
	background: #edf6ed !important;
	color: #345c40 !important;
	font-size: 24rpx !important;
}

.group-card {
	margin-top: 18rpx;
	padding: 24rpx;
	border-radius: 24rpx;
	background: #f6faf6;
	border: 1rpx solid #e4eee3;
}

.group-head {
	display: flex;
	align-items: center;
	justify-content: space-between;
	margin-bottom: 18rpx;
}

.group-title {
	font-size: 28rpx;
	font-weight: 600;
	color: #264436;
}

.group-delete,
.delete-flag {
	color: #b46a55;
	font-size: 24rpx;
}

.group-row {
	margin-bottom: 18rpx;
}

.option-list {
	display: flex;
	flex-direction: column;
	gap: 14rpx;
}

.option-item {
	display: flex;
	align-items: center;
	gap: 16rpx;
}

.option-input {
	min-height: 68rpx;
	background: #ffffff;
	padding: 0 20rpx;
	border-radius: 18rpx;
}

.option-actions {
	display: flex;
	align-items: center;
	gap: 12rpx;
	flex-shrink: 0;
}

.default-flag,
.delete-flag {
	padding: 10rpx 16rpx;
	border-radius: 16rpx;
	background: #edf6ed;
	color: #4c6d55;
	font-size: 22rpx;
}

.default-flag.active {
	background: linear-gradient(135deg, #7ead83 0%, #94bf97 100%);
	color: #ffffff;
}

.add-option-btn {
	margin-top: 18rpx;
}

.footer {
	flex-shrink: 0;
	padding: 20rpx 24rpx 28rpx;
	padding-bottom: calc(28rpx + env(safe-area-inset-bottom));
	background: rgba(248, 252, 247, 0.96);
	backdrop-filter: blur(10rpx);
}

.save-btn {
	height: 86rpx;
	line-height: 86rpx;
	border-radius: 999rpx !important;
	background: linear-gradient(135deg, #7ead83 0%, #94bf97 100%) !important;
	color: #ffffff !important;
	border: 0 !important;
	font-size: 30rpx !important;
	box-shadow: 0 14rpx 28rpx rgba(126, 173, 131, 0.2);

	&::after {
		border: 0 !important;
	}
}
</style>
