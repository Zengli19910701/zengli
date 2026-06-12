<template>
    <!--弹窗-->
    <el-drawer
            title="系统配置"
            :visible.sync="visible"
            :append-to-body="true"
            :modal="false"
            custom-class="config-drawer"
            direction="rtl">
        <div class="config-drawer-box">
            <div class="config-drawer-container">
<!--                <h1 class="container-header">主题选择</h1>-->
                <el-divider content-position="left">主题选择</el-divider>
                <el-row :gutter="10">
                    <el-col :span="6">
                        <el-card shadow="hover" class="config-drawer-card">
                            <div class="color-box theme-text"
                                 @click="themeChangeHandle('light')"
                                 style="background-color: #FFF;color: #1b202b">亮色主题
                            </div>
                        </el-card>
                    </el-col>
                    <el-col :span="6">
                        <el-card shadow="hover" class="config-drawer-card">
                            <div class="color-box theme-text"
                                 style="background-color: #313b4d;color: #FFF"
                                 @click="themeChangeHandle('dark')">暗色主题
                            </div>
                        </el-card>
                    </el-col>
                </el-row>
            </div>
        </div>
        <div class="config-drawer-box">
            <div class="config-drawer-container">
<!--                <h1 class="container-header">背景图选择</h1>-->
                <el-divider content-position="left">背景图选择</el-divider>
                <el-row :gutter="10">
                    <el-col v-for="item in backgroundImages" :span="8">
                        <el-card shadow="hover" class="config-drawer-card">
                            <img :src="item.url" class="image" @click="backgroundImageChangeHandle(item.url)">
                        </el-card>
                    </el-col>
                </el-row>
            </div>
        </div>
        <div class="config-drawer-box">
            <div class="config-drawer-container">
                <el-divider content-position="left">左侧菜单栏</el-divider>
<!--                <h1 class="container-header">左侧菜单栏</h1>-->
                <el-row :gutter="10">
                    <el-col :span="24">
                        <el-color-picker
                                style="margin-bottom: 20px"
                                v-model="sidebarBgColor"
                                show-alpha
                                :predefine="predefineColors">
                        </el-color-picker>
                    </el-col>
                    <el-col :span="3" v-for="item in gradients">
                        <div class="color-item" :style="{background:item}" @click="sidebarBgColorChange(item)"></div>
                    </el-col>

                </el-row>
            </div>
        </div>
    </el-drawer>
</template>

<script>
    import {gradients,backgroundImages} from "../option/base"
    export default {
        name: "ConfigDrawer",
        components: {},

        data() {
            return {
                visible: false,
                backgroundImages:backgroundImages,
                gradients:gradients,
                color: '#ff4500',
                predefineColors: [
                    '#ff4500',
                    '#ff8c00',
                    '#ffd700',
                    '#90ee90',
                    '#00ced1',
                    '#1e90ff',
                    '#c71585',
                ]
            };
        },
        computed: {
            themeOption:{
                get(){
                    return this.$store.state.platform.themeOption
                },
                set(val){
                    this.$store.commit('platform/setThemeOption', val)
                }
            },
            sidebarTitleBg:{
                get(){
                    return this.$store.state.platform.themeOption.sidebarTitleBg
                },
                set(val){
                    this.$store.commit('platform/setSidebarTitleBg', val)
                }
            },
            theme:{
                get(){
                    return this.$store.state.platform.themeOption.theme
                },
                set(val){
                    this.$store.commit('platform/setTheme', val)
                }
            },
            sidebarBgColor:{
                get(){
                    return this.$store.state.platform.themeOption.sidebarBgColor
                },
                set(val){
                    this.$store.commit('platform/setSidebarBgColor', val)
                }
            },
            layout: {
                get() {
                    return this.$store.state.platform.layout;
                },
                set(val) {
                    this.$store.commit('platform/setLayout', val)
                }
            },
            backgroundImageUrl: {
                get(){
                    return this.$store.state.platform.themeOption.backgroundImage
                },
                set(val){
                    this.$store.commit('platform/setBackgroundImage', val)
                }
            },
            customTheme: {
                get() {
                    return this.$store.state.common.customTheme
                },
                set(val) {
                    this.$store.commit('common/updateCustomTheme', val)
                }
            }

        },
        watch: {},
        methods: {
            sidebarBgColorChange(color){
                this.sidebarBgColor = color
            },
            backgroundImageChangeHandle(url) {
                this.backgroundImageUrl = url;
                this.theme = "custom-light theme-bg";
                document.body.setAttribute('class', this.theme);
                $('#dark-theme').attr('disabled', 'disabled');
                $('#light-theme').removeAttr('disabled');
                this.sidebarBgColor = "linear-gradient(135deg, rgba(75,121,161,0.6), rgba(40,62,81,0.6))"
            },
            themeChangeHandle(theme) {
                this.theme = `custom-${theme}`;
                document.body.setAttribute('class', 'custom-' + theme);
                $('link[id$=-theme]').each(function (index, item) {
                    if (new RegExp(`^${theme}-theme$`).test($(item).attr('id'))) {
                        $(item).removeAttr('disabled')
                    } else {
                        $(item).attr('disabled', 'disabled')
                    }
                });
                localStorage.setItem('theme', 'custom-' + theme);
                if(theme==="dark"){
                    this.sidebarBgColor  = "rgba(0,0,0,0.6)"
                }else if(theme==="light"){
                    this.sidebarBgColor = "linear-gradient(135deg, #4B79A1, #283E51)"
                }
            }

        }
    }
</script>
<style scoped lang="scss">
    .time {
        font-size: 13px;
        color: #999;
    }

    .bottom {
        margin-top: 13px;
        line-height: 12px;
    }

    .button {
        padding: 0;
        float: right;
    }

    .image {
        width: 100%;
        height: 108px;
        display: block;
    }

    .color-box {
        display: flex;
        height: 108px;
        font-size: 13px;
        justify-content: center;
        align-items: center;
    }

    .config-drawer {
        width: 500px !important;

        .container-header {
            font-size: 16px;
            line-height: 30px;
        }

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
                    font-size: 12px
                }
            }
        }

        .config-drawer-container {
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
<style lang="scss">
    .config-drawer {
        width: 500px !important;
        .color-item{
            cursor: pointer;
            min-height: 40px;
            margin-bottom: 10px;
        }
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
                    font-size: 12px
                }
            }
        }

        .config-drawer-container {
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
    ::v-deep :focus{outline:0;}
</style>
