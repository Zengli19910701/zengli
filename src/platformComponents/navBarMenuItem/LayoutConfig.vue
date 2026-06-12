<template>
    <el-menu-item index="theme" class="theme-btn" @click="configHandle">
        <config-drawer ref="configDrawer"> </config-drawer>
        <template slot="title">
            <el-tooltip class="item" effect="dark" content="设置" placement="bottom">
                <i class="aceicon aceicon-setting"></i>
            </el-tooltip>
        </template>
    </el-menu-item>
</template>

<script>
    import configDrawer from "./components/ConfigDrawer";
    export default {
        name: "layoutConfig",
        components:{
            configDrawer
        },
        methods:{
            configHandle() {
                // this.drawerShow = true
                this.$refs.configDrawer.visible = true
            },
        }
    }
</script>

<style scoped>

</style>