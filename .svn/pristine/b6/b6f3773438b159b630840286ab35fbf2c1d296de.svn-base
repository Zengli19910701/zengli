<template>
    <Select-Box ref="groupTree"
                @select="groupSelectionHandler"
                :treeData="tableData"
                :model="firstDataName"
                :width="200"
                :placeholder="'请选择集团'"></Select-Box>

</template>

<script>
    import SelectBox from '@/platform/common/components/select/components/SelectBox'

    export default {
        name: "SelectBoxDemo",
        data() {
            return {
                firstDataName: '一级1',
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
            SelectBox
        },
        created() {

        },
        methods: {
            groupSelectionHandler(val) {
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
