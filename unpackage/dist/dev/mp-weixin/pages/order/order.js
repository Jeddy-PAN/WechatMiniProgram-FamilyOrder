"use strict";
const common_vendor = require("../../common/vendor.js");
const common_family = require("../../common/family.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      tabIndex: 0,
      orders: []
    };
  },
  computed: {
    currentList() {
      return this.tabIndex ? this.doneOrders : this.pendingOrders;
    },
    pendingOrders() {
      return this.orders.filter((item) => item.status !== "done");
    },
    doneOrders() {
      return this.orders.filter((item) => item.status === "done");
    }
  },
  onShow() {
    this.orders = common_family.family.getOrders();
  },
  methods: {
    diningSummary(order) {
      if (order.dining_summary) {
        return `${order.dining_count || 1}人用餐：${order.dining_summary}`;
      }
      return order.member ? order.member.name : "家庭订单";
    },
    switchTab(index) {
      this.tabIndex = index;
    },
    goToOrder() {
      common_vendor.index.switchTab({
        url: "/pages/index/index"
      });
    },
    toDetail(order) {
      common_vendor.index.navigateTo({
        url: `/pages/order/detail?id=${order.id}`
      });
    },
    reorder(order) {
      const cart = order.items.map((item) => ({
        id: item.product_id,
        cate_id: item.category_id,
        name: item.name,
        price: item.price,
        number: item.quantity,
        image: item.image,
        is_single: !item.materials.length,
        materials_text: item.materials.map((material) => material.name).join(", ")
      }));
      common_vendor.index.setStorageSync("cart", cart);
      common_vendor.index.switchTab({
        url: "/pages/index/index"
      });
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: !$data.tabIndex ? 1 : "",
    b: common_vendor.o(($event) => $options.switchTab(0), "02"),
    c: $data.tabIndex ? 1 : "",
    d: common_vendor.o(($event) => $options.switchTab(1), "6c"),
    e: $options.currentList.length
  }, $options.currentList.length ? {
    f: common_vendor.f($options.currentList, (order, k0, i0) => {
      return {
        a: common_vendor.t($options.diningSummary(order)),
        b: common_vendor.t(order.statusText),
        c: common_vendor.o(($event) => $options.toDetail(order), order.id),
        d: common_vendor.f(order.items, (item, index, i1) => {
          return {
            a: common_vendor.t(item.sname),
            b: common_vendor.t(item.quantity),
            c: index
          };
        }),
        e: common_vendor.t(order.no),
        f: common_vendor.t(order.created_at),
        g: common_vendor.t(order.pickup_type),
        h: common_vendor.t(order.total_fee),
        i: common_vendor.o(($event) => $options.toDetail(order), order.id),
        j: common_vendor.o(($event) => $options.reorder(order), order.id),
        k: order.id
      };
    }),
    g: common_assets._imports_4
  } : {
    h: common_assets._imports_5,
    i: common_vendor.t($data.tabIndex ? "还没有完成过的订单" : "还没有待处理订单"),
    j: common_vendor.o((...args) => $options.goToOrder && $options.goToOrder(...args), "4e")
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-93207a4f"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/order/order.js.map
