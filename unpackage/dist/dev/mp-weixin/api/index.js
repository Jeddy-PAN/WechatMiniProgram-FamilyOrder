"use strict";
const common_vendor = require("../common/vendor.js");
const api_categories = require("./categories.js");
const api_notices = require("./notices.js");
const api_hotSearch = require("./hotSearch.js");
const api_historySearch = require("./historySearch.js");
const common_cloudData = require("../common/cloud-data.js");
const json = {
  categories: api_categories.categories,
  notices: api_notices.notices,
  hotSearch: api_hotSearch.hotSearch,
  historySearch: api_historySearch.historySearch
};
const cloudLoaders = {
  categories: common_cloudData.loadCategoriesFromCloud
};
const api = async (name, options = {}, loading = true) => {
  let payload = {};
  let shouldShowLoading = loading;
  if (typeof options === "boolean") {
    shouldShowLoading = options;
  } else if (options && typeof options === "object") {
    payload = options;
  }
  if (shouldShowLoading) {
    common_vendor.index.showLoading();
  }
  try {
    if (cloudLoaders[name]) {
      const cloudResult = await cloudLoaders[name](payload);
      if (cloudResult) {
        return cloudResult;
      }
    }
    return await new Promise((resolve) => {
      setTimeout(() => {
        resolve(json[name]);
      }, 200);
    });
  } finally {
    if (shouldShowLoading) {
      common_vendor.index.hideLoading();
    }
  }
};
exports.api = api;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/index.js.map
