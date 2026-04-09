import family from './family.js'
import { getDatabase, callCloudFunction, initCloud } from './cloud.js'

const ORDER_STATUS_TEXT = {
	pending: '\u5f85\u5b89\u6392',
	done: '\u5df2\u5b8c\u6210',
	cancelled: '\u5df2\u53d6\u6d88',
	deleted: '\u5df2\u5220\u9664'
}

function formatDateTime(value) {
	if (!value) {
		return ''
	}

	const date = new Date(value)
	if (Number.isNaN(date.getTime())) {
		return value
	}

	const year = date.getFullYear()
	const month = `${date.getMonth() + 1}`.padStart(2, '0')
	const day = `${date.getDate()}`.padStart(2, '0')
	const hour = `${date.getHours()}`.padStart(2, '0')
	const minute = `${date.getMinutes()}`.padStart(2, '0')

	return `${year}-${month}-${day} ${hour}:${minute}`
}

function isCloudFileId(value) {
	return typeof value === 'string' && value.startsWith('cloud://')
}

async function resolveCloudFileUrl(fileId, fallback = '') {
	if (!fileId || !isCloudFileId(fileId) || !initCloud()) {
		return fileId || fallback
	}

	try {
		const { fileList = [] } = await wx.cloud.getTempFileURL({
			fileList: [fileId]
		})

		return fileList.length && fileList[0].tempFileURL
			? fileList[0].tempFileURL
			: fileId
	} catch (error) {
		return fileId
	}
}

async function resolveMemberAvatar(member = {}) {
	const avatarFileId = member.avatarFileId || ''
	const rawAvatarUrl = member.avatarUrl || member.avatar || family.DEFAULT_MEMBER_AVATAR

	if (avatarFileId) {
		const avatar = await resolveCloudFileUrl(avatarFileId, rawAvatarUrl)
		return {
			...member,
			avatarFileId,
			avatarUrl: avatar,
			avatar
		}
	}

	if (isCloudFileId(rawAvatarUrl)) {
		const avatar = await resolveCloudFileUrl(rawAvatarUrl, family.DEFAULT_MEMBER_AVATAR)
		return {
			...member,
			avatarFileId: rawAvatarUrl,
			avatarUrl: avatar,
			avatar
		}
	}

	return {
		...member,
		avatarFileId,
		avatarUrl: rawAvatarUrl,
		avatar: rawAvatarUrl
	}
}

async function resolveUserAvatar(user = {}) {
	const avatarFileId = user.avatarFileId || ''
	const rawAvatarUrl = user.avatarUrl || ''

	if (avatarFileId) {
		return {
			...user,
			avatarFileId,
			avatarUrl: await resolveCloudFileUrl(avatarFileId, rawAvatarUrl)
		}
	}

	if (isCloudFileId(rawAvatarUrl)) {
		return {
			...user,
			avatarFileId: rawAvatarUrl,
			avatarUrl: await resolveCloudFileUrl(rawAvatarUrl, '')
		}
	}

	return {
		...user,
		avatarFileId,
		avatarUrl: rawAvatarUrl
	}
}

function getProductImages(product) {
	const imageList = Array.isArray(product.imageList) ? product.imageList : []
	if (imageList.length) {
		return imageList.map((item, index) => ({
			id: `${product._id}-image-${index + 1}`,
			url: item.url
		}))
	}

	if (product.coverUrl) {
		return [
			{
				id: `${product._id}-cover`,
				url: product.coverUrl
			}
		]
	}

	return []
}

function normalizeProduct(product) {
	return {
		id: product._id,
		name: product.name,
		no: product.productNo || product._id,
		description: product.description || '',
		recipe_text: product.recipeText || '',
		label: '',
		category_id: product.categoryId,
		is_single: !!product.isSingle,
		support_takeaway: product.supportTakeaway ? 1 : 0,
		sort: product.sort || 0,
		images: getProductImages(product),
		name_image: '',
		show_trademark: false,
		activity_ids: [],
		labels: Array.isArray(product.tags)
			? product.tags.map((tag, index) => ({
				id: `${product._id}-tag-${index + 1}`,
				name: tag.name,
				type: 0,
				label_color: tag.color || '#8BB58F'
			}))
			: [],
		materials: Array.isArray(product.optionGroups)
			? product.optionGroups.map(group => ({
				group_name: group.groupName,
				values: Array.isArray(group.items)
					? group.items.map(item => ({
						id: item.itemId,
						name: item.name,
						price: '0',
						is_selected: !!item.isDefault
					}))
					: []
			}))
			: [],
		is_premade: '0',
		remark: product.recipeText || '',
		is_enable: product.status === 'enabled' ? 1 : 0,
		price: '0',
		is_sold_out_forever: product.status === 'soldOut' ? 1 : 0,
		is_tied_product: 0,
		has_box_fee: 0,
		tax_rate: 0,
		un_include_tax_price: 0
	}
}

function normalizeCategories(categories = [], products = []) {
	return categories.map(category => ({
		id: category._id,
		name: category.name,
		sort: category.sort || 0,
		category_image_url: category.iconUrl || '',
		products: products
			.filter(product => product.categoryId === category._id)
			.sort((a, b) => (a.sort || 0) - (b.sort || 0))
			.map(normalizeProduct),
		categoryAds: []
	}))
}

function normalizeMember(member) {
	return {
		id: member._id || member.id,
		name: member.displayName || member.name || '\u5fae\u4fe1\u7528\u6237',
		role: member.role || '\u5bb6\u5ead\u6210\u5458',
		avatarFileId: member.avatarFileId || '',
		avatar: member.avatarUrl || member.avatar || family.DEFAULT_MEMBER_AVATAR,
		phone: member.phone || '',
		preferences: member.preferences || ''
	}
}

function normalizeOrderItem(orderId, item, index) {
	const selectedOptions = Array.isArray(item.selectedOptions) ? item.selectedOptions : []

	return {
		id: `${orderId}-${index + 1}`,
		product_id: item.productId,
		category_id: item.categoryId,
		quantity: item.quantity || 0,
		price: '0',
		total_fee: '0',
		name: item.productName,
		sname: item.productName,
		image: item.coverUrl || '',
		materials: selectedOptions.map((option, optionIndex) => ({
			material_id: `${orderId}-${index + 1}-${optionIndex + 1}`,
			name: option.itemName || option.groupName || ''
		}))
	}
}

function normalizeOrder(order) {
	const diningMembers = Array.isArray(order.diningMembersSnapshot) ? order.diningMembersSnapshot : []
	const firstDiningMember = diningMembers[0]

	return {
		id: order._id,
		no: order.orderNo,
		status: order.status,
		statusText: ORDER_STATUS_TEXT[order.status] || ORDER_STATUS_TEXT.pending,
		created_at: formatDateTime(order.createdAt),
		createdTimestamp: order.createdAt ? new Date(order.createdAt).getTime() : 0,
		paid_at: formatDateTime(order.updatedAt || order.createdAt),
		remarks: order.remark || '',
		total_fee: '0',
		payment: '0',
		pickup_type: order.diningMode === 'takeout' ? '\u6253\u5305\u5e26\u8d70' : '\u5728\u5bb6\u5403',
		pickup_no: String(order.orderNo || '').slice(-4),
		member: firstDiningMember
			? {
				name: firstDiningMember.displayName,
				preferences: firstDiningMember.preferences || ''
			}
			: null,
		dining_members: diningMembers.map(member => ({
			id: member.memberId,
			name: member.displayName,
			preferences: member.preferences || '',
			avatar: member.avatarUrl || ''
		})),
		dining_count: order.diningCount || diningMembers.length,
		dining_summary: order.diningSummary || diningMembers.map(member => member.displayName).join('\u3001'),
		shop: {
			name: '\u5bb6\u5ead\u83dc\u5355',
			address: order.diningMode === 'takeout' ? '\u53a8\u623f\u6253\u5305\u533a' : '\u9910\u684c'
		},
		items: Array.isArray(order.items)
			? order.items.map((item, index) => normalizeOrderItem(order._id, item, index))
			: [],
		isCloudRecord: true
	}
}

async function normalizeBootstrapContext(result) {
	if (!result || !result.family || !Array.isArray(result.familyMembers) || !result.familyMembers.length) {
		return null
	}

	const resolvedUser = await resolveUserAvatar(result.user || {})
	const resolvedFamilyMembers = await Promise.all(
		result.familyMembers.map(member => resolveMemberAvatar(normalizeMember(member)))
	)
	const currentMember = resolvedFamilyMembers.find(member => member.id === result.currentMemberId) || resolvedFamilyMembers[0]

	return {
		user: resolvedUser,
		family: result.family,
		familyMembers: resolvedFamilyMembers,
		currentMemberId: currentMember ? currentMember.id : '',
		selectedDiningMemberIds: Array.isArray(result.selectedDiningMemberIds) && result.selectedDiningMemberIds.length
			? result.selectedDiningMemberIds
			: currentMember
				? [currentMember.id]
				: []
	}
}

async function loadCategoriesFromCloud() {
	const db = getDatabase()
	if (!db) {
		throw new Error('Cloud database unavailable')
	}

	const [categoryResult, productResult] = await Promise.all([
		db.collection('menuCategories').where({ status: 'enabled' }).orderBy('sort', 'asc').get(),
		db.collection('menuProducts').where({ status: 'enabled' }).orderBy('sort', 'asc').get()
	])

	return normalizeCategories(categoryResult.data || [], productResult.data || [])
}

async function listOrders() {
	const db = getDatabase()
	if (!db) {
		return []
	}

	try {
		const _ = db.command
		const { data = [] } = await db.collection('orders')
			.where({
				status: _.neq('deleted')
			})
			.orderBy('createdAt', 'desc')
			.get()
		return data.map(normalizeOrder)
	} catch (error) {
		return []
	}
}

async function getOrderDetail(orderId) {
	const db = getDatabase()
	if (!db) {
		return {}
	}

	try {
		const { data = [] } = await db.collection('orders').where({
			_id: orderId,
			status: db.command.neq('deleted')
		}).limit(1).get()
		if (!data.length) {
			return {}
		}
		return normalizeOrder(data[0])
	} catch (error) {
		return {}
	}
}

function normalizeOrderPayload(payload = {}) {
	const cart = Array.isArray(payload.cart) ? payload.cart : []
	const items = cart
		.map(item => ({
			productId: `${item.id || ''}`.trim(),
			categoryId: `${item.cate_id || ''}`.trim(),
			productName: `${item.name || ''}`.trim(),
			coverUrl: `${item.image || ''}`.trim(),
			quantity: Math.max(1, Number(item.number || 0) || 0),
			selectedOptions: `${item.materials_text || ''}`
				.split(/,\s*/)
				.map(name => name.trim())
				.filter(Boolean)
				.map(name => ({
					groupName: '\u505a\u6cd5',
					itemName: name
				}))
		}))
		.filter(item => item.productId && item.productName)

	return {
		diningMemberIds: Array.isArray(payload.diningMembers)
			? payload.diningMembers.map(member => member.id).filter(Boolean)
			: [],
		diningMode: payload.diningMode === 'takeout' ? 'takeout' : 'takein',
		remark: typeof payload.remark === 'string' ? payload.remark.trim() : '',
		items
	}
}

async function createOrder(payload = {}) {
	const result = await callCloudFunction('createOrder', normalizeOrderPayload(payload))
	return getOrderDetail(result.orderId)
}

async function updateOrder(payload = {}) {
	const orderId = typeof payload.orderId === 'string' ? payload.orderId.trim() : ''
	const action = typeof payload.action === 'string' ? payload.action.trim() : ''

	if (!orderId) {
		throw new Error('Missing orderId')
	}

	const result = await callCloudFunction('updateOrder', {
		orderId,
		action
	})

	if (result.status === 'deleted') {
		return {
			id: orderId,
			status: 'deleted',
			statusText: ORDER_STATUS_TEXT.deleted
		}
	}

	return getOrderDetail(orderId)
}

async function bootstrapUserContext() {
	try {
		const result = await callCloudFunction('bootstrapUserContext')
		return await normalizeBootstrapContext(result)
	} catch (error) {
		return null
	}
}

async function updateMyProfile(payload = {}) {
	const result = await callCloudFunction('updateMyProfile', payload)
	return normalizeBootstrapContext(result)
}

export {
	loadCategoriesFromCloud,
	listOrders,
	getOrderDetail,
	createOrder,
	updateOrder,
	bootstrapUserContext,
	updateMyProfile,
	resolveCloudFileUrl
}
