"use strict";
const common_vendor = require("../../common/vendor.js");
const store_index = require("../../store/index.js");
const common_family = require("../../common/family.js");
const _sfc_main = {
  data() {
    return {
      avatarDialogVisible: false,
      nicknameDialogVisible: false,
      nicknameDraft: "",
      form: {
        familyName: "",
        name: "",
        role: "",
        avatar: common_family.DEFAULT_MEMBER_AVATAR,
        phone: "",
        preferences: ""
      }
    };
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
    },
    avatarUrl() {
      return this.form.avatar || common_family.DEFAULT_MEMBER_AVATAR;
    },
    displayName() {
      return this.form.name || "微信用户";
    }
  },
  onShow() {
    this.form = {
      familyName: this.familyName || "我们家",
      name: this.currentMember ? this.currentMember.name : "微信用户",
      role: this.currentMember ? this.currentMember.role : "家庭成员",
      avatar: this.currentMember && this.currentMember.avatar ? this.currentMember.avatar : common_family.DEFAULT_MEMBER_AVATAR,
      phone: this.currentMember ? this.currentMember.phone : "",
      preferences: this.currentMember ? this.currentMember.preferences : ""
    };
    this.nicknameDraft = this.form.name;
  },
  methods: {
    openAvatarDialog() {
      this.avatarDialogVisible = true;
    },
    closeAvatarDialog() {
      this.avatarDialogVisible = false;
    },
    onChooseAvatar({ detail }) {
      if (detail && detail.avatarUrl) {
        this.form.avatar = detail.avatarUrl;
      }
      this.closeAvatarDialog();
    },
    chooseLocalAvatar() {
      common_vendor.index.chooseImage({
        count: 1,
        sizeType: ["compressed"],
        sourceType: ["album", "camera"],
        success: ({ tempFilePaths = [] }) => {
          if (tempFilePaths.length) {
            this.form.avatar = tempFilePaths[0];
          }
        },
        complete: () => {
          this.closeAvatarDialog();
        }
      });
    },
    openNicknameDialog() {
      this.nicknameDraft = this.form.name || "微信用户";
      this.nicknameDialogVisible = true;
    },
    closeNicknameDialog() {
      this.nicknameDialogVisible = false;
    },
    handleNicknameInput({ detail }) {
      this.nicknameDraft = detail.value;
    },
    confirmNickname() {
      this.form.name = this.nicknameDraft || "微信用户";
      this.closeNicknameDialog();
    },
    save() {
      if (!this.currentMember)
        return;
      this.appStore.SET_FAMILY_NAME(this.form.familyName || "我们家");
      this.appStore.SET_FAMILY_MEMBER({
        ...this.currentMember,
        name: this.form.name || "微信用户",
        role: this.form.role || "家庭成员",
        avatar: this.form.avatar || common_family.DEFAULT_MEMBER_AVATAR,
        phone: this.form.phone || "",
        preferences: this.form.preferences || ""
      });
      common_vendor.index.showToast({
        title: "保存成功",
        icon: "success"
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
  return common_vendor.e({
    a: $options.avatarUrl,
    b: common_vendor.t($options.displayName),
    c: $data.form.familyName,
    d: common_vendor.o(($event) => $data.form.familyName = $event.detail.value, "6d"),
    e: common_vendor.p({
      ["line-right"]: true,
      padding: "30rpx"
    }),
    f: $options.avatarUrl,
    g: common_vendor.o($options.openAvatarDialog, "a5"),
    h: common_vendor.p({
      ["line-right"]: true,
      padding: "30rpx"
    }),
    i: common_vendor.t($data.form.name || "微信用户"),
    j: common_vendor.o($options.openNicknameDialog, "12"),
    k: common_vendor.p({
      ["line-right"]: true,
      padding: "30rpx"
    }),
    l: $data.form.role,
    m: common_vendor.o(($event) => $data.form.role = $event.detail.value, "fb"),
    n: common_vendor.p({
      ["line-right"]: true,
      padding: "30rpx"
    }),
    o: $data.form.phone,
    p: common_vendor.o(($event) => $data.form.phone = $event.detail.value, "6c"),
    q: common_vendor.p({
      ["line-right"]: true,
      padding: "30rpx"
    }),
    r: $data.form.preferences,
    s: common_vendor.o(($event) => $data.form.preferences = $event.detail.value, "e2"),
    t: common_vendor.p({
      ["line-right"]: true,
      padding: "30rpx",
      last: true
    }),
    v: common_vendor.o((...args) => $options.save && $options.save(...args), "74"),
    w: $data.avatarDialogVisible
  }, $data.avatarDialogVisible ? {
    x: common_vendor.o((...args) => $options.onChooseAvatar && $options.onChooseAvatar(...args), "4c"),
    y: common_vendor.o((...args) => $options.chooseLocalAvatar && $options.chooseLocalAvatar(...args), "bc"),
    z: common_vendor.o((...args) => $options.closeAvatarDialog && $options.closeAvatarDialog(...args), "2a"),
    A: common_vendor.o(() => {
    }, "7d"),
    B: common_vendor.o((...args) => $options.closeAvatarDialog && $options.closeAvatarDialog(...args), "6c")
  } : {}, {
    C: $data.nicknameDialogVisible
  }, $data.nicknameDialogVisible ? {
    D: $data.nicknameDraft,
    E: common_vendor.o((...args) => $options.handleNicknameInput && $options.handleNicknameInput(...args), "6b"),
    F: common_vendor.o((...args) => $options.closeNicknameDialog && $options.closeNicknameDialog(...args), "7c"),
    G: common_vendor.o((...args) => $options.confirmNickname && $options.confirmNickname(...args), "0c"),
    H: common_vendor.o(() => {
    }, "ef"),
    I: common_vendor.o((...args) => $options.closeNicknameDialog && $options.closeNicknameDialog(...args), "21")
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-41298dac"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/info.js.map
