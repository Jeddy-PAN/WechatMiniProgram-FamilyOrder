"use strict";
const common_vendor = require("../../../../common/vendor.js");
const common_assets = require("../../../../common/assets.js");
const HISTORY_STORAGE_KEY = "search_history";
const HISTORY_LIMIT = 20;
const HISTORY_DISPLAY_LIMIT = 8;
const HOT_RECOMMEND_LIMIT = 6;
const _sfc_main = {
  name: "Search",
  props: {
    show: {
      type: Boolean,
      default: false
    },
    categories: {
      type: Array,
      default: () => []
    }
  },
  data() {
    return {
      tranStyles: {
        width: "100%",
        position: "absolute",
        top: 0,
        left: 0,
        bottom: 0,
        backgroundColor: "#fff",
        zIndex: 998
      },
      historySearch: [],
      keyword: "",
      result: [],
      inputFocus: false,
      searchTimer: null
    };
  },
  computed: {
    trimmedKeyword() {
      return typeof this.keyword === "string" ? this.keyword.trim() : "";
    },
    allProducts() {
      return this.categories.reduce((acc, category) => acc.concat(category.products || []), []);
    },
    displayHistorySearch() {
      return this.historySearch.slice(0, HISTORY_DISPLAY_LIMIT);
    },
    hotSearch() {
      const dateKey = this.getTodayKey();
      return this.allProducts.filter((product) => product && product.id).map((product, index) => ({
        product,
        seed: this.createSeed(`${dateKey}-${product.id}-${index}`)
      })).sort((a, b) => a.seed - b.seed).slice(0, HOT_RECOMMEND_LIMIT).map((item) => item.product);
    },
    showRecommendSections() {
      return !this.trimmedKeyword;
    },
    showEmptyState() {
      return !!this.trimmedKeyword && !this.result.length;
    }
  },
  watch: {
    show(val) {
      if (val) {
        this.refreshHistorySearch();
        this.$nextTick(() => {
          setTimeout(() => {
            this.inputFocus = true;
          }, 50);
        });
        return;
      }
      this.inputFocus = false;
      this.clearSearchState();
    },
    categories() {
      if (this.trimmedKeyword) {
        this.scheduleSearch(this.trimmedKeyword);
      }
    }
  },
  beforeUnmount() {
    this.clearSearchTimer();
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
    clearSearchTimer() {
      if (this.searchTimer) {
        clearTimeout(this.searchTimer);
        this.searchTimer = null;
      }
    },
    clearSearchState() {
      this.clearSearchTimer();
      this.keyword = "";
      this.result = [];
    },
    refreshHistorySearch() {
      const history = common_vendor.index.getStorageSync(HISTORY_STORAGE_KEY);
      this.historySearch = Array.isArray(history) ? history.filter((item) => item && item.productId && item.productName).slice(0, HISTORY_LIMIT) : [];
    },
    persistHistorySearch() {
      common_vendor.index.setStorageSync(HISTORY_STORAGE_KEY, this.historySearch.slice(0, HISTORY_LIMIT));
    },
    findProductById(productId) {
      const targetId = `${productId || ""}`.trim();
      if (!targetId) {
        return null;
      }
      return this.allProducts.find((product) => `${product.id || ""}`.trim() === targetId) || null;
    },
    saveHistory(product) {
      if (!product || !product.id || !product.name) {
        return;
      }
      const historyRecord = {
        productId: `${product.id}`.trim(),
        productName: product.name,
        image: product.images && product.images[0] ? product.images[0].url : "",
        updatedAt: Date.now()
      };
      const nextHistory = this.historySearch.filter((item) => item.productId !== historyRecord.productId);
      this.historySearch = [historyRecord, ...nextHistory].slice(0, HISTORY_LIMIT);
      this.persistHistorySearch();
    },
    hide() {
      this.inputFocus = false;
      this.clearSearchState();
      this.$emit("hide");
    },
    handleChoose(item, source = "search") {
      let targetProduct = null;
      if (source === "history") {
        targetProduct = this.findProductById(item.productId);
      } else {
        targetProduct = item;
      }
      if (!targetProduct) {
        if (source === "history") {
          this.historySearch = this.historySearch.filter((historyItem) => historyItem.productId !== item.productId);
          this.persistHistorySearch();
        }
        common_vendor.index.showToast({
          title: "菜品暂不可用",
          icon: "none"
        });
        return;
      }
      this.saveHistory(targetProduct);
      this.hide();
      this.$emit("choose", targetProduct);
    },
    handleKeywordInput(e) {
      const { value } = e.detail;
      this.keyword = value;
      this.scheduleSearch(value);
    },
    submitSearch() {
      if (!this.trimmedKeyword) {
        this.result = [];
        return;
      }
      this.clearSearchTimer();
      this.runSearch(this.trimmedKeyword);
    },
    scheduleSearch(keyword) {
      this.clearSearchTimer();
      const normalizedKeyword = `${keyword || ""}`.trim();
      if (!normalizedKeyword) {
        this.result = [];
        return;
      }
      this.searchTimer = setTimeout(() => {
        this.runSearch(normalizedKeyword);
      }, 120);
    },
    getSearchScore(product, keyword) {
      const normalizedKeyword = keyword.toLowerCase();
      const productName = `${product.name || ""}`.toLowerCase();
      const description = `${product.description || ""}`.toLowerCase();
      const recipeText = `${product.recipe_text || ""}`.toLowerCase();
      const labels = Array.isArray(product.labels) ? product.labels.map((label) => label.name).join(" ").toLowerCase() : "";
      const haystack = [productName, description, recipeText, labels].join(" ");
      if (!haystack.includes(normalizedKeyword)) {
        return 0;
      }
      if (productName === normalizedKeyword) {
        return 400;
      }
      if (productName.startsWith(normalizedKeyword)) {
        return 300;
      }
      if (productName.includes(normalizedKeyword)) {
        return 200;
      }
      if (labels.includes(normalizedKeyword)) {
        return 100;
      }
      if (description.includes(normalizedKeyword)) {
        return 80;
      }
      return 60;
    },
    runSearch(keyword) {
      const normalizedKeyword = `${keyword || ""}`.trim();
      if (!normalizedKeyword) {
        this.result = [];
        return;
      }
      this.result = this.allProducts.map((product) => ({
        product,
        score: this.getSearchScore(product, normalizedKeyword)
      })).filter((item) => item.score > 0).sort((a, b) => b.score - a.score).map((item) => item.product);
    },
    confirmClearHistory() {
      if (!this.historySearch.length) {
        return;
      }
      common_vendor.index.showModal({
        title: "清空历史搜索",
        content: "确认清空所有历史搜索记录吗？",
        success: (res) => {
          if (!res.confirm) {
            return;
          }
          this.historySearch = [];
          common_vendor.index.removeStorageSync(HISTORY_STORAGE_KEY);
        }
      });
    },
    clear() {
      this.clearSearchTimer();
      this.keyword = "";
      this.result = [];
      this.$nextTick(() => {
        this.inputFocus = true;
      });
    },
    resultSummary(item) {
      if (item.recipe_text) {
        return "查看做法";
      }
      if (Array.isArray(item.materials) && item.materials.length) {
        return "可调整";
      }
      return "家庭菜谱";
    }
  }
};
if (!Array) {
  const _easycom_uni_transition2 = common_vendor.resolveComponent("uni-transition");
  _easycom_uni_transition2();
}
const _easycom_uni_transition = () => "../../../../components/uni-transition/uni-transition.js";
if (!Math) {
  _easycom_uni_transition();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_assets._imports_0$7,
    b: common_vendor.o((...args) => $options.hide && $options.hide(...args), "f0"),
    c: common_assets._imports_1$2,
    d: $data.inputFocus,
    e: common_vendor.o([($event) => $data.keyword = $event.detail.value, (...args) => $options.handleKeywordInput && $options.handleKeywordInput(...args)], "b0"),
    f: common_vendor.o((...args) => $options.submitSearch && $options.submitSearch(...args), "ca"),
    g: $data.keyword,
    h: $data.keyword
  }, $data.keyword ? {
    i: common_assets._imports_2$3,
    j: common_vendor.o((...args) => $options.clear && $options.clear(...args), "91")
  } : {}, {
    k: common_vendor.o((...args) => $options.submitSearch && $options.submitSearch(...args), "49"),
    l: $options.showRecommendSections
  }, $options.showRecommendSections ? common_vendor.e({
    m: $options.displayHistorySearch.length
  }, $options.displayHistorySearch.length ? {
    n: common_assets._imports_0$6,
    o: common_vendor.o((...args) => $options.confirmClearHistory && $options.confirmClearHistory(...args), "91"),
    p: common_vendor.f($options.displayHistorySearch, (item, index, i0) => {
      return {
        a: common_vendor.t(item.productName),
        b: index,
        c: common_vendor.o(($event) => $options.handleChoose(item, "history"), index)
      };
    })
  } : {}, {
    q: $options.hotSearch.length
  }, $options.hotSearch.length ? {
    r: common_vendor.f($options.hotSearch, (item, index, i0) => {
      return {
        a: common_vendor.t(item.name),
        b: index,
        c: common_vendor.o(($event) => $options.handleChoose(item, "hot"), index)
      };
    })
  } : {}) : $options.showEmptyState ? {} : {
    t: common_vendor.f($data.result, (item, index, i0) => {
      return {
        a: item.images[0].url,
        b: common_vendor.t(item.name),
        c: common_vendor.t($options.resultSummary(item)),
        d: index,
        e: common_vendor.o(($event) => $options.handleChoose(item, "search"), index)
      };
    })
  }, {
    s: $options.showEmptyState,
    v: common_vendor.p({
      ["mode-class"]: ["slide-left"],
      styles: $data.tranStyles,
      show: $props.show
    })
  });
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-d054d59e"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/pages/index/components/search/search.js.map
