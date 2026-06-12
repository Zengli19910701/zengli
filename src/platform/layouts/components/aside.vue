
<template>
    <el-aside :width="!collapse?'200px':'56px'">
        <div v-if="false" class="logo">
            <!---->
            <img src="../../../assets/img/logo.png" alt=""
                 :style="!collapse?'':'margin-top:31px;height:auto;width: 46px'">
            <h4 v-if="!collapse">中船重工ACE管理系统</h4>
        </div>
        <el-menu
                :router="true"
                default-active="2"
                @open="handleOpen"
                @close="handleClose"
                background-color="#414659"
                text-color="#fff"
                :collapse="collapse"
                :collapse-transition="true"
                active-background-color="rgba(0,0,0,0.1)"
                active-text-color="#FFF">
            <el-menu-item index="/home">
                <i class="fa fa-home"></i>
                <span slot="title">首页</span>
            </el-menu-item>
            <aside-sub-menu
                    v-for="menu in menuList"
                    :key="menu.id"
                    :menu="menu"
                    :dynamicMenuRoutes="dynamicMenuRoutes">
            </aside-sub-menu>
        </el-menu>
    </el-aside>
</template>

<script>
    import AsideSubMenu from './aside-sub-menu'

    export default {
        name: "leftMenu",
        props: [
            'collapse'
        ],
        components: {
            AsideSubMenu
        },
        data() {
            return {
                dynamicMenuRoutes: [],
                ops: {
                    vuescroll: {},
                    scrollPanel: {},
                    rail: {},
                    bar: {}
                },
                menuData: [],

            };
        },
        computed: {
            menuList: {
                get() {
                    return this.$store.state.platform.menuList
                },
                set(val) {
                    this.$store.commit('platform/updateMenuList', val)
                }
            }
        },
        watch: {
            $route: 'routeHandle'
        },
        created(){
            this.menuList = JSON.parse(sessionStorage.getItem('menuList') || '[]')
            this.dynamicMenuRoutes = JSON.parse(sessionStorage.getItem('dynamicMenuRoutes') || '[]')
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
                        this.mainTabs = this.mainTabs.concat(tab)
                    }
                    //this.menuActiveName = tab.id + ''
                    //this.mainTabsActiveName = tab.name
                }
            },
            handleClose() {

            },
            handleOpen() {

            }
        }
    }
</script>

<style lang="scss">

</style>
