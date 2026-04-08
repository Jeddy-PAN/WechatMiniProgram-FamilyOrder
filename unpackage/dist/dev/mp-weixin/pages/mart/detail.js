"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      detail: {
        salePrice: 0,
        itemSalesVolume: 0,
        name: "--",
        subName: "--",
        placeOfDispatch: "--",
        freight: "--",
        daysAfterBuyRange: "--"
      }
    };
  },
  async created() {
    this.detail = await this.$api("martDetail");
  }
};
if (!Array) {
  const _easycom_jyf_parser2 = common_vendor.resolveComponent("jyf-parser");
  _easycom_jyf_parser2();
}
const _easycom_jyf_parser = () => "../../components/jyf-parser/jyf-parser.js";
if (!Math) {
  _easycom_jyf_parser();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.detail.materialUrls, (url, index, i0) => {
      return {
        a: url,
        b: index
      };
    }),
    b: common_vendor.t(parseFloat($data.detail.salePrice / 100)),
    c: common_vendor.t($data.detail.itemSalesVolume),
    d: common_vendor.t($data.detail.name),
    e: common_vendor.t($data.detail.subName),
    f: common_vendor.t($data.detail.placeOfDispatch),
    g: common_vendor.t(parseFloat($data.detail.freight / 100)),
    h: common_vendor.t($data.detail.daysAfterBuyRange),
    i: common_vendor.sr("article", "dae0a762-0"),
    j: common_vendor.p({
      html: $data.detail.describe
    }),
    k: common_assets._imports_0$9,
    l: common_assets._imports_1$4
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-dae0a762"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/mart/detail.js.map
