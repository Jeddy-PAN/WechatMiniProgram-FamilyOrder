"use strict";
const common_vendor = require("../../common/vendor.js");
const common_cloudData = require("../../common/cloud-data.js");
const common_cart = require("../../common/cart.js");
const common_assets = require("../../common/assets.js");
const ORDER_TAB_STORAGE_KEY = "order_tab_key";
const TABS = [
  { key: "all", label: "全部" },
  { key: "pending", label: "待安排" },
  { key: "arranged", label: "已安排" }
];
const _sfc_main = {
  data() {
    return {
      tabs: TABS,
      tabIndex: 0,
      orders: [],
      updatingOrderIds: []
    };
  },
  computed: {
    currentTabKey() {
      return this.tabs[this.tabIndex] ? this.tabs[this.tabIndex].key : "all";
    },
    currentList() {
      if (this.currentTabKey === "pending") {
        return this.pendingOrders;
      }
      if (this.currentTabKey === "arranged") {
        return this.arrangedOrders;
      }
      return this.orders;
    },
    pendingOrders() {
      return this.orders.filter((item) => item.status === "pending");
    },
    arrangedOrders() {
      return this.orders.filter((item) => item.status === "done" || item.status === "cancelled");
    },
    emptyText() {
      if (this.currentTabKey === "pending") {
        return "还没有待安排的订单";
      }
      if (this.currentTabKey === "arranged") {
        return "还没有已安排的订单";
      }
      return "还没有任何订单记录";
    }
  },
  async onShow() {
    this.restoreTabSelection();
    await this.loadOrders();
  },
  methods: {
    restoreTabSelection() {
      const targetTabKey = common_vendor.index.getStorageSync(ORDER_TAB_STORAGE_KEY);
      if (!targetTabKey) {
        return;
      }
      const targetIndex = this.tabs.findIndex((tab) => tab.key === targetTabKey);
      if (targetIndex > -1) {
        this.tabIndex = targetIndex;
      }
      common_vendor.index.removeStorageSync(ORDER_TAB_STORAGE_KEY);
    },
    confirmAction({ title, content }) {
      return new Promise((resolve) => {
        common_vendor.index.showModal({
          title,
          content,
          success: (res) => resolve(!!res.confirm),
          fail: () => resolve(false)
        });
      });
    },
    statusClass(status) {
      if (status === "cancelled") {
        return "cancelled";
      }
      if (status === "done") {
        return "done";
      }
      return "pending";
    },
    async loadOrders() {
      this.orders = await common_cloudData.listOrders();
    },
    isUpdating(orderId) {
      return this.updatingOrderIds.includes(orderId);
    },
    diningSummary(order) {
      if (order.dining_summary) {
        return `${order.dining_count || 1}人用餐：${order.dining_summary}`;
      }
      return order.member ? order.member.name : "家庭订单";
    },
    orderDishSummary(order) {
      const total = Array.isArray(order.items) ? order.items.reduce((sum, item) => sum + Number(item.quantity || 0), 0) : 0;
      return `${total || 0}份菜品`;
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
      if (!order || !Array.isArray(order.items) || !order.items.length) {
        return;
      }
      const cart = order.items.map((item) => ({
        id: item.product_id,
        cate_id: item.category_id,
        name: item.name,
        price: item.price || "0",
        number: item.quantity,
        image: item.image,
        is_single: !item.materials.length,
        materials_text: item.materials.map((material) => material.name).join(", ")
      }));
      common_cart.syncCart(cart);
      common_vendor.index.switchTab({
        url: "/pages/index/index"
      });
    },
    async changeOrderStatus(order, action) {
      const content = action === "done" ? "确认将这笔订单标记为已完成吗？" : "确认取消这笔订单吗？";
      const title = action === "done" ? "标记完成" : "取消订单";
      const confirmed = await this.confirmAction({
        title,
        content
      });
      if (!confirmed) {
        return;
      }
      this.updatingOrderIds = [...this.updatingOrderIds, order.id];
      try {
        await common_cloudData.updateOrder({
          orderId: order.id,
          action
        });
        common_vendor.index.showToast({
          title: action === "done" ? "已标记完成" : "订单已取消",
          icon: "success"
        });
        await this.loadOrders();
      } catch (error) {
        common_vendor.index.showToast({
          title: error.message || "订单更新失败",
          icon: "none"
        });
      } finally {
        this.updatingOrderIds = this.updatingOrderIds.filter((id) => id !== order.id);
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_vendor.f($data.tabs, (tab, index, i0) => {
      return {
        a: common_vendor.t(tab.label),
        b: tab.key,
        c: $data.tabIndex === index ? 1 : "",
        d: common_vendor.o(($event) => $options.switchTab(index), tab.key)
      };
    }),
    b: $options.currentList.length
  }, $options.currentList.length ? {
    c: common_vendor.f($options.currentList, (order, k0, i0) => {
      return common_vendor.e({
        a: common_vendor.t($options.diningSummary(order)),
        b: common_vendor.t(order.statusText),
        c: common_vendor.n($options.statusClass(order.status)),
        d: common_vendor.o(($event) => $options.toDetail(order), order.id),
        e: common_vendor.f(order.items, (item, index, i1) => {
          return {
            a: common_vendor.t(item.sname),
            b: common_vendor.t(item.quantity),
            c: index
          };
        }),
        f: common_vendor.t(order.no),
        g: common_vendor.t(order.created_at),
        h: common_vendor.t(order.pickup_type),
        i: common_vendor.t($options.orderDishSummary(order)),
        j: common_vendor.o(($event) => $options.toDetail(order), order.id),
        k: order.status === "pending"
      }, order.status === "pending" ? {
        l: $options.isUpdating(order.id),
        m: common_vendor.o(($event) => $options.changeOrderStatus(order, "cancelled"), order.id),
        n: $options.isUpdating(order.id),
        o: common_vendor.o(($event) => $options.changeOrderStatus(order, "done"), order.id)
      } : {
        p: common_vendor.o(($event) => $options.reorder(order), order.id)
      }, {
        q: order.status === "cancelled" ? 1 : "",
        r: order.id
      });
    }),
    d: common_assets._imports_0$1
  } : {
    e: common_assets._imports_4,
    f: common_vendor.t($options.emptyText),
    g: common_vendor.o((...args) => $options.goToOrder && $options.goToOrder(...args), "1d")
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-93207a4f"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/order/order.js.map
