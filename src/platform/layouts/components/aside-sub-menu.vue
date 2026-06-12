<template>
  <el-submenu v-if="menu.list && menu.list.length >= 1"
              :index="menu.id + ''"
              :popper-class="'site-sidebar-popper'">
    <template slot="title">
      <i :class="'menu-icon '+menu.icon"
         v-if="menu.icon"></i>
      <span>{{ menu.name }}</span>
    </template>
    <aside-sub-menu v-for="item in menu.list"
                    :key="item.id"
                    :menu="item"
                    :dynamicMenuRoutes="dynamicMenuRoutes">
    </aside-sub-menu>
  </el-submenu>
  <el-menu-item v-else
                :index="menu.id + ''"
                @click="gotoRouteHandle(menu)">
    <i v-if="menu.icon"
       :class="'menu-icon '+menu.icon"></i>
    <span>{{ menu.name }}</span>
  </el-menu-item>
</template>

<script>
import AsideSubMenu from './aside-sub-menu'
export default {
  name: 'aside-sub-menu',
  props: {
    menu: {
      type: Object,
      required: true
    },
    dynamicMenuRoutes: {
      type: Array,
      required: true
    },
    sidebarBgColor: [String, Number],
  },
  components: {
    AsideSubMenu
  },
  computed: {
    sidebarColor: {
      get () { return this.$store.state.common.sidebarColor }
    }
  },
  watch: {
    sidebarBgColor: function sidebarBgColor (val) {
    }
  },
  methods: {
    // 通过id与动态(菜单)路由进行匹配跳转至指定路由
    gotoRouteHandle (menu) {
      var route = this.dynamicMenuRoutes.filter(item => item.meta.id === menu.id)
      if (route.length >= 1) {
        this.$router.push({ name: route[0].name })
      }
    }
  }
}
</script>
