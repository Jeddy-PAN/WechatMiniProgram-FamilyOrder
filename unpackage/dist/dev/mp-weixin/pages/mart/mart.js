"use strict";
const common_vendor = require("../../common/vendor.js");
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
    const categories = await this.$api("categories");
    this.recommendList = categories.reduce((acc, category) => acc.concat(category.products.slice(0, 2)), []).slice(0, 6);
    this.restoreCart();
  },
  onShow() {
    this.restoreCart();
  },
  methods: {
    restoreCart() {
      const cart = common_vendor.index.getStorageSync("cart");
      this.cart = Array.isArray(cart) ? cart : [];
    },
    syncCart() {
      common_vendor.index.setStorageSync("cart", this.cart);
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
      const index = this.cart.findIndex((item) => {
        if (!product.is_single) {
          return item.id === product.id && item.materials_text === product.materials_text;
        }
        return item.id === product.id;
      });
      if (index > -1) {
        this.cart[index].number += product.number || 1;
        this.syncCart();
        return;
      }
      this.cart.push({
        id: product.id,
        cate_id: product.category_id,
        name: product.name,
        price: product.price,
        number: product.number || 1,
        image: this.getProductImage(product),
        is_single: product.is_single,
        materials_text: product.materials_text || ""
      });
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
      let index;
      if (product.is_single) {
        index = this.cart.findIndex((item) => item.id === product.id);
      } else {
        index = this.cart.findIndex((item) => item.id === product.id && item.materials_text === product.materials_text);
      }
      if (index < 0)
        return;
      this.cart[index].number -= 1;
      if (this.cart[index].number <= 0) {
        this.cart.splice(index, 1);
      }
      this.syncCart();
    },
    clearCart() {
      this.cart = [];
      this.syncCart();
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
        d: common_vendor.t(product.price),
        e: common_vendor.o(($event) => $options.handleRecommendAction(product), index),
        f: index,
        g: common_vendor.o(($event) => $options.showProductDetailModal(product), index)
      };
    }),
    b: common_vendor.p({
      text: "暂时没有更多推荐了，去点餐页看看完整菜单吧",
      visible: true
    }),
    c: common_vendor.o($options.closeProductDetailModal, "56"),
    d: common_vendor.o($options.handleAddToCartInModal, "5a"),
    e: common_vendor.p({
      product: $data.product,
      visible: $data.productModalVisible
    }),
    f: common_vendor.o($options.handleAddToCart, "71"),
    g: common_vendor.o($options.handleMinusFromCart, "55"),
    h: common_vendor.o($options.clearCart, "f1"),
    i: common_vendor.o($options.pay, "d8"),
    j: common_vendor.p({
      cart: $data.cart
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/mart/mart.js.map
