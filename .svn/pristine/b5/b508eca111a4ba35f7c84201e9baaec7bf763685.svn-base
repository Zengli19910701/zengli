<template>
    <div>
        <div class="viewDemo">
            <el-card class="demoContent">
                <div slot="header" class="clearfix header">
                    <span>AceView视窗</span>
                </div>
                <button @click="show">点击</button>
                <ace-dialog :visible.sync="visible" width="200px" title="提示" @open="open" :append-to-body="false"
                            :modal-append-to-body="false"
                            @close="close">
                    视窗内容区域
                </ace-dialog>
            </el-card>
        </div>
    </div>
</template>

<script>
    import "codemirror/theme/shadowfox.css";
    import 'codemirror/mode/htmlmixed/htmlmixed.js';
    import AceDialog from "@/platform/ace-ui/container/view/AceDialog";

    export default {
        name: "viewDemo",
        components: {
            AceDialog
        },
        data() {
            return {
                visible: false
            }
        },
        methods: {
            open() {
                console.log("--open")
            },
            close() {
                console.log("--close")
            },
            show() {
                this.visible = true
            }
        }
    }
</script>

<style lang="scss">
    .viewDemo {
        padding: 10px;

        .demoContent {
            .el-card__header {
                height: 40px;
                line-height: 40px;
                border-bottom: 1px solid #ddd;
            }

            .el-card__body {
                padding: 10px;
                height: 320px;
            }
        }

        .header {
            font-weight: bold;
            font-size: 17px;
        }
    }
</style>