"use strict";
const common_vendor = require("../../common/vendor.js");
const store_index = require("../../store/index.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      form: {
        name: "",
        gender: 0,
        phone: "",
        description: "",
        is_default: 0,
        complete_address: "",
        address: "",
        latitude: "",
        longitude: ""
      }
    };
  },
  onLoad({ id }) {
    if (id) {
      const address = store_index.useAppStore().addresses.find((item) => item.id == id);
      if (address) {
        this.form = address;
      }
    }
  },
  methods: {
    chooseLocation() {
      common_vendor.index.chooseLocation({
        success: (res) => {
          const { errMsg, address, latitude, longitude, name } = res;
          if (errMsg === "chooseLocation:ok") {
            this.form = Object.assign(this.form, {
              complete_address: address,
              latitude,
              longitude,
              address: name
            });
          }
        }
      });
    }
  }
};
if (!Array) {
  const _easycom_list_cell2 = common_vendor.resolveComponent("list-cell");
  _easycom_list_cell2();
}
const _easycom_list_cell = () => "../../components/list-cell/list-cell.js";
if (!Math) {
  _easycom_list_cell();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: $data.form.name,
    b: common_vendor.o(($event) => $data.form.name = $event.detail.value, "13"),
    c: common_vendor.p({
      padding: "30rpx"
    }),
    d: $data.form.gender ? "/static/images/common/gouxuankuang.png" : "/static/images/common/round-black-selected.png",
    e: common_vendor.o(($event) => $data.form.gender = !$data.form.gender, "8f"),
    f: !$data.form.gender ? "/static/images/common/gouxuankuang.png" : "/static/images/common/round-black-selected.png",
    g: common_vendor.o(($event) => $data.form.gender = !$data.form.gender, "cc"),
    h: common_vendor.p({
      padding: "30rpx"
    }),
    i: $data.form.phone,
    j: common_vendor.o(($event) => $data.form.phone = $event.detail.value, "be"),
    k: common_vendor.p({
      padding: "30rpx"
    }),
    l: common_vendor.o((...args) => $options.chooseLocation && $options.chooseLocation(...args), "04"),
    m: $data.form.address,
    n: common_vendor.o(($event) => $data.form.address = $event.detail.value, "c4"),
    o: common_assets._imports_0$7,
    p: common_vendor.p({
      padding: "30rpx"
    }),
    q: $data.form.description,
    r: common_vendor.o(($event) => $data.form.description = $event.detail.value, "f3"),
    s: common_vendor.p({
      padding: "30rpx"
    }),
    t: !$data.form.is_default ? "/static/images/common/gouxuankuang.png" : "/static/images/common/round-black-selected.png",
    v: common_vendor.o(($event) => $data.form.is_default = !$data.form.is_default, "80"),
    w: common_vendor.p({
      padding: "30rpx",
      last: true
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-9fee86e9"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/addresses/add.js.map
