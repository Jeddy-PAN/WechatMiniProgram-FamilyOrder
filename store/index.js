import { createPinia, defineStore } from 'pinia'
import family from '../common/family.js'

const syncProfile = state => {
	family.saveProfile({
		familyName: state.familyName,
		diningMode: state.orderType,
		remark: state.remark,
		currentMemberId: state.currentMember ? state.currentMember.id : state.familyMembers[0].id,
		members: state.familyMembers
	})
}

const createState = () => {
	const profile = family.getProfile()

	return {
		userInfo: {},
		isLogin: false,
		familyName: profile.familyName,
		familyMembers: profile.members,
		currentMember: family.getCurrentMember(profile),
		orderType: profile.diningMode,
		addresses: [],
		address: {},
		remark: profile.remark
	}
}

export const useAppStore = defineStore('app', {
	state: createState,
	actions: {
		SET_ORDER_TYPE(orderType) {
			this.orderType = orderType
			syncProfile(this)
		},
		SET_ADDRESS(address) {
			this.address = address
		},
		SET_REMARK(remark) {
			this.remark = remark
			syncProfile(this)
		},
		SET_CURRENT_MEMBER(member) {
			this.currentMember = member
			syncProfile(this)
		},
		SET_FAMILY_MEMBER(member) {
			const index = this.familyMembers.findIndex(item => item.id === member.id)
			if (index > -1) {
				this.familyMembers.splice(index, 1, member)
			} else {
				this.familyMembers.push(member)
			}

			if (this.currentMember && this.currentMember.id === member.id) {
				this.currentMember = member
			}

			syncProfile(this)
		},
		SET_FAMILY_NAME(familyName) {
			this.familyName = familyName
			syncProfile(this)
		},
		SET_USERINFO(userInfo) {
			this.userInfo = userInfo
		},
		SET_ISLOGIN(isLogin) {
			this.isLogin = isLogin
		}
	}
})

const pinia = createPinia()

export default pinia
