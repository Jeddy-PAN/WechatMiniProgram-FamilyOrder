"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      giftCards: [],
      tabBars: ["购买阿喜有礼", "我的阿喜有礼"],
      currentTabIndex: 0,
      currentTab2Index: 0,
      myGiftCards: [],
      product: {}
    };
  },
  async onLoad() {
    this.giftCards = await this.$api("giftCards");
  },
  computed: {
    MyCanUseGiftCards() {
      return this.myGiftCards.filter((item) => item.status == 1);
    },
    myInactiveGiftCards() {
      return this.myGiftCards.filter((item) => item.status == 0);
    }
  },
  methods: {
    handleTabChange(index) {
      this.currentTabIndex = index;
    },
    handleSwiperItemChange() {
      return true;
    },
    handleTab2Change(index) {
      this.currentTab2Index = index;
    },
    openCardPopup(product) {
      this.product = product;
      this.$refs["cardPopup"].open();
    }
  }
};
if (!Array) {
  const _component_card_popup = common_vendor.resolveComponent("card-popup");
  _component_card_popup();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.f($data.tabBars, (item, index, i0) => {
      return {
        a: common_vendor.t(item),
        b: index,
        c: $data.currentTabIndex == index ? 1 : "",
        d: common_vendor.o(($event) => $options.handleTabChange(index), index)
      };
    }),
    b: common_assets._imports_0$3,
    c: common_vendor.f($data.giftCards, (category, index, i0) => {
      return {
        a: common_vendor.t(category.name),
        b: common_vendor.f(category.product_list, (product, key, i1) => {
          return {
            a: product.image_url,
            b: common_vendor.o(($event) => $options.openCardPopup(product), key),
            c: key
          };
        }),
        c: index
      };
    }),
    d: common_assets._imports_0$8,
    e: common_vendor.o((...args) => $options.handleSwiperItemChange && $options.handleSwiperItemChange(...args), "26"),
    f: $data.currentTab2Index == 0 ? 1 : "",
    g: common_vendor.o(($event) => $options.handleTab2Change(0), "72"),
    h: $data.currentTab2Index == 1 ? 1 : "",
    i: common_vendor.o(($event) => $options.handleTab2Change(1), "cf"),
    j: common_assets._imports_2$5,
    k: !$options.MyCanUseGiftCards.length
  }, !$options.MyCanUseGiftCards.length ? {
    l: common_assets._imports_3$4,
    m: common_vendor.o(($event) => $options.handleTabChange(0), "79")
  } : {}, {
    n: !$options.MyCanUseGiftCards.length
  }, !$options.MyCanUseGiftCards.length ? {
    o: common_assets._imports_3$4,
    p: common_vendor.o(($event) => $options.handleTabChange(0), "de")
  } : {}, {
    q: $data.currentTab2Index,
    r: common_vendor.o((e) => $options.handleTab2Change(e.detail.current), "cf"),
    s: common_vendor.o((...args) => $options.handleSwiperItemChange && $options.handleSwiperItemChange(...args), "bd"),
    t: $data.currentTabIndex,
    v: common_vendor.sr("cardPopup", "24928e23-0"),
    w: common_vendor.p({
      product: $data.product
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-24928e23"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/gifts/gifts.js.map
