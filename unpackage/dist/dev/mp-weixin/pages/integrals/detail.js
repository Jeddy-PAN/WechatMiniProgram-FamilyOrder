"use strict";
const common_vendor = require("../../common/vendor.js");
const _sfc_main = {
  data() {
    return {
      product: null,
      padding: "20rpx"
    };
  },
  async onLoad() {
    this.product = await this.$api("productDetail");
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
  return common_vendor.e({
    a: $data.product
  }, $data.product ? {
    b: $data.product.http_url + $data.product.image_url,
    c: common_vendor.t($data.product.name),
    d: common_vendor.t($data.product.score),
    e: common_vendor.t($data.product.type),
    f: common_vendor.p({
      padding: $data.padding,
      hover: false,
      last: true
    }),
    g: common_vendor.t($data.product.period_day + $data.product.unit_time),
    h: common_vendor.p({
      padding: $data.padding,
      hover: false,
      last: true
    }),
    i: common_vendor.t($data.product.cut),
    j: common_vendor.p({
      padding: $data.padding,
      hover: false,
      last: true
    }),
    k: common_vendor.t($data.product.enough),
    l: common_vendor.p({
      padding: $data.padding,
      hover: false,
      last: true
    }),
    m: common_vendor.p({
      padding: $data.padding,
      hover: false,
      last: true
    }),
    n: common_vendor.p({
      padding: $data.padding,
      hover: false,
      last: true
    }),
    o: common_vendor.p({
      padding: $data.padding,
      hover: false,
      last: true
    }),
    p: common_vendor.t($data.product.content_text),
    q: common_vendor.p({
      padding: $data.padding,
      hover: false,
      last: true
    }),
    r: common_vendor.t($data.product.remark),
    s: common_vendor.p({
      padding: $data.padding,
      hover: false,
      last: true
    })
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-54115b1c"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/integrals/detail.js.map
