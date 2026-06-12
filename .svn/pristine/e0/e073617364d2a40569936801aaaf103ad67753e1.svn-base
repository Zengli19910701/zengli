<template>

            <div class="single-index-sidebar__nav">
                <el-menu  mode="horizontal"
                          :default-active="$route.path"
                          :collapse="sidebarFold"
                          background-color="#434E62"
                          text-color="#FFF"
                          :collapseTransition="false">
                    <single-aside-sub-menu
                            v-for="menu in menuList"
                            :key="menu.id"
                            :popper-append-to-body="true"
                            :menu="menu"
                            :dynamicMenuRoutes="dynamicMenuRoutes">
                    </single-aside-sub-menu>
                </el-menu>
            </div>

</template>
<script>
    //src/platform/layouts/components/singleAsideSubMenu.vue
    import SingleAsideSubMenu from '@/platform/layouts/components/singleAsideSubMenu'
    import {isURL} from '@/utils/validate'
    import {sidebarNavTitle} from '@/platform.config'
    import {getPlatName} from '@/utils/index'

    export default {
        name:'SingleNavBar',
        data() {
            return {
                dynamicMenuRoutes: []
            }
        },
        components: {
            SingleAsideSubMenu
        },
        computed: {
            title(){
              let name = getPlatName();
              return name != null ? name : sidebarNavTitle
            },

            sidebarColor: {
                get() {
                    return this.$store.state.common.sidebarColor
                }
            },
            sidebarFold: {
                get() {
                    return this.$store.state.common.sidebarFold
                }
            },
            menuList: {
                get() {
                    return this.$store.state.common.menuList
                },
                set(val) {
                    this.$store.commit('common/updateMenuList', val)
                }
            },
            menuActiveName: {
                get() {
                    return this.$store.state.common.menuActiveName
                },
                set(val) {
                    this.$store.commit('common/updateMenuActiveName', val)
                }
            },
            mainTabs: {
                get() {
                    return this.$store.state.common.mainTabs
                },
                set(val) {
                    this.$store.commit('common/updateMainTabs', val)
                }
            },
            mainTabsActiveName: {
                get() {
                    return this.$store.state.common.mainTabsActiveName
                },
                set(val) {
                    this.$store.commit('common/updateMainTabsActiveName', val)
                }
            }
        },
        watch: {
            $route: 'routeHandle'
        },
        created() {
            this.menuList = JSON.parse(sessionStorage.getItem('menuList') || '[]')
            this.dynamicMenuRoutes = JSON.parse(sessionStorage.getItem('dynamicMenuRoutes') || '[]')
            let mainTabs=this.mainTabs.slice(0,this.mainTabs.length-1);
            let isThereHome =  mainTabs.filter(item => item.name === this.dynamicMenuRoutes[0].name)
            if(isThereHome.length===0){
                let home={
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
            this.mainTabs=mainTabs;
            this.routeHandle(this.$route)
        },
        methods: {
            // 路由操作
            routeHandle(route) {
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
                    this.mainTabsActiveName = tab.name
                }
            }
        }
    }
</script>

<style lang="scss">


</style>