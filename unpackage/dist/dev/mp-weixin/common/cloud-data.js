"use strict";
const common_vendor = require("./vendor.js");
const common_family = require("./family.js");
const common_cloud = require("./cloud.js");
const ORDER_STATUS_TEXT = {
  pending: "待安排",
  done: "已完成",
  cancelled: "已取消",
  deleted: "已删除"
};
const DEFAULT_MENU_PRODUCT_IMAGE = "/static/images/home/home_pic_meal1.jpg";
const DEFAULT_MENU_CATEGORY_IMAGE = "/static/images/home/home_icon_waimai1.png";
function formatDateTime(value) {
  if (!value) {
    return "";
  }
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, "0");
  const day = `${date.getDate()}`.padStart(2, "0");
  const hour = `${date.getHours()}`.padStart(2, "0");
  const minute = `${date.getMinutes()}`.padStart(2, "0");
  return `${year}-${month}-${day} ${hour}:${minute}`;
}
function isCloudFileId(value) {
  return typeof value === "string" && value.startsWith("cloud://");
}
async function resolveCloudFileUrl(fileId, fallback = "") {
  if (!fileId || !isCloudFileId(fileId) || !common_cloud.initCloud()) {
    return fileId || fallback;
  }
  try {
    const { fileList = [] } = await common_vendor.wx$1.cloud.getTempFileURL({
      fileList: [fileId]
    });
    return fileList.length && fileList[0].tempFileURL ? fileList[0].tempFileURL : fileId;
  } catch (error) {
    return fallback || fileId;
  }
}
async function resolveMemberAvatar(member = {}) {
  const avatarFileId = member.avatarFileId || "";
  const rawAvatarUrl = member.avatarUrl || member.avatar || common_family.family.DEFAULT_MEMBER_AVATAR;
  if (avatarFileId) {
    const avatar = await resolveCloudFileUrl(avatarFileId, rawAvatarUrl);
    return {
      ...member,
      avatarFileId,
      avatarUrl: avatar,
      avatar
    };
  }
  if (isCloudFileId(rawAvatarUrl)) {
    const avatar = await resolveCloudFileUrl(rawAvatarUrl, common_family.family.DEFAULT_MEMBER_AVATAR);
    return {
      ...member,
      avatarFileId: rawAvatarUrl,
      avatarUrl: avatar,
      avatar
    };
  }
  return {
    ...member,
    avatarFileId,
    avatarUrl: rawAvatarUrl,
    avatar: rawAvatarUrl
  };
}
async function resolveUserAvatar(user = {}) {
  const avatarFileId = user.avatarFileId || "";
  const rawAvatarUrl = user.avatarUrl || "";
  if (avatarFileId) {
    return {
      ...user,
      avatarFileId,
      avatarUrl: await resolveCloudFileUrl(avatarFileId, rawAvatarUrl)
    };
  }
  if (isCloudFileId(rawAvatarUrl)) {
    return {
      ...user,
      avatarFileId: rawAvatarUrl,
      avatarUrl: await resolveCloudFileUrl(rawAvatarUrl, "")
    };
  }
  return {
    ...user,
    avatarFileId,
    avatarUrl: rawAvatarUrl
  };
}
function sortByNumber(a, b) {
  return (a.sort || 0) - (b.sort || 0);
}
function trimString(value) {
  return typeof value === "string" ? value.trim() : "";
}
async function resolveMediaUrl({ fileId = "", url = "", fallback = "" } = {}) {
  if (fileId) {
    return resolveCloudFileUrl(fileId, url || fallback);
  }
  if (isCloudFileId(url)) {
    return resolveCloudFileUrl(url, fallback);
  }
  return url || fallback;
}
async function getProductImages(product = {}) {
  const imageList = Array.isArray(product.imageList) ? [...product.imageList].sort(sortByNumber) : [];
  const firstImage = imageList.find((item) => item && (item.fileId || item.url)) || {};
  const url = await resolveMediaUrl({
    fileId: product.coverFileId || firstImage.fileId || "",
    url: product.coverUrl || firstImage.url || "",
    fallback: DEFAULT_MENU_PRODUCT_IMAGE
  });
  return [
    {
      id: `${product._id}-cover`,
      url: url || DEFAULT_MENU_PRODUCT_IMAGE
    }
  ];
}
function normalizeProductOptions(product = {}) {
  const optionGroups = Array.isArray(product.optionGroups) ? [...product.optionGroups].sort(sortByNumber) : [];
  return optionGroups.map((group, groupIndex) => {
    const values = Array.isArray(group.items) ? [...group.items].sort(sortByNumber).map((item, itemIndex) => ({
      id: item.itemId || `${product._id}-option-${groupIndex + 1}-${itemIndex + 1}`,
      name: item.name || "",
      price: "0",
      is_selected: !!item.isDefault,
      sort: item.sort || 0
    })) : [];
    const multiple = !!group.multiple;
    const required = !!group.required;
    const maxSelect = multiple ? Math.max(1, Number(group.maxSelect) || values.length || 1) : 1;
    const selectedValues = values.filter((item) => item.is_selected);
    if (!multiple) {
      if (selectedValues.length > 1) {
        values.forEach((item, index) => {
          item.is_selected = index === values.findIndex((value) => value.is_selected);
        });
      }
      if (required && !values.some((item) => item.is_selected) && values.length) {
        values[0].is_selected = true;
      }
    } else if (selectedValues.length > maxSelect) {
      let selectedCount = 0;
      values.forEach((item) => {
        if (!item.is_selected) {
          return;
        }
        selectedCount += 1;
        if (selectedCount > maxSelect) {
          item.is_selected = false;
        }
      });
    }
    return {
      group_id: group.groupId || `${product._id}-group-${groupIndex + 1}`,
      group_name: group.groupName || `规格${groupIndex + 1}`,
      multiple,
      required,
      max_select: maxSelect,
      values
    };
  });
}
async function resolveCategoryImage(category = {}) {
  return resolveMediaUrl({
    fileId: category.iconFileId || "",
    url: category.iconUrl || "",
    fallback: DEFAULT_MENU_CATEGORY_IMAGE
  });
}
function normalizeMenuTags(tags = []) {
  if (!Array.isArray(tags)) {
    return [];
  }
  return tags.map((tag) => {
    if (typeof tag === "string") {
      return {
        name: trimString(tag),
        color: "#8BB58F"
      };
    }
    return {
      name: trimString(tag && tag.name),
      color: trimString(tag && tag.color) || "#8BB58F"
    };
  }).filter((tag) => tag.name);
}
function normalizeEditableOptionGroups(optionGroups = []) {
  if (!Array.isArray(optionGroups)) {
    return [];
  }
  return optionGroups.map((group, groupIndex) => {
    const items = Array.isArray(group.items) ? group.items : Array.isArray(group.values) ? group.values : [];
    const multiple = !!group.multiple;
    const normalizedItems = items.map((item, itemIndex) => ({
      itemId: trimString(item.itemId || item.id) || `item_${Date.now()}_${groupIndex + 1}_${itemIndex + 1}`,
      name: trimString(item.name),
      isDefault: !!(item.isDefault || item.is_selected),
      sort: Number(item.sort) || itemIndex + 1
    })).filter((item) => item.name).sort(sortByNumber);
    const maxSelect = multiple ? Math.max(1, Number(group.maxSelect || group.max_select) || normalizedItems.length || 1) : 1;
    let defaultCount = 0;
    const normalizedDefaultItems = normalizedItems.map((item) => {
      if (!item.isDefault) {
        return item;
      }
      defaultCount += 1;
      if (!multiple && defaultCount > 1 || multiple && defaultCount > maxSelect) {
        return {
          ...item,
          isDefault: false
        };
      }
      return item;
    });
    return {
      groupId: trimString(group.groupId || group.group_id) || `group_${Date.now()}_${groupIndex + 1}`,
      groupName: trimString(group.groupName || group.group_name) || `规格${groupIndex + 1}`,
      multiple,
      maxSelect,
      required: true,
      sort: Number(group.sort) || groupIndex + 1,
      items: normalizedDefaultItems
    };
  }).filter((group) => group.groupName && group.items.length).sort(sortByNumber);
}
async function normalizeManageCategory(category = {}) {
  return {
    id: category._id,
    name: category.name || "",
    sort: category.sort || 0,
    status: category.status || "enabled",
    iconFileId: category.iconFileId || "",
    iconUrl: category.iconUrl || "",
    imageUrl: await resolveCategoryImage(category)
  };
}
async function normalizeManageProduct(product = {}, categoryMap = {}) {
  const images = await getProductImages(product);
  const tags = normalizeMenuTags(product.tags);
  const optionGroups = normalizeEditableOptionGroups(product.optionGroups);
  return {
    id: product._id,
    categoryId: product.categoryId || "",
    categoryName: categoryMap[product.categoryId] || "",
    name: product.name || "",
    description: product.description || "",
    recipeText: product.recipeText || "",
    coverFileId: product.coverFileId || "",
    coverUrl: product.coverUrl || "",
    imageUrl: images.length ? images[0].url : DEFAULT_MENU_PRODUCT_IMAGE,
    tags,
    optionGroups,
    status: product.status || "enabled",
    sort: Number(product.sort) || 0,
    createdAt: product.createdAt || "",
    updatedAt: product.updatedAt || "",
    tagSummary: tags.map((tag) => tag.name).join("、"),
    optionSummary: optionGroups.map((group) => `${group.groupName}：${group.items.map((item) => item.name).join("、")}`).join(" | ")
  };
}
function buildMenuProductPayload(payload = {}) {
  const tags = normalizeMenuTags(payload.tags);
  const optionGroups = normalizeEditableOptionGroups(payload.optionGroups);
  return {
    categoryId: trimString(payload.categoryId),
    name: trimString(payload.name),
    description: trimString(payload.description),
    recipeText: trimString(payload.recipeText),
    coverFileId: trimString(payload.coverFileId),
    coverUrl: trimString(payload.coverUrl) || DEFAULT_MENU_PRODUCT_IMAGE,
    tags: tags.map((tag) => ({
      name: tag.name,
      color: tag.color
    })),
    optionGroups: optionGroups.map((group) => ({
      groupId: group.groupId,
      groupName: group.groupName,
      multiple: !!group.multiple,
      maxSelect: group.multiple ? Math.max(1, Number(group.maxSelect) || group.items.length || 1) : 1,
      required: true,
      sort: group.sort || 0,
      items: group.items.map((item, itemIndex) => ({
        itemId: item.itemId,
        name: item.name,
        isDefault: !!item.isDefault,
        sort: item.sort || itemIndex + 1
      }))
    })),
    sort: Number(payload.sort) || 0,
    status: payload.status === "disabled" ? "disabled" : "enabled"
  };
}
async function normalizeProduct(product) {
  const materials = normalizeProductOptions(product);
  return {
    id: product._id,
    name: product.name,
    no: product.productNo || product._id,
    description: product.description || "",
    recipe_text: product.recipeText || "",
    label: "",
    category_id: product.categoryId,
    is_single: !materials.length,
    support_takeaway: product.supportTakeaway === false ? 0 : 1,
    sort: product.sort || 0,
    images: await getProductImages(product),
    name_image: "",
    show_trademark: false,
    activity_ids: [],
    labels: Array.isArray(product.tags) ? product.tags.map((tag, index) => ({
      id: `${product._id}-tag-${index + 1}`,
      name: tag.name,
      type: 0,
      label_color: tag.color || "#8BB58F"
    })) : [],
    materials,
    is_premade: "0",
    remark: product.recipeText || "",
    is_enable: product.status === "enabled" ? 1 : 0,
    price: "0",
    is_sold_out_forever: product.status === "soldOut" ? 1 : 0,
    is_tied_product: 0,
    has_box_fee: 0,
    tax_rate: 0,
    un_include_tax_price: 0
  };
}
async function normalizeCategories(categories = [], products = []) {
  return Promise.all(
    categories.map(async (category) => ({
      id: category._id,
      name: category.name,
      sort: category.sort || 0,
      category_image_url: await resolveCategoryImage(category),
      products: await Promise.all(
        products.filter((product) => product.categoryId === category._id).sort(sortByNumber).map(normalizeProduct)
      ),
      categoryAds: []
    }))
  );
}
function normalizeMember(member) {
  return {
    id: member._id || member.id,
    name: member.displayName || member.name || "微信用户",
    role: member.role || "家庭成员",
    avatarFileId: member.avatarFileId || "",
    avatar: member.avatarUrl || member.avatar || common_family.family.DEFAULT_MEMBER_AVATAR,
    phone: member.phone || "",
    preferences: member.preferences || ""
  };
}
function normalizeOrderItem(orderId, item, index) {
  const selectedOptions = Array.isArray(item.selectedOptions) ? item.selectedOptions : [];
  return {
    id: `${orderId}-${index + 1}`,
    product_id: item.productId,
    category_id: item.categoryId,
    quantity: item.quantity || 0,
    price: "0",
    total_fee: "0",
    name: item.productName,
    sname: item.productName,
    image: item.coverUrl || "",
    materials: selectedOptions.map((option, optionIndex) => ({
      material_id: `${orderId}-${index + 1}-${optionIndex + 1}`,
      name: option.itemName || option.groupName || ""
    }))
  };
}
function normalizeOrder(order) {
  const diningMembers = Array.isArray(order.diningMembersSnapshot) ? order.diningMembersSnapshot : [];
  const firstDiningMember = diningMembers[0];
  return {
    id: order._id,
    no: order.orderNo,
    status: order.status,
    statusText: ORDER_STATUS_TEXT[order.status] || ORDER_STATUS_TEXT.pending,
    created_at: formatDateTime(order.createdAt),
    createdTimestamp: order.createdAt ? new Date(order.createdAt).getTime() : 0,
    paid_at: formatDateTime(order.updatedAt || order.createdAt),
    remarks: order.remark || "",
    total_fee: "0",
    payment: "0",
    pickup_type: order.diningMode === "takeout" ? "打包带走" : "在家吃",
    pickup_no: String(order.orderNo || "").slice(-4),
    member: firstDiningMember ? {
      name: firstDiningMember.displayName,
      preferences: firstDiningMember.preferences || ""
    } : null,
    dining_members: diningMembers.map((member) => ({
      id: member.memberId,
      name: member.displayName,
      preferences: member.preferences || "",
      avatar: member.avatarUrl || ""
    })),
    dining_count: order.diningCount || diningMembers.length,
    dining_summary: order.diningSummary || diningMembers.map((member) => member.displayName).join("、"),
    shop: {
      name: "家庭菜单",
      address: order.diningMode === "takeout" ? "厨房打包区" : "餐桌"
    },
    items: Array.isArray(order.items) ? order.items.map((item, index) => normalizeOrderItem(order._id, item, index)) : [],
    isCloudRecord: true
  };
}
async function normalizeBootstrapContext(result) {
  if (!result || !result.family || !Array.isArray(result.familyMembers) || !result.familyMembers.length) {
    return null;
  }
  const resolvedUser = await resolveUserAvatar(result.user || {});
  const resolvedFamilyMembers = await Promise.all(
    result.familyMembers.map((member) => resolveMemberAvatar(normalizeMember(member)))
  );
  const currentMember = resolvedFamilyMembers.find((member) => member.id === result.currentMemberId) || resolvedFamilyMembers[0];
  return {
    user: resolvedUser,
    family: result.family,
    familyMembers: resolvedFamilyMembers,
    currentMemberId: currentMember ? currentMember.id : "",
    selectedDiningMemberIds: Array.isArray(result.selectedDiningMemberIds) && result.selectedDiningMemberIds.length ? result.selectedDiningMemberIds : currentMember ? [currentMember.id] : []
  };
}
async function loadCategoriesFromCloud() {
  const db = common_cloud.getDatabase();
  if (!db) {
    throw new Error("Cloud database unavailable");
  }
  const [categoryResult, productResult] = await Promise.all([
    db.collection("menuCategories").where({ status: "enabled" }).orderBy("sort", "asc").get(),
    db.collection("menuProducts").where({ status: "enabled" }).orderBy("sort", "asc").get()
  ]);
  return normalizeCategories(categoryResult.data || [], productResult.data || []);
}
async function listMenuCategories() {
  const db = common_cloud.getDatabase();
  if (!db) {
    return [];
  }
  try {
    const { data = [] } = await db.collection("menuCategories").orderBy("sort", "asc").get();
    const categories = data.filter((category) => category.status !== "deleted");
    return Promise.all(categories.map(normalizeManageCategory));
  } catch (error) {
    return [];
  }
}
async function listMenuProducts() {
  const db = common_cloud.getDatabase();
  if (!db) {
    return [];
  }
  try {
    const [categoryResult, productResult] = await Promise.all([
      db.collection("menuCategories").orderBy("sort", "asc").get(),
      db.collection("menuProducts").orderBy("sort", "asc").get()
    ]);
    const categoryMap = (categoryResult.data || []).reduce((acc, category) => {
      if (category.status !== "deleted") {
        acc[category._id] = category.name || "";
      }
      return acc;
    }, {});
    const products = (productResult.data || []).filter((product) => product.status !== "deleted");
    return Promise.all(products.map((product) => normalizeManageProduct(product, categoryMap)));
  } catch (error) {
    return [];
  }
}
async function findMenuProductDocument(db, productId) {
  const id = trimString(productId);
  if (!id) {
    return null;
  }
  try {
    const { data = [] } = await db.collection("menuProducts").where({
      _id: id
    }).limit(1).get();
    return data.length ? data[0] : null;
  } catch (error) {
    return null;
  }
}
async function getMenuProduct(productId) {
  const id = trimString(productId);
  if (!id) {
    return null;
  }
  const db = common_cloud.getDatabase();
  if (!db) {
    return null;
  }
  try {
    const [categoryResult, productData] = await Promise.all([
      db.collection("menuCategories").orderBy("sort", "asc").get(),
      findMenuProductDocument(db, id)
    ]);
    const categoryMap = (categoryResult.data || []).reduce((acc, category) => {
      if (category.status !== "deleted") {
        acc[category._id] = category.name || "";
      }
      return acc;
    }, {});
    if (!productData) {
      return null;
    }
    return normalizeManageProduct(productData, categoryMap);
  } catch (error) {
    return null;
  }
}
async function saveMenuProduct(payload = {}) {
  const normalizedPayload = buildMenuProductPayload(payload);
  if (!normalizedPayload.name) {
    throw new Error("Missing product name");
  }
  if (!normalizedPayload.categoryId) {
    throw new Error("Missing categoryId");
  }
  const productId = trimString(payload.id);
  const result = await common_cloud.callCloudFunction("manageMenuProduct", {
    action: "save",
    productId,
    payload: normalizedPayload
  });
  return getMenuProduct(result.productId || productId);
}
async function updateMenuProductStatus(productId, status = "enabled") {
  const id = trimString(productId);
  if (!id) {
    throw new Error("Missing productId");
  }
  await common_cloud.callCloudFunction("manageMenuProduct", {
    action: "updateStatus",
    productId: id,
    status: status === "disabled" ? "disabled" : "enabled"
  });
  return getMenuProduct(id);
}
async function deleteMenuProduct(productId) {
  const id = trimString(productId);
  if (!id) {
    throw new Error("Missing productId");
  }
  return common_cloud.callCloudFunction("manageMenuProduct", {
    action: "delete",
    productId: id
  });
}
async function listOrders() {
  const db = common_cloud.getDatabase();
  if (!db) {
    return [];
  }
  try {
    const _ = db.command;
    const { data = [] } = await db.collection("orders").where({
      status: _.neq("deleted")
    }).orderBy("createdAt", "desc").get();
    return data.map(normalizeOrder);
  } catch (error) {
    return [];
  }
}
async function getOrderStats() {
  const db = common_cloud.getDatabase();
  if (!db) {
    return {
      total: 0,
      pending: 0
    };
  }
  try {
    const _ = db.command;
    const [totalResult, pendingResult] = await Promise.all([
      db.collection("orders").where({
        status: _.neq("deleted")
      }).count(),
      db.collection("orders").where({
        status: "pending"
      }).count()
    ]);
    return {
      total: totalResult.total || 0,
      pending: pendingResult.total || 0
    };
  } catch (error) {
    return {
      total: 0,
      pending: 0
    };
  }
}
async function getOrderDetail(orderId) {
  const db = common_cloud.getDatabase();
  if (!db) {
    return {};
  }
  try {
    const { data = [] } = await db.collection("orders").where({
      _id: orderId,
      status: db.command.neq("deleted")
    }).limit(1).get();
    if (!data.length) {
      return {};
    }
    return normalizeOrder(data[0]);
  } catch (error) {
    return {};
  }
}
function normalizeOrderPayload(payload = {}) {
  const cart = Array.isArray(payload.cart) ? payload.cart : [];
  const items = cart.map((item) => ({
    productId: `${item.id || ""}`.trim(),
    categoryId: `${item.cate_id || ""}`.trim(),
    productName: `${item.name || ""}`.trim(),
    coverUrl: `${item.image || ""}`.trim(),
    quantity: Math.max(1, Number(item.number || 0) || 0),
    selectedOptions: `${item.materials_text || ""}`.split(/,\s*/).map((name) => name.trim()).filter(Boolean).map((name) => ({
      groupName: "做法",
      itemName: name
    }))
  })).filter((item) => item.productId && item.productName);
  return {
    diningMemberIds: Array.isArray(payload.diningMembers) ? payload.diningMembers.map((member) => member.id).filter(Boolean) : [],
    diningMode: payload.diningMode === "takeout" ? "takeout" : "takein",
    remark: typeof payload.remark === "string" ? payload.remark.trim() : "",
    items
  };
}
async function createOrder(payload = {}) {
  const result = await common_cloud.callCloudFunction("createOrder", normalizeOrderPayload(payload));
  return getOrderDetail(result.orderId);
}
async function updateOrder(payload = {}) {
  const orderId = typeof payload.orderId === "string" ? payload.orderId.trim() : "";
  const action = typeof payload.action === "string" ? payload.action.trim() : "";
  if (!orderId) {
    throw new Error("Missing orderId");
  }
  const result = await common_cloud.callCloudFunction("updateOrder", {
    orderId,
    action
  });
  if (result.status === "deleted") {
    return {
      id: orderId,
      status: "deleted",
      statusText: ORDER_STATUS_TEXT.deleted
    };
  }
  return getOrderDetail(orderId);
}
async function bootstrapUserContext() {
  try {
    const result = await common_cloud.callCloudFunction("bootstrapUserContext");
    return await normalizeBootstrapContext(result);
  } catch (error) {
    return null;
  }
}
async function updateMyProfile(payload = {}) {
  const result = await common_cloud.callCloudFunction("updateMyProfile", payload);
  return normalizeBootstrapContext(result);
}
async function deleteMyAccount() {
  return common_cloud.callCloudFunction("deleteMyAccount");
}
exports.DEFAULT_MENU_PRODUCT_IMAGE = DEFAULT_MENU_PRODUCT_IMAGE;
exports.bootstrapUserContext = bootstrapUserContext;
exports.createOrder = createOrder;
exports.deleteMenuProduct = deleteMenuProduct;
exports.deleteMyAccount = deleteMyAccount;
exports.getMenuProduct = getMenuProduct;
exports.getOrderDetail = getOrderDetail;
exports.getOrderStats = getOrderStats;
exports.listMenuCategories = listMenuCategories;
exports.listMenuProducts = listMenuProducts;
exports.listOrders = listOrders;
exports.loadCategoriesFromCloud = loadCategoriesFromCloud;
exports.resolveCloudFileUrl = resolveCloudFileUrl;
exports.saveMenuProduct = saveMenuProduct;
exports.updateMenuProductStatus = updateMenuProductStatus;
exports.updateMyProfile = updateMyProfile;
exports.updateOrder = updateOrder;
//# sourceMappingURL=../../.sourcemap/mp-weixin/common/cloud-data.js.map
