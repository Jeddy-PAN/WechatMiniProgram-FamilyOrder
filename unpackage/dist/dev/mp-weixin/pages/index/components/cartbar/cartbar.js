"use strict";
const common_vendor = require("../../../../common/vendor.js");
const common_assets = require("../../../../common/assets.js");
const CartPopup = () => "../cart-popup/cart-popup.js";
const _sfc_main = {
  name: "CartBar",
  components: {
    CartPopup
  },
  props: {
    cart: {
      type: Array,
      default: () => []
    }
  },
  computed: {
    cartNum() {
      return this.cart.reduce((acc, cur) => acc + cur.number, 0);
    },
    cartPrice() {
      return this.cart.reduce((acc, cur) => acc + cur.number * Number(cur.price), 0).toFixed(2);
    }
  },
  data() {
    return {
      cartBarStyles: {
        position: "fixed",
        bottom: 0,
        width: "100%",
        zIndex: "995",
        height: "108rpx",
        backgroundColor: "#ffffff",
        borderTop: "1rpx solid #e6efe5",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 -12rpx 30rpx rgba(126, 173, 131, 0.12)"
      }
    };
  },
  methods: {
    details() {
      this.$refs.cartPopup.open();
    },
    add(product) {
      this.$emit("add", { ...product, number: 1 });
    },
    minus(product) {
      this.$emit("minus", product);
    },
    clear() {
      this.$emit("clear");
    },
    pay() {
      this.$emit("pay");
    }
  },
  watch: {
    cartNum(val) {
      if (!val) {
        this.$refs.cartPopup.close();
      }
    }
  }
};
if (!Array) {
  const _easycom_uni_transition2 = common_vendor.resolveComponent("uni-transition");
  const _component_cart_popup = common_vendor.resolveComponent("cart-popup");
  (_easycom_uni_transition2 + _component_cart_popup)();
}
const _easycom_uni_transition = () => "../../../../components/uni-transition/uni-transition.js";
if (!Math) {
  _easycom_uni_transition();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_0$13,
    b: common_vendor.t($options.cartNum),
    c: common_vendor.o((...args) => $options.details && $options.details(...args), "15"),
    d: common_vendor.t($options.cartPrice),
    e: common_vendor.o((...args) => $options.pay && $options.pay(...args), "8a"),
    f: common_vendor.p({
      ["mode-class"]: ["slide-bottom"],
      show: !!$options.cartNum,
      styles: $data.cartBarStyles
    }),
    g: common_vendor.sr("cartPopup", "b76bd2de-1"),
    h: common_vendor.o($options.add, "e8"),
    i: common_vendor.o($options.minus, "93"),
    j: common_vendor.o($options.clear, "30"),
    k: common_vendor.p({
      cart: $props.cart
    })
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-b76bd2de"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/pages/index/components/cartbar/cartbar.js.map
