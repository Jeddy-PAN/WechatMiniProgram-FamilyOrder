"use strict";
const common_vendor = require("../../common/vendor.js");
const store_index = require("../../store/index.js");
const common_cart = require("../../common/cart.js");
const common_assets = require("../../common/assets.js");
const Actions = () => "./components/actions/actions.js";
const ProductModal = () => "./components/product-modal/product-modal.js";
const CartBar = () => "./components/cartbar/cartbar.js";
const Search = () => "./components/search/search.js";
const _sfc_main = {
  components: {
    Actions,
    ProductModal,
    CartBar,
    Search
  },
  data() {
    return {
      categories: [],
      cart: [],
      product: {},
      currentCategoryId: 0,
      notices: [],
      ads: ["/static/images/home/home_pic_meal1.jpg", "/static/images/home/home_pic_meal2.jpg", "/static/images/home/home_pic_meal3.jpg"],
      productModalVisible: false,
      productsScrollTop: 0,
      showSearch: false,
      hasInitialized: false
    };
  },
  computed: {
    appStore() {
      return store_index.useAppStore();
    },
    orderType() {
      return this.appStore.orderType;
    },
    selectedDiningMembers() {
      return this.appStore.familyMembers.filter((member) => this.appStore.selectedDiningMemberIds.includes(member.id));
    },
    diningSummary() {
      const names = this.selectedDiningMembers.map((member) => member.name);
      if (!names.length) {
        return `1人用餐：${this.appStore.currentMember ? this.appStore.currentMember.name : "微信用户"}`;
      }
      return `${names.length}人用餐：${names.join("、")}`;
    },
    productCartNum() {
      return (id) => this.cart.reduce((acc, cur) => {
        if (cur.id === id) {
          return acc + cur.number;
        }
        return acc;
      }, 0);
    }
  },
  async onLoad() {
    this.notices = await this.$api("notices");
    await this.loadCategories();
    this.restoreCart();
    this.hasInitialized = true;
  },
  async onShow() {
    if (!this.hasInitialized) {
      return;
    }
    await this.loadCategories();
    this.restoreCart();
  },
  methods: {
    async loadCategories() {
      this.categories = await this.$api("categories");
      if (!this.categories.length) {
        this.currentCategoryId = 0;
        return;
      }
      if (!this.categories.some((category) => category.id === this.currentCategoryId)) {
        this.currentCategoryId = this.categories[0].id;
      }
      this.$nextTick(() => this.calcSize());
    },
    restoreCart() {
      this.cart = common_cart.restoreCart();
    },
    syncCart() {
      this.cart = common_cart.syncCart(this.cart);
    },
    selectDiningMembers() {
      common_vendor.index.navigateTo({
        url: "/pages/addresses/addresses?mode=select-dining"
      });
    },
    switchOrderType(type) {
      this.appStore.SET_ORDER_TYPE(type);
    },
    handleAddToCart(product) {
      this.cart = common_cart.addToCart(this.cart, product);
      this.syncCart();
    },
    handleMinusFromCart(product) {
      this.cart = common_cart.minusFromCart(this.cart, product);
      this.syncCart();
    },
    showProductDetailModal(product) {
      this.product = product;
      this.productModalVisible = true;
    },
    handleAddToCartInModal(product) {
      this.handleAddToCart(product);
      this.closeProductDetailModal();
    },
    closeProductDetailModal() {
      this.productModalVisible = false;
      this.product = {};
    },
    clearCart() {
      this.cart = common_cart.clearCart();
      this.syncCart();
    },
    productSummary(product) {
      if (product.recipe_text) {
        return "查看用料与做法";
      }
      if (Array.isArray(product.materials) && product.materials.length) {
        return "可调整做法";
      }
      return "家庭菜谱";
    },
    handleMenuSelected(id) {
      const current = this.categories.find((item) => item.id === id);
      if (!current)
        return;
      this.productsScrollTop = current.top;
      this.$nextTick(() => {
        this.currentCategoryId = id;
      });
    },
    productsScroll({ detail }) {
      const { scrollTop } = detail;
      const tabs = this.categories.filter((item) => item.top <= scrollTop).reverse();
      if (tabs.length > 0) {
        this.currentCategoryId = tabs[0].id;
      }
    },
    calcSize() {
      if (!this.categories.length) {
        return;
      }
      const query = common_vendor.index.createSelectorQuery().in(this);
      query.select("#ads").boundingClientRect();
      this.categories.forEach((item) => {
        query.select(`#products-${item.id}`).boundingClientRect();
      });
      query.exec((rects) => {
        if (!Array.isArray(rects) || !rects.length) {
          return;
        }
        let height = Math.floor(rects[0] && rects[0].height || 0);
        this.categories.forEach((item, index) => {
          const rect = rects[index + 1];
          const sectionHeight = Math.floor(rect && rect.height || 0);
          this.$set(item, "top", height);
          height += sectionHeight;
          this.$set(item, "bottom", height);
        });
      });
    },
    pay() {
      if (!this.cart.length) {
        common_vendor.index.showToast({
          title: "先选几道菜",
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
      this.syncCart();
      common_vendor.index.navigateTo({
        url: "/pages/pay/pay"
      });
    }
  }
};
if (!Array) {
  const _component_actions = common_vendor.resolveComponent("actions");
  const _component_product_modal = common_vendor.resolveComponent("product-modal");
  const _component_cart_bar = common_vendor.resolveComponent("cart-bar");
  const _component_search = common_vendor.resolveComponent("search");
  (_component_actions + _component_product_modal + _component_cart_bar + _component_search)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_assets._imports_1$2,
    b: common_vendor.o(($event) => $data.showSearch = true, "e7"),
    c: $options.orderType === "takein" ? "/static/images/common/star_normal.png" : "/static/images/order/order_icon_address.png",
    d: common_vendor.t($options.diningSummary),
    e: common_assets._imports_0$1,
    f: common_vendor.o((...args) => $options.selectDiningMembers && $options.selectDiningMembers(...args), "04"),
    g: $options.orderType === "takein" ? 1 : "",
    h: common_vendor.o(($event) => $options.switchOrderType("takein"), "bd"),
    i: $options.orderType === "takeout" ? 1 : "",
    j: common_vendor.o(($event) => $options.switchOrderType("takeout"), "a9"),
    k: common_vendor.f($data.notices, (notice, index, i0) => {
      return {
        a: notice.image,
        b: common_vendor.t(notice.content),
        c: index
      };
    }),
    l: common_vendor.f($data.categories, (category, index, i0) => {
      return {
        a: category.category_image_url,
        b: common_vendor.t(category.name),
        c: common_vendor.o(($event) => $options.handleMenuSelected(category.id), index),
        d: $data.currentCategoryId === category.id ? 1 : "",
        e: index
      };
    }),
    m: common_vendor.f($data.ads, (ad, index, i0) => {
      return {
        a: ad,
        b: index
      };
    }),
    n: common_vendor.f($data.categories, (category, index, i0) => {
      return {
        a: common_vendor.t(category.name),
        b: common_vendor.f(category.products, (product, key, i1) => {
          return {
            a: product.images[0].url,
            b: common_vendor.t(product.name),
            c: common_vendor.f(product.labels, (label, k2, i2) => {
              return {
                a: common_vendor.t(label.name),
                b: label.label_color,
                c: _ctx.$util.hexToRgba(label.label_color, 0.2),
                d: label.id
              };
            }),
            d: common_vendor.t(product.description),
            e: common_vendor.t($options.productSummary(product)),
            f: common_vendor.o(($event) => $options.showProductDetailModal(product), key),
            g: common_vendor.o(($event) => $options.handleAddToCart(product), key),
            h: common_vendor.o(($event) => $options.handleMinusFromCart(product), key),
            i: "74a6becf-0-" + i0 + "-" + i1,
            j: common_vendor.p({
              ["materials-btn"]: !product.is_single,
              number: $options.productCartNum(product.id)
            }),
            k: key,
            l: common_vendor.o(($event) => $options.showProductDetailModal(product), key)
          };
        }),
        c: index,
        d: "products-" + category.id
      };
    }),
    o: $data.productsScrollTop,
    p: common_vendor.o((...args) => $options.productsScroll && $options.productsScroll(...args), "cd"),
    q: common_vendor.o($options.closeProductDetailModal, "e7"),
    r: common_vendor.o($options.handleAddToCartInModal, "27"),
    s: common_vendor.p({
      product: $data.product,
      visible: $data.productModalVisible
    }),
    t: common_vendor.o($options.handleAddToCart, "48"),
    v: common_vendor.o($options.handleMinusFromCart, "a2"),
    w: common_vendor.o($options.clearCart, "a5"),
    x: common_vendor.o($options.pay, "46"),
    y: common_vendor.p({
      cart: $data.cart
    }),
    z: common_vendor.o(($event) => $data.showSearch = false, "5e"),
    A: common_vendor.o($options.showProductDetailModal, "8a"),
    B: common_vendor.p({
      show: $data.showSearch,
      categories: $data.categories
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/index/index.js.map
