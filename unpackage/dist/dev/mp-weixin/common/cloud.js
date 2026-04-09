"use strict";
const common_vendor = require("./vendor.js");
const CLOUD_ENV_ID = "cloud1-8g6v5y9sfb21ad2a";
let initialized = false;
function initCloud() {
  if (!initialized && typeof common_vendor.wx$1 !== "undefined" && common_vendor.wx$1.cloud) {
    common_vendor.wx$1.cloud.init({
      env: CLOUD_ENV_ID,
      traceUser: true
    });
    initialized = true;
  }
  return initialized;
}
function getDatabase() {
  if (!initCloud()) {
    return null;
  }
  return common_vendor.wx$1.cloud.database();
}
async function callCloudFunction(name, data = {}) {
  if (!initCloud()) {
    throw new Error("Cloud environment is not available");
  }
  const { result } = await common_vendor.wx$1.cloud.callFunction({
    name,
    data
  });
  return result;
}
exports.callCloudFunction = callCloudFunction;
exports.getDatabase = getDatabase;
exports.initCloud = initCloud;
//# sourceMappingURL=../../.sourcemap/mp-weixin/common/cloud.js.map
