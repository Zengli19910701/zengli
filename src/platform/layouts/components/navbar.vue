<template>
  <nav
    :class="'site-navbar' + ' header-nav'"
    :style="sidebarFold ? 'left:64px' : ''"
  >
    <div class="site-navbar__body clearfix">
      <el-menu class="site-navbar__menu" mode="horizontal">
        <el-menu-item
          class="site-navbar__switch"
          index="0"
          @click="sidebarFold = !sidebarFold"
        >
          <i class="fa fa-indent" v-if="sidebarFold"></i>
          <i v-if="!sidebarFold" class="fa fa-outdent"></i>
        </el-menu-item>
      </el-menu>
      <el-menu
        class="site-navbar__menu site-navbar__menu--right"
        mode="horizontal"
      >
        <!--                <el-menu-item index="theme" class="theme-btn" @click="configHandle">-->
        <!--                    <template slot="title">-->
        <!--                        <el-tooltip class="item" effect="dark" content="设置" placement="bottom">-->
        <!--                            <i class="navbar-menu-icon fa fa-cog"></i>-->
        <!--                        </el-tooltip>-->
        <!--                    </template>-->
        <!--                </el-menu-item>-->
        <!--                <el-menu-item index="message" class="site-navbar__avatar message-btn" @click="messageHandle">-->
        <!--                    <template slot="title">-->
        <!--                        <el-tooltip class="item" effect="dark" content="消息" placement="bottom">-->
        <!--                            <el-badge :value="totalPage" class="item">-->
        <!--                                <i class="iconfont icon-bell"></i>-->
        <!--                            </el-badge>-->
        <!--                        </el-tooltip>-->
        <!--                    </template>-->
        <!--                </el-menu-item>-->
        <Layout-Config v-if="showThemeSetting"></Layout-Config>
        <Work-Flow-Message v-if="showMessage"></Work-Flow-Message>
        <el-submenu index="1" class="site-navbar__avatar">
          <span slot="title" class="el-dropdown-link">
            {{ realName }}
          </span>
          <el-menu-item index="1-1" @click="updateUserInfo()"
            >修改个人信息</el-menu-item
          >
          <el-menu-item index="1-2" @click="updatePasswordHandle()"
            >修改密码</el-menu-item
          >
          <el-menu-item index="1-3" @click="logoutHandle()">退出</el-menu-item>
        </el-submenu>
      </el-menu>
    </div>
    <update-password
      v-if="updatePassowrdVisible"
      ref="updatePassowrd"
    ></update-password>
    <update-user-info
      v-if="updateUserInfoVisible"
      ref="updateUserInfo"
    ></update-user-info>
  </nav>
</template>

<script>
import { clearLoginInfo } from "@/utils";
import UpdatePassword from "../../common/views/UpdatePassword";
import UpdateUserInfo from "../../common/views/UpdateUserInfo";
import LayoutConfig from "../../../platformComponents/navBarMenuItem/LayoutConfig";
import WorkFlowMessage from "../../../platformComponents/navBarMenuItem/message";
import platformConfig from "@/platform.config.js";
export default {
  data() {
    return {
      showMessage: platformConfig.showMessage,
      showThemeSetting: platformConfig.showThemeSetting,
      drawerShow: false,
      showInfo: false,
      testShow: true,
      updatePassowrdVisible: false,
      updateUserInfoVisible: false,
      updateAvatarVisible: false,
      dropdownLabel: "",
      beforeUnloadTime: 0,
      gapTime: 0,
      notice: {},
      //messageBox 可视
      messageBoxVisible: false,
      activeName: 1,
      //定时器容器
      timerDev: null,
      unReadNum: 0,
      dataList: [],
      totalPage: 0,
      dialogNoMsgList: [],
    };
  },
  components: {
    UpdatePassword,
    UpdateUserInfo,
    LayoutConfig,
    WorkFlowMessage,
  },
  watch: {},
  computed: {
    // //通知显示长度
    // noticeCount: {
    //     get() {
    //         return this.notice.count >= 10 ? 10 : this.notice.count
    //     }
    // },
    // //消息计数
    // messageCount: {
    //     get() {
    //         return this.notice.count
    //     }
    // },
    sidebarFold: {
      get() {
        return this.$store.state.common.sidebarFold;
      },
      set(val) {
        this.$store.commit("common/updateSidebarFold", val);
      },
    },
    navbarLayoutType: {
      get() {
        return this.$store.state.common.navbarLayoutType;
      },
    },
    mainTabs: {
      get() {
        return this.$store.state.common.mainTabs;
      },
      set(val) {
        this.$store.commit("common/updateMainTabs", val);
      },
    },
    userName: {
      get() {
        return this.$store.state.user.name;
      },
    },
    realName: {
      get() {
        return this.$store.state.user.realName;
      },
    },
    imgPath: {
      get() {
        return this.$store.state.common.imgPath;
      },
    },
    exitAvatar: {
      get() {
        return this.$store.state.common.exitAvatar;
      },
    },
    userId: {
      get() {
        return this.$store.state.user.id;
      },
      set(val) {
        this.$store.commit("user/updateId", val);
      },
    },
    readWithoutLogin: {
      get() {
        return this.$store.state.platform.readWithoutLogin;
      },
      set(val) {
        this.$store.commit("platform/setReadWithoutLogin", val);
      },
    },
  },
  mounted() {
    this.init();
    window.addEventListener("unload", (e) => this.closeWindow());
    window.addEventListener("beforeunload", (e) => this.beforeCloseWindow());
  },
  methods: {
    handleClose(done) {
      done();
    },
    configHandle() {
      // this.drawerShow = true
      this.$refs.configDrawer.visible = true;
    },
    messageHandle() {
      this.$refs.messageDrawer.visible = true;
    },
    // 关闭浏览器前操作
    beforeCloseWindow() {
      localStorage.setItem("historyPath", this.$route.name);
      localStorage.setItem("closeWindowTime", new Date().getTime());
      if (!this.readWithoutLogin) {
        this.beforeUnloadTime = new Date().getTime();
      }
    },
    // 关闭浏览器
    closeWindow() {
      if (!this.readWithoutLogin && platformConfig.closeWindowExitLogin) {
        this.gapTime = new Date().getTime() - this.beforeUnloadTime;
        // 判断 操作是刷新 还是 关闭浏览器
        if (this.gapTime < 2) {
          this.$http({
            url: this.$http.adornUrl("/logout"),
            method: "get",
            data: this.$http.adornParams(),
          }).then(({ data }) => {
            if (data && data.code === 40000) {
              // clearLoginInfo()
              this.$router.push({ name: "login" });
            }
          });
        }
      }
    },
    init() {
      this.dropdownLabel = "中文简体";
      let theme = localStorage.getItem("theme");
      this.themeLabel = theme;
    },
    updateUserInfo() {
      this.updateUserInfoVisible = true;
      this.$nextTick(() => {
        this.$refs.updateUserInfo.init();
      });
    },
    updatePasswordHandle() {
      this.updatePassowrdVisible = true;
      this.$nextTick(() => {
        this.$refs.updatePassowrd.init(this.userName, "");
      });
    },
    // 退出
    logoutHandle() {
      this.$confirm(`确定进行[退出]操作?`, "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.$http({
            url: this.$http.adornUrl("/logout"),
            method: "get",
            data: this.$http.adornParams(),
          }).then(({ data }) => {
            if (data && data.code === 40000) {
              // clearLoginInfo();
              window.location.href = window.location.origin;
            }
          });
        })
        .catch(() => {});
    },
    //日期时间转格式
    dateTimeFormat(str) {
      let dateTime = str.split("T");
      let date = dateTime[0];
      let time = dateTime[1].slice(0, dateTime[1].indexOf("."));
      return date + " " + time;
    },
  },
};
</script>
<style lang="scss">
.site-navbar {
  .message-btn {
    .el-badge {
      &__content.is-fixed {
        top: 16px;
      }
    }
  }
}

.config-drawer {
  width: 500px !important;

  .el-drawer__header {
    font-size: 16px;
    padding: 15px 15px 0 15px !important;
    margin-bottom: 15px !important;
  }

  .config-drawer-card.el-card {
    cursor: pointer;
    margin-bottom: 10px;

    .el-card__body {
      padding: 0;
      text-align: center;

      .text {
        font-size: 12px;
      }
    }
  }

  .container {
    padding: 15px;

    &-header {
      height: 36px;
      line-height: 36px;
      font-size: 15px;
    }

    .el-main {
      padding: 15px;
    }
  }
}
</style>
<style lang="scss" scoped>
.site-sidebar--fold .site-navbar__body,
.site-sidebar--fold .site-content__wrapper {
  margin-left: 0 !important;
}

.header-nav {
  .el-menu.el-menu--horizontal {
    border: none;
  }
  transition: all 0.3s;
  .site-navbar {
    .site-navbar__body {
      background-color: #fff !important;
      margin-left: 0 !important;

      .fa {
        margin-left: 0 !important;
        color: #005996;
      }
    }
  }
}
</style>
