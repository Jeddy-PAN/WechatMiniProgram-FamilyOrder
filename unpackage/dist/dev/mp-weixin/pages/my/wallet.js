"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      agree: false,
      footerShow: false
    };
  },
  onPageScroll({ scrollTop }) {
    let top;
    top = 100;
    this.footerShow = scrollTop >= top;
  },
  methods: {
    open() {
      common_vendor.index.navigateBack();
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$3,
    b: common_assets._imports_0$1,
    c: common_assets._imports_2$3,
    d: common_assets._imports_2$3,
    e: common_assets._imports_0$1,
    f: common_assets._imports_3$1,
    g: common_assets._imports_4$1,
    h: common_assets._imports_5$1,
    i: !$data.agree ? "/static/images/common/gouxuankuang.png" : "/static/images/common/round-black-selected.png",
    j: common_vendor.o(($event) => $data.agree = !$data.agree, "6b"),
    k: !$data.agree,
    l: common_vendor.o((...args) => $options.open && $options.open(...args), "87"),
    m: $data.footerShow ? 1 : ""
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
_sfc_main.__runtimeHooks = 1;
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/wallet.js.map
