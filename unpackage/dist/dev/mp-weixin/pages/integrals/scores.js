"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  computed: {
    title() {
      return (score) => {
        switch (score.method) {
          case 1:
            return "消费 " + score.payment + "元";
          case 7:
            return "任务获取";
          default:
            return "积分获取";
        }
      };
    }
  },
  data() {
    return {
      scores: [],
      loading: false
    };
  },
  async onLoad() {
    this.loading = true;
    this.scores = await this.$api("scores");
    this.loading = false;
  }
};
if (!Array) {
  const _easycom_list_cell2 = common_vendor.resolveComponent("list-cell");
  const _easycom_nomore2 = common_vendor.resolveComponent("nomore");
  (_easycom_list_cell2 + _easycom_nomore2)();
}
const _easycom_list_cell = () => "../../components/list-cell/list-cell.js";
const _easycom_nomore = () => "../../components/nomore/nomore.js";
if (!Math) {
  (_easycom_list_cell + _easycom_nomore)();
}
function _sfc_render(_ctx, _cache, $props, $setup, $data, $options) {
  return common_vendor.e({
    a: common_assets._imports_0$7,
    b: !$data.scores.length
  }, !$data.scores.length ? {} : {
    c: common_vendor.f($data.scores, (score, index, i0) => {
      return common_vendor.e({
        a: common_vendor.t($options.title(score)),
        b: score.shopName
      }, score.shopName ? {
        c: common_vendor.t(score.shopName)
      } : {}, {
        d: common_vendor.t(score.createAt),
        e: common_vendor.t(score.scoreChange),
        f: index,
        g: "aee16958-0-" + i0
      });
    }),
    d: common_vendor.p({
      visible: !$data.loading,
      line: false,
      text: "没有更多积分记录了~"
    })
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-aee16958"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/integrals/scores.js.map
