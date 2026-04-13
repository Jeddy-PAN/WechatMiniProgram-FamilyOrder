"use strict";
const common_vendor = require("../../common/vendor.js");
const common_uqrcode = require("../../common/uqrcode.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {};
  },
  onShow() {
    let i = 1;
    this.makeMemberCode(i);
    setInterval(() => {
      i++;
      this.makeMemberCode(i);
    }, 3e4);
  },
  methods: {
    back() {
      common_vendor.index.navigateBack();
    },
    makeMemberCode(i) {
      common_uqrcode.uQRCode.make({
        canvasId: "memberCode",
        componentInstance: this,
        text: `memberCode${i}`,
        size: common_vendor.index.upx2px(350),
        margin: 20,
        backgroundColor: "#ffffff",
        foregroundColor: "#000000",
        fileType: "jpg",
        correctLevel: common_uqrcode.uQRCode.defaults.correctLevel,
        success: (res) => {
        }
      });
    }
  }
};
if (!Array) {
  const _easycom_uni_nav_bar2 = common_vendor.resolveComponent("uni-nav-bar");
  _easycom_uni_nav_bar2();
}
const _easycom_uni_nav_bar = () => "../../components/uni-nav-bar/uni-nav-bar.js";
if (!Math) {
  _easycom_uni_nav_bar();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.o($options.back, "fa"),
    b: common_vendor.p({
      fixed: true,
      backgroundColor: "#424141",
      ["left-icon"]: "arrowleft",
      color: "#ffffff"
    }),
    c: common_assets._imports_0$4
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-df4d5c1c"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/code.js.map
