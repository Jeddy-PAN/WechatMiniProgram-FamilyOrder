const cloud = require('wx-server-sdk')

cloud.init({
	env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

const ALLOWED_ACTIONS = ['save', 'updateStatus', 'delete']

function createTimestamp() {
	return new Date().toISOString()
}

function trimText(value, fallback = '') {
	if (typeof value !== 'string') {
		return fallback
	}

	const next = value.trim()
	return next || fallback
}

function normalizeTags(tags = []) {
	if (!Array.isArray(tags)) {
		return []
	}

	return tags
		.map(tag => ({
			name: trimText(tag && tag.name, ''),
			color: trimText(tag && tag.color, '#8BB58F')
		}))
		.filter(tag => tag.name)
}

function normalizeOptionGroups(optionGroups = []) {
	if (!Array.isArray(optionGroups)) {
		return []
	}

	return optionGroups
		.map((group, groupIndex) => {
			const items = Array.isArray(group.items) ? group.items : []
			const multiple = !!group.multiple
			const normalizedItems = items
				.map((item, itemIndex) => ({
					itemId: trimText(item.itemId, '') || `item_${Date.now()}_${groupIndex + 1}_${itemIndex + 1}`,
					name: trimText(item.name, ''),
					isDefault: !!item.isDefault,
					sort: Number(item.sort) || itemIndex + 1
				}))
				.filter(item => item.name)
			const maxSelect = multiple
				? Math.max(1, Number(group.maxSelect) || normalizedItems.length || 1)
				: 1

			let defaultCount = 0
			const safeItems = normalizedItems.map(item => {
				if (!item.isDefault) {
					return item
				}

				defaultCount += 1
				if ((!multiple && defaultCount > 1) || (multiple && defaultCount > maxSelect)) {
					return {
						...item,
						isDefault: false
					}
				}

				return item
			})

			return {
				groupId: trimText(group.groupId, '') || `group_${Date.now()}_${groupIndex + 1}`,
				groupName: trimText(group.groupName, '') || `规格${groupIndex + 1}`,
				multiple,
				maxSelect,
				required: true,
				sort: Number(group.sort) || groupIndex + 1,
				items: safeItems
			}
		})
		.filter(group => group.groupName && group.items.length)
}

function buildProductPayload(payload = {}) {
	return {
		categoryId: trimText(payload.categoryId, ''),
		name: trimText(payload.name, ''),
		description: trimText(payload.description, ''),
		recipeText: trimText(payload.recipeText, ''),
		coverFileId: trimText(payload.coverFileId, ''),
		coverUrl: trimText(payload.coverUrl, '/static/images/home/home_pic_meal1.jpg'),
		tags: normalizeTags(payload.tags),
		optionGroups: normalizeOptionGroups(payload.optionGroups),
		sort: Number(payload.sort) || 0,
		status: payload.status === 'disabled' ? 'disabled' : 'enabled'
	}
}

async function getActiveUserByOpenid(openid) {
	const { data = [] } = await db.collection('users').where({
		openid,
		status: 'active'
	}).limit(1).get()

	return data[0] || null
}

async function getActiveFamilyMemberByUserId(userId) {
	const { data = [] } = await db.collection('familyMembers').where({
		userId,
		status: 'active'
	}).limit(1).get()

	return data[0] || null
}

async function getMenuProductById(productId) {
	const { data = [] } = await db.collection('menuProducts').where({
		_id: productId
	}).limit(1).get()

	return data[0] || null
}

exports.main = async (event = {}) => {
	const wxContext = cloud.getWXContext()
	const openid = wxContext.OPENID
	const action = trimText(event.action, '')

	if (!openid) {
		throw new Error('Missing openid')
	}

	if (!ALLOWED_ACTIONS.includes(action)) {
		throw new Error('Unsupported menu action')
	}

	const user = await getActiveUserByOpenid(openid)
	if (!user) {
		throw new Error('User not found for current openid')
	}

	const currentMember = await getActiveFamilyMemberByUserId(user._id)
	if (!currentMember) {
		throw new Error('Family member not found for current user')
	}

	if (action === 'save') {
		const payload = buildProductPayload(event.payload || {})
		if (!payload.name) {
			throw new Error('Missing product name')
		}
		if (!payload.categoryId) {
			throw new Error('Missing categoryId')
		}

		const productId = trimText(event.productId, '')
		const now = createTimestamp()

		if (productId) {
			const currentProduct = await getMenuProductById(productId)
			if (!currentProduct) {
				throw new Error('Product not found')
			}

			await db.collection('menuProducts').where({
				_id: productId
			}).update({
				data: {
					...payload,
					updatedAt: now
				}
			})

			return {
				productId,
				action,
				updatedAt: now
			}
		}

		const result = await db.collection('menuProducts').add({
			data: {
				...payload,
				createdAt: now,
				updatedAt: now
			}
		})

		return {
			productId: result._id,
			action,
			createdAt: now
		}
	}

	const productId = trimText(event.productId, '')
	if (!productId) {
		throw new Error('Missing productId')
	}

	const currentProduct = await getMenuProductById(productId)
	if (!currentProduct) {
		throw new Error('Product not found')
	}

	if (action === 'updateStatus') {
		const nextStatus = event.status === 'disabled' ? 'disabled' : 'enabled'
		const now = createTimestamp()

		await db.collection('menuProducts').where({
			_id: productId
		}).update({
			data: {
				status: nextStatus,
				updatedAt: now
			}
		})

		return {
			productId,
			action,
			status: nextStatus,
			updatedAt: now
		}
	}

	await db.collection('menuProducts').where({
		_id: productId
	}).remove()

	return {
		productId,
		action,
		removed: true
	}
}
