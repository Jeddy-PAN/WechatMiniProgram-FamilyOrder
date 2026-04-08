"use strict";
const common_vendor = require("../../../../common/vendor.js");
const store_index = require("../../../../store/index.js");
const common_assets = require("../../../../common/assets.js");
const Actions = () => "../actions/actions.js";
const _sfc_main = {
  components: {
    Actions
  },
  props: {
    cart: {
      type: Array,
      default: () => []
    }
  },
  computed: {
    appStore() {
      return store_index.useAppStore();
    },
    orderType() {
      return this.appStore.orderType;
    }
  },
  methods: {
    open() {
      this.$refs.popup.open();
    },
    close() {
      this.$refs.popup.close();
    },
    change({ show }) {
      this.$emit("change", show);
    },
    add(item) {
      this.$emit("add", item);
    },
    minus(item) {
      this.$emit("minus", item);
    },
    clear() {
      common_vendor.index.showModal({
        content: "清空购物车？",
        confirmColor: "#7ead83",
        success: (res) => {
          if (res.confirm) {
            this.$emit("clear");
          }
        }
      });
    }
  }
};
if (!Array) {
  const _component_actions = common_vendor.resolveComponent("actions");
  const _easycom_uni_popup2 = common_vendor.resolveComponent("uni-popup");
  (_component_actions + _easycom_uni_popup2)();
}
const _easycom_uni_popup = () => "../../../../components/uni-popup/uni-popup.js";
if (!Math) {
  _easycom_uni_popup();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.t($options.orderType === "takeout" ? "打包带走" : "在家吃"),
    b: common_assets._imports_0$14,
    c: common_vendor.o((...args) => $options.clear && $options.clear(...args), "25"),
    d: common_vendor.f($props.cart, (item, index, i0) => {
      return common_vendor.e({
        a: item.image,
        b: common_vendor.t(item.name),
        c: item.materials_text
      }, item.materials_text ? {
        d: common_vendor.t(item.materials_text)
      } : {}, {
        e: common_vendor.t(item.price),
        f: common_vendor.o(($event) => $options.add(item), index),
        g: common_vendor.o(($event) => $options.minus(item), index),
        h: "3a553661-1-" + i0 + ",3a553661-0",
        i: common_vendor.p({
          number: item.number
        }),
        j: index
      });
    }),
    e: common_vendor.sr("popup", "3a553661-0"),
    f: common_vendor.o($options.change, "eb"),
    g: common_vendor.p({
      type: "bottom"
    })
  };
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-3a553661"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/pages/index/components/cart-popup/cart-popup.js.map
