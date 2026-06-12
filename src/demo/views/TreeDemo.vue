<template>
    <div class="demo">
        <el-card class="TreeDemoContent">
            <div slot="header" class="clearfix">
                <span>Tree组件基本使用，整体width="50%"，margin="0 auto"，borderWidth="3px"，borderColor="#4A8AFF"，borderStyle="solid"，itemHeight="50px"，itemFontSize="20px"</span>
            </div>
            <ace-tree :data="data" :props="defaultProps" @node-click="handleNodeClick"
                      color="#012345"
                      margin="0 auto"
                      padding="20px"
                      width="50%"
                      height="100%"

                      borderWidth="3px"
                      borderColor="#4A8AFF"
                      borderStyle="solid"
                      itemHeight="50px"
                      itemFontSize="20px"

            ></ace-tree>
        </el-card>
        <br/>
        <br/>
        <el-card class="TreeDemoContent">
            <div slot="header" class="clearfix">
                <span>Tree组件可以设置节点激活时的样式，除activeBorderSize="3px"和activeBorderColor="#4A8AFF"外，第一列设置了activeColor="#4A8AFF"，第二列设置了activeBackgroundColor="rgba(60,144,256,0.2)"</span>
            </div>
            <div class="aaa">
                <ace-tree :data="data" :props="defaultProps" @node-click="handleNodeClick"
                          activeStyle
                          activeColor="#4A8AFF"
                          activeBorderColor="#4A8AFF"
                          activeBorderSize="3px"

                          width="50%"
                          height="100%"
                          margin="0 20px"
                          padding="10px"
                          borderWidth="2px"
                          borderColor="#d6d8db"
                          borderStyle="solid"
                          itemHeight="50px"
                          itemFontSize="20px"

                ></ace-tree>
                <ace-tree :data="data" :props="defaultProps" @node-click="handleNodeClick"
                          activeStyle
                          activeBackgroundColor="rgba(60,144,256,0.2)"
                          activeBorderColor="#4A8AFF"
                          activeBorderSize="3px"


                          width="50%"
                          height="100%"
                          margin="0 20px"
                          padding="10px"
                          borderWidth="2px"
                          borderColor="#d6d8db"
                          borderStyle="solid"
                          itemHeight="50px"
                          itemFontSize="20px"

                ></ace-tree>
            </div>
        </el-card>
        <br>
    </div>
</template>

<script>
    import AceTree from "@/platform/ace-ui/component/tree/AceTree"

    export default {
        name: "TreeDemo",
        data() {
            return {
                data: [{
                    label: '一级 1',
                    children: [{
                        label: '二级 1-1',
                        children: [{
                            label: '三级 1-1-1'
                        }]
                    }]
                }, {
                    label: '一级 2',
                    children: [{
                        label: '二级 2-1',
                        children: [{
                            label: '三级 2-1-1'
                        }]
                    }, {
                        label: '二级 2-2',
                        children: [{
                            label: '三级 2-2-1'
                        }]
                    }]
                }, {
                    label: '一级 3',
                    children: [{
                        label: '二级 3-1',
                        children: [{
                            label: '三级 3-1-1'
                        }]
                    }, {
                        label: '二级 3-2',
                        children: [{
                            label: '三级 3-2-1'
                        }]
                    }]
                }],
                defaultProps: {
                    children: 'children',
                    label: 'label'
                }
            };
        },
        components: {
            AceTree
        },
        methods: {
            handleNodeClick(data) {
                console.log(data);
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

    .TreeDemoContent {
        height: auto;
        .el-card__header {
            height: 40px;
            line-height: 40px;
        }

        .el-card__body {
            border-top: 1px solid rgba(214, 216, 219, 0);
            padding: 10px;
            height: calc(100% - 40px)
        }
    }

    .TreeDemoContent:nth-of-type(2){
        .aaa{
            display: flex;

        }
    }

    .clearfix {
        font-weight: bold;
        font-size: 17px;
    }

</style>
