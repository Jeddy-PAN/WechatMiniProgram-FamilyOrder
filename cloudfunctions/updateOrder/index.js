const cloud = require('wx-server-sdk')

cloud.init({
	env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

const ALLOWED_ACTIONS = ['done', 'cancelled', 'deleted']

function createTimestamp() {
	return new Date().toISOString()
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

async function getOrderById(orderId) {
	const { data = [] } = await db.collection('orders').where({
		_id: orderId
	}).limit(1).get()

	return data[0] || null
}

exports.main = async (event = {}) => {
	const wxContext = cloud.getWXContext()
	const openid = wxContext.OPENID
	const orderId = typeof event.orderId === 'string' ? event.orderId.trim() : ''
	const action = typeof event.action === 'string' ? event.action.trim() : ''

	if (!openid) {
		throw new Error('Missing openid')
	}

	if (!orderId) {
		throw new Error('Missing orderId')
	}

	if (!ALLOWED_ACTIONS.includes(action)) {
		throw new Error('Unsupported order action')
	}

	const user = await getActiveUserByOpenid(openid)
	if (!user) {
		throw new Error('User not found for current openid')
	}

	const currentMember = await getActiveFamilyMemberByUserId(user._id)
	if (!currentMember) {
		throw new Error('Family member not found for current user')
	}

	const order = await getOrderById(orderId)
	if (!order) {
		throw new Error('Order not found')
	}

	if (order.familyId !== currentMember.familyId) {
		throw new Error('Order does not belong to current family')
	}

	if (order.status === 'deleted') {
		throw new Error('Order already deleted')
	}

	if (order.status === 'cancelled' && action !== 'deleted') {
		throw new Error('Cancelled order cannot be updated')
	}

	if (order.status === 'done') {
		if (action === 'done') {
			return {
				orderId,
				status: order.status
			}
		}

		throw new Error('Completed order cannot be updated')
	}

	if (action === 'deleted') {
		await db.collection('orders').doc(orderId).remove()

		return {
			orderId,
			status: 'deleted',
			removed: true
		}
	}

	const nextStatus = action
	const now = createTimestamp()

	await db.collection('orders').doc(orderId).update({
		data: {
			status: nextStatus,
			updatedAt: now
		}
	})

	return {
		orderId,
		status: nextStatus,
		updatedAt: now
	}
}
