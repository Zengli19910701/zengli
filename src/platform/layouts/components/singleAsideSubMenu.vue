<template>
    <el-submenu v-if="menu.list && menu.list.length >= 1"
            :index="menu.id">
        <template slot="title">
            <i :class="'menu-icon '+menu.icon"></i>
            <span>{{ menu.name }}</span>
        </template>
        <single-aside-sub-menu
                @goto="gotoHandle"
                v-for="item in menu.list"
                :key="item.id"
                :menu="item"
                :popper-append-to-body="true"
                :dynamicMenuRoutes="dynamicMenuRoutes">
        </single-aside-sub-menu>
    </el-submenu>
    <el-menu-item  v-else :index="menu.id" @click="gotoRouteHandle(menu)">
        <i :class="'menu-icon '+menu.icon"></i>
        <span>{{ menu.name }}</span>
    </el-menu-item>
</template>

<script>
    export default {
        name: 'SingleAsideSubMenu',
        props: {
            menu: {
                type: Object,
                required: true
            },
            dynamicMenuRoutes: {
                type: Array,
                required: true,
            }
        },
        components: {
        },
        created() {

        },
        computed: {
            crumbs:{
                get(){
                    return this.$store.state.platform.crumbs;
                },
                set(val){
                    this.$store.commit('platform/setCrumbs',val);
                },
            },
            sidebarColor: {
                get () { return this.$store.state.common.sidebarColor }
            }
        },
        methods: {
            gotoHandle(val){

                let crumbs = JSON.parse(JSON.stringify(val));
                //let crumbs = JSON.parse(JSON.stringify(this.crumbs));
                crumbs.unshift({name:this.menu.name,id:this.menu.id});
                this.$emit('goto',crumbs);
                if(crumbs.length>this.crumbs.length){
                    this.crumbs = crumbs;
                }
            },
            // 通过id与动态(菜单)路由进行匹配跳转至指定路由
            gotoRouteHandle (menu) {
                this.crumbs = [];
                this.$emit('goto',[{name:menu.name,id:menu.id}]);
                let route = this.dynamicMenuRoutes.filter(item => item.meta.id === menu.id);
                if (route.length >= 1) {
                    this.$router.push({ name: route[0].name })
                }
            }
        }
    }
</script>

<style lang="scss">
/*.el-submenu{
    .el-submenu__title{
        background-color: rgba(0,0,0,0.1);
    }
    .el-menu-item{
        background-color: rgba(0,0,0,0.2);
    }
    .is-active{
        background-color: rgba(0,0,0,0.3);
        border-left: 3px solid rgba(255,255,255,0.4);
    }
}*/
</style>
