"use strict";
const common_vendor = require("../../common/vendor.js");
const store_index = require("../../store/index.js");
const common_family = require("../../common/family.js");
const _sfc_main = {
  data() {
    return {
      cart: []
    };
  },
  computed: {
    appStore() {
      return store_index.useAppStore();
    },
    currentMember() {
      return this.appStore.currentMember;
    },
    selectedDiningMembers() {
      return this.appStore.familyMembers.filter((member) => this.appStore.selectedDiningMemberIds.includes(member.id));
    },
    orderType() {
      return this.appStore.orderType;
    },
    remark() {
      return this.appStore.remark;
    },
    cartNum() {
      return this.cart.reduce((acc, cur) => acc + cur.number, 0);
    },
    cartAmount() {
      return this.cart.reduce((acc, cur) => acc + cur.number * Number(cur.price), 0).toFixed(2);
    },
    modeText() {
      return this.orderType === "takeout" ? "打包带走，适合晚点吃或顺手带走。" : "在家吃，默认按家庭用餐节奏准备。";
    },
    diningCountText() {
      return `${this.selectedDiningMembers.length || 1}人用餐`;
    },
    diningNamesText() {
      if (!this.selectedDiningMembers.length) {
        return this.currentMember ? this.currentMember.name : "微信用户";
      }
      return this.selectedDiningMembers.map((member) => member.name).join("、");
    },
    preferencesText() {
      const preferences = this.selectedDiningMembers.map((member) => member.preferences).filter(Boolean);
      return preferences.length ? preferences.join("；") : "暂未设置";
    }
  },
  onShow() {
    const cart = common_vendor.index.getStorageSync("cart");
    this.cart = Array.isArray(cart) ? cart : [];
  },
  methods: {
    materialsText(item) {
      return item.materials_text || "";
    },
    chooseDiningMembers() {
      common_vendor.index.navigateTo({
        url: "/pages/addresses/addresses?mode=select-dining"
      });
    },
    goRemark() {
      common_vendor.index.navigateTo({
        url: "/pages/pay/remark"
      });
    },
    submitOrder() {
      if (!this.cart.length) {
        common_vendor.index.showToast({
          title: "购物车还是空的",
          icon: "none"
        });
        return;
      }
      if (!this.selectedDiningMembers.length) {
        common_vendor.index.showToast({
          title: "先选择用餐成员",
          icon: "none"
        });
        return;
      }
      const order = common_family.family.createOrder({
        cart: this.cart,
        member: this.currentMember,
        diningMembers: this.selectedDiningMembers,
        remark: this.remark,
        diningMode: this.orderType
      });
      common_vendor.index.removeStorageSync("cart");
      this.cart = [];
      common_vendor.index.showToast({
        title: "订单已提交",
        icon: "success"
      });
      setTimeout(() => {
        common_vendor.index.redirectTo({
          url: `/pages/order/detail?id=${order.id}`
        });
      }, 300);
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t($options.diningCountText),
    b: common_vendor.t($options.diningNamesText),
    c: common_vendor.o((...args) => $options.chooseDiningMembers && $options.chooseDiningMembers(...args), "8b"),
    d: common_vendor.t($options.modeText),
    e: common_vendor.t($options.cartNum),
    f: common_vendor.f($data.cart, (item, index, i0) => {
      return common_vendor.e({
        a: common_vendor.t(item.name),
        b: $options.materialsText(item)
      }, $options.materialsText(item) ? {
        c: common_vendor.t($options.materialsText(item))
      } : {}, {
        d: common_vendor.t(item.number),
        e: common_vendor.t(item.price),
        f: index
      });
    }),
    g: common_vendor.t($options.remark || "写一下口味和特殊要求"),
    h: common_vendor.o((...args) => $options.goRemark && $options.goRemark(...args), "83"),
    i: common_vendor.t($options.cartNum),
    j: common_vendor.t($options.cartAmount),
    k: common_vendor.t($options.preferencesText),
    l: common_vendor.t($options.cartAmount),
    m: common_vendor.o((...args) => $options.submitOrder && $options.submitOrder(...args), "23")
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-3a7adb9e"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/pay/pay.js.map
