"use strict";
const common_vendor = require("../common/vendor.js");
const common_family = require("../common/family.js");
const syncProfile = (state) => {
  common_family.family.saveProfile({
    familyName: state.familyName,
    diningMode: state.orderType,
    remark: state.remark,
    currentMemberId: state.currentMember ? state.currentMember.id : state.familyMembers[0].id,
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
    SET_CURRENT_MEMBER(member) {
      this.currentMember = member;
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
    SET_FAMILY_NAME(familyName) {
      this.familyName = familyName;
      syncProfile(this);
    },
    SET_USERINFO(userInfo) {
      this.userInfo = userInfo;
    },
    SET_ISLOGIN(isLogin) {
      this.isLogin = isLogin;
    }
  }
});
const pinia = common_vendor.createPinia();
exports.pinia = pinia;
exports.useAppStore = useAppStore;
//# sourceMappingURL=../../.sourcemap/mp-weixin/store/index.js.map
