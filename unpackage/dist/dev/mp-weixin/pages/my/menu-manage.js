"use strict";
const common_vendor = require("../../common/vendor.js");
const common_cloudData = require("../../common/cloud-data.js");
const _sfc_main = {
  data() {
    return {
      loading: false,
      categories: [],
      products: [],
      currentCategoryId: ""
    };
  },
  computed: {
    filteredProducts() {
      const products = this.currentCategoryId ? this.products.filter((product) => product.categoryId === this.currentCategoryId) : this.products;
      return [...products].sort((a, b) => {
        if ((a.sort || 0) !== (b.sort || 0)) {
          return (a.sort || 0) - (b.sort || 0);
        }
        return (a.name || "").localeCompare(b.name || "");
      });
    }
  },
  onShow() {
    this.loadData();
  },
  methods: {
    async loadData() {
      this.loading = true;
      try {
        const [categories, products] = await Promise.all([
          common_cloudData.listMenuCategories(),
          common_cloudData.listMenuProducts()
        ]);
        this.categories = categories.filter((category) => category.status === "enabled");
        this.products = products;
        if (this.currentCategoryId && !this.categories.some((category) => category.id === this.currentCategoryId)) {
          this.currentCategoryId = "";
        }
      } finally {
        this.loading = false;
      }
    },
    selectCategory(categoryId) {
      this.currentCategoryId = categoryId;
    },
    createProduct() {
      common_vendor.index.navigateTo({
        url: "/pages/my/menu-edit"
      });
    },
    editProduct(productId) {
      common_vendor.index.navigateTo({
        url: `/pages/my/menu-edit?id=${productId}`
      });
    },
    async toggleStatus(product) {
      const nextStatus = product.status === "enabled" ? "disabled" : "enabled";
      const confirmed = await new Promise((resolve) => {
        common_vendor.index.showModal({
          title: nextStatus === "enabled" ? "启用菜品" : "停用菜品",
          content: nextStatus === "enabled" ? "启用后该菜品会重新出现在点餐页。" : "停用后该菜品不会出现在点餐页，但仍保留在管理页。",
          success: (res) => resolve(!!res.confirm),
          fail: () => resolve(false)
        });
      });
      if (!confirmed) {
        return;
      }
      common_vendor.index.showLoading({
        title: "正在处理"
      });
      try {
        await common_cloudData.updateMenuProductStatus(product.id, nextStatus);
        await this.loadData();
        common_vendor.index.showToast({
          title: nextStatus === "enabled" ? "已启用" : "已停用",
          icon: "success"
        });
      } catch (error) {
        common_vendor.index.showToast({
          title: error.message || "状态更新失败",
          icon: "none"
        });
      } finally {
        common_vendor.index.hideLoading();
      }
    },
    async removeProduct(product) {
      const confirmed = await new Promise((resolve) => {
        common_vendor.index.showModal({
          title: "删除菜品",
          content: `确认删除“${product.name}”吗？删除后不可恢复。`,
          confirmColor: "#b46a55",
          success: (res) => resolve(!!res.confirm),
          fail: () => resolve(false)
        });
      });
      if (!confirmed) {
        return;
      }
      common_vendor.index.showLoading({
        title: "正在删除"
      });
      try {
        await common_cloudData.deleteMenuProduct(product.id);
        await this.loadData();
        common_vendor.index.showToast({
          title: "已删除",
          icon: "success"
        });
      } catch (error) {
        common_vendor.index.showToast({
          title: error.message || "删除失败",
          icon: "none"
        });
      } finally {
        common_vendor.index.hideLoading();
      }
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: $data.currentCategoryId === "" ? 1 : "",
    b: common_vendor.o(($event) => $options.selectCategory(""), "ad"),
    c: common_vendor.f($data.categories, (category, k0, i0) => {
      return {
        a: common_vendor.t(category.name),
        b: category.id,
        c: $data.currentCategoryId === category.id ? 1 : "",
        d: common_vendor.o(($event) => $options.selectCategory(category.id), category.id)
      };
    }),
    d: $data.loading
  }, $data.loading ? {} : !$options.filteredProducts.length ? {} : {
    f: common_vendor.f($options.filteredProducts, (product, k0, i0) => {
      return common_vendor.e({
        a: product.imageUrl,
        b: common_vendor.t(product.name),
        c: common_vendor.t(product.status === "enabled" ? "启用中" : "已停用"),
        d: product.status !== "enabled" ? 1 : "",
        e: common_vendor.t(product.categoryName || "未分类"),
        f: common_vendor.t(product.description || "暂无简介"),
        g: product.tagSummary
      }, product.tagSummary ? {
        h: common_vendor.t(product.tagSummary)
      } : {}, {
        i: product.optionSummary
      }, product.optionSummary ? {
        j: common_vendor.t(product.optionSummary)
      } : {}, {
        k: common_vendor.t(product.sort),
        l: common_vendor.o(($event) => $options.editProduct(product.id), product.id),
        m: common_vendor.t(product.status === "enabled" ? "停用" : "启用"),
        n: common_vendor.o(($event) => $options.toggleStatus(product), product.id),
        o: common_vendor.o(($event) => $options.removeProduct(product), product.id),
        p: product.id
      });
    })
  }, {
    e: !$options.filteredProducts.length,
    g: common_vendor.o((...args) => $options.createProduct && $options.createProduct(...args), "70")
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-575e27ad"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/menu-manage.js.map
