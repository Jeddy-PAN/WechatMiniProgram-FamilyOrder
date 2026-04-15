const cloud = require('wx-server-sdk')

cloud.init({
	env: cloud.DYNAMIC_CURRENT_ENV
})

const db = cloud.database()
const _ = db.command

const DEFAULT_AVATAR_URL = '/static/images/tabbar/my.png'
const DEFAULT_NICKNAME = '\u5fae\u4fe1\u7528\u6237'
const DEFAULT_ROLE = '\u5bb6\u5ead\u6210\u5458'

function createEmptyContext(user = null) {
	return {
		user,
		family: null,
		familyMembers: [],
		currentMemberId: '',
		selectedDiningMemberIds: []
	}
}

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

async function getActiveUserByOpenid(openid) {
	const { data = [] } = await db.collection('users').where({
		openid,
		status: 'active'
	}).limit(1).get()

	return data[0] || null
}

async function createUser(openid) {
	const now = createTimestamp()
	const userData = {
		openid,
		unionId: '',
		nickName: DEFAULT_NICKNAME,
		avatarFileId: '',
		avatarUrl: DEFAULT_AVATAR_URL,
		phone: '',
		status: 'active',
		lastLoginAt: now,
		createdAt: now,
		updatedAt: now
	}

	const result = await db.collection('users').add({
		data: userData
	})

	return {
		_id: result._id,
		...userData
	}
}

async function getActiveFamilyMemberByUserId(userId) {
	const { data = [] } = await db.collection('familyMembers').where({
		userId,
		status: 'active'
	}).limit(1).get()

	return data[0] || null
}

async function getPrimaryFamily() {
	const { data = [] } = await db.collection('families').where({
		status: 'active'
	}).orderBy('createdAt', 'asc').limit(1).get()

	return data[0] || null
}

async function createFamilyMember(familyId, user) {
	const now = createTimestamp()
	const memberData = {
		familyId,
		userId: user._id,
		displayName: user.nickName || DEFAULT_NICKNAME,
		role: DEFAULT_ROLE,
		avatarFileId: '',
		avatarUrl: user.avatarUrl || DEFAULT_AVATAR_URL,
		phone: user.phone || '',
		preferences: '',
		isSelf: true,
		status: 'active',
		joinedAt: now,
		createdAt: now,
		updatedAt: now
	}

	const result = await db.collection('familyMembers').add({
		data: memberData
	})

	return {
		_id: result._id,
		...memberData
	}
}

async function ensureFamilyOwnershipAndCount(family, userId, shouldIncrementMemberCount) {
	const now = createTimestamp()
	const nextData = {
		updatedAt: now
	}

	if (!family.ownerUserId) {
		nextData.ownerUserId = userId
	}

	if (shouldIncrementMemberCount) {
		nextData.memberCount = _.inc(1)
	}

	await db.collection('families').doc(family._id).update({
		data: nextData
	})

	return {
		...family,
		ownerUserId: family.ownerUserId || userId,
		memberCount: shouldIncrementMemberCount
			? Number(family.memberCount || 0) + 1
			: Number(family.memberCount || 0),
		updatedAt: now
	}
}

async function listFamilyMembers(familyId) {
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
		return createEmptyContext()
	}

	let user = await getActiveUserByOpenid(openid)
	if (!user) {
		user = await createUser(openid)
	}

	const family = await getPrimaryFamily()
	if (!family) {
		return createEmptyContext({
			id: user._id,
			nickName: user.nickName,
			avatarUrl: user.avatarUrl,
			phone: user.phone,
			openid: user.openid
		})
	}

	let currentMember = await getActiveFamilyMemberByUserId(user._id)
	let nextFamily = family

	if (!currentMember) {
		currentMember = await createFamilyMember(family._id, user)
		nextFamily = await ensureFamilyOwnershipAndCount(family, user._id, true)
	} else if (!family.ownerUserId) {
		nextFamily = await ensureFamilyOwnershipAndCount(family, user._id, false)
	}

	const familyMembers = await listFamilyMembers(nextFamily._id)

	return {
		user: {
			id: user._id,
			nickName: user.nickName,
			avatarFileId: user.avatarFileId || '',
			avatarUrl: user.avatarUrl,
			phone: user.phone,
			openid: user.openid
		},
		family: {
			id: nextFamily._id,
			familyName: nextFamily.familyName
		},
		familyMembers: familyMembers.map(normalizeMember),
		currentMemberId: currentMember._id,
		selectedDiningMemberIds: familyMembers.length
			? familyMembers.map(member => member._id)
			: [currentMember._id]
	}
}
