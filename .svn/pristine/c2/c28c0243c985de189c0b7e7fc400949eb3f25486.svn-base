<template>
    <div class="demo">
        <el-card class="CardDemoContent">
            <div slot="header" class="clearfix">
                <span>Card组件基本使用</span>
            </div>
            <ace-card headerHeight="60px" headerFontSize="16px" headerLineHeight="16px"
                      bodyPaddingLeft="30px" bodyFontSize="20px" bodyLineHeight="30px" bodyFontColor="#62a0ff">
                <div slot="header">
                    <div>headerHeight="60px"</div>
                    <div>headerFontSize="16px"</div>
                    <div>headerLineHeight="16px"</div>
                </div>
                <div>bodyPaddingLeft="30px"</div>
                <div>bodyFontSize="20px"</div>
                <div>bodyLineHeight="30px"</div>
                <div>bodyFontColor="#62a0ff"</div>
                <div>内容溢出时滚动</div>
                <div>这是溢出部分的内容</div>
                <div>这是溢出部分的内容</div>
                <div>这是溢出部分的内容</div>
            </ace-card>
        </el-card>
        <br>
        <br>
        <el-card class="CardDemoContent">
            <div slot="header" class="clearfix">
                <span>Card组件基本使用，整体width="90%"，margin="0 auto"</span>
            </div>
            <ace-card width="90%" margin="0 auto" headerHeight="60px" headerLineHeight="20px" headerPaddingLeft="50px"
                      layout="fit" bodyFontSize="20px" bodyLineHeight="20px" bodyFontColor="#62a0ff">
                <div slot="header">
                    <div>headerHeight="60px"</div>
                    <div>headerPaddingLeft="50px"</div>
                    <div>headerLineHeight="20px"</div>
                </div>
                <div>layout="fit"</div>
                <div>bodyFontSize="20px"</div>
                <div>bodyLineHeight="20px"</div>
                <div>bodyFontColor="#62a0ff"</div>
            </ace-card>
        </el-card>
        <br>
        <br>
        <el-card class="CardDemoContent">
            <div slot="header" class="clearfix">
                <span>Card组件基本使用，整体width="600px"，margin="0 auto"</span>
            </div>
            <ace-card width="600px" margin="0 auto" headerHeight="60px" headerLineHeight="20px"
                      headerTextAlign="right" headerBackgroundColor="#ff95a2" headerFontWeight="bolder"
                      headerFontColor="#169896" bodyFontSize="20px" bodyTextAlign="center">
                <div slot="header">
                    <div>headerTextAlign="right"</div>
                    <div>通过背景色、字体粗细、字体颜色可以达到对card头部的突显作用</div>
                </div>
                <div>设置bodyTextAlign="center"可以居中显示</div>
            </ace-card>
        </el-card>
        <br>
        <br>
        <el-card class="CardDemoContent HVDemoContent">
            <div slot="header" class="clearfix">
                <span>Card嵌套布局</span>
            </div>
            <ace-card>
                <div slot="header">
                    <div>
                        Card组件的Body可以嵌套布局，以H/V布局为例，横向HBox左侧固定宽度150px，剩余区域按4：1的比例划分。其中中间部分使用VBox，顶部固定高度50px，中间剩余区域按5：2的比例划分
                    </div>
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
                            <ace-h-v-box-item class="cardBody" boxFlex="5">
                                <div>boxFlex="5"</div>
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
            </ace-card>
        </el-card>
        <br>
    </div>
</template>

<script>
    import AceCard from "@/platform/ace-ui/container/card/AceCard";
    import AceHVBox from "@/platform/ace-ui/container/hvbox/AceHVBox";
    import AceHVBoxItem from "@/platform/ace-ui/container/hvbox/AceHVBoxItem";

    export default {
        name: "CardDemo",
        data() {
            return {};
        },
        components: {
            AceCard,
            AceHVBox,
            AceHVBoxItem
        }
    };
</script>

<style lang="scss">
    .demo {
        width: 100%;
        height: 100%;
        padding: 10px;
    }

    .CardDemoContent {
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

    }
    .CardDemoContent:last-of-type {
        height: 500px;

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

            .VBox .cardBody {
                margin-bottom: 5px;
                border: 2px solid #b3d4fc;
            }
        }



        /*.cardBody {*/
        /*  border: 2px solid #d6d8db;*/
        /*  padding: 10px;*/
        /*  margin-right: 5px;*/
        /*  height: 100%;*/

        /*  .VBox .cardBody:first-child {*/
        /*    margin-bottom: 5px;*/
        /*  }*/
        /*}*/
    }

    .clearfix {
        font-weight: bold;
        font-size: 17px;
    }

</style>
