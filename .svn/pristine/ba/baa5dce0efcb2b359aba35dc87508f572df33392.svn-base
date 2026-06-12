<template>
    <div class="toolbarDemo">
        <el-card class="demoContent">
            <div slot="header" class="clearfix header">
                <span>AceToolbar工具栏————使用align控制子条目展示位置</span>
            </div>
            <ace-toolbar margin="10px" align="center" border-width="1px" border-color="pink" border-style="dotted" padding="20px" :gutter="0" background-color="#74b9ff" layout="fit" width="500px" >
                <ace-tool-bar-item>
                    <el-button>按钮1</el-button>
                </ace-tool-bar-item>
                <ace-tool-bar-item>
                    <el-button>按钮2</el-button>
                </ace-tool-bar-item>
                <ace-tool-bar-item>
                    <el-button>按钮3</el-button>
                </ace-tool-bar-item>
            </ace-toolbar>
        </el-card>
        <el-card class="demoContent" style="margin-top: 50px">
            <div slot="header" class="clearfix header">
                <span>AceToolbar工具栏————使用ace-tool-bar-fill占据空间</span>
            </div>
            <ace-toolbar margin="10px" border-width="1px" border-color="orange" border-style="dotted" padding="20px" :gutter="0" background-color="#74b9ff" layout="fit" width="500px" >
                <ace-tool-bar-item>
                    <el-button>按钮1</el-button>
                </ace-tool-bar-item>
                <ace-tool-bar-item>
                    <el-button>按钮2</el-button>
                </ace-tool-bar-item>
                <ace-tool-bar-fill></ace-tool-bar-fill>
                <ace-tool-bar-item>
                    <el-button>按钮3</el-button>
                </ace-tool-bar-item>
            </ace-toolbar>
        </el-card>
    </div>
</template>

<script>
    // import AceButton from "../../platform/ace-ui/component/button/AceButton";
    import AceToolbar from "../../platform/ace-ui/component/toolBar/AceToolbar";
    import AceToolBarItem from "../../platform/ace-ui/component/toolBar/AceToolBarItem";
    import AceToolBarFill from "../../platform/ace-ui/component/toolBar/AceToolBarFill";

    export default {
        name: "TestToolbar",
        components: {AceToolbar, AceToolBarItem,AceToolBarFill}
    }
</script>

<style lang="scss">
    .toolbarDemo {
        padding: 10px;

        .demoContent {
            .el-card__header {
                height: 40px;
                line-height: 40px;
                border-bottom: 1px solid #ddd;
            }

            .el-card__body {
                padding: 10px;
                height: 100px;
            }
        }

        .header {
            font-weight: bold;
            font-size: 17px;
        }
    }
</style>