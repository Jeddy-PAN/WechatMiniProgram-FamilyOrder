"use strict";
const common_vendor = require("../../common/vendor.js");
const store_index = require("../../store/index.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      form: {
        familyName: "",
        name: "",
        role: "",
        phone: "",
        preferences: ""
      }
    };
  },
  computed: {
    appStore() {
      return store_index.useAppStore();
    },
    familyName() {
      return this.appStore.familyName;
    },
    currentMember() {
      return this.appStore.currentMember;
    }
  },
  onShow() {
    this.form = {
      familyName: this.familyName,
      name: this.currentMember ? this.currentMember.name : "",
      role: this.currentMember ? this.currentMember.role : "",
      phone: this.currentMember ? this.currentMember.phone : "",
      preferences: this.currentMember ? this.currentMember.preferences : ""
    };
  },
  methods: {
    save() {
      if (!this.currentMember)
        return;
      this.appStore.SET_FAMILY_NAME(this.form.familyName || "Family");
      this.appStore.SET_FAMILY_MEMBER({
        ...this.currentMember,
        name: this.form.name || this.currentMember.name,
        role: this.form.role || this.currentMember.role,
        phone: this.form.phone,
        preferences: this.form.preferences || this.currentMember.preferences
      });
      common_vendor.index.showToast({
        title: "Saved",
        icon: "success"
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
    a: common_assets._imports_0$1,
    b: common_vendor.t($options.familyName),
    c: $data.form.familyName,
    d: common_vendor.o(($event) => $data.form.familyName = $event.detail.value, "60"),
    e: common_vendor.p({
      ["line-right"]: true,
      padding: "30rpx"
    }),
    f: $data.form.name,
    g: common_vendor.o(($event) => $data.form.name = $event.detail.value, "26"),
    h: common_vendor.p({
      ["line-right"]: true,
      padding: "30rpx"
    }),
    i: $data.form.role,
    j: common_vendor.o(($event) => $data.form.role = $event.detail.value, "ad"),
    k: common_vendor.p({
      ["line-right"]: true,
      padding: "30rpx"
    }),
    l: $data.form.phone,
    m: common_vendor.o(($event) => $data.form.phone = $event.detail.value, "37"),
    n: common_vendor.p({
      ["line-right"]: true,
      padding: "30rpx"
    }),
    o: $data.form.preferences,
    p: common_vendor.o(($event) => $data.form.preferences = $event.detail.value, "35"),
    q: common_vendor.p({
      ["line-right"]: true,
      padding: "30rpx",
      last: true
    }),
    r: common_vendor.o((...args) => $options.save && $options.save(...args), "3f")
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-41298dac"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/info.js.map
