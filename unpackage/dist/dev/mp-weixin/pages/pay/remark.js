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
    this.syncRemarkTags();
  },
  methods: {
    syncRemarkTags() {
      this.remarks.forEach((item) => {
        item.active = this.remark.includes(item.label) ? 1 : 0;
      });
    },
    removeRemarkLabel(label) {
      const escapedLabel = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const patterns = [
        new RegExp(`(^|[，,；;、\\s]+)${escapedLabel}(?=$|[，,；;、\\s]+)`, "g"),
        new RegExp(escapedLabel, "g")
      ];
      let nextRemark = this.remark;
      patterns.forEach((pattern) => {
        nextRemark = nextRemark.replace(pattern, " ");
      });
      return nextRemark.replace(/[，,；;、\s]+/g, "，").replace(/^，+|，+$/g, "").trim();
    },
    choose(index) {
      const current = this.remarks[index];
      if (!current) {
        return;
      }
      if (current.active) {
        this.remark = this.removeRemarkLabel(current.label);
        this.syncRemarkTags();
        return;
      }
      const trimmedRemark = this.remark.trim();
      this.remark = trimmedRemark ? `${trimmedRemark}，${current.label}` : current.label;
      this.syncRemarkTags();
    },
    handleTextareaInput(e) {
      this.remark = e.detail.value;
      this.syncRemarkTags();
      if (e.detail.value.length >= 50) {
        common_vendor.index.showToast({
          icon: "none",
          title: "最多输入50个字"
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
    e: common_vendor.o((...args) => $options.submit && $options.submit(...args), "51")
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/pay/remark.js.map
