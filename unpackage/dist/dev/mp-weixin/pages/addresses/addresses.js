"use strict";
const common_vendor = require("../../common/vendor.js");
const store_index = require("../../store/index.js");
const common_cloudData = require("../../common/cloud-data.js");
const common_family = require("../../common/family.js");
const _sfc_main = {
  data() {
    return {
      mode: "view",
      tempSelectedDiningMemberIds: [],
      displayFamilyMembers: [],
      avatarResolveToken: 0
    };
  },
  computed: {
    appStore() {
      return store_index.useAppStore();
    },
    familyMembers() {
      return this.appStore.familyMembers;
    },
    currentMember() {
      return this.appStore.currentMember;
    },
    selectedDiningMemberIds() {
      return this.isSelectMode ? this.tempSelectedDiningMemberIds : this.appStore.selectedDiningMemberIds;
    },
    selectedDiningMembers() {
      return this.familyMembers.filter((member) => this.selectedDiningMemberIds.includes(member.id));
    },
    isSelectMode() {
      return this.mode === "select-dining";
    },
    selectedSummary() {
      if (!this.selectedDiningMembers.length) {
        return "请选择今天要一起吃饭的家庭成员。";
      }
      const names = this.selectedDiningMembers.map((member) => member.name).join("、");
      return `${this.selectedDiningMembers.length}人用餐：${names}`;
    }
  },
  watch: {
    familyMembers: {
      immediate: true,
      deep: true,
      handler() {
        this.syncDisplayFamilyMembers();
      }
    }
  },
  onLoad(options) {
    this.mode = options.mode === "select-dining" ? "select-dining" : "view";
    this.tempSelectedDiningMemberIds = [...this.appStore.selectedDiningMemberIds];
  },
  onShow() {
    this.syncDisplayFamilyMembers();
  },
  onShareAppMessage() {
    return {
      title: "邀请你加入我们家的家庭菜单",
      path: "/pages/home/home"
    };
  },
  methods: {
    async syncDisplayFamilyMembers() {
      const token = Date.now();
      this.avatarResolveToken = token;
      const members = Array.isArray(this.familyMembers) ? this.familyMembers : [];
      const nextMembers = await Promise.all(
        members.map(async (member) => {
          const avatar = await common_cloudData.resolveCloudFileUrl(
            member.avatarFileId || member.avatar || "",
            member.avatar || common_family.DEFAULT_MEMBER_AVATAR
          );
          return {
            ...member,
            avatar
          };
        })
      );
      if (this.avatarResolveToken !== token) {
        return;
      }
      this.displayFamilyMembers = nextMembers;
    },
    isSelected(memberId) {
      return this.selectedDiningMemberIds.includes(memberId);
    },
    handleMemberTap(member) {
      if (!this.isSelectMode) {
        return;
      }
      const exists = this.tempSelectedDiningMemberIds.includes(member.id);
      if (exists) {
        const nextIds = this.tempSelectedDiningMemberIds.filter((id) => id !== member.id);
        this.tempSelectedDiningMemberIds = nextIds.length ? nextIds : [this.currentMember.id];
        return;
      }
      this.tempSelectedDiningMemberIds = [...this.tempSelectedDiningMemberIds, member.id];
    },
    selectAll() {
      this.tempSelectedDiningMemberIds = this.familyMembers.map((item) => item.id);
    },
    finishSelection() {
      this.appStore.SET_DINING_MEMBER_IDS(this.tempSelectedDiningMemberIds);
      common_vendor.index.navigateBack();
    }
  }
};
if (!Array) {
  const _easycom_list_cell2 = common_vendor.resolveComponent("list-cell");
  _easycom_list_cell2();
}
const _easycom_list_cell = () => "../../components/list-cell/list-cell.js";
if (!Math) {
  _easycom_list_cell();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $options.isSelectMode
  }, $options.isSelectMode ? {
    b: common_vendor.t($options.selectedSummary)
  } : {}, {
    c: common_vendor.f($data.displayFamilyMembers, (member, index, i0) => {
      return common_vendor.e({
        a: member.avatar || "/static/images/tabbar/my.png",
        b: common_vendor.t(member.name),
        c: $options.currentMember && $options.currentMember.id === member.id
      }, $options.currentMember && $options.currentMember.id === member.id ? {} : {}, {
        d: $options.isSelectMode && $options.isSelected(member.id)
      }, $options.isSelectMode && $options.isSelected(member.id) ? {} : {}, {
        e: common_vendor.t(member.role || "家庭成员"),
        f: common_vendor.t(member.preferences || "暂未设置口味偏好")
      }, $options.isSelectMode ? {
        g: $options.isSelected(member.id) ? 1 : ""
      } : {}, {
        h: index,
        i: common_vendor.o(($event) => $options.handleMemberTap(member), index),
        j: "3b8a8cc4-0-" + i0
      });
    }),
    d: $options.isSelectMode,
    e: common_vendor.p({
      ["line-left"]: false
    }),
    f: $options.isSelectMode
  }, $options.isSelectMode ? {
    g: common_vendor.o((...args) => $options.selectAll && $options.selectAll(...args), "86"),
    h: common_vendor.o((...args) => $options.finishSelection && $options.finishSelection(...args), "9c")
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-3b8a8cc4"]]);
_sfc_main.__runtimeHooks = 2;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/addresses/addresses.js.map
