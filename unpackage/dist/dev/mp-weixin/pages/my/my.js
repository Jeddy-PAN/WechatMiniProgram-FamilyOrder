"use strict";
const common_vendor = require("../../common/vendor.js");
const store_index = require("../../store/index.js");
const common_cloudData = require("../../common/cloud-data.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      orders: []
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
      return this.orders.filter((item) => item.status === "pending").length;
    },
    allOrders() {
      return this.orders.length;
    }
  },
  async onShow() {
    this.orders = await common_cloudData.listOrders();
  },
  methods: {
    goStart() {
      common_vendor.index.switchTab({
        url: "/pages/index/index"
      });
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
    k: common_vendor.t($options.activeOrders),
    l: common_assets._imports_5,
    m: common_vendor.t($options.familyMembers.length),
    n: common_vendor.o((...args) => $options.openFamilyMembers && $options.openFamilyMembers(...args), "91"),
    o: common_assets._imports_4$1,
    p: common_vendor.t($options.orderType === "takeout" ? "打包带走" : "在家吃"),
    q: common_assets._imports_3$1,
    r: common_vendor.t($options.activeOrders),
    s: common_assets._imports_3$2,
    t: common_vendor.t($options.allOrders),
    v: common_vendor.o((...args) => $options.openOrders && $options.openOrders(...args), "d6"),
    w: common_assets._imports_4$2,
    x: common_vendor.o((...args) => $options.goStart && $options.goStart(...args), "ce"),
    y: common_vendor.o((...args) => $options.openRecommend && $options.openRecommend(...args), "45"),
    z: common_assets._imports_1$1,
    A: common_vendor.o((...args) => $options.goStart && $options.goStart(...args), "4a"),
    B: common_assets._imports_2$1,
    C: common_vendor.o((...args) => $options.goStart && $options.goStart(...args), "8c"),
    D: common_assets._imports_3$3,
    E: common_vendor.o((...args) => $options.goStart && $options.goStart(...args), "67"),
    F: common_assets._imports_4$3,
    G: common_vendor.o((...args) => $options.goStart && $options.goStart(...args), "1d"),
    H: common_assets._imports_5$1,
    I: common_vendor.o((...args) => $options.openFamilyMembers && $options.openFamilyMembers(...args), "a9"),
    J: common_assets._imports_6,
    K: common_vendor.o((...args) => $options.openOrders && $options.openOrders(...args), "06"),
    L: common_vendor.t($options.currentMember ? $options.currentMember.name : "微信用户"),
    M: common_vendor.o($options.openInfo, "b2"),
    N: common_vendor.p({
      hover: true,
      arrow: true
    }),
    O: common_vendor.o($options.openFamilyMembers, "af"),
    P: common_vendor.p({
      hover: true,
      arrow: true
    }),
    Q: common_vendor.o($options.openOrders, "3f"),
    R: common_vendor.p({
      hover: true,
      arrow: true
    })
  }, {}, {
    U: common_vendor.o($options.openRecommend, "13"),
    V: common_vendor.p({
      hover: true,
      arrow: true,
      last: true
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-2f1ef635"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/my.js.map
