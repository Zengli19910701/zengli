<template>
  <aside class="site-sidebar "
         id="indexSidebar"
         :style="{background:sidebarBgColor}">
    <div class="sidebar-logo"
         :style="{background:sidebarTitleBg}">
      <!---->
      <img :src="menuLogoUrl"
           alt=""
           :style="!sidebarFold?'':'margin-top:31px;height:auto;width: 46px'">
      <h4 v-if="!sidebarFold">{{title}}</h4>
    </div>
    <div class="site-sidebar__inner"
         :style="!sidebarFold?'':'overflow-y:hidden'">
      <!--|| 'home'-->
      <el-menu :default-active="menuActiveName"
               :collapse="sidebarFold"
               :collapseTransition="false"
               :unique-opened="!!platformConfig.sidebarUniqueOpened"
               class="site-sidebar__menu">
        <aside-sub-menu :sidebarBgColor="sidebarBgColor"
                        v-for="menu in menuList"
                        :key="menu.id"
                        :menu="menu"
                        :dynamicMenuRoutes="dynamicMenuRoutes">
        </aside-sub-menu>
      </el-menu>
    </div>
  </aside>
</template>
<script>
import AsideSubMenu from './aside-sub-menu'
import { isURL } from '@/utils/validate'
import { sidebarNavTitle, sidebarBgColor, sidebarTitleBg } from '@/platform.config'
//import {themeOption} from "@/platformComponents/navBarMenuItem/option/base.js"

export default {
  data () {
    return {
      dynamicMenuRoutes: [],
      dynamicRoutes: [],
      menuLogoUrl: this.$http.adornUrl('/platform/sysConfigs/action/downloadImg/menulo?t=' + new Date().getTime(), false),
    }
  },
  components: {
    AsideSubMenu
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
    title () {
      return sidebarNavTitle
    },
    sidebarFold: {
      get () {
        return this.$store.state.common.sidebarFold
      }
    },
    menuList: {
      get () {
        return this.$store.state.common.menuList
      },
      set (val) {
        this.$store.commit('common/updateMenuList', val)
      }
    },
    menuActiveName: {
      get () {
        return this.$store.state.common.menuActiveName
      },
      set (val) {
        this.$store.commit('common/updateMenuActiveName', val)
      }
    },
    mainTabs: {
      get () {
        return this.$store.state.common.mainTabs
      },
      set (val) {
        this.$store.commit('common/updateMainTabs', val)
      }
    },
    mainTabsActiveName: {
      get () {
        return this.$store.state.common.mainTabsActiveName
      },
      set (val) {
        this.$store.commit('common/updateMainTabsActiveName', val)
      }
    }
  },
  watch: {
    $route: 'routeHandle'
  },
  created () {
    // this.dynamicRoutes = JSON.parse(sessionStorage.getItem('dynamicRoutes') || '[]');
    this.menuList = JSON.parse(sessionStorage.getItem('menuList') || '[]');
    this.dynamicMenuRoutes = JSON.parse(sessionStorage.getItem('dynamicMenuRoutes') || '[]');
    let mainTabs = this.mainTabs.slice(0, this.mainTabs.length - 1);
    let isThereHome = mainTabs.filter(item => item.name === this.dynamicMenuRoutes[0].name)
    if (isThereHome.length === 0) {
      let home = {
        id: this.dynamicMenuRoutes[0].meta.id || this.dynamicMenuRoutes[0].name,
        name: this.dynamicMenuRoutes[0].name,
        title: this.dynamicMenuRoutes[0].meta.title,
        type: isURL(this.dynamicMenuRoutes[0].meta.iframeUrl) ? 'iframe' : 'module',
        iframeUrl: this.dynamicMenuRoutes[0].meta.iframeUrl || '',
        params: this.dynamicMenuRoutes[0].params,
        query: this.dynamicMenuRoutes[0].query
      };
      mainTabs.unshift(home);
      //this.$router.push(home.name)
    }
    //判断是否是
    this.mainTabs = mainTabs;
    this.routeHandle(this.$route);
    //主题相关的配置
  },
  methods: {

    // 路由操作
    routeHandle (route) {
      if (route.meta.isTab) {
        // tab选中, 不存在先添加
        var tab = this.mainTabs.filter(item => item.name === route.name)[0]
        if (!tab) {
          if (route.meta.isDynamic) {
            route = this.dynamicMenuRoutes.filter(item => item.name === route.name)[0]
            if (!route) {
              return console.error('未能找到可用标签页!')
            }
          }
          tab = {
            id: route.meta.id || route.name,
            name: route.name,
            title: route.meta.title,
            type: isURL(route.meta.iframeUrl) ? 'iframe' : 'module',
            iframeUrl: route.meta.iframeUrl || '',
            params: route.params,
            query: route.query
          };
          this.mainTabs = this.mainTabs.concat(tab);
        }
        this.menuActiveName = tab.id + '';
        this.mainTabsActiveName = tab.name;
      }
    }
  }
}
</script>

