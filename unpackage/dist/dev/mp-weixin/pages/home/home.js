"use strict";
const store_index = require("../../store/index.js");
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      banners: [
        {
          title: "欢迎来到Jeddy的家庭点餐小程序",
          subtitle: this.formatDate(/* @__PURE__ */ new Date()),
          image: "/static/images/home/home_pic_meal1.jpg"
        },
        {
          title: "今天吃什么？",
          subtitle: "",
          image: "/static/images/home/home_pic_meal2.jpg"
        },
        {
          title: "请点击下列按钮或底部菜单开始！",
          subtitle: "",
          image: "/static/images/home/home_pic_meal3.jpg"
        }
      ]
    };
  },
  methods: {
    formatDate(date) {
      const weekdays = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"];
      const year = date.getFullYear();
      const month = `${date.getMonth() + 1}`.padStart(2, "0");
      const day = `${date.getDate()}`.padStart(2, "0");
      return `今天是${year}年${month}月${day}日 ${weekdays[date.getDay()]}`;
    }
  },
  computed: {
    appStore() {
      return store_index.useAppStore();
    },
    familyName() {
      return this.appStore.familyName;
    },
    currentMember() {
      return this.appStore.currentMember;
    }
  }
};
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return {
    a: common_vendor.f($data.banners, (item, index, i0) => {
      return common_vendor.e({
        a: item.image,
        b: common_vendor.n("banner-" + index),
        c: common_vendor.t(item.title),
        d: item.subtitle
      }, item.subtitle ? {
        e: common_vendor.t(item.subtitle)
      } : {}, {
        f: index
      });
    }),
    b: common_assets._imports_0,
    c: common_assets._imports_1,
    d: common_assets._imports_2,
    e: common_assets._imports_3,
    f: common_vendor.t($options.currentMember ? $options.currentMember.name.slice(0, 1) : "家"),
    g: common_vendor.t($options.currentMember ? $options.currentMember.name : "未选择成员"),
    h: common_vendor.t($options.familyName || "Jeddy 的家庭餐桌"),
    i: common_vendor.t($options.currentMember && $options.currentMember.preferences ? $options.currentMember.preferences : "今天的家庭菜单由你来决定")
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-07e72d3c"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/home/home.js.map
