const cloud = require('wx-server-sdk')

cloud.init({
	env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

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

function normalizeDiningMode(value) {
	return value === 'takeout' ? 'takeout' : 'takein'
}

function createOrderNo() {
	const now = new Date()
	const datePart = [
		now.getFullYear(),
		`${now.getMonth() + 1}`.padStart(2, '0'),
		`${now.getDate()}`.padStart(2, '0')
	].join('')
	const timePart = [
		`${now.getHours()}`.padStart(2, '0'),
		`${now.getMinutes()}`.padStart(2, '0'),
		`${now.getSeconds()}`.padStart(2, '0')
	].join('')
	const randomPart = `${Math.floor(Math.random() * 1000)}`.padStart(3, '0')

	return `FM${datePart}${timePart}${randomPart}`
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

async function listActiveFamilyMembers(familyId) {
	const { data = [] } = await db.collection('familyMembers').where({
		familyId,
		status: 'active'
	}).get()

	return data
}

function normalizeSelectedOptions(selectedOptions = []) {
	if (!Array.isArray(selectedOptions)) {
		return []
	}

	return selectedOptions
		.map(option => ({
			groupName: trimText(option.groupName, ''),
			itemName: trimText(option.itemName, '')
		}))
		.filter(option => option.groupName || option.itemName)
}

function normalizeItems(items = []) {
	if (!Array.isArray(items)) {
		return []
	}

	return items
		.map(item => ({
			productId: trimText(item.productId, ''),
			categoryId: trimText(item.categoryId, ''),
			productName: trimText(item.productName, ''),
			coverUrl: trimText(item.coverUrl, ''),
			quantity: Math.max(1, Number(item.quantity || 0) || 0),
			selectedOptions: normalizeSelectedOptions(item.selectedOptions)
		}))
		.filter(item => item.productId && item.productName)
}

exports.main = async (event = {}) => {
	const wxContext = cloud.getWXContext()
	const openid = wxContext.OPENID

	if (!openid) {
		throw new Error('Missing openid')
	}

	const user = await getActiveUserByOpenid(openid)
	if (!user) {
		throw new Error('User not found for current openid')
	}

	const currentMember = await getActiveFamilyMemberByUserId(user._id)
	if (!currentMember) {
		throw new Error('Family member not found for current user')
	}

	const familyMembers = await listActiveFamilyMembers(currentMember.familyId)
	const familyMemberMap = familyMembers.reduce((result, member) => {
		result[member._id] = member
		return result
	}, {})

	const requestedDiningMemberIds = Array.isArray(event.diningMemberIds)
		? event.diningMemberIds.map(id => `${id}`)
		: []
	const diningMemberIds = requestedDiningMemberIds.length
		? requestedDiningMemberIds.filter(id => !!familyMemberMap[id])
		: [currentMember._id]

	if (!diningMemberIds.length) {
		throw new Error('Missing dining members')
	}

	const items = normalizeItems(event.items)
	if (!items.length) {
		throw new Error('Missing order items')
	}

	const diningMembersSnapshot = diningMemberIds.map(memberId => {
		const member = familyMemberMap[memberId]
		return {
			memberId: member._id,
			displayName: member.displayName || '微信用户',
			role: member.role || '家庭成员',
			avatarUrl: member.avatarUrl || '/static/images/tabbar/my.png',
			preferences: member.preferences || ''
		}
	})

	const now = createTimestamp()
	const orderData = {
		orderNo: createOrderNo(),
		familyId: currentMember.familyId,
		creatorUserId: user._id,
		creatorMemberId: currentMember._id,
		diningMemberIds,
		diningMembersSnapshot,
		diningCount: diningMembersSnapshot.length,
		diningSummary: diningMembersSnapshot.map(member => member.displayName).join('、'),
		diningMode: normalizeDiningMode(event.diningMode),
		remark: trimText(event.remark, ''),
		items,
		itemCount: items.reduce((sum, item) => sum + Number(item.quantity || 0), 0),
		status: 'pending',
		source: 'miniProgram',
		createdAt: now,
		updatedAt: now
	}

	const result = await db.collection('orders').add({
		data: orderData
	})

	return {
		orderId: result._id,
		orderNo: orderData.orderNo,
		status: orderData.status
	}
}
