"use strict";
const common_vendor = require("../../common/vendor.js");
const common_cart = require("../../common/cart.js");
const ProductModal = () => "../index/components/product-modal/product-modal.js";
const CartBar = () => "../index/components/cartbar/cartbar.js";
const _sfc_main = {
  components: {
    ProductModal,
    CartBar
  },
  data() {
    return {
      recommendList: [],
      cart: [],
      product: {},
      productModalVisible: false
    };
  },
  async onLoad() {
    await this.loadRecommendList();
    this.restoreCart();
  },
  async onShow() {
    await this.loadRecommendList();
    this.restoreCart();
  },
  methods: {
    getTodayKey() {
      const now = /* @__PURE__ */ new Date();
      const year = now.getFullYear();
      const month = `${now.getMonth() + 1}`.padStart(2, "0");
      const day = `${now.getDate()}`.padStart(2, "0");
      return `${year}-${month}-${day}`;
    },
    createSeed(text = "") {
      let hash = 0;
      for (let index = 0; index < text.length; index += 1) {
        hash = (hash * 131 + text.charCodeAt(index)) % 2147483647;
      }
      return hash;
    },
    async loadRecommendList() {
      const categories = await this.$api("categories");
      const dateKey = this.getTodayKey();
      const products = categories.reduce((acc, category) => acc.concat(category.products || []), []);
      this.recommendList = products.filter((product) => product && product.id).map((product, index) => ({
        product,
        seed: this.createSeed(`${dateKey}-${product.id}-${index}`)
      })).sort((a, b) => a.seed - b.seed).slice(0, 6).map((item) => item.product);
    },
    restoreCart() {
      this.cart = common_cart.restoreCart();
    },
    syncCart() {
      this.cart = common_cart.syncCart(this.cart);
    },
    getProductImage(product) {
      if (product.images && product.images.length) {
        return product.images[0].url;
      }
      return product.image || "";
    },
    showProductDetailModal(product) {
      this.product = product;
      this.productModalVisible = true;
    },
    closeProductDetailModal() {
      this.productModalVisible = false;
      this.product = {};
    },
    handleRecommendAction(product) {
      if (product.is_single) {
        this.handleAddToCart(product);
        common_vendor.index.showToast({
          title: "已加入购物车",
          icon: "success"
        });
        return;
      }
      this.showProductDetailModal(product);
    },
    handleAddToCart(product) {
      const nextProduct = {
        ...product,
        images: product.images && product.images.length ? product.images : [{ url: this.getProductImage(product) }]
      };
      this.cart = common_cart.addToCart(this.cart, nextProduct);
      this.syncCart();
    },
    handleAddToCartInModal(product) {
      this.handleAddToCart(product);
      this.closeProductDetailModal();
      common_vendor.index.showToast({
        title: "已加入购物车",
        icon: "success"
      });
    },
    handleMinusFromCart(product) {
      this.cart = common_cart.minusFromCart(this.cart, product);
      this.syncCart();
    },
    clearCart() {
      this.cart = common_cart.clearCart();
      this.syncCart();
    },
    productSummary(product) {
      if (product.recipe_text) {
        return "查看做法";
      }
      if (Array.isArray(product.materials) && product.materials.length) {
        return "可调整";
      }
      return "家庭菜谱";
    },
    pay() {
      if (!this.cart.length) {
        common_vendor.index.showToast({
          title: "先选几道菜",
          icon: "none"
        });
        return;
      }
      this.syncCart();
      common_vendor.index.navigateTo({
        url: "/pages/pay/pay"
      });
    }
  }
};
if (!Array) {
  const _easycom_nomore2 = common_vendor.resolveComponent("nomore");
  const _component_product_modal = common_vendor.resolveComponent("product-modal");
  const _component_cart_bar = common_vendor.resolveComponent("cart-bar");
  (_easycom_nomore2 + _component_product_modal + _component_cart_bar)();
}
const _easycom_nomore = () => "../../components/nomore/nomore.js";
if (!Math) {
  _easycom_nomore();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.recommendList, (product, index, i0) => {
      return {
        a: product.images[0].url,
        b: common_vendor.t(product.name),
        c: common_vendor.t(product.description),
        d: common_vendor.t($options.productSummary(product)),
        e: common_vendor.o(($event) => $options.handleRecommendAction(product), index),
        f: index,
        g: common_vendor.o(($event) => $options.showProductDetailModal(product), index)
      };
    }),
    b: common_vendor.p({
      text: "暂时没有更多推荐了，去点餐页看看完整菜单吧",
      visible: true
    }),
    c: common_vendor.o($options.closeProductDetailModal, "e2"),
    d: common_vendor.o($options.handleAddToCartInModal, "70"),
    e: common_vendor.p({
      product: $data.product,
      visible: $data.productModalVisible
    }),
    f: common_vendor.o($options.handleAddToCart, "0d"),
    g: common_vendor.o($options.handleMinusFromCart, "83"),
    h: common_vendor.o($options.clearCart, "2c"),
    i: common_vendor.o($options.pay, "f4"),
    j: common_vendor.p({
      cart: $data.cart
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/mart/mart.js.map
