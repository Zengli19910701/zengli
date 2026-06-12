<template>
    <div class="popoverDemo">
        <el-card class="demoContent">
            <div slot="header" class="clearfix header">
                <span>AcePopover弹出框</span>
            </div>
            <ace-popover
                    padding="50px"
                    width="300px"
                    placement="right"
                    content="这是一段内容,这是一段内容,这是一段内容,这是一段内容。"
                    trigger="click">
                <el-button slot="reference">click 激活</el-button>
            </ace-popover>
        </el-card>
    </div>
</template>

<script>
    import AcePopover from "../../platform/ace-ui/component/popover/AcePopover";

    export default {
        name: "TestPopover",
        components: {AcePopover},
        data() {
            return {
                gridData: [{
                    date: '2016-05-02',
                    name: '王小虎',
                    address: '上海市普陀区金沙江路 1518 弄'
                }, {
                    date: '2016-05-04',
                    name: '王小虎',
                    address: '上海市普陀区金沙江路 1518 弄'
                }, {
                    date: '2016-05-01',
                    name: '王小虎',
                    address: '上海市普陀区金沙江路 1518 弄'
                }, {
                    date: '2016-05-03',
                    name: '王小虎',
                    address: '上海市普陀区金沙江路 1518 弄'
                }]
            };
        }
    }
</script>

<style lang="scss">
    .popoverDemo {
        padding: 10px;
        padding: 10px;

        .demoContent {
            .el-card__header {
                height: 40px;
                line-height: 40px;
                border-bottom: 1px solid #ddd;
            }

            .el-card__body {
                padding: 10px;
                height: 65px;
            }
        }

        .header {
            font-weight: bold;
            font-size: 17px;
        }
    }
</style>