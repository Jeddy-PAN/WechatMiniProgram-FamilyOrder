"use strict";
const common_vendor = require("../../../../common/vendor.js");
const common_assets = require("../../../../common/assets.js");
const Actions = () => "../actions/actions.js";
const _sfc_main = {
  name: "ProductModal",
  components: {
    Actions
  },
  props: {
    visible: {
      type: Boolean,
      default: false
    },
    product: {
      type: Object,
      default: () => ({})
    }
  },
  data() {
    return {
      productData: {}
    };
  },
  watch: {
    product(val) {
      this.productData = JSON.parse(JSON.stringify(val || {}));
      this.$set(this.productData, "number", 1);
    }
  },
  computed: {
    selectedMaterials() {
      if (!this.productData.is_single && this.productData.materials) {
        const materials = [];
        this.productData.materials.forEach(({ values }) => {
          values.forEach((value) => {
            if (value.is_selected) {
              materials.push(value.name);
            }
          });
        });
        return materials.length ? materials.join(", ") : "";
      }
      return "";
    },
    selectedExtraPrice() {
      if (!this.productData.materials) {
        return 0;
      }
      let total = 0;
      this.productData.materials.forEach(({ values }) => {
        values.forEach((value) => {
          if (value.is_selected) {
            total += Number(value.price || 0);
          }
        });
      });
      return total;
    },
    selectedPrice() {
      return (Number(this.productData.price || 0) + this.selectedExtraPrice).toFixed(2);
    },
    modalSummary() {
      if (this.productData.recipe_text) {
        return "家庭菜谱";
      }
      if (this.selectedMaterials) {
        return "已选做法";
      }
      return "默认做法";
    }
  },
  methods: {
    changeMaterialSelected(index, key) {
      const currentMaterial = this.productData.materials[index].values[key];
      if (!currentMaterial.is_exclusive) {
        if (currentMaterial.is_selected)
          return;
        this.productData.materials[index].values.forEach((value) => this.$set(value, "is_selected", 0));
        currentMaterial.is_selected = 1;
        this.productData.number = 1;
      } else {
        currentMaterial.is_selected = !currentMaterial.is_selected;
        this.productData.number = 1;
      }
    },
    add() {
      this.productData.number += 1;
    },
    minus() {
      if (this.productData.number === 1) {
        return;
      }
      this.productData.number -= 1;
    },
    addToCart() {
      const product = {
        ...this.productData,
        price: this.selectedPrice,
        materials_text: this.selectedMaterials
      };
      this.$emit("add-to-cart", product);
    }
  }
};
if (!Array) {
  const _component_actions = common_vendor.resolveComponent("actions");
  const _easycom_modal2 = common_vendor.resolveComponent("modal");
  (_component_actions + _easycom_modal2)();
}
const _easycom_modal = () => "../../../../components/modal/modal.js";
if (!Math) {
  _easycom_modal();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_assets._imports_0$11,
    b: common_assets._imports_1$6,
    c: common_vendor.o(($event) => _ctx.$emit("cancel"), "e1"),
    d: common_vendor.f($data.productData.images, (image, index, i0) => {
      return {
        a: image.url,
        b: index
      };
    }),
    e: common_vendor.t($data.productData.name),
    f: common_vendor.f($data.productData.labels, (label, index, i0) => {
      return {
        a: common_vendor.t(label.name),
        b: index,
        c: label.label_color,
        d: _ctx.$util.hexToRgba(label.label_color, 0.2)
      };
    }),
    g: common_vendor.t($data.productData.description),
    h: $data.productData.recipe_text
  }, $data.productData.recipe_text ? {
    i: common_vendor.t($data.productData.recipe_text)
  } : {}, {
    j: common_vendor.f($data.productData.materials, (material, index, i0) => {
      return {
        a: common_vendor.t(material.group_name),
        b: common_vendor.f(material.values, (value, key, i1) => {
          return {
            a: common_vendor.t(value.name),
            b: value.is_selected ? 1 : "",
            c: common_vendor.o(($event) => $options.changeMaterialSelected(index, key), key),
            d: key
          };
        }),
        c: index
      };
    }),
    k: common_vendor.t($options.modalSummary),
    l: common_vendor.t($options.selectedMaterials),
    m: $options.selectedMaterials,
    n: common_vendor.o($options.add, "ec"),
    o: common_vendor.o($options.minus, "92"),
    p: common_vendor.p({
      number: $data.productData.number
    }),
    q: common_vendor.o((...args) => $options.addToCart && $options.addToCart(...args), "42"),
    r: !$data.productData.is_single ? "250rpx" : "200rpx",
    s: common_vendor.p({
      show: $props.visible,
      custom: true,
      padding: "0",
      width: "90%",
      radius: "18rpx"
    })
  });
}
const Component = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-306a5518"]]);
wx.createComponent(Component);
//# sourceMappingURL=../../../../../.sourcemap/mp-weixin/pages/index/components/product-modal/product-modal.js.map
