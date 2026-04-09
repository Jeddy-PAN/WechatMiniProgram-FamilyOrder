"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      loading: false,
      productList: [],
      memberType: 0
    };
  },
  async onLoad() {
    await this.getProductList();
  },
  methods: {
    detail(product) {
      common_vendor.index.navigateTo({
        url: "/pages/integrals/detail?id=" + product.id
      });
    },
    async handleSwitchMemberType(memberType) {
      this.memberType = memberType;
      await this.getProductList();
    },
    async getProductList() {
      this.loading = true;
      this.productList = [];
      const productList = await this.$api("productList");
      this.productList = productList.filter((item) => item.member_type == this.memberType);
      this.loading = false;
    },
    integralScores() {
      common_vendor.index.navigateTo({
        url: "/pages/integrals/scores"
      });
    }
  }
};
if (!Array) {
  const _easycom_nomore2 = common_vendor.resolveComponent("nomore");
  _easycom_nomore2();
}
const _easycom_nomore = () => "../../components/nomore/nomore.js";
if (!Math) {
  _easycom_nomore();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.o((...args) => $options.integralScores && $options.integralScores(...args), "c4"),
    b: !$data.memberType ? 1 : "",
    c: common_vendor.o(($event) => $options.handleSwitchMemberType(0), "4e"),
    d: $data.memberType ? 1 : "",
    e: common_vendor.o(($event) => $options.handleSwitchMemberType(1), "3a"),
    f: $data.memberType
  }, $data.memberType ? {
    g: common_assets._imports_0$1,
    h: common_assets._imports_1$2
  } : {}, {
    i: $data.productList.length
  }, $data.productList.length ? {
    j: common_vendor.f($data.productList, (product, index, i0) => {
      return {
        a: product.http_url + product.image_url,
        b: common_vendor.t(product.name),
        c: common_vendor.t(product.score),
        d: index,
        e: common_vendor.o(($event) => $options.detail(product), index)
      };
    })
  } : {
    k: common_assets._imports_2$2
  }, {
    l: common_vendor.p({
      text: "没有更多了",
      visible: !$data.loading && $data.productList.length > 0
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-02ca7f6b"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/integrals/mall.js.map
