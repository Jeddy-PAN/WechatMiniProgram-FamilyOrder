"use strict";
const common_vendor = require("../../common/vendor.js");
const store_index = require("../../store/index.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  computed: {
    appStore() {
      return store_index.useAppStore();
    },
    userInfo() {
      return this.appStore.userInfo;
    }
  },
  data() {
    return {
      benefits: [
        { title: "少油少盐", image: "/static/images/my/member_benefits/me_rights_icon_1jia1.png" },
        { title: "不吃香菜", image: "/static/images/my/member_benefits/me_rights_icon_qingshi.png" }
      ],
      disBenefits: [
        { title: "少辣", image: "/static/images/my/member_benefits/me_rights_icon_free_dis.png" },
        { title: "微辣", image: "/static/images/my/member_benefits/me_rights_icon_1jia1_dis.png" },
        { title: "多蔬菜", image: "/static/images/my/member_benefits/me_rights_icon_2jia1_dis.png" },
        { title: "多汤汁", image: "/static/images/my/member_benefits/me_rights_icon_qingshi_dis.png" },
        { title: "先上热菜", image: "/static/images/my/member_benefits/me_rights_icon_youxian_new_dis.png" },
        { title: "打包带走", image: "/static/images/my/member_benefits/me_rights_icon_waimai_new_dis.png" }
      ]
    };
  },
  methods: {
    member() {
      common_vendor.index.navigateTo({
        url: "/pages/my/member"
      });
    },
    memberBenefit() {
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
    a: common_vendor.t($options.userInfo.nickName),
    b: common_vendor.o((...args) => $options.member && $options.member(...args), "3a"),
    c: common_assets._imports_0$11,
    d: 60 / 299 * 100,
    e: common_vendor.f($data.benefits, (item, index, i0) => {
      return {
        a: item.image,
        b: common_vendor.t(item.title),
        c: index
      };
    }),
    f: common_vendor.f($data.disBenefits, (item, index, i0) => {
      return {
        a: item.image,
        b: common_vendor.t(item.title),
        c: index
      };
    }),
    g: common_vendor.o($options.memberBenefit, "fd"),
    h: common_vendor.p({
      padding: "30rpx 40rpx",
      last: true,
      arrow: true,
      hover: true
    }),
    i: common_vendor.p({
      padding: "30rpx 40rpx",
      last: true,
      arrow: true,
      hover: true
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-ee632551"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/benefits.js.map
