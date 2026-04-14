"use strict";
const common_vendor = require("../../common/vendor.js");
const store_index = require("../../store/index.js");
const common_cloudData = require("../../common/cloud-data.js");
const common_assets = require("../../common/assets.js");
const ORDER_TAB_STORAGE_KEY = "order_tab_key";
const _sfc_main = {
  data() {
    return {
      orderStats: {
        total: 0,
        pending: 0
      }
    };
  },
  computed: {
    appStore() {
      return store_index.useAppStore();
    },
    familyName() {
      return this.appStore.familyName;
    },
    familyMembers() {
      return this.appStore.familyMembers;
    },
    currentMember() {
      return this.appStore.currentMember;
    },
    orderType() {
      return this.appStore.orderType;
    },
    activeOrders() {
      return this.orderStats.pending || 0;
    },
    allOrders() {
      return this.orderStats.total || 0;
    }
  },
  async onShow() {
    this.orderStats = await common_cloudData.getOrderStats();
  },
  methods: {
    openOrderTab(tabKey = "all") {
      common_vendor.index.setStorageSync(ORDER_TAB_STORAGE_KEY, tabKey);
      common_vendor.index.switchTab({
        url: "/pages/order/order"
      });
    },
    goStart() {
      common_vendor.index.switchTab({
        url: "/pages/index/index"
      });
    },
    toggleOrderType() {
      this.appStore.SET_ORDER_TYPE(this.orderType === "takeout" ? "takein" : "takeout");
    },
    openPendingOrders() {
      this.openOrderTab("pending");
    },
    openAllOrders() {
      this.openOrderTab("all");
    },
    openFamilyMembers() {
      common_vendor.index.navigateTo({
        url: "/pages/addresses/addresses"
      });
    },
    openInfo() {
      common_vendor.index.navigateTo({
        url: "/pages/my/info"
      });
    },
    openOrders() {
      common_vendor.index.navigateTo({
        url: "/pages/my/order-manage"
      });
    },
    openRecommend() {
      common_vendor.index.navigateTo({
        url: "/pages/my/menu-manage"
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $options.currentMember && $options.currentMember.avatar
  }, $options.currentMember && $options.currentMember.avatar ? {
    b: $options.currentMember.avatar
  } : {
    c: common_vendor.t($options.currentMember ? $options.currentMember.name.slice(0, 1) : "我")
  }, {
    d: common_vendor.t($options.currentMember ? $options.currentMember.name : "微信用户"),
    e: $options.currentMember
  }, $options.currentMember ? {
    f: common_vendor.t($options.currentMember.role)
  } : {}, {
    g: common_vendor.t($options.familyName || "我们家"),
    h: $options.currentMember && $options.currentMember.preferences
  }, $options.currentMember && $options.currentMember.preferences ? {
    i: common_vendor.t($options.currentMember.preferences)
  } : {}, {
    j: $options.currentMember && $options.currentMember.avatar ? $options.currentMember.avatar : "/static/images/tabbar/my.png",
    k: common_assets._imports_0$2,
    l: common_vendor.t($options.familyMembers.length),
    m: common_vendor.o((...args) => $options.openFamilyMembers && $options.openFamilyMembers(...args), "7e"),
    n: common_assets._imports_1$1,
    o: common_vendor.t($options.orderType === "takeout" ? "在外" : "在家吃"),
    p: common_vendor.o((...args) => $options.toggleOrderType && $options.toggleOrderType(...args), "06"),
    q: common_assets._imports_2$1,
    r: common_vendor.t($options.activeOrders),
    s: common_vendor.o((...args) => $options.openPendingOrders && $options.openPendingOrders(...args), "34"),
    t: common_assets._imports_3$1,
    v: common_vendor.t($options.allOrders),
    w: common_vendor.o((...args) => $options.openAllOrders && $options.openAllOrders(...args), "dd"),
    x: common_assets._imports_4$1,
    y: common_vendor.o((...args) => $options.goStart && $options.goStart(...args), "32"),
    z: common_assets._imports_5,
    A: common_vendor.o((...args) => $options.openInfo && $options.openInfo(...args), "b8"),
    B: common_assets._imports_6,
    C: common_vendor.o((...args) => $options.openFamilyMembers && $options.openFamilyMembers(...args), "8e"),
    D: common_assets._imports_7,
    E: common_vendor.o((...args) => $options.openOrders && $options.openOrders(...args), "59"),
    F: common_assets._imports_8,
    G: common_vendor.o((...args) => $options.openRecommend && $options.openRecommend(...args), "d0")
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-2f1ef635"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/my.js.map
