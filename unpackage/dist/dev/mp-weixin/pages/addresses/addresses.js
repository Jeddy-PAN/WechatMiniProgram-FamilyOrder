"use strict";
const common_vendor = require("../../common/vendor.js");
const store_index = require("../../store/index.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  computed: {
    appStore() {
      return store_index.useAppStore();
    },
    familyMembers() {
      return this.appStore.familyMembers;
    },
    currentMember() {
      return this.appStore.currentMember;
    }
  },
  methods: {
    edit(member) {
      this.appStore.SET_CURRENT_MEMBER(member);
      common_vendor.index.navigateTo({
        url: "/pages/my/info"
      });
    },
    editCurrent() {
      common_vendor.index.navigateTo({
        url: "/pages/my/info"
      });
    },
    choose(member) {
      this.appStore.SET_CURRENT_MEMBER(member);
      const pages = getCurrentPages();
      if (pages.length > 1) {
        common_vendor.index.navigateBack();
        return;
      }
      common_vendor.index.switchTab({
        url: "/pages/index/index"
      });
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
  return {
    a: common_vendor.f($options.familyMembers, (member, index, i0) => {
      return common_vendor.e({
        a: common_vendor.t(member.name),
        b: $options.currentMember && $options.currentMember.id === member.id
      }, $options.currentMember && $options.currentMember.id === member.id ? {} : {}, {
        c: common_vendor.t(member.role),
        d: common_vendor.t(member.preferences),
        e: common_vendor.o(($event) => $options.edit(member), index),
        f: index,
        g: common_vendor.o(($event) => $options.choose(member), index),
        h: "3b8a8cc4-0-" + i0
      });
    }),
    b: common_assets._imports_0$7,
    c: common_vendor.p({
      ["line-left"]: false
    }),
    d: common_vendor.o((...args) => $options.editCurrent && $options.editCurrent(...args), "95")
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-3b8a8cc4"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/addresses/addresses.js.map
