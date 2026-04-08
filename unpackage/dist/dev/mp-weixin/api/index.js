"use strict";
const common_vendor = require("../common/vendor.js");
const api_categories = require("./categories.js");
const api_productList = require("./productList.js");
const api_notices = require("./notices.js");
const api_productDetail = require("./productDetail.js");
const api_scores = require("./scores.js");
const api_martDetail = require("./martDetail.js");
const api_hotSearch = require("./hotSearch.js");
const api_historySearch = require("./historySearch.js");
const api_giftCards = require("./giftCards.js");
const json = {
  categories: api_categories.categories,
  productList: api_productList.productList,
  notices: api_notices.notices,
  productDetail: api_productDetail.productDetail,
  scores: api_scores.scores,
  martDetail: api_martDetail.martDetail,
  hotSearch: api_hotSearch.hotSearch,
  historySearch: api_historySearch.historySearch,
  giftCards: api_giftCards.giftCards
};
const api = (name, loading = true) => {
  if (loading) {
    common_vendor.index.showLoading();
  }
  return new Promise((resolve) => {
    setTimeout(() => {
      common_vendor.index.hideLoading();
      resolve(json[name]);
    }, 500);
  });
};
exports.api = api;
//# sourceMappingURL=../../.sourcemap/mp-weixin/api/index.js.map
