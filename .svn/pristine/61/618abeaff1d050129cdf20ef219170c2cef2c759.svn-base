<template>
    <div class="demo">
        <el-card class="TabsDemoContent">
            <div slot="header" class="clearfix">
                <span>Tabs组件基本使用，第一列padding="80px"，layout="fit"，第二列margin="0 40px"，第三列paddingLeft="80px"</span>
            </div>
            <div style="display: flex">
                    <ace-tabs
                            style="border: 2px dashed #aaa;padding: 10px"
                            v-model="activeName1"
                            @tab-click="handleClick"
                            tab-position="top"
                            layout="fit"
                            paddingLeft="80px"
                    >
                        <ace-tab-pane label="用户管理" name="first">
                            用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>
                        </ace-tab-pane>
                        <ace-tab-pane label="配置管理" name="second">配置管理</ace-tab-pane>
                        <ace-tab-pane label="角色管理" name="third">角色管理</ace-tab-pane>
                        <ace-tab-pane label="定时任务补偿" name="fourth">定时任务补偿</ace-tab-pane>
                    </ace-tabs>
                    <ace-tabs
                            style="border: 2px dashed #aaa;padding: 10px"
                            v-model="activeName2"
                            @tab-click="handleClick"
                            tab-position="top"
                            margin="0 40px"
                    >
                        <ace-tab-pane label="用户管理" name="first">
                            用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>
                        </ace-tab-pane>
                        <ace-tab-pane label="配置管理" name="second">配置管理</ace-tab-pane>
                        <ace-tab-pane label="角色管理" name="third">角色管理</ace-tab-pane>
                        <ace-tab-pane label="定时任务补偿" name="fourth">定时任务补偿</ace-tab-pane>
                    </ace-tabs>
                    <ace-tabs
                            style="border: 2px dashed #aaa;padding: 10px 10px 10px 90px"
                            v-model="activeName3"
                            @tab-click="handleClick"
                            tab-position="top"
                    >
                        <ace-tab-pane label="用户管理" name="first">
                            用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>用户管理
                            <br/>
                        </ace-tab-pane>
                        <ace-tab-pane label="配置管理" name="second">配置管理</ace-tab-pane>
                        <ace-tab-pane label="角色管理" name="third">角色管理</ace-tab-pane>
                        <ace-tab-pane label="定时任务补偿" name="fourth">定时任务补偿</ace-tab-pane>
                    </ace-tabs>
            </div>
        </el-card>
        <br>
        <br>
        <el-card class="TabsDemoContent">
            <div slot="header" class="clearfix">
                <span>Tabs组件内部结构属性，第一列tab-positon="top"，第二列tab-positon="left"</span>
            </div>
            <div style="display: flex">
                <ace-tabs
                        style="border: 2px dashed #aaa;padding: 10px"
                        v-model="activeName4"
                        @tab-click="handleClick"
                        tab-position="top"
                        headerMargin="10px"
                        headerNotAxialLength="90%"
                        navPaddingLeft="20px"

                        contentPadding="20px"
                        contentHeight="200px"
                        contentTextAlign="center"
                        contentFontSize="20px"
                >
                    <ace-tab-pane label="headerMargin = 10px" name="first">
                        用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>
                    </ace-tab-pane>
                    <ace-tab-pane label="headerNotAxialLength = 90%" name="second">
                        contentPadding = "20px"
                        <br/>contentHeight = "200px"
                        <br/>contentTextAlign = "center"
                        <br/>contentFontSize = "20px"
                    </ace-tab-pane>
                    <ace-tab-pane label="navPaddingLeft = 20px" name="third">角色管理</ace-tab-pane>
                </ace-tabs>
                <ace-tabs
                        style="border: 2px dashed #aaa;padding: 10px"
                        v-model="activeName5"
                        @tab-click="handleClick"
                        tab-position="left"
                        margin="0 40px"
                        headerMargin="40px"
                        headerAxialLength="35%"
                        headerNotAxialLength="250px"
                        itemPaddingRight="30px"
                        barBackgroundColor="#f7a9b4"
                >
                    <ace-tab-pane label="headerMargin = 40px" name="first">
                        用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>用户管理
                        <br/>
                    </ace-tab-pane>
                    <ace-tab-pane label="headerAxialLength = 35%" name="second">配置管理</ace-tab-pane>
                    <ace-tab-pane label="headerNotAxialLength = 250px" name="third">配置管理</ace-tab-pane>
                    <ace-tab-pane label="itemPaddingRight = 30px" name="fourth">定时任务补偿</ace-tab-pane>
                    <ace-tab-pane label="barBackgroundColor = #f7a9b4" name="fifth">定时任务补偿</ace-tab-pane>
                </ace-tabs>
            </div>
        </el-card>
        <br>
    </div>

</template>
<script>
    import AceTabs from "../../platform/ace-ui/container/tabs/AceTabs";
    import AceTabPane from "../../platform/ace-ui/container/tabs/AceTabPane";

    export default {
        data() {
            return {
                activeName1: "second",
                activeName2: "second",
                activeName3: "second",
                activeName4: "second",
                activeName5: "second",
            };
        },
        components: {
            AceTabPane,
            AceTabs
        },
        methods: {
            handleClick(tab, event) {
                console.log(tab, event);
            }
        }
    };
</script>
<style lang="scss">
    .demo {
        width: 100%;
        height: 100%;
        padding: 10px;
    }

    .TabsDemoContent {
        height: auto !important;
        /*.el-card__body{*/
        /*    height: 240px;*/
        /*}*/

        /*div:nth-of-type(2) div:only-child {*/
        /*    display: flex;*/
        /*}*/

    }
    .clearfix {
        font-weight: bold;
        font-size: 17px;
    }
    /*div::-webkit-scrollbar{*/
    /*    width:10px;*/
    /*    height:10px;*/
    /*    !**!*/
    /*}*/
    /*div::-webkit-scrollbar-track{*/
    /*    background: rgb(239, 239, 239);*/
    /*    border-radius:2px;*/
    /*}*/
    /*div::-webkit-scrollbar-thumb{*/
    /*    background: #bfbfbf;*/
    /*    border-radius:10px;*/
    /*}*/
    /*div::-webkit-scrollbar-thumb:hover{*/
    /*    background: #333;*/
    /*}*/
    /*div::-webkit-scrollbar-corner{*/
    /*    background: #179a16;*/
    /*}*/
</style>