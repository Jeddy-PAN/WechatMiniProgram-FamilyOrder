"use strict";
const common_vendor = require("../../common/vendor.js");
const store_index = require("../../store/index.js");
const common_family = require("../../common/family.js");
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
    remark() {
      return this.appStore.remark;
    },
    activeOrders() {
      return this.orders.filter((item) => item.status !== "done").length;
    },
    allOrders() {
      return this.orders.length;
    }
  },
  onShow() {
    this.orders = common_family.family.getOrders();
  },
  methods: {
    goStart() {
      common_vendor.index.switchTab({
        url: "/pages/index/index"
      });
    },
    chooseMember() {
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
      common_vendor.index.switchTab({
        url: "/pages/order/order"
      });
    },
    openRecommend() {
      common_vendor.index.switchTab({
        url: "/pages/mart/mart"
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
    a: common_vendor.t($options.currentMember ? $options.currentMember.name.slice(0, 1) : "家"),
    b: common_vendor.t($options.currentMember ? $options.currentMember.name : "未选择成员"),
    c: $options.currentMember
  }, $options.currentMember ? {
    d: common_vendor.t($options.currentMember.role)
  } : {}, {
    e: common_vendor.t($options.familyName || "Jeddy 的家庭餐桌"),
    f: $options.currentMember && $options.currentMember.preferences
  }, $options.currentMember && $options.currentMember.preferences ? {
    g: common_vendor.t($options.currentMember.preferences)
  } : {}, {
    h: common_vendor.t($options.currentMember ? "当前点餐成员" : "去选择成员"),
    i: common_assets._imports_0$1,
    j: common_vendor.t($options.activeOrders),
    k: common_assets._imports_5$1,
    l: common_vendor.t($options.familyMembers.length),
    m: common_assets._imports_4$1,
    n: common_vendor.t($options.orderType === "takeout" ? "带走" : "在家"),
    o: common_assets._imports_3$1,
    p: common_vendor.t($options.activeOrders),
    q: common_assets._imports_4$2,
    r: common_vendor.t($options.allOrders),
    s: common_vendor.o((...args) => $options.openOrders && $options.openOrders(...args), "e9"),
    t: common_assets._imports_5$2,
    v: common_vendor.o((...args) => $options.goStart && $options.goStart(...args), "69"),
    w: common_vendor.o((...args) => $options.openRecommend && $options.openRecommend(...args), "24"),
    x: common_assets._imports_1$1,
    y: common_vendor.o((...args) => $options.goStart && $options.goStart(...args), "12"),
    z: common_assets._imports_2$1,
    A: common_vendor.o((...args) => $options.goStart && $options.goStart(...args), "dd"),
    B: common_assets._imports_3$2,
    C: common_vendor.o((...args) => $options.goStart && $options.goStart(...args), "c1"),
    D: common_assets._imports_4$3,
    E: common_vendor.o((...args) => $options.goStart && $options.goStart(...args), "ed"),
    F: common_assets._imports_5$3,
    G: common_vendor.o((...args) => $options.chooseMember && $options.chooseMember(...args), "2c"),
    H: common_assets._imports_6,
    I: common_vendor.o((...args) => $options.openOrders && $options.openOrders(...args), "29"),
    J: common_vendor.t($options.currentMember ? $options.currentMember.name : "未选择"),
    K: common_vendor.o($options.openInfo, "db"),
    L: common_vendor.p({
      hover: true,
      arrow: true
    }),
    M: common_vendor.o($options.chooseMember, "e8"),
    N: common_vendor.p({
      hover: true,
      arrow: true
    }),
    O: common_vendor.o($options.openOrders, "42"),
    P: common_vendor.p({
      hover: true,
      arrow: true
    }),
    Q: common_vendor.o($options.openRecommend, "18"),
    R: common_vendor.p({
      hover: true,
      arrow: true,
      last: true
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-2f1ef635"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/my.js.map
