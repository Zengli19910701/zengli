<template>
  <div class="site-wrapper"
       :class="{'site-sidebar--fold':sidebarFold}"
       :style="{backgroundImage:backgroundImageUrl}"
       v-loading.fullscreen.lock="loading"
       element-loading-text="拼命加载中">
    <template v-if="!loading">
      <sidebar />
      <navbar />
      <div class="site-content__wrapper"
           :style="{ 'min-height': documentClientHeight + 'px' }">
        <mainContent />
      </div>
    </template>
  </div>
</template>

<script>
import "@/platform/assets/scss/layout_theme.scss"
//侧边栏菜单
import leftMenu from '../components/aside'
import sidebar from '../components/sidebar'
//导航栏
import navbar from '../components/navbar'
import mainContent from '../components/mainContent'
import platformStore from "../../store/modules/platform";
import { getAppName } from "../../utils";
import eventBus from "@/utils/eventBus.js"
import { themeOption } from "@/platformComponents/navBarMenuItem/option/base.js"

export default {
  components: {
    leftMenu,
    navbar,
    sidebar,
    mainContent
  },
  data () {
    return {
      loading: false,
      showLoginDiag: false
    }
  },
  computed: {
    themeOption: {
      get () {
        return this.$store.state.platform.themeOption
      },
      set (val) {
        this.$store.commit('platform/setThemeOption', val)
      }
    },
    theme: {
      get () {
        return this.$store.state.platform.themeOption.theme
      },
      set (val) {
        this.$store.commit('platform/setTheme', val)
      }
    },
    sidebarTitleBg: {
      get () {
        return this.$store.state.platform.themeOption.sidebarTitleBg
      },
      set (val) {
        this.$store.commit('platform/setSidebarTitleBg', val)
      }
    },
    sidebarBgColor: {
      get () {
        return this.$store.state.platform.themeOption.sidebarBgColor
      },
      set (val) {
        this.$store.commit('platform/setSidebarBgColor', val)
      }
    },
    backgroundImageUrl: {
      set (val) {
        this.$store.commit("platform/setBackgroundImage", val)
      },
      get () {
        return 'url("' + this.$store.state.platform.themeOption.backgroundImage + '")'
      }
    },
    refreshCurrentWindow: {
      get () {
        return this.$store.state.common.refreshCurrentWindow
      },
      set (val) {
        this.$store.commit('common/updateRefreshCurrentWindow', val)
      }
    },
    documentClientHeight: {
      get () {
        return this.$store.state.common.documentClientHeight
      },
      set (val) {
        this.$store.commit('common/updateDocumentClientHeight', val)
      }
    },
    documentClientWidth: {
      get () {
        return this.$store.state.common.documentClientWidth
      },
      set (val) {
        this.$store.commit('common/updateDocumentClientWidth', val)
      }
    },
    sidebarFold: {
      get () {
        return this.$store.state.common.sidebarFold
      }
    },
    userId: {
      get () {
        return this.$store.state.user.id
      },
      set (val) {
        this.$store.commit('user/updateId', val)
      }
    },
    updatePasswordTime: {
      get () {
        return this.$store.state.user.updatePasswordTime
      },
      set (val) {
        this.$store.commit('user/setUpdatePasswordTime', val)
      }
    },
    userName: {
      get () {
        return this.$store.state.user.name
      },
      set (val) {
        this.$store.commit('user/updateName', val)
      }
    },
    groupList: {
      get () {
        return this.$store.state.platform.groupList
      },
      set (val) {
        this.$store.commit('platform/setGroupList', val)
      }
    },
    groupNum: {
      get () {
        return this.$store.state.platform.groupNum
      },
      set (val) {
        this.$store.commit('platform/setGroupNum', val)
      }
    },
    roles: {
      get () {
        return this.$store.state.platform.roles
      },
      set (val) {
        this.$store.commit('platform/setRoles', val)
      }
    },
    secretLevel: {
      get () {
        return this.$store.state.platform.secretLevel
      },
      set (val) {
        this.$store.commit('platform/setSecretLevel', val)
      }
    },
    realName: {
      get () {
        return this.$store.state.user.realName
      },
      set (val) {
        this.$store.commit('user/updateRealName', val)
      }
    }
  },
  created () {
    this.getUserInfo();
    //建立websocket连接
    var socket = initSocketConnect(getAppName());
    socket.on('aceSocketEvent', function (msg) {
      var eventName = msg.eventName;
      eventBus.$emit(msg.eventName, msg);
    });
  },
  mounted () {
    this.resetDocumentClientHeight();
    this.themeInit();
  },
  methods: {
    themeInit () {
      //如果本地没有主题相关配置 则使用themeOption的默认配置
      let localThemeOption = localStorage.getItem("themeOption");
      if (localThemeOption) {
        //本地的主题配置
        localThemeOption = JSON.parse(localThemeOption);
        this.themeOption = localThemeOption;
      } else {
        //使用默认主题配置
        this.themeOption = themeOption;
      }
      document.body.setAttribute('class', this.theme);
      $('#light-theme').removeAttr('disabled');
      $('#dark-theme').attr('disabled', 'disabled');
      //判断当前主题
      if (this.theme === "custom-dark") {
        //使用亮色主题文件
        $('#dark-theme').removeAttr('disabled');
        $('#light-theme').attr('disabled', 'disabled')
      }
    },
    // 重置窗口可视高度
    resetDocumentClientHeight () {
      this.documentClientHeight = document.documentElement['clientHeight'];
      this.documentClientWidth = document.documentElement['clientWidth'];
      window.onresize = () => {
        this.documentClientHeight = document.documentElement['clientHeight'];
        this.documentClientWidth = document.documentElement['clientWidth']
      }
    },
    // 获取当前用户信息
    getUserInfo () {
      this.$http({
        url: this.$http.adornUrl('/sysUsers/action/info'),
        method: 'get',
        params: this.$http.adornParams()
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.loading = false
          this.userId = data.user.id;
          this.userName = data.user.userName;
          this.realName = data.user.realName;
          this.updatePasswordTime = data.user.passwordUpdateTime
          this.groupList = data.groups
          this.groupNum = data.groupNum
          this.roles = data.roles
          this.secretLevel = data.defaultSecretLevel
          let userInfo = {
            user: data.user,
            roles: data.roles
          };
          sessionStorage.setItem('userInfo', JSON.stringify(userInfo))

        }
      })
    }
  }
}
</script>

<style scoped lang="scss">
.site-wrapper {
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
}
</style>
