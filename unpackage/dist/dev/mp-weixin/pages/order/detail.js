"use strict";
const common_vendor = require("../../common/vendor.js");
const common_cloudData = require("../../common/cloud-data.js");
const common_cart = require("../../common/cart.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      orderId: "",
      order: {},
      submitting: false,
      hasInitialized: false
    };
  },
  computed: {
    canOperate() {
      return this.order.status === "pending";
    },
    canReorder() {
      return !!this.order.id && (this.order.status === "done" || this.order.status === "cancelled");
    },
    statusClass() {
      if (this.order.status === "cancelled") {
        return "cancelled";
      }
      if (this.order.status === "done") {
        return "done";
      }
      return "pending";
    },
    statusDescription() {
      if (this.order.status === "done") {
        return "这笔订单已经安排完成，后续可以继续参考这份菜单。";
      }
      if (this.order.status === "cancelled") {
        return "这笔订单已经取消，如有需要可以直接再来一单。";
      }
      return "订单已经提交，当前处于待安排状态。";
    },
    diningSummary() {
      if (this.order.dining_summary) {
        return `${this.order.dining_count || 1}人用餐：${this.order.dining_summary}`;
      }
      return this.order.member ? this.order.member.name : "家庭订单";
    },
    diningPreferences() {
      if (Array.isArray(this.order.dining_members) && this.order.dining_members.length) {
        const preferences = this.order.dining_members.map((item) => item.preferences).filter(Boolean);
        if (preferences.length) {
          return preferences.join("；");
        }
      }
      return this.order.member ? this.order.member.preferences : this.order.shop ? this.order.shop.address : "";
    },
    totalQuantity() {
      return Array.isArray(this.order.items) ? this.order.items.reduce((sum, item) => sum + Number(item.quantity || 0), 0) : 0;
    }
  },
  onLoad(options) {
    this.orderId = options.id;
    this.loadOrder();
    this.hasInitialized = true;
  },
  onShow() {
    if (!this.hasInitialized) {
      return;
    }
    if (this.orderId) {
      this.loadOrder();
    }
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
    materialsText(materials) {
      if (!materials || !materials.length) {
        return "默认做法";
      }
      return materials.map((item) => item.name).join(", ");
    },
    async loadOrder() {
      this.order = await common_cloudData.getOrderDetail(this.orderId);
    },
    async submitAction(action) {
      const title = action === "done" ? "标记完成" : "取消订单";
      const content = action === "done" ? "确认将这笔订单标记为已完成吗？" : "确认取消这笔订单吗？";
      const confirmed = await this.confirmAction({
        title,
        content
      });
      if (!confirmed) {
        return;
      }
      this.submitting = true;
      try {
        this.order = await common_cloudData.updateOrder({
          orderId: this.orderId,
          action
        });
        common_vendor.index.showToast({
          title: action === "done" ? "已标记完成" : "订单已取消",
          icon: "success"
        });
      } catch (error) {
        common_vendor.index.showToast({
          title: error.message || "订单更新失败",
          icon: "none"
        });
      } finally {
        this.submitting = false;
      }
    },
    reorder() {
      if (!this.order.id)
        return;
      const cart = this.order.items.map((item) => ({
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
    a: $options.canReorder
  }, $options.canReorder ? {
    b: common_assets._imports_0$3,
    c: common_vendor.o((...args) => $options.reorder && $options.reorder(...args), "25")
  } : {}, {
    d: $data.order.id
  }, $data.order.id ? common_vendor.e({
    e: common_assets._imports_1$3,
    f: common_vendor.t($data.order.statusText),
    g: common_vendor.t($options.statusDescription),
    h: common_vendor.n($options.statusClass),
    i: common_vendor.t($options.diningSummary),
    j: common_vendor.t($options.diningPreferences),
    k: common_assets._imports_2$2,
    l: common_assets._imports_3$2,
    m: common_vendor.p({
      padding: "50rpx 40rpx",
      ["line-right"]: true,
      bgcolor: "#f6f6f6"
    }),
    n: common_vendor.f($data.order.items, (item, index, i0) => {
      return {
        a: common_vendor.t(item.sname),
        b: common_vendor.t($options.materialsText(item.materials)),
        c: common_vendor.t(item.quantity),
        d: index
      };
    }),
    o: common_vendor.t($options.totalQuantity),
    p: common_vendor.t($data.order.dining_count || 1),
    q: common_vendor.p({
      padding: "0 40rpx",
      ["line-right"]: true,
      bgcolor: "#f6f6f6"
    }),
    r: common_vendor.t($data.order.created_at),
    s: common_vendor.t($data.order.pickup_type),
    t: common_vendor.t($data.order.pickup_no),
    v: common_vendor.t($data.order.no),
    w: common_vendor.t($data.order.remarks || "无"),
    x: common_vendor.p({
      padding: "30rpx 40rpx",
      last: true,
      bgcolor: "#f6f6f6"
    }),
    y: common_vendor.n($options.statusClass),
    z: $options.canOperate
  }, $options.canOperate ? {
    A: $data.submitting,
    B: common_vendor.o(($event) => $options.submitAction("cancelled"), "18"),
    C: $data.submitting,
    D: common_vendor.o(($event) => $options.submitAction("done"), "17")
  } : {}) : {
    E: common_assets._imports_4
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-6b23c96c"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/order/detail.js.map
