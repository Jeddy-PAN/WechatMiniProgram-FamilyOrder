"use strict";
const common_vendor = require("../../common/vendor.js");
const common_family = require("../../common/family.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      orderId: "",
      order: {}
    };
  },
  computed: {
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
    materialsText() {
      return (materials) => {
        if (!materials || !materials.length) {
          return "默认做法";
        }
        return materials.map((item) => item.name).join(", ");
      };
    }
  },
  onLoad(options) {
    this.orderId = options.id;
    this.loadOrder();
  },
  onShow() {
    if (this.orderId) {
      this.loadOrder();
    }
  },
  methods: {
    loadOrder() {
      this.order = common_family.family.getOrderById(this.orderId) || {};
    },
    markDone() {
      const next = common_family.family.updateOrderStatus(this.orderId, "done");
      if (next) {
        this.order = next;
        common_vendor.index.showToast({
          title: "已归档到已完成",
          icon: "success"
        });
      }
    },
    reorder() {
      if (!this.order.id)
        return;
      const cart = this.order.items.map((item) => ({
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
    a: $data.order.id
  }, $data.order.id ? {
    b: common_assets._imports_0$9,
    c: common_vendor.o((...args) => $options.reorder && $options.reorder(...args), "66")
  } : {}, {
    d: $data.order.id
  }, $data.order.id ? common_vendor.e({
    e: common_assets._imports_1$5,
    f: common_vendor.t($data.order.statusText),
    g: common_vendor.t($data.order.status === "done" ? "这餐已经归档，可继续再来一单。" : "订单已提交，家里人现在可以看到这份餐单。"),
    h: common_vendor.t($options.diningSummary),
    i: common_vendor.t($options.diningPreferences),
    j: common_assets._imports_2$4,
    k: common_assets._imports_3$4,
    l: common_vendor.p({
      padding: "50rpx 40rpx",
      ["line-right"]: true,
      bgcolor: "#f6f6f6"
    }),
    m: common_vendor.f($data.order.items, (item, index, i0) => {
      return {
        a: common_vendor.t(item.sname),
        b: common_vendor.t($options.materialsText(item.materials)),
        c: common_vendor.t(item.quantity),
        d: common_vendor.t(item.price),
        e: index
      };
    }),
    n: common_vendor.t($data.order.payment),
    o: common_vendor.t($data.order.total_fee),
    p: common_vendor.p({
      padding: "0 40rpx",
      ["line-right"]: true,
      bgcolor: "#f6f6f6"
    }),
    q: common_vendor.t($data.order.created_at),
    r: common_vendor.t($data.order.pickup_type),
    s: common_vendor.t($data.order.pickup_no),
    t: common_vendor.t($data.order.no),
    v: common_vendor.t($data.order.remarks || "无"),
    w: common_vendor.p({
      padding: "30rpx 40rpx",
      last: true,
      bgcolor: "#f6f6f6"
    }),
    x: $data.order.status !== "done"
  }, $data.order.status !== "done" ? {
    y: common_assets._imports_4,
    z: common_vendor.o((...args) => $options.markDone && $options.markDone(...args), "a5")
  } : {}) : {
    A: common_assets._imports_5
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-6b23c96c"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/order/detail.js.map
