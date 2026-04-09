"use strict";
const common_vendor = require("../../../../common/vendor.js");
const common_assets = require("../../../../common/assets.js");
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
      hotSearch: [],
      historySearch: [],
      keyword: "",
      result: []
    };
  },
  async created() {
    this.hotSearch = await this.$api("hotSearch");
    this.historySearch = await this.$api("historySearch");
  },
  methods: {
    hide() {
      this.keyword = "";
      this.result = [];
      this.$emit("hide");
    },
    handleChoose(item, isSearch = false) {
      if (isSearch) {
        this.hide();
        this.$emit("choose", item);
        return;
      }
      this.categories.forEach((category) => {
        const found = category.products.find((product) => product.id === item.productId);
        if (found) {
          this.hide();
          this.$emit("choose", found);
        }
      });
    },
    handleKeywordInput(e) {
      const { value } = e.detail;
      if (!value) {
        this.result = [];
        return;
      }
      const result = [];
      this.categories.forEach((category) => {
        category.products.forEach((product) => {
          if (product.name.indexOf(value) > -1) {
            result.push(product);
          }
        });
      });
      setTimeout(() => {
        this.result = result;
      }, 200);
    },
    clear() {
      this.keyword = "";
      this.result = [];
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
    a: common_assets._imports_0$4,
    b: common_vendor.o([($event) => $data.keyword = $event.detail.value, (...args) => $options.handleKeywordInput && $options.handleKeywordInput(...args)], "b0"),
    c: $data.keyword,
    d: $data.keyword
  }, $data.keyword ? {
    e: common_assets._imports_1$7,
    f: common_vendor.o((...args) => $options.clear && $options.clear(...args), "d8")
  } : {}, {
    g: common_vendor.o((...args) => $options.hide && $options.hide(...args), "e1"),
    h: !$data.result.length
  }, !$data.result.length ? {
    i: common_assets._imports_0$13,
    j: common_vendor.f($data.historySearch, (item, index, i0) => {
      return {
        a: common_vendor.t(item.productName),
        b: index,
        c: common_vendor.o(($event) => $options.handleChoose(item), index)
      };
    }),
    k: common_vendor.f($data.hotSearch, (item, index, i0) => {
      return common_vendor.e({
        a: common_vendor.t(item.productName),
        b: item.nameImage
      }, item.nameImage ? {
        c: item.nameImage
      } : {}, {
        d: index,
        e: common_vendor.o(($event) => $options.handleChoose(item), index)
      });
    })
  } : {
    l: common_vendor.f($data.result, (item, index, i0) => {
      return {
        a: item.images[0].url,
        b: common_vendor.t(item.name),
        c: common_vendor.t($options.resultSummary(item)),
        d: index,
        e: common_vendor.o(($event) => $options.handleChoose(item, true), index)
      };
    })
  }, {
    m: common_vendor.p({
      ["mode-class"]: ["slide-left"],
      styles: $data.tranStyles,
      show: $props.show
    })
  });
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-d054d59e"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/pages/index/components/search/search.js.map
