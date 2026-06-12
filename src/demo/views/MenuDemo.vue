<template>
    <div class="demo">
        <el-card class="MenuDemoContent">
            <div slot="header" class="clearfix">
                <span>Menu组件基本使用，整体padding="10px"，其中第二列minAxialLength="300px"，第三列maxAxialLength="400px"，并在前两列配置了itemActiveBorder属性</span>
            </div>
            <div>
                <ace-menu padding="10px" axialLength="100%" notAxialLength="30%" itemActiveBorder="3px solid #62a0ff"
                          default-active="1-4-1" class="el-menu-vertical-demo" @open="handleOpen" @close="handleClose"
                          :collapse="isCollapse">
                    <ace-sub-menu index="1">
                        <template slot="title">
                            <i class="el-icon-location"></i>
                            <span slot="title">导航一</span>
                        </template>
                        <ace-menu-item-group>
                            <span slot="title">分组一</span>
                            <ace-menu-item index="1-1">选项1</ace-menu-item>
                            <ace-menu-item index="1-2">选项2</ace-menu-item>
                        </ace-menu-item-group>
                        <ace-menu-item-group title="分组2">
                            <ace-menu-item index="1-3">选项3</ace-menu-item>
                        </ace-menu-item-group>
                        <ace-sub-menu index="1-4">
                            <span slot="title">选项4</span>
                            <ace-menu-item index="1-4-1">选项1</ace-menu-item>
                        </ace-sub-menu>
                    </ace-sub-menu>
                    <ace-menu-item index="2">
                        <i class="el-icon-menu"></i>
                        <span slot="title">导航二</span>
                    </ace-menu-item>
                    <ace-menu-item index="3" disabled>
                        <i class="el-icon-document"></i>
                        <span slot="title">导航三</span>
                    </ace-menu-item>
                    <ace-menu-item index="4">
                        <i class="el-icon-setting"></i>
                        <span slot="title">导航四</span>
                    </ace-menu-item>
                </ace-menu>
                <ace-menu padding="10px" axialLength="10%" notAxialLength="30%" minAxialLength="300px" itemActiveBorder="3px solid #ffd04b"
                          default-active="1-4-1" class="el-menu-vertical-demo" @open="handleOpen" @close="handleClose"
                          background-color="#545c64"
                          text-color="#fff"
                          active-text-color="#ffd04b"
                          :collapse="isCollapse">
                    <ace-sub-menu index="1">
                        <template slot="title">
                            <i class="el-icon-location"></i>
                            <span slot="title">导航一</span>
                        </template>
                        <ace-menu-item-group>
                            <span slot="title">分组一</span>
                            <ace-menu-item index="1-1">选项1</ace-menu-item>
                            <ace-menu-item index="1-2">选项2</ace-menu-item>
                        </ace-menu-item-group>
                        <ace-menu-item-group title="分组2">
                            <ace-menu-item index="1-3">选项3</ace-menu-item>
                        </ace-menu-item-group>
                        <ace-sub-menu index="1-4">
                            <span slot="title">选项4</span>
                            <ace-menu-item index="1-4-1">选项1</ace-menu-item>
                        </ace-sub-menu>
                    </ace-sub-menu>
                    <ace-menu-item index="2">
                        <i class="el-icon-menu"></i>
                        <span slot="title">导航二</span>
                    </ace-menu-item>
                    <ace-menu-item index="3" disabled>
                        <i class="el-icon-document"></i>
                        <span slot="title">导航三</span>
                    </ace-menu-item>
                    <ace-menu-item index="4">
                        <i class="el-icon-setting"></i>
                        <span slot="title">导航四</span>
                    </ace-menu-item>
                </ace-menu>
                <ace-menu padding="10px" axialLength="80%" notAxialLength="30%" maxAxialLength="400px"
                          default-active="1-4-1" class="el-menu-vertical-demo" @open="handleOpen" @close="handleClose"
                          background-color="#545c64"
                          text-color="#fff"
                          active-text-color="#ffd04b"
                          :collapse="isCollapse">
                    <ace-sub-menu index="1">
                        <template slot="title">
                            <i class="el-icon-location"></i>
                            <span slot="title">导航一</span>
                        </template>
                        <ace-menu-item-group>
                            <span slot="title">分组一</span>
                            <ace-menu-item index="1-1">选项1</ace-menu-item>
                            <ace-menu-item index="1-2">选项2</ace-menu-item>
                        </ace-menu-item-group>
                        <ace-menu-item-group title="分组2">
                            <ace-menu-item index="1-3">选项3</ace-menu-item>
                        </ace-menu-item-group>
                        <ace-sub-menu index="1-4">
                            <span slot="title">选项4</span>
                            <ace-menu-item index="1-4-1">选项1</ace-menu-item>
                        </ace-sub-menu>
                    </ace-sub-menu>
                    <ace-menu-item index="2">
                        <i class="el-icon-menu"></i>
                        <span slot="title">导航二</span>
                    </ace-menu-item>
                    <ace-menu-item index="3" disabled>
                        <i class="el-icon-document"></i>
                        <span slot="title">导航三</span>
                    </ace-menu-item>
                    <ace-menu-item index="4">
                        <i class="el-icon-setting"></i>
                        <span slot="title">导航四</span>
                    </ace-menu-item>
                </ace-menu>
            </div>
        </el-card>
        <br>
        <br>
        <el-card class="MenuDemoContent">
            <div slot="header" class="clearfix">
                <span>Menu组件统一设置各级菜单字体大小，一级菜单fontSize="30px"，二级菜单fontSize="20px"，三级菜单fontSize="10px"，groupTextColor="blue"，groupFontSize="14px"</span>
            </div>
            <ace-menu fontSize="30px" class="el-menu-demo,el-menu-vertical-demo" backgroundColor="#fff"
                      mode="horizontal" @select="handleSelect" default-active="1-4-1"
            >
                <ace-sub-menu index="1" fontSize="20px">
                    <template slot="title">
                        <i class="el-icon-location"></i>
                        <span slot="title">导航一</span>
                    </template>
                    <ace-menu-item-group groupTextColor="blue" groupFontSize="14px">
                        <span slot="title">分组一</span>
                        <ace-menu-item index="1-1">选项1</ace-menu-item>
                        <ace-menu-item index="1-2">选项2</ace-menu-item>
                    </ace-menu-item-group>
                    <ace-menu-item-group title="分组2" groupTextColor="blue" groupFontSize="14px">
                        <ace-menu-item index="1-3">选项3</ace-menu-item>
                    </ace-menu-item-group>
                    <ace-sub-menu index="1-4" fontSize="10px">
                        <span slot="title">选项4</span>
                        <ace-menu-item index="1-4-1">选项1</ace-menu-item>
                    </ace-sub-menu>
                </ace-sub-menu>
                <ace-menu-item index="2">
                    <i class="el-icon-menu"></i>
                    <span slot="title">导航二</span>
                </ace-menu-item>
                <ace-menu-item index="3" disabled>
                    <i class="el-icon-document"></i>
                    <span slot="title">导航三</span>
                </ace-menu-item>
                <ace-menu-item index="4">
                    <i class="el-icon-setting"></i>
                    <span slot="title">导航四</span>
                </ace-menu-item>
            </ace-menu>
        </el-card>
        <br>
<!--        <br>-->
<!--        <ace-menu mode="vertical" axialLength="640px" minAxialLength="400px" maxAxialLength="600px"-->
<!--                  notAxialLength="220px" minNotAxialLength="100px" maxNotAxialLength="300px"-->
<!--                  textColor="red" activeTextColor="green" backgroundColor="orange" fontSize="30px"-->
<!--                  default-active="1-4-1" class="el-menu-vertical-demo" @open="handleOpen" @close="handleClose"-->
<!--                  :collapse="isCollapse">-->
<!--            <ace-sub-menu index="1" fontSize="20px">-->
<!--                <template slot="title">-->
<!--                    <i class="el-icon-location"></i>-->
<!--                    <span slot="title">导航一</span>-->
<!--                </template>-->
<!--                <ace-menu-item-group groupTextColor="blue" groupFontSize="14px">-->
<!--                    <span slot="title">分组一</span>-->
<!--                    <ace-menu-item index="1-1">选项1</ace-menu-item>-->
<!--                    <ace-menu-item index="1-2">选项2</ace-menu-item>-->
<!--                </ace-menu-item-group>-->
<!--                <ace-menu-item-group title="分组2" groupTextColor="#be2134">-->
<!--                    <ace-menu-item index="1-3">选项3</ace-menu-item>-->
<!--                </ace-menu-item-group>-->
<!--                <ace-sub-menu index="1-4" fontSize="10px">-->
<!--                    <span slot="title">选项4</span>-->
<!--                    <ace-menu-item index="1-4-1">选项1</ace-menu-item>-->
<!--                </ace-sub-menu>-->
<!--            </ace-sub-menu>-->
<!--            <ace-menu-item index="2">-->
<!--                <i class="el-icon-menu"></i>-->
<!--                <span slot="title">导航二</span>-->
<!--            </ace-menu-item>-->
<!--            <ace-menu-item index="3" disabled>-->
<!--                <i class="el-icon-document"></i>-->
<!--                <span slot="title">导航三</span>-->
<!--            </ace-menu-item>-->
<!--            <ace-menu-item index="4">-->
<!--                <i class="el-icon-setting"></i>-->
<!--                <span slot="title">导航四</span>-->
<!--            </ace-menu-item>-->
<!--        </ace-menu>-->

    </div>
</template>

<script>
    import AceMenu from "@/platform/ace-ui/component/navMenu/AceMenu";
    import AceSubMenu from "@/platform/ace-ui/component/navMenu/AceSubMenu";
    import AceMenuItemGroup from "@/platform/ace-ui/component/navMenu/AceMenuItemGroup";
    import AceMenuItem from "@/platform/ace-ui/component/navMenu/AceMenuItem";

    export default {
        name: "TestMenu",
        data() {
            return {
                isCollapse: false
            };
        },
        components: {
            AceMenu,
            AceSubMenu,
            AceMenuItemGroup,
            AceMenuItem,
        },
        methods: {
            handleOpen(key, keyPath) {
                console.log(key, keyPath);
            },
            handleClose(key, keyPath) {
                console.log(key, keyPath);
            },
            handleSelect(key, keyPath) {
                console.log(key, keyPath);
            }
        }
    }
</script>

<style lang="scss">
    .demo {
        width: 100%;
        height: 100%;
        padding: 10px;
    }

    .MenuDemoContent {
        /*height: 700px;*/
        height: auto !important;
        min-height: calc(25% - 40px);
        .el-submenu.is-active.is-horizontal {
            .el-submenu__title {
                border-bottom: 2px solid #4A8AFF !important;
            }
        }

        div:nth-of-type(2) div:only-child {
            display: flex;

            .el-menu-vertical-demo {
                margin: 0 20px;
            }

            .el-menu-vertical-demo:first-of-type {
                .el-submenu, .el-submenu__title, .el-menu-item {
                    background: #ffffff;
                }
            }

            .el-menu-vertical-demo:nth-of-type(2) {
                background: #545c64;
            }

            .el-menu-vertical-demo:nth-of-type(3) {
                background: #545c64;
            }
        }
    }
    /*.MenuDemoContent:nth-of-type(2){*/
    /*    .el-submenu.is-active {*/
    /*        .el-submenu__title {*/
    /*            border-bottom: 2px solid #4A8AFF !important;*/
    /*        }*/
    /*    }*/
    /*}*/

    .clearfix {
        font-weight: bold;
        font-size: 17px;
    }

    .el-icon-location {
        line-height: 60px;
    }

    .el-menu--horizontal > .el-submenu .el-submenu__icon-arrow {
        position: static;
        vertical-align: middle;
        margin-left: 8px;
        margin-top: -3px;
        line-height: 60px;
    }
</style>