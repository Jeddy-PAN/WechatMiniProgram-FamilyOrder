"use strict";
const common_vendor = require("../../common/vendor.js");
const common_cloudData = require("../../common/cloud-data.js");
const common_assets = require("../../common/assets.js");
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
        return "还没有可管理的已安排订单";
      }
      return "还没有任何订单记录";
    }
  },
  async onShow() {
    await this.loadOrders();
  },
  methods: {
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
    switchTab(index) {
      this.tabIndex = index;
    },
    isUpdating(orderId) {
      return this.updatingOrderIds.includes(orderId);
    },
    canDelete(order) {
      return order.status === "done" || order.status === "cancelled";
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
    toDetail(order) {
      common_vendor.index.navigateTo({
        url: `/pages/order/detail?id=${order.id}`
      });
    },
    async deleteOrder(order) {
      const confirmed = await this.confirmAction({
        title: "删除订单",
        content: "确认删除这笔订单吗？删除后不会再出现在订单列表中。"
      });
      if (!confirmed) {
        return;
      }
      this.updatingOrderIds = [...this.updatingOrderIds, order.id];
      try {
        await common_cloudData.updateOrder({
          orderId: order.id,
          action: "deleted"
        });
        common_vendor.index.showToast({
          title: "订单已删除",
          icon: "success"
        });
        await this.loadOrders();
      } catch (error) {
        common_vendor.index.showToast({
          title: error.message || "删除订单失败",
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
        k: $options.canDelete(order)
      }, $options.canDelete(order) ? {
        l: $options.isUpdating(order.id),
        m: common_vendor.o(($event) => $options.deleteOrder(order), order.id)
      } : {}, {
        n: order.status === "cancelled" ? 1 : "",
        o: order.id
      });
    }),
    d: common_assets._imports_0$1
  } : {
    e: common_assets._imports_4,
    f: common_vendor.t($options.emptyText)
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-f0800ad8"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/order-manage.js.map
