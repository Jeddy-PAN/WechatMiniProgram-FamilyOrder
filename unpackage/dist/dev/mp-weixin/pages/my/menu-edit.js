"use strict";
const common_vendor = require("../../common/vendor.js");
const common_cloud = require("../../common/cloud.js");
const common_cloudData = require("../../common/cloud-data.js");
function createLocalId(prefix = "id") {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}
function createEmptyGroup() {
  return {
    localId: createLocalId("group"),
    groupId: "",
    groupName: "",
    multiple: false,
    maxSelect: 1,
    items: [
      {
        localId: createLocalId("item"),
        itemId: "",
        name: "",
        isDefault: true,
        sort: 1
      }
    ]
  };
}
const _sfc_main = {
  data() {
    return {
      productId: "",
      loading: false,
      saving: false,
      tagInput: "",
      categories: [],
      form: {
        id: "",
        categoryId: "",
        name: "",
        description: "",
        recipeText: "",
        coverImage: common_cloudData.DEFAULT_MENU_PRODUCT_IMAGE,
        coverFileId: "",
        coverUrl: common_cloudData.DEFAULT_MENU_PRODUCT_IMAGE,
        tags: [],
        optionGroups: [],
        sort: "0",
        status: "enabled"
      }
    };
  },
  computed: {
    isEdit() {
      return !!this.productId;
    },
    categoryIndex() {
      const index = this.categories.findIndex((category) => category.id === this.form.categoryId);
      return index > -1 ? index : 0;
    },
    categoryName() {
      const current = this.categories.find((category) => category.id === this.form.categoryId);
      return current ? current.name : "";
    },
    coverPreview() {
      return this.form.coverImage || common_cloudData.DEFAULT_MENU_PRODUCT_IMAGE;
    }
  },
  async onLoad(options) {
    this.productId = options && options.id ? options.id : "";
    await this.loadPage();
  },
  methods: {
    createDefaultForm() {
      return {
        id: "",
        categoryId: this.categories.length ? this.categories[0].id : "",
        name: "",
        description: "",
        recipeText: "",
        coverImage: common_cloudData.DEFAULT_MENU_PRODUCT_IMAGE,
        coverFileId: "",
        coverUrl: common_cloudData.DEFAULT_MENU_PRODUCT_IMAGE,
        tags: [],
        optionGroups: [],
        sort: "0",
        status: "enabled"
      };
    },
    normalizeGroups(groups = []) {
      return (Array.isArray(groups) ? groups : []).map((group, groupIndex) => ({
        localId: createLocalId("group"),
        groupId: group.groupId || "",
        groupName: group.groupName || "",
        multiple: !!group.multiple,
        maxSelect: String(group.multiple ? Math.max(1, Number(group.maxSelect) || (group.items || []).length || 1) : 1),
        items: Array.isArray(group.items) && group.items.length ? group.items.map((item, itemIndex) => ({
          localId: createLocalId("item"),
          itemId: item.itemId || "",
          name: item.name || "",
          isDefault: !!item.isDefault,
          sort: Number(item.sort) || itemIndex + 1
        })) : [
          {
            localId: createLocalId("item"),
            itemId: "",
            name: "",
            isDefault: true,
            sort: 1
          }
        ]
      }));
    },
    async loadPage() {
      this.loading = true;
      try {
        const categories = await common_cloudData.listMenuCategories();
        this.categories = categories.filter((category) => category.status === "enabled");
        this.form = this.createDefaultForm();
        if (this.productId) {
          const product = await common_cloudData.getMenuProduct(this.productId);
          if (!product) {
            common_vendor.index.showToast({
              title: "菜品不存在",
              icon: "none"
            });
            setTimeout(() => {
              common_vendor.index.navigateBack();
            }, 300);
            return;
          }
          this.form = {
            id: product.id,
            categoryId: product.categoryId || (this.categories.length ? this.categories[0].id : ""),
            name: product.name || "",
            description: product.description || "",
            recipeText: product.recipeText || "",
            coverImage: product.imageUrl || common_cloudData.DEFAULT_MENU_PRODUCT_IMAGE,
            coverFileId: product.coverFileId || "",
            coverUrl: product.coverUrl || common_cloudData.DEFAULT_MENU_PRODUCT_IMAGE,
            tags: Array.isArray(product.tags) ? product.tags.map((tag) => tag.name).filter(Boolean) : [],
            optionGroups: this.normalizeGroups(product.optionGroups),
            sort: String(product.sort || 0),
            status: product.status === "disabled" ? "disabled" : "enabled"
          };
          return;
        }
        this.form = this.createDefaultForm();
      } finally {
        this.loading = false;
      }
    },
    handleCategoryChange({ detail }) {
      const index = Number(detail.value);
      if (Number.isNaN(index) || !this.categories[index]) {
        return;
      }
      this.form.categoryId = this.categories[index].id;
    },
    handleStatusChange({ detail }) {
      this.form.status = detail.value ? "enabled" : "disabled";
    },
    chooseCoverImage() {
      common_vendor.index.chooseImage({
        count: 1,
        sizeType: ["compressed"],
        sourceType: ["album", "camera"],
        success: ({ tempFilePaths = [] }) => {
          if (!tempFilePaths.length) {
            return;
          }
          this.form.coverImage = tempFilePaths[0];
          this.form.coverFileId = "";
          this.form.coverUrl = "";
        }
      });
    },
    resetCoverImage() {
      this.form.coverImage = common_cloudData.DEFAULT_MENU_PRODUCT_IMAGE;
      this.form.coverFileId = "";
      this.form.coverUrl = common_cloudData.DEFAULT_MENU_PRODUCT_IMAGE;
    },
    addTag() {
      const value = (this.tagInput || "").trim();
      if (!value) {
        return;
      }
      if (!this.form.tags.includes(value)) {
        this.form.tags = [...this.form.tags, value];
      }
      this.tagInput = "";
    },
    removeTag(index) {
      this.form.tags.splice(index, 1);
    },
    addOptionGroup() {
      this.form.optionGroups.push(createEmptyGroup());
    },
    removeOptionGroup(index) {
      this.form.optionGroups.splice(index, 1);
    },
    handleGroupMultipleChange(groupIndex, { detail }) {
      const group = this.form.optionGroups[groupIndex];
      if (!group) {
        return;
      }
      group.multiple = !!detail.value;
      if (!group.multiple) {
        group.maxSelect = "1";
        let foundDefault = false;
        group.items.forEach((item) => {
          if (item.isDefault && !foundDefault) {
            foundDefault = true;
            return;
          }
          item.isDefault = false;
        });
      }
    },
    handleGroupMaxSelectInput(groupIndex, { detail }) {
      const group = this.form.optionGroups[groupIndex];
      if (!group) {
        return;
      }
      const nextValue = Math.max(1, Number(detail.value) || 1);
      group.maxSelect = String(nextValue);
      const defaultItems = group.items.filter((item) => item.isDefault);
      if (defaultItems.length <= nextValue) {
        return;
      }
      let remain = nextValue;
      group.items.forEach((item) => {
        if (!item.isDefault) {
          return;
        }
        if (remain > 0) {
          remain -= 1;
          return;
        }
        item.isDefault = false;
      });
    },
    addOptionItem(groupIndex) {
      const group = this.form.optionGroups[groupIndex];
      if (!group) {
        return;
      }
      group.items.push({
        localId: createLocalId("item"),
        itemId: "",
        name: "",
        isDefault: false,
        sort: group.items.length + 1
      });
    },
    removeOptionItem(groupIndex, itemIndex) {
      const group = this.form.optionGroups[groupIndex];
      if (!group) {
        return;
      }
      group.items.splice(itemIndex, 1);
      if (!group.items.length) {
        this.addOptionItem(groupIndex);
      }
      if (!group.multiple && !group.items.some((item) => item.isDefault) && group.items.length) {
        group.items[0].isDefault = true;
      }
    },
    toggleOptionDefault(groupIndex, itemIndex) {
      const group = this.form.optionGroups[groupIndex];
      if (!group || !group.items[itemIndex]) {
        return;
      }
      const item = group.items[itemIndex];
      if (group.multiple) {
        if (item.isDefault) {
          item.isDefault = false;
          return;
        }
        const maxSelect = Math.max(1, Number(group.maxSelect) || group.items.length || 1);
        if (group.items.filter((option) => option.isDefault).length >= maxSelect) {
          common_vendor.index.showToast({
            title: `最多设置${maxSelect}个默认项`,
            icon: "none"
          });
          return;
        }
        item.isDefault = true;
        return;
      }
      group.items.forEach((option, index) => {
        option.isDefault = index === itemIndex;
      });
    },
    getFileExtension(filePath = "") {
      const match = /\.([A-Za-z0-9]+)(?:\?|$)/.exec(filePath);
      return match ? `.${match[1]}` : ".png";
    },
    async prepareCoverPayload() {
      const coverImage = this.form.coverImage || common_cloudData.DEFAULT_MENU_PRODUCT_IMAGE;
      const coverFileId = this.form.coverFileId || "";
      if (coverImage === common_cloudData.DEFAULT_MENU_PRODUCT_IMAGE || coverImage.startsWith("/static/")) {
        return {
          coverFileId: "",
          coverUrl: coverImage
        };
      }
      if (coverFileId) {
        return {
          coverFileId,
          coverUrl: this.form.coverUrl || coverFileId
        };
      }
      if (coverImage.startsWith("cloud://")) {
        return {
          coverFileId: coverImage,
          coverUrl: coverImage
        };
      }
      if (coverImage.startsWith("http://") || coverImage.startsWith("https://")) {
        return {
          coverFileId: "",
          coverUrl: coverImage
        };
      }
      common_cloud.initCloud();
      const cloudPath = `menu-products/${Date.now()}-${Math.random().toString(36).slice(2)}${this.getFileExtension(coverImage)}`;
      const { fileID } = await common_vendor.wx$1.cloud.uploadFile({
        cloudPath,
        filePath: coverImage
      });
      return {
        coverFileId: fileID,
        coverUrl: fileID
      };
    },
    buildOptionGroupsPayload() {
      return this.form.optionGroups.map((group, groupIndex) => ({
        groupId: group.groupId || "",
        groupName: (group.groupName || "").trim(),
        multiple: !!group.multiple,
        maxSelect: group.multiple ? Math.max(1, Number(group.maxSelect) || group.items.length || 1) : 1,
        sort: groupIndex + 1,
        items: group.items.map((item, itemIndex) => ({
          itemId: item.itemId || "",
          name: (item.name || "").trim(),
          isDefault: !!item.isDefault,
          sort: itemIndex + 1
        })).filter((item) => item.name)
      })).filter((group) => group.groupName && group.items.length);
    },
    validateForm() {
      if (!(this.form.name || "").trim()) {
        common_vendor.index.showToast({
          title: "请输入菜品名称",
          icon: "none"
        });
        return false;
      }
      if (!this.form.categoryId) {
        common_vendor.index.showToast({
          title: "请选择分类",
          icon: "none"
        });
        return false;
      }
      const groups = this.buildOptionGroupsPayload();
      const invalidGroup = groups.find((group) => {
        const defaultCount = group.items.filter((item) => item.isDefault).length;
        return group.multiple ? defaultCount > group.maxSelect : defaultCount > 1;
      });
      if (invalidGroup) {
        common_vendor.index.showToast({
          title: `${invalidGroup.groupName}的默认项设置不合法`,
          icon: "none"
        });
        return false;
      }
      return true;
    },
    async save() {
      if (this.saving || !this.validateForm()) {
        return;
      }
      this.saving = true;
      common_vendor.index.showLoading({
        title: "正在保存"
      });
      try {
        const coverPayload = await this.prepareCoverPayload();
        const saved = await common_cloudData.saveMenuProduct({
          id: this.form.id,
          categoryId: this.form.categoryId,
          name: this.form.name,
          description: this.form.description,
          recipeText: this.form.recipeText,
          coverFileId: coverPayload.coverFileId,
          coverUrl: coverPayload.coverUrl,
          tags: this.form.tags,
          optionGroups: this.buildOptionGroupsPayload(),
          sort: this.form.sort,
          status: this.form.status
        });
        if (!saved || !saved.id) {
          throw new Error("Save menu product returned empty result");
        }
        common_vendor.index.showToast({
          title: "保存成功",
          icon: "success"
        });
        setTimeout(() => {
          common_vendor.index.navigateBack();
        }, 300);
      } catch (error) {
        common_vendor.index.showToast({
          title: "保存失败",
          icon: "none"
        });
      } finally {
        this.saving = false;
        common_vendor.index.hideLoading();
      }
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
  return common_vendor.e({
    a: common_vendor.t($options.isEdit ? "编辑菜品" : "新增菜品"),
    b: common_vendor.t($options.categoryName || "请选择分类"),
    c: $data.categories,
    d: $options.categoryIndex,
    e: common_vendor.o((...args) => $options.handleCategoryChange && $options.handleCategoryChange(...args), "81"),
    f: common_vendor.p({
      ["line-right"]: true,
      padding: "28rpx 0"
    }),
    g: $data.form.name,
    h: common_vendor.o(($event) => $data.form.name = $event.detail.value, "aa"),
    i: common_vendor.p({
      ["line-right"]: true,
      padding: "28rpx 0"
    }),
    j: $data.form.description,
    k: common_vendor.o(($event) => $data.form.description = $event.detail.value, "3c"),
    l: common_vendor.p({
      ["line-right"]: true,
      padding: "28rpx 0"
    }),
    m: $data.form.sort,
    n: common_vendor.o(($event) => $data.form.sort = $event.detail.value, "4a"),
    o: common_vendor.p({
      ["line-right"]: true,
      padding: "28rpx 0"
    }),
    p: $data.form.status === "enabled",
    q: common_vendor.o((...args) => $options.handleStatusChange && $options.handleStatusChange(...args), "04"),
    r: common_vendor.p({
      last: true,
      padding: "28rpx 0"
    }),
    s: $options.coverPreview,
    t: common_vendor.o((...args) => $options.chooseCoverImage && $options.chooseCoverImage(...args), "26"),
    v: common_vendor.o((...args) => $options.resetCoverImage && $options.resetCoverImage(...args), "57"),
    w: $data.form.recipeText,
    x: common_vendor.o(($event) => $data.form.recipeText = $event.detail.value, "60"),
    y: common_vendor.o((...args) => $options.addTag && $options.addTag(...args), "7d"),
    z: $data.tagInput,
    A: common_vendor.o(($event) => $data.tagInput = $event.detail.value, "b6"),
    B: common_vendor.o((...args) => $options.addTag && $options.addTag(...args), "b0"),
    C: $data.form.tags.length
  }, $data.form.tags.length ? {
    D: common_vendor.f($data.form.tags, (tag, index, i0) => {
      return {
        a: common_vendor.t(tag),
        b: common_vendor.o(($event) => $options.removeTag(index), `${tag}-${index}`),
        c: `${tag}-${index}`
      };
    })
  } : {}, {
    E: common_vendor.o((...args) => $options.addOptionGroup && $options.addOptionGroup(...args), "58"),
    F: !$data.form.optionGroups.length
  }, !$data.form.optionGroups.length ? {} : {}, {
    G: common_vendor.f($data.form.optionGroups, (group, groupIndex, i0) => {
      return common_vendor.e({
        a: common_vendor.t(groupIndex + 1),
        b: common_vendor.o(($event) => $options.removeOptionGroup(groupIndex), group.localId),
        c: group.groupName,
        d: common_vendor.o(($event) => group.groupName = $event.detail.value, group.localId),
        e: group.multiple,
        f: common_vendor.o(($event) => $options.handleGroupMultipleChange(groupIndex, $event), group.localId),
        g: group.multiple
      }, group.multiple ? {
        h: group.maxSelect,
        i: common_vendor.o(($event) => $options.handleGroupMaxSelectInput(groupIndex, $event), group.localId)
      } : {}, {
        j: common_vendor.f(group.items, (item, itemIndex, i1) => {
          return {
            a: item.name,
            b: common_vendor.o(($event) => item.name = $event.detail.value, item.localId),
            c: item.isDefault ? 1 : "",
            d: common_vendor.o(($event) => $options.toggleOptionDefault(groupIndex, itemIndex), item.localId),
            e: common_vendor.o(($event) => $options.removeOptionItem(groupIndex, itemIndex), item.localId),
            f: item.localId
          };
        }),
        k: common_vendor.o(($event) => $options.addOptionItem(groupIndex), group.localId),
        l: group.localId
      });
    }),
    H: $data.saving,
    I: common_vendor.o((...args) => $options.save && $options.save(...args), "96")
  });
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-07973b2e"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/menu-edit.js.map
