"use strict";
const common_vendor = require("./vendor.js");
const PROFILE_KEY = "foodmenu_profile";
const ORDERS_KEY = "foodmenu_orders";
const DEFAULT_PROFILE = {
  familyName: "我们家",
  diningMode: "takein",
  remark: "少辣，做好叫一声",
  currentMemberId: 1,
  members: [
    {
      id: 1,
      name: "妈妈",
      role: "今天掌勺",
      phone: "13800000001",
      preferences: "少油少辣，喜欢热汤"
    },
    {
      id: 2,
      name: "爸爸",
      role: "下班一起吃",
      phone: "13800000002",
      preferences: "下饭菜、米饭要足"
    },
    {
      id: 3,
      name: "我",
      role: "今天点单",
      phone: "13800000003",
      preferences: "想吃新菜，也接受清淡一点"
    }
  ]
};
function clone(data) {
  return JSON.parse(JSON.stringify(data));
}
function normalizeProfile(profile = {}) {
  const base = clone(DEFAULT_PROFILE);
  const next = {
    ...base,
    ...profile
  };
  if (!Array.isArray(next.members) || !next.members.length) {
    next.members = clone(base.members);
  }
  if (!next.members.find((item) => item.id === next.currentMemberId)) {
    next.currentMemberId = next.members[0].id;
  }
  return next;
}
function getProfile() {
  const profile = common_vendor.index.getStorageSync(PROFILE_KEY);
  if (!profile || typeof profile !== "object") {
    return clone(DEFAULT_PROFILE);
  }
  return normalizeProfile(profile);
}
function saveProfile(profile) {
  const normalized = normalizeProfile(profile);
  common_vendor.index.setStorageSync(PROFILE_KEY, normalized);
  return normalized;
}
function getCurrentMember(profile = getProfile()) {
  return profile.members.find((item) => item.id === profile.currentMemberId) || profile.members[0];
}
function getOrders() {
  const orders = common_vendor.index.getStorageSync(ORDERS_KEY);
  if (!Array.isArray(orders)) {
    return [];
  }
  return orders.sort((a, b) => (b.createdTimestamp || 0) - (a.createdTimestamp || 0));
}
function saveOrders(orders) {
  common_vendor.index.setStorageSync(ORDERS_KEY, orders);
  return orders;
}
function formatDate(date) {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  const hour = `${date.getHours()}`.padStart(2, "0");
  const minute = `${date.getMinutes()}`.padStart(2, "0");
  return `${year}-${month}-${day} ${hour}:${minute}`;
}
function getStatusText(status) {
  const map = {
    pending: "待安排",
    done: "已完成"
  };
  return map[status] || "待安排";
}
function createOrder({ cart = [], member, remark = "", diningMode = "takein" }) {
  const now = /* @__PURE__ */ new Date();
  const total = cart.reduce((acc, cur) => acc + cur.number * Number(cur.price), 0);
  const orderId = now.getTime();
  const order = {
    id: orderId,
    no: `FM${orderId}`,
    status: "pending",
    statusText: getStatusText("pending"),
    created_at: formatDate(now),
    createdTimestamp: orderId,
    paid_at: formatDate(now),
    remarks: remark,
    total_fee: total.toFixed(2),
    payment: total.toFixed(2),
    pickup_type: diningMode === "takeout" ? "打包带走" : "在家吃",
    pickup_no: `${String(orderId).slice(-4)}`,
    member,
    shop: {
      name: "家庭菜单",
      address: diningMode === "takeout" ? "厨房打包区" : "餐桌"
    },
    items: cart.map((item) => ({
      id: `${orderId}-${item.id}-${item.name}`,
      product_id: item.id,
      category_id: item.cate_id,
      quantity: item.number,
      price: Number(item.price).toFixed(2),
      total_fee: (item.number * Number(item.price)).toFixed(2),
      name: item.name,
      sname: item.name,
      image: item.image,
      materials: item.materials_text ? item.materials_text.split(/,\s*/).filter(Boolean).map((name, index) => ({
        material_id: index + 1,
        name
      })) : []
    }))
  };
  const orders = getOrders();
  saveOrders([order, ...orders]);
  return order;
}
function getOrderById(id) {
  return getOrders().find((item) => `${item.id}` === `${id}`);
}
function updateOrderStatus(id, status) {
  let updatedOrder = null;
  const orders = getOrders().map((item) => {
    if (`${item.id}` !== `${id}`) {
      return item;
    }
    updatedOrder = {
      ...item,
      status,
      statusText: getStatusText(status)
    };
    return updatedOrder;
  });
  saveOrders(orders);
  return updatedOrder;
}
const family = {
  PROFILE_KEY,
  ORDERS_KEY,
  DEFAULT_PROFILE,
  getProfile,
  saveProfile,
  getCurrentMember,
  getOrders,
  saveOrders,
  createOrder,
  getOrderById,
  updateOrderStatus
};
exports.family = family;
//# sourceMappingURL=../../.sourcemap/mp-weixin/common/family.js.map
