const cloud = require('wx-server-sdk')

cloud.init({
	env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()

const DEFAULT_AVATAR_URL = '/static/images/tabbar/my.png'
const DEFAULT_NICKNAME = '\u5fae\u4fe1\u7528\u6237'
const DEFAULT_ROLE = '\u5bb6\u5ead\u6210\u5458'
const DEFAULT_FAMILY_NAME = '\u6211\u4eec\u5bb6'

function createTimestamp() {
	return new Date().toISOString()
}

function normalizeMember(member) {
	return {
		_id: member._id,
		displayName: member.displayName,
		role: member.role,
		avatarFileId: member.avatarFileId || '',
		avatarUrl: member.avatarUrl,
		phone: member.phone,
		preferences: member.preferences
	}
}

function trimText(value, fallback = '') {
	if (typeof value !== 'string') {
		return fallback
	}

	const next = value.trim()
	return next || fallback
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

async function listFamilyMembers(familyId) {
	const { data = [] } = await db.collection('familyMembers').where({
		familyId,
		status: 'active'
	}).orderBy('joinedAt', 'asc').get()

	return data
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

	const family = await getActiveFamilyById(currentMember.familyId)
	if (!family) {
		throw new Error('Family not found')
	}

	const now = createTimestamp()
	const familyName = trimText(event.familyName, DEFAULT_FAMILY_NAME)
	const displayName = trimText(event.displayName, DEFAULT_NICKNAME)
	const role = trimText(event.role, DEFAULT_ROLE)
	const phone = trimText(event.phone, '')
	const preferences = trimText(event.preferences, '')
	const avatarFileId = trimText(event.avatarFileId, '')
	const avatarUrl = trimText(event.avatarUrl, DEFAULT_AVATAR_URL)

	await Promise.all([
		db.collection('users').doc(user._id).update({
			data: {
				nickName: displayName,
				avatarFileId,
				avatarUrl,
				phone,
				updatedAt: now
			}
		}),
		db.collection('familyMembers').doc(currentMember._id).update({
			data: {
				displayName,
				role,
				avatarFileId,
				avatarUrl,
				phone,
				preferences,
				updatedAt: now
			}
		}),
		db.collection('families').doc(family._id).update({
			data: {
				familyName,
				updatedAt: now
			}
		})
	])

	const [nextUser, nextMember, nextFamilyMembers] = await Promise.all([
		getActiveUserByOpenid(openid),
		getActiveFamilyMemberByUserId(user._id),
		listFamilyMembers(family._id)
	])

	return {
		user: {
			id: nextUser._id,
			nickName: nextUser.nickName,
			avatarFileId: nextUser.avatarFileId || '',
			avatarUrl: nextUser.avatarUrl,
			phone: nextUser.phone,
			openid: nextUser.openid
		},
		family: {
			id: family._id,
			familyName
		},
		familyMembers: nextFamilyMembers.map(normalizeMember),
		currentMemberId: nextMember._id,
		selectedDiningMemberIds: [nextMember._id]
	}
}
