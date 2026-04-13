"use strict";
Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
const common_vendor = require("./common/vendor.js");
const store_index = require("./store/index.js");
const common_cloud = require("./common/cloud.js");
const common_cloudData = require("./common/cloud-data.js");
const api_index = require("./api/index.js");
const common_util = require("./common/util.js");
if (!Math) {
  "./pages/home/home.js";
  "./pages/order/order.js";
  "./pages/my/my.js";
  "./pages/integrals/mall.js";
  "./pages/integrals/detail.js";
  "./pages/my/wallet.js";
  "./pages/my/mall.js";
  "./pages/index/index.js";
  "./pages/mart/mart.js";
  "./pages/my/code.js";
  "./pages/my/info.js";
  "./pages/task-center/task-center.js";
  "./pages/integrals/scores.js";
  "./pages/my/member.js";
  "./pages/my/order-manage.js";
  "./pages/my/menu-manage.js";
  "./pages/my/menu-edit.js";
  "./pages/addresses/addresses.js";
  "./pages/addresses/add.js";
  "./pages/pay/pay.js";
  "./pages/mart/detail.js";
  "./pages/home/group-dinner.js";
  "./pages/order/detail.js";
  "./pages/pay/remark.js";
  "./pages/gifts/gifts.js";
  "./pages/my/benefits.js";
  "./pages/my/member-benefit.js";
}
const _sfc_main = {
  onLaunch: async function() {
    common_cloud.initCloud();
    const appStore = store_index.useAppStore(store_index.pinia);
    const context = await common_cloudData.bootstrapUserContext();
    if (context) {
      appStore.APPLY_BOOTSTRAP_CONTEXT(context);
    }
  },
  onShow: function() {
  },
  onHide: function() {
  }
};
function createApp() {
  const app = common_vendor.createSSRApp(_sfc_main);
  app.use(store_index.pinia);
  app.config.globalProperties.$api = api_index.api;
  app.config.globalProperties.$util = common_util.util;
  return {
    app,
    pinia: store_index.pinia
  };
}
createApp().app.mount("#app");
exports.createApp = createApp;
//# sourceMappingURL=../.sourcemap/mp-weixin/app.js.map
