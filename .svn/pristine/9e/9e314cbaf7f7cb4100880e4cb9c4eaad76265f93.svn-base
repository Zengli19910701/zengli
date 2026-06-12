<template>
    <div class="split-pane">
        <split-pane :default-percent='18' :max-percent="40" split="vertical">
            <template slot="paneL">
                <el-card shadow="never" class="split-pane__card left-card-menu">
                    <el-scrollbar class="default-scrollbar"
                                  wrap-class="default-scrollbar__wrap"
                                  view-class="scrollbar__view">
                        <div class="split-pane__card__header">
                            <div style="margin-bottom: 10px">
                                <el-input placeholder="请输入" size="small" v-model="inputValue"></el-input>
                            </div>
                            <div style="margin-bottom: 10px">
                                <el-input placeholder="请输入" size="small" v-model="inputValue"></el-input>
                            </div>
                            <div>
                                <el-input placeholder="请输入" size="small" v-model="inputValue"></el-input>
                            </div>
                        </div>
                        <el-tree
                                :data="treeData"
                                show-checkbox
                                node-key="id"
                                :default-expanded-keys="[2, 3]"
                                :default-checked-keys="[5]"
                                :props="defaultProps">
                        </el-tree>
                    </el-scrollbar>
                </el-card>
            </template>
            <template slot="paneR">
                <el-col :span="24" class="right-card-content">
                    <Sub-Page-Card-Box footer>
                        <el-row slot="header">
                            <el-col :span="10">
                                <el-input
                                        v-model="inputValue"
                                        size="small"
                                        placeholder="请输入姓名/编码/曾用名/姓名拼音/手机号码进行查询"
                                        style="width: 100%"
                                        clearable>
                                    <el-button slot="append" type="success" icon="el-icon-search"></el-button>
                                </el-input>
                            </el-col>
                            <el-col :span="14" class="align-right">
                                <el-button-group size="small">
                                    <el-tooltip
                                            class="item" content="新增人员" placement="top-start"
                                            effect="light">
                                        <el-button type="success" size="small" icon="el-icon-plus"></el-button>
                                    </el-tooltip>
                                    <el-tooltip
                                            class="item" content="删除人员" placement="top-start"
                                            effect="light">
                                        <el-button type="danger" size="small" icon="el-icon-delete">
                                        </el-button>
                                    </el-tooltip>
                                </el-button-group>
                            </el-col>
                        </el-row>
                        <el-table slot="body"
                                :data="tableData"
                                style="width: 100%">
                            <el-table-column
                                    prop="date"
                                    label="日期"
                                    width="180">
                            </el-table-column>
                            <el-table-column
                                    prop="name"
                                    label="姓名"
                                    width="180">
                            </el-table-column>
                            <el-table-column
                                    prop="address"
                                    label="地址">
                            </el-table-column>
                        </el-table>
                        <el-pagination
                                slot="footer"
                                background
                                layout="prev, pager, next"
                                :total="1000">
                        </el-pagination>
                    </Sub-Page-Card-Box>
                   <!-- <el-card>
                        <el-row slot="header">
                            <el-col :span="10">
                                <el-input
                                        v-model="inputValue"
                                        size="small"
                                        placeholder="请输入姓名/编码/曾用名/姓名拼音/手机号码进行查询"
                                        style="width: 100%"
                                        clearable>
                                    <el-button slot="append" type="success" icon="el-icon-search"></el-button>
                                </el-input>
                            </el-col>
                            <el-col :span="14" style="text-align: right;">
                                <el-button-group>
                                    <el-tooltip
                                            class="item" content="新增人员" placement="top-start"
                                            effect="light">
                                        <el-button type="success" size="small" icon="el-icon-plus"></el-button>
                                    </el-tooltip>
                                    <el-tooltip
                                            class="item" content="删除人员" placement="top-start"
                                            effect="light">
                                        <el-button type="danger" size="small" icon="el-icon-delete">
                                        </el-button>
                                    </el-tooltip>
                                </el-button-group>
                            </el-col>
                        </el-row>
                        <el-row>
                            <el-col :span="24">
                                <el-table
                                        :data="tableData"
                                        style="width: 100%">
                                    <el-table-column
                                            prop="date"
                                            label="日期"
                                            width="180">
                                    </el-table-column>
                                    <el-table-column
                                            prop="name"
                                            label="姓名"
                                            width="180">
                                    </el-table-column>
                                    <el-table-column
                                            prop="address"
                                            label="地址">
                                    </el-table-column>
                                </el-table>
                            </el-col>
                        </el-row>
                    </el-card>-->
                </el-col>
            </template>
        </split-pane>

    </div>
</template>

<script>
    import splitPane from 'vue-splitpane';
    import SubPageCardBox from "../../platform/common/components/SubPageCardBox";
    export default {
        name: "splitPaneLayoutDemo",
        data() {
            return {
                inputValue:"",
                treeData: [{
                    id: 1,
                    label: '一级 1',
                    children: [{
                        id: 4,
                        label: '二级 1-1',
                        children: [{
                            id: 9,
                            label: '三级 1-1-1'
                        }, {
                            id: 10,
                            label: '三级 1-1-2'
                        }]
                    }]
                }, {
                    id: 2,
                    label: '一级 2',
                    children: [{
                        id: 5,
                        label: '二级 2-1'
                    }, {
                        id: 6,
                        label: '二级 2-2'
                    }]
                }, {
                    id: 3,
                    label: '一级 3',
                    children: [{
                        id: 7,
                        label: '二级 3-1'
                    }, {
                        id: 8,
                        label: '二级 3-2'
                    }]
                }],
                defaultProps: {
                    children: 'children',
                    label: 'label'
                },
                tableData: [{
                    date: '2016-05-02',
                    name: '王小虎',
                    address: '上海市普陀区金沙江路 1518 弄'
                }, {
                    date: '2016-05-04',
                    name: '王小虎',
                    address: '上海市普陀区金沙江路 1517 弄'
                }, {
                    date: '2016-05-01',
                    name: '王小虎',
                    address: '上海市普陀区金沙江路 1519 弄'
                }, {
                    date: '2016-05-03',
                    name: '王小虎',
                    address: '上海市普陀区金沙江路 1516 弄'
                }]
            }
        },
        components: {
            splitPane,
            SubPageCardBox
        },
        created() {
        },
        methods: {
        }
    }
</script>

<style scoped>

</style>
