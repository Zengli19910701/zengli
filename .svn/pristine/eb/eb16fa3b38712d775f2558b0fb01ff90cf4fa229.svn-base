<template>
    <div class="collapseDemo">
        <el-card class="box-card" style="width: 100%;padding: 0;height: 100%">
            <div slot="header" class="clearfix">
                <span>AceCollapse折叠面板</span>
            </div>
            <ace-collapse layout="fit" overflow="hidden" item-height="100px" item-header-color="#fff" itemHeight="80px" item-body-color="#fff" item-header-font-size="15px" item-body-font-size="18px" item-background-color="#74b9ff" item-active-background-color="#686de0" item-header-padding="10px" item-body-padding="10px">
                <ace-collapse-item>
                    <template slot="title">
                        一致性 Consistency<i class="header-icon el-icon-info"></i>
                    </template>
                    <div>与现实生活一致：与现实生活的流程、逻辑保持一致，遵循用户习惯的语言和概念；</div>
                    <div>在界面中一致：所有的元素和结构需保持一致，比如：设计样式、图标和文本、元素的位置等。</div>
                </ace-collapse-item>
                <ace-collapse-item title="反馈 Feedback" header-font-size="18px" body-font-size="20px" header-color="white" body-color="#74b9ff" body-padding="20px" header-padding="20px">
                    <div>控制反馈：通过界面样式和交互动效让用户可以清晰的感知自己的操作；</div>
                    <div>页面反馈：操作后，通过页面元素的变化清晰地展现当前状态。</div>
                </ace-collapse-item>
                <ace-collapse-item title="效率 Efficiency">
                    <div>简化流程：设计简洁直观的操作流程；</div>
                    <div>清晰明确：语言表达清晰且表意明确，让用户快速理解进而作出决策；</div>
                    <div>帮助用户识别：界面简单直白，让用户快速识别而非回忆，减少用户记忆负担。</div>
                </ace-collapse-item>
                <ace-collapse-item title="可控 Controllability">
                    <div>用户决策：根据场景可给予用户操作建议或安全提示，但不能代替用户进行决策；</div>
                    <div>结果可控：用户可以自由的进行操作，包括撤销、回退和终止当前操作等。</div>
                </ace-collapse-item>
            </ace-collapse>
        </el-card>
    </div>
</template>

<script>
    import AceCollapse from "../../platform/ace-ui/container/collapse/AceCollapse";
    import AceCollapseItem from "../../platform/ace-ui/container/collapse/AceCollapseItem";

    export default {
        data() {
            return {
                activeName: '1'
            };
        },
        components: {
            AceCollapse, AceCollapseItem
        }
    }
</script>

<style lang="scss">
    .collapseDemo {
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