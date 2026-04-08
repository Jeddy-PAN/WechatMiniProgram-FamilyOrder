"use strict";
const common_vendor = require("../../../../common/vendor.js");
const _sfc_main = {
  name: "Actions",
  props: {
    number: {
      type: Number,
      default: 0
    },
    materialsBtn: {
      type: Boolean,
      default: false
    }
  },
  methods: {
    add() {
      this.$emit("add");
    },
    minus() {
      this.$emit("minus");
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: !$props.materialsBtn
  }, !$props.materialsBtn ? {
    b: $props.number,
    c: common_vendor.o((...args) => $options.minus && $options.minus(...args), "e4"),
    d: common_vendor.t($props.number),
    e: $props.number,
    f: common_vendor.o((...args) => $options.add && $options.add(...args), "cd")
  } : {
    g: common_vendor.o(($event) => _ctx.$emit("materials"), "cf"),
    h: common_vendor.t($props.number),
    i: $props.number
  });
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-e4d12186"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/pages/index/components/actions/actions.js.map
