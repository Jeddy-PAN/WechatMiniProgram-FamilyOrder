"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  name: "tuiNomore",
  props: {
    //是否可见
    visible: {
      type: Boolean,
      default: false
    },
    //当前页面背景颜色
    bgcolor: {
      type: String,
      default: "#fafafa"
    },
    //是否以圆点代替 "没有更多了"
    isDot: {
      type: Boolean,
      default: false
    },
    //isDot为false时生效
    text: {
      type: String,
      default: "没有更多了"
    },
    line: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      dotText: "●"
    };
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $props.visible
  }, $props.visible ? {
    b: common_vendor.t($props.isDot ? $data.dotText : $props.text),
    c: $props.bgcolor,
    d: common_vendor.n($props.isDot ? "tui-dot-text" : "tui-nomore-text"),
    e: $props.isDot ? 1 : "",
    f: !$props.isDot ? 1 : "",
    g: !$props.line ? 1 : ""
  } : {});
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-6737482a"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/components/nomore/nomore.js.map
