<template>
    <single-selection-tree ref="treeInput"
                           :treeInputWidth="400"
                           :first-data-name="firstDataName"
                           :treeData="tableData"
                           :size="'small'"
                           :width="420"
                           :placeholder="'请选择级别'"
                           @listenToChildEvent="getSelectedDataId"
                           @listenToChildEventB="getSelectedDataName">
    </single-selection-tree>

</template>

<script>
    import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'

    export default {
        name: "SingleSelectionTreeDemo",
        data() {
            return {
                firstDataName: '一级1',
                firstDataId:'1',
                tableData: [
                    {
                        id: '1',
                        name: '一级1',
                        children: [
                            {
                                id: '11',
                                name: '二级11'
                            },
                            {
                                id: '12',
                                name: '二级12'
                            }
                        ]
                    },
                    {
                        id: '2',
                        name: '一级2',
                        children: [
                            {
                                id: '21',
                                name: '二级21'
                            },
                            {
                                id: '22',
                                name: '二级22'
                            }
                        ]
                    }
                ],
            }
        },
        components: {
            singleSelectionTree
        },
        created() {

        },
        methods: {
            getSelectedDataId(val) {
                this.firstDataId=val.id
            },
            getSelectedDataName(val) {
                this.firstDataName=val.name
            }
        }
    }
</script>

<style lang="scss">
    .single-selection-tree {

        .el-popover {
            .el-popover__title {
                font-size: 14px;
            }
        }

        .popTree {
            border: 1px solid #d9dae0;
            padding: 5px;

            .el-tree-node__content {
                height: 36px;
            }

            .is-current {
                /*.el-tree-node__content{*/
                /*    background-color: #005996;*/
                /*    color: #FFF;*/
                /*}*/
            }
        }
    }

</style>
