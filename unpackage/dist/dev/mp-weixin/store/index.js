"use strict";
const common_vendor = require("../common/vendor.js");
const common_family = require("../common/family.js");
const syncProfile = (state) => {
  common_family.family.saveProfile({
    familyName: state.familyName,
    diningMode: state.orderType,
    remark: state.remark,
    currentMemberId: state.currentMember ? state.currentMember.id : state.familyMembers[0].id,
    diningMemberIds: state.selectedDiningMemberIds,
    members: state.familyMembers
  });
};
const createState = () => {
  const profile = common_family.family.getProfile();
  return {
    userInfo: {},
    isLogin: false,
    familyName: profile.familyName,
    familyMembers: profile.members,
    currentMember: common_family.family.getCurrentMember(profile),
    selectedDiningMemberIds: profile.diningMemberIds,
    orderType: profile.diningMode,
    addresses: [],
    address: {},
    remark: profile.remark
  };
};
const useAppStore = common_vendor.defineStore("app", {
  state: createState,
  actions: {
    SET_ORDER_TYPE(orderType) {
      this.orderType = orderType;
      syncProfile(this);
    },
    SET_ADDRESS(address) {
      this.address = address;
    },
    SET_REMARK(remark) {
      this.remark = remark;
      syncProfile(this);
    },
    SET_FAMILY_MEMBER(member) {
      const index = this.familyMembers.findIndex((item) => item.id === member.id);
      if (index > -1) {
        this.familyMembers.splice(index, 1, member);
      } else {
        this.familyMembers.push(member);
      }
      if (this.currentMember && this.currentMember.id === member.id) {
        this.currentMember = member;
      }
      syncProfile(this);
    },
    SET_DINING_MEMBER_IDS(memberIds) {
      const validIds = this.familyMembers.map((item) => item.id);
      const nextIds = memberIds.filter((id) => validIds.includes(id));
      this.selectedDiningMemberIds = nextIds.length ? nextIds : [this.currentMember.id];
      syncProfile(this);
    },
    TOGGLE_DINING_MEMBER(memberId) {
      const exists = this.selectedDiningMemberIds.includes(memberId);
      if (exists) {
        const nextIds = this.selectedDiningMemberIds.filter((id) => id !== memberId);
        this.selectedDiningMemberIds = nextIds.length ? nextIds : [this.currentMember.id];
      } else {
        this.selectedDiningMemberIds = [...this.selectedDiningMemberIds, memberId];
      }
      syncProfile(this);
    },
    SELECT_ALL_DINING_MEMBERS() {
      this.selectedDiningMemberIds = this.familyMembers.map((item) => item.id);
      syncProfile(this);
    },
    CLEAR_DINING_MEMBERS() {
      this.selectedDiningMemberIds = [this.currentMember.id];
      syncProfile(this);
    },
    SET_FAMILY_NAME(familyName) {
      this.familyName = familyName;
      syncProfile(this);
    },
    SET_USERINFO(userInfo) {
      this.userInfo = userInfo;
    },
    SET_ISLOGIN(isLogin) {
      this.isLogin = isLogin;
    },
    APPLY_BOOTSTRAP_CONTEXT(context) {
      if (!context)
        return;
      if (context.user) {
        this.userInfo = context.user;
        this.isLogin = true;
      }
      if (context.family && context.family.familyName) {
        this.familyName = context.family.familyName;
      }
      if (Array.isArray(context.familyMembers) && context.familyMembers.length) {
        this.familyMembers = context.familyMembers;
      }
      const currentMember = this.familyMembers.find((item) => item.id === context.currentMemberId) || this.familyMembers[0];
      if (currentMember) {
        this.currentMember = currentMember;
      }
      if (Array.isArray(context.selectedDiningMemberIds) && context.selectedDiningMemberIds.length) {
        this.selectedDiningMemberIds = context.selectedDiningMemberIds;
      } else if (this.currentMember) {
        this.selectedDiningMemberIds = [this.currentMember.id];
      }
      syncProfile(this);
    },
    RESET_LOCAL_CONTEXT() {
      const profile = common_family.family.saveProfile(common_family.family.DEFAULT_PROFILE);
      common_vendor.index.removeStorageSync(common_family.family.ORDERS_KEY);
      this.userInfo = {};
      this.isLogin = false;
      this.familyName = profile.familyName;
      this.familyMembers = profile.members;
      this.currentMember = common_family.family.getCurrentMember(profile);
      this.selectedDiningMemberIds = profile.diningMemberIds;
      this.orderType = profile.diningMode;
      this.addresses = [];
      this.address = {};
      this.remark = profile.remark;
    }
  }
});
const pinia = common_vendor.createPinia();
exports.pinia = pinia;
exports.useAppStore = useAppStore;
//# sourceMappingURL=../../.sourcemap/mp-weixin/store/index.js.map
