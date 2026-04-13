"use strict";
const common_assets = require("../../common/assets.js");
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      agree: false
    };
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$3,
    b: common_assets._imports_1$1,
    c: common_assets._imports_2$1,
    d: common_assets._imports_3$3,
    e: common_assets._imports_4$3,
    f: common_assets._imports_5$1,
    g: common_assets._imports_6,
    h: common_assets._imports_0$1,
    i: $data.agree
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-a917e3a3"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/member.js.map
