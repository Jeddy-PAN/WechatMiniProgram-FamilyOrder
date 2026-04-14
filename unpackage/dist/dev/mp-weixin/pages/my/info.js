"use strict";
const common_vendor = require("../../common/vendor.js");
const store_index = require("../../store/index.js");
const common_cloud = require("../../common/cloud.js");
const common_cloudData = require("../../common/cloud-data.js");
const common_family = require("../../common/family.js");
const DEFAULT_FAMILY_NAME = "我们家";
const DEFAULT_MEMBER_NAME = "微信用户";
const DEFAULT_ROLE = "家庭成员";
const _sfc_main = {
  data() {
    return {
      avatarDialogVisible: false,
      nicknameDialogVisible: false,
      nicknameDraft: "",
      isSaving: false,
      isDeleting: false,
      form: {
        familyName: "",
        name: "",
        role: "",
        avatarFileId: "",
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
    userInfo() {
      return this.appStore.userInfo || {};
    },
    avatarUrl() {
      return this.form.avatar || common_family.DEFAULT_MEMBER_AVATAR;
    },
    displayName() {
      return this.form.name || DEFAULT_MEMBER_NAME;
    }
  },
  onShow() {
    this.resetForm();
  },
  methods: {
    confirmAction({ title, content, confirmText = "确认" }) {
      return new Promise((resolve) => {
        common_vendor.index.showModal({
          title,
          content,
          confirmText,
          success: (res) => resolve(!!res.confirm),
          fail: () => resolve(false)
        });
      });
    },
    resetForm() {
      this.form = {
        familyName: this.familyName || DEFAULT_FAMILY_NAME,
        name: this.currentMember ? this.currentMember.name : DEFAULT_MEMBER_NAME,
        role: this.currentMember ? this.currentMember.role : DEFAULT_ROLE,
        avatarFileId: this.currentMember && this.currentMember.avatarFileId ? this.currentMember.avatarFileId : "",
        avatar: this.currentMember && this.currentMember.avatar ? this.currentMember.avatar : common_family.DEFAULT_MEMBER_AVATAR,
        phone: this.currentMember ? this.currentMember.phone : "",
        preferences: this.currentMember ? this.currentMember.preferences : ""
      };
      this.nicknameDraft = this.form.name;
    },
    openAvatarDialog() {
      this.avatarDialogVisible = true;
    },
    closeAvatarDialog() {
      this.avatarDialogVisible = false;
    },
    onChooseAvatar({ detail }) {
      if (detail && detail.avatarUrl) {
        this.form.avatarFileId = "";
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
            this.form.avatarFileId = "";
            this.form.avatar = tempFilePaths[0];
          }
        },
        complete: () => {
          this.closeAvatarDialog();
        }
      });
    },
    openNicknameDialog() {
      this.nicknameDraft = this.form.name || DEFAULT_MEMBER_NAME;
      this.nicknameDialogVisible = true;
    },
    closeNicknameDialog() {
      this.nicknameDialogVisible = false;
    },
    handleNicknameInput({ detail }) {
      this.nicknameDraft = detail.value;
    },
    useWechatNickname() {
      this.nicknameDraft = this.userInfo.nickName || this.userInfo.nickname || DEFAULT_MEMBER_NAME;
    },
    confirmNickname() {
      this.form.name = this.nicknameDraft || DEFAULT_MEMBER_NAME;
      this.closeNicknameDialog();
    },
    getAvatarExtension(filePath = "") {
      const match = /\.([A-Za-z0-9]+)(?:\?|$)/.exec(filePath);
      return match ? `.${match[1]}` : ".png";
    },
    async prepareAvatarPayload() {
      const avatar = this.form.avatar || common_family.DEFAULT_MEMBER_AVATAR;
      const avatarFileId = this.form.avatarFileId || "";
      if (avatar === common_family.DEFAULT_MEMBER_AVATAR || avatar.startsWith("/static/")) {
        return {
          avatarFileId: "",
          avatarUrl: avatar
        };
      }
      if (avatarFileId) {
        return {
          avatarFileId,
          avatarUrl: avatarFileId
        };
      }
      if (avatar.startsWith("cloud://")) {
        return {
          avatarFileId: avatar,
          avatarUrl: avatar
        };
      }
      if (avatar.startsWith("http://") || avatar.startsWith("https://")) {
        return {
          avatarFileId: "",
          avatarUrl: avatar
        };
      }
      common_cloud.initCloud();
      const cloudPath = `avatars/${Date.now()}-${Math.random().toString(36).slice(2)}${this.getAvatarExtension(avatar)}`;
      const { fileID } = await common_vendor.wx$1.cloud.uploadFile({
        cloudPath,
        filePath: avatar
      });
      return {
        avatarFileId: fileID,
        avatarUrl: fileID
      };
    },
    async save() {
      if (!this.currentMember || this.isSaving || this.isDeleting) {
        return;
      }
      this.isSaving = true;
      common_vendor.index.showLoading({
        title: "保存中"
      });
      try {
        const preservedDiningMemberIds = [...this.appStore.selectedDiningMemberIds];
        const avatarPayload = await this.prepareAvatarPayload();
        const context = await common_cloudData.updateMyProfile({
          familyName: this.form.familyName || DEFAULT_FAMILY_NAME,
          displayName: this.form.name || DEFAULT_MEMBER_NAME,
          role: this.form.role || DEFAULT_ROLE,
          avatarFileId: avatarPayload.avatarFileId,
          avatarUrl: avatarPayload.avatarUrl,
          phone: this.form.phone || "",
          preferences: this.form.preferences || ""
        });
        if (!context) {
          throw new Error("Update profile returned empty context");
        }
        const validMemberIds = Array.isArray(context.familyMembers) ? context.familyMembers.map((member) => member.id).filter(Boolean) : [];
        const nextDiningMemberIds = preservedDiningMemberIds.filter((id) => validMemberIds.includes(id));
        context.selectedDiningMemberIds = nextDiningMemberIds.length ? nextDiningMemberIds : context.currentMemberId ? [context.currentMemberId] : [];
        this.appStore.APPLY_BOOTSTRAP_CONTEXT(context);
        this.resetForm();
        common_vendor.index.showToast({
          title: "保存成功",
          icon: "success"
        });
      } catch (error) {
        common_vendor.index.showToast({
          title: "保存失败",
          icon: "none"
        });
      } finally {
        this.isSaving = false;
        common_vendor.index.hideLoading();
      }
    },
    async confirmDeleteAccount() {
      if (this.isSaving || this.isDeleting) {
        return;
      }
      const confirmed = await this.confirmAction({
        title: "注销自己",
        content: "确认注销自己吗？注销后你会从当前家庭成员列表中移除，下次重新进入小程序时会自动再次加入。",
        confirmText: "确认注销"
      });
      if (!confirmed) {
        return;
      }
      this.isDeleting = true;
      common_vendor.index.showLoading({
        title: "处理中"
      });
      try {
        await common_cloudData.deleteMyAccount();
        this.appStore.RESET_LOCAL_CONTEXT();
        common_vendor.index.hideLoading();
        const acknowledged = await this.confirmAction({
          title: "已注销",
          content: "当前账号已从家庭中移除。现在会尝试关闭小程序；下次重新进入时会自动再次加入。",
          confirmText: "我知道了"
        });
        if (acknowledged && typeof common_vendor.wx$1 !== "undefined" && typeof common_vendor.wx$1.exitMiniProgram === "function") {
          common_vendor.wx$1.exitMiniProgram({
            fail: () => {
              common_vendor.index.reLaunch({
                url: "/pages/home/home"
              });
            }
          });
          return;
        }
        common_vendor.index.reLaunch({
          url: "/pages/home/home"
        });
      } catch (error) {
        common_vendor.index.hideLoading();
        common_vendor.index.showToast({
          title: "注销失败",
          icon: "none"
        });
      } finally {
        this.isDeleting = false;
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
    a: $options.avatarUrl,
    b: common_vendor.t($options.displayName),
    c: $data.form.familyName,
    d: common_vendor.o(($event) => $data.form.familyName = $event.detail.value, "f8"),
    e: common_vendor.p({
      ["line-right"]: true,
      padding: "30rpx"
    }),
    f: $options.avatarUrl,
    g: common_vendor.o($options.openAvatarDialog, "95"),
    h: common_vendor.p({
      ["line-right"]: true,
      padding: "30rpx"
    }),
    i: common_vendor.t($data.form.name || "微信用户"),
    j: common_vendor.o($options.openNicknameDialog, "02"),
    k: common_vendor.p({
      ["line-right"]: true,
      padding: "30rpx"
    }),
    l: $data.form.role,
    m: common_vendor.o(($event) => $data.form.role = $event.detail.value, "83"),
    n: common_vendor.p({
      ["line-right"]: true,
      padding: "30rpx"
    }),
    o: $data.form.phone,
    p: common_vendor.o(($event) => $data.form.phone = $event.detail.value, "e3"),
    q: common_vendor.p({
      ["line-right"]: true,
      padding: "30rpx"
    }),
    r: $data.form.preferences,
    s: common_vendor.o(($event) => $data.form.preferences = $event.detail.value, "b6"),
    t: common_vendor.p({
      ["line-right"]: true,
      padding: "30rpx",
      last: true
    }),
    v: common_vendor.o((...args) => $options.save && $options.save(...args), "2e"),
    w: common_vendor.o((...args) => $options.confirmDeleteAccount && $options.confirmDeleteAccount(...args), "3d"),
    x: $data.avatarDialogVisible
  }, $data.avatarDialogVisible ? {
    y: common_vendor.o((...args) => $options.onChooseAvatar && $options.onChooseAvatar(...args), "72"),
    z: common_vendor.o((...args) => $options.chooseLocalAvatar && $options.chooseLocalAvatar(...args), "49"),
    A: common_vendor.o((...args) => $options.closeAvatarDialog && $options.closeAvatarDialog(...args), "70"),
    B: common_vendor.o(() => {
    }, "02"),
    C: common_vendor.o((...args) => $options.closeAvatarDialog && $options.closeAvatarDialog(...args), "14")
  } : {}, {
    D: $data.nicknameDialogVisible
  }, $data.nicknameDialogVisible ? {
    E: common_vendor.o((...args) => $options.useWechatNickname && $options.useWechatNickname(...args), "c8"),
    F: $data.nicknameDraft,
    G: common_vendor.o((...args) => $options.handleNicknameInput && $options.handleNicknameInput(...args), "e3"),
    H: common_vendor.o((...args) => $options.closeNicknameDialog && $options.closeNicknameDialog(...args), "27"),
    I: common_vendor.o((...args) => $options.confirmNickname && $options.confirmNickname(...args), "64"),
    J: common_vendor.o(() => {
    }, "d5"),
    K: common_vendor.o((...args) => $options.closeNicknameDialog && $options.closeNicknameDialog(...args), "e8")
  } : {});
}
const MiniProgramPage = /* @__PURE__ */ common_vendor._export_sfc(_sfc_main, [["render", _sfc_render], ["__scopeId", "data-v-41298dac"]]);
wx.createPage(MiniProgramPage);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/my/info.js.map
