"use strict";
const common_vendor = require("../../common/vendor.js");
const store_index = require("../../store/index.js");
const _sfc_main = {
  data() {
    return {
      remarks: [
        { label: "少辣", active: 0 },
        { label: "不要香菜", active: 0 },
        { label: "米饭多一点", active: 0 },
        { label: "做好叫一声", active: 0 }
      ],
      remark: ""
    };
  },
  onShow() {
    this.remark = store_index.useAppStore().remark;
    this.remarks.forEach((item) => {
      item.active = item.label === this.remark ? 1 : 0;
    });
  },
  methods: {
    choose(index) {
      this.remarks.forEach((item) => {
        item.active = 0;
      });
      this.remarks[index].active = 1;
      this.remark = this.remarks[index].label;
    },
    handleTextareaInput(e) {
      if (e.detail.value.length >= 50) {
        common_vendor.index.showToast({
          icon: "none",
          title: "Max 50 chars"
        });
      }
    },
    submit() {
      store_index.useAppStore().SET_REMARK(this.remark);
      common_vendor.index.navigateBack();
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.remarks, (item, index, i0) => {
      return {
        a: common_vendor.t(item.label),
        b: item.active ? 1 : "",
        c: index,
        d: common_vendor.o(($event) => $options.choose(index), index)
      };
    }),
    b: common_vendor.o([($event) => $data.remark = $event.detail.value, (...args) => $options.handleTextareaInput && $options.handleTextareaInput(...args)], "1d"),
    c: $data.remark,
    d: common_vendor.t($data.remark.length),
    e: common_vendor.o((...args) => $options.submit && $options.submit(...args), "98")
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/pay/remark.js.map
