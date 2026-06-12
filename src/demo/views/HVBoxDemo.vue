<template>
    <div class="demo">
        <el-card class="HVDemoContent">
            <div slot="header" class="clearfix">
                <span>VBox，中间固定高度130px，顶部与底部未设置轴向长度与所占比例，自动均分剩余空间</span>
            </div>
            <ace-h-v-box class="firstHVBox" layout="VBox">
                <ace-h-v-box-item class="cardBody">
                    <div>axialLength=" "，boxFlex=" "</div>
                </ace-h-v-box-item>
                <ace-h-v-box-item class="cardBody" axialLength="130px">
                    <div>axialLength="130px"</div>
                </ace-h-v-box-item>
                <ace-h-v-box-item class="cardBody">
                    <div>axialLength=" "，boxFlex=" "</div>
                </ace-h-v-box-item>
            </ace-h-v-box>
        </el-card>
        <br>
        <br>
        <el-card class="HVDemoContent">
            <div slot="header" class="clearfix">
                <span>HBox，左侧固定宽度150px，剩下区域按4：1的比例划分</span>
            </div>
            <ace-h-v-box>
                <ace-h-v-box-item class="cardBody" axialLength="150px">
                    <div>axialLength="150px"</div>
                </ace-h-v-box-item>
                <ace-h-v-box-item class="cardBody" boxFlex="4">
                    <div>boxFlex="4"</div>
                </ace-h-v-box-item>
                <ace-h-v-box-item class="cardBody" boxFlex="1">
                    <div>boxFlex="1"</div>
                </ace-h-v-box-item>
            </ace-h-v-box>
        </el-card>
        <br>
        <br>
        <el-card class="HVDemoContent">
            <div slot="header" class="clearfix">
                <span>HVBox的嵌套使用，横向HBox左侧固定宽度150px，剩余区域按4：1的比例划分。其中中间部分使用VBox，顶部固定高度50px，中间剩余区域按3：2的比例划分</span>
            </div>
            <ace-h-v-box>
                <ace-h-v-box-item class="cardBody" axialLength="150px">
                    <div>axialLength="150px"</div>
                </ace-h-v-box-item>
                <ace-h-v-box-item class="cardBody" boxFlex="4">
                    <ace-h-v-box class="VBox" layout="VBox">
                        <ace-h-v-box-item class="cardBody" axialLength="50px">
                            <div>axialLength="50px"</div>
                        </ace-h-v-box-item>
                        <ace-h-v-box-item class="cardBody" boxFlex="3">
                            <div>boxFlex="3"</div>
                        </ace-h-v-box-item>
                        <ace-h-v-box-item class="cardBody" boxFlex="2">
                            <div>boxFlex="2"</div>
                        </ace-h-v-box-item>
                    </ace-h-v-box>
                </ace-h-v-box-item>
                <ace-h-v-box-item class="cardBody" boxFlex="1">
                    <div>boxFlex="1"</div>
                </ace-h-v-box-item>
            </ace-h-v-box>
        </el-card>
        <br>
    </div>
</template>

<script>
    import AceCard from "@/platform/ace-ui/container/card/AceCard";
    import AceHVBox from "@/platform/ace-ui/container/hvbox/AceHVBox";
    import AceHVBoxItem from "@/platform/ace-ui/container/hvbox/AceHVBoxItem";

    export default {
        name: "HVBoxDemo",
        data() {
            return {};
        },
        props: {},
        watch: {},
        components: {
            AceCard,
            AceHVBox,
            AceHVBoxItem
        },
        computed: {},
        created() {

        },
        mounted() {
        },
        methods: {}
    };
</script>

<style lang="scss">
    .demo {
        width: 100%;
        height: 100%;
        padding: 10px;
    }

    .HVDemoContent {
        height: 300px;

        .el-card__header {
            height: 40px;
            line-height: 40px;
        }

        .el-card__body {
            border-top: 1px solid #d6d8db;
            padding: 10px;
            height: calc(100% - 40px)
        }

        .cardBody {
            border: 2px solid #d6d8db;
            padding: 10px;
            margin-right: 5px;
            height: 100%;

            .VBox .cardBody{
                margin-bottom: 5px;
                border: 2px solid #b3d4fc;
            }
            /*.VBox .cardBody{*/

            /*}*/
        }
    }

    .clearfix {
        font-weight: bold;
        font-size: 17px;
    }

    .firstHVBox .cardBody {
        margin-bottom: 5px;
    }
</style>