"use strict";
const common_vendor = require("../../common/vendor.js");
const common_assets = require("../../common/assets.js");
const _sfc_main = {
  data() {
    return {
      periodTasks: [
        { desc: "每周线上点餐 3 次（0/3）", value: 10, is_completed: false, is_enable: false },
        { desc: "每周完成一次家庭点餐", value: 5, is_completed: false, is_enable: true },
        { desc: "每日签到（奖励随机翻倍）", value: 1, is_completed: true, is_enable: false }
      ],
      growTasks: [
        { desc: "首次创建家庭成员", value: 50, is_completed: false, is_enable: false },
        { desc: "累计完成点餐 10 次（3/10）", value: 25, is_completed: false, is_enable: false },
        { desc: "累计完成点餐 30 次（3/30）", value: 30, is_completed: false, is_enable: false },
        { desc: "累计完成点餐 60 次（3/60）", value: 40, is_completed: false, is_enable: false },
        { desc: "完善个人资料", value: 10, is_completed: true, is_enable: false }
      ]
    };
  },
  methods: {
    integralScores() {
      common_vendor.index.navigateTo({
        url: "/pages/integrals/scores"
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
    a: common_assets._imports_0$6,
    b: common_vendor.o((...args) => $options.integralScores && $options.integralScores(...args), "fa"),
    c: common_vendor.f($data.periodTasks, (task, index, i0) => {
      return common_vendor.e({
        a: common_vendor.t(task.desc),
        b: common_vendor.t(task.value),
        c: !task.is_completed
      }, !task.is_completed ? {
        d: task.is_enable ? "primary" : "default",
        e: !task.is_enable ? true : false
      } : {
        f: common_assets._imports_1$3
      }, {
        g: index,
        h: "62fbeba5-0-" + i0
      });
    }),
    d: common_vendor.f($data.growTasks, (task, index, i0) => {
      return common_vendor.e({
        a: common_vendor.t(task.desc),
        b: common_vendor.t(task.value),
        c: !task.is_completed
      }, !task.is_completed ? {
        d: task.is_enable ? "primary" : "default",
        e: !task.is_enable ? true : false
      } : {
        f: common_assets._imports_1$3
      }, {
        g: index,
        h: "62fbeba5-1-" + i0
      });
    })
  };
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/task-center/task-center.js.map
