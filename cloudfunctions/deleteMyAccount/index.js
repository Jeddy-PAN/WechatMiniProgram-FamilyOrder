const cloud = require('wx-server-sdk')

cloud.init({
	env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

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

async function getActiveFamilyById(familyId) {
	const { data = [] } = await db.collection('families').where({
		_id: familyId,
		status: 'active'
	}).limit(1).get()

	return data[0] || null
}

async function listActiveFamilyMembers(familyId) {
	const { data = [] } = await db.collection('familyMembers').where({
		familyId,
		status: 'active'
	}).orderBy('joinedAt', 'asc').get()

	return data
}

exports.main = async () => {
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

	const family = await getActiveFamilyById(currentMember.familyId)
	if (!family) {
		throw new Error('Family not found')
	}

	const familyMembers = await listActiveFamilyMembers(family._id)
	const remainingMembers = familyMembers.filter(member => member._id !== currentMember._id)
	const hasCurrentOwner = remainingMembers.some(member => member.userId === family.ownerUserId)
	const nextOwnerUserId = hasCurrentOwner ? family.ownerUserId : (remainingMembers[0] ? remainingMembers[0].userId : '')
	const now = createTimestamp()

	await Promise.all([
		db.collection('familyMembers').doc(currentMember._id).remove(),
		db.collection('users').doc(user._id).update({
			data: {
				status: 'inactive',
				updatedAt: now
			}
		}),
		db.collection('families').doc(family._id).update({
			data: {
				ownerUserId: nextOwnerUserId,
				memberCount: remainingMembers.length,
				updatedAt: now
			}
		})
	])

	return {
		success: true,
		familyId: family._id,
		memberCount: remainingMembers.length,
		ownerUserId: nextOwnerUserId
	}
}
