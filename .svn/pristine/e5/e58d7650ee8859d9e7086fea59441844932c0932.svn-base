<template>
    <el-dialog :visible.sync="visible"
               :title="title"
               :before-close="handleClose"
               custom-class="select-shell-drawer"
               width="1000px"
               append-to-body>
        <div class="split-pane">
            <split-pane :default-percent='70' :min-percent="30" split="vertical">
                <template slot="paneL">
                    <div class="select-header">
                        <el-row>
                            <el-col :span="24" style="padding:9px">
                                <Select-Box ref="groupTree"
                                            @select="groupSelectionHandler"
                                            :treeData="groupData"
                                            :model="currentGroup.name"
                                            width="250"
                                            placeholder="请选择集团"></Select-Box>
                                <Select-Box ref="organizationTree"
                                            :treeData="organizationData"
                                            @select="organizationSelectionHandler"
                                            width="250"
                                            :model="currentOrganization.name"
                                            placeholder="请选择业务单元"
                                            style="margin-left: 10px"></Select-Box>
                            </el-col>
                        </el-row>
                    </div>
                    <el-table
                            :data="tableData"
                            :v-loading="loading"
                            row-key="id"
                            ref="table"
                            default-expand-all
                            @row-click="rowClick"
                            @select-all="selectAllHandler"
                            :height="(height - 86)+'px'"
                            :tree-props="{hasChildren: 'hasChildren', children: 'children' }"
                            class="select-table"
                            header-row-class-name="select-table-header-row"
                            cell-class-name="select-table-cell"
                            header-cell-class-name="select-table-header-cell">
<!--                        @select="selectHandler"-->


                        <!--                   reserve-selection                 -->
<!--                        <el-table-column align="center"-->
<!--                                         fixed="left"-->
<!--                                         type="selection">-->
<!--                        </el-table-column>-->
                        <el-table-column
                                min-width="120"
                                fixed="left"
                                align="left"
                                prop="name"
                                class-name="select-table-row-cell"
                                show-overflow-tooltip
                                label="部门名称">
                        </el-table-column>
                    </el-table>
                </template>
                <template slot="paneR">
                    <el-container class="select-result-box" direction="vertical">
                        <el-header height="36px">选择结果：</el-header>
                        <el-main>
                            <div class="tags-box">
                                <el-tag size="medium"
                                        style="margin:0 5px 5px 0"
                                        v-for="(item,index) in tempSelectionResult"
                                        closable
                                        @close="tagCloseHandler(item)">{{item.name}}
                                </el-tag>
                            </div>
                            <div class="footer-box">
                                <el-button size="medium" @click="clearResultHandler">清空选择结果</el-button>
                                <el-button type="success" size="medium" @click="submitResultHandler">保存选择结果</el-button>
                            </div>
                        </el-main>
                    </el-container>
                </template>
            </split-pane>
        </div>
    </el-dialog>


</template>

<script>
    import splitPane from 'vue-splitpane';
    import SelectBox from './SelectBox';
    import {getArrayNameId} from '@/utils'
    import {uniq} from 'lodash';

    export default {
        name: "selectDepartment",
        props: {
            title: {
                type: String,
                default: "选择部门",
            },
            height: {
                type: Number,
                default: 500,
            },
            //输入数据
            importData: {
                type: Array,
                default: () => {
                    return []
                },
            }
        },
        components: {
            splitPane,
            SelectBox
        },
        computed: {},
        watch: {},
        data() {
            return {
                initData: [],
                tableData: [],
                visible: false,
                //当前选择业务单元
                currentOrganization: {
                    name: '',
                    id: ''
                },
                //当前选择集团
                currentGroup: {
                    name: '',
                    id: ''
                },
                loading: false,

                //是初始状态
                isInit: true,
                //业务单元树数据
                organizationData: [],
                //集团树数据
                groupData: [],
                //暂存选择数据
                tempSelectionResult: [],
                noTreeTableData: [],
                selectAll: true,
                messageBox: ''
            }
        },
        created() {


        },
        mounted() {

        },
        methods: {
            //初始化
            init() {
                this.visible = true;
                this.isInit = true;
                this.tempSelectionResult = [];
                this.importData.forEach(item => {
                    this.tempSelectionResult.push(item)
                });
                this.getGroupData();
            },
            //提交数据处理
            submitResultHandler() {
                //提交结果
                //输出
                let outputData = [];
                this.tempSelectionResult.forEach(item => {
                    outputData.push({
                        id: item.id,
                        name: item.name
                    })
                });
                this.$emit('submit', outputData);
                this.visible = false;
            },
            //全选
            selectAllHandler(selection) {
                if (this.tempSelectionResult.length === this.noTreeTableData.length) {
                    this.$refs.table.clearSelection();
                    this.tempSelectionResult = []
                } else {
                    if (selection.length > 0) {
                        this.tempSelectionResult = []
                        this.noTreeTableData.forEach((item) => {
                            this.$refs.table.toggleRowSelection(item, true);
                            this.tempSelectionResult.push({id: item.id, name: item.name})
                        })
                    } else {
                        // 除去当前页数据
                        this.tableData.forEach(item => {
                            this.tempSelectionResult.forEach((temp, index) => {
                                if (item.id === temp.id) {
                                    this.tempSelectionResult.splice(index, 1)
                                }
                            })
                        })

                    }
                    this.tempSelectionResult = uniq(this.tempSelectionResult)
                }

            },

            //行点击事件
            rowClick(row, column, event) {
                this.tempSelectionResult = []
                //true 为不存在，false为存在
                let isTrue = true;
                this.tempSelectionResult.forEach((item, index) => {
                    if (row.id === item.id) {
                        this.tempSelectionResult.splice(index, 1)
                        isTrue = false
                    }
                });
                if (isTrue) {
                    this.tempSelectionResult.push({
                        id: row.id,
                        name: row.name
                    });
                    this.tempSelectionResult = uniq(this.tempSelectionResult)
                }
            },
            //手动点击checkbox 处理
            selectHandler(selection, row) {
                //true 为不存在，false为存在
                let isTrue = true;
                this.tempSelectionResult.forEach((item, index) => {
                    if (row.id === item.id) {
                        this.tempSelectionResult.splice(index, 1)
                        isTrue = false
                    }
                });
                if (isTrue) {
                    this.tempSelectionResult.push({
                        id: row.id,
                        name: row.name
                    });
                    this.tempSelectionResult = uniq(this.tempSelectionResult)
                }
            },
            //标签关闭处理
            tagCloseHandler(data) {
                this.tableData.forEach(item => {
                    let setChecked = (dataA, callback) => {
                        dataA.forEach(item => {
                            if (item.id === data.id) {
                                this.$refs.table.toggleRowSelection(item, false);
                            }
                            if (item.children && item.children.length > 0) {
                                callback(item.children, callback);
                            } else {
                                return
                            }
                        });
                    };
                    setChecked(this.tableData, setChecked)
                    if (item.id === data.id) {
                        this.$refs.table.toggleRowSelection(item, false);
                    }
                });
                this.tempSelectionResult.forEach((item, index) => {
                    if (item.id === data.id) {
                        this.tempSelectionResult.splice(index, 1);
                    }
                });
            },
            //初始化关联已选结果与表格选择
            setInitSelectionHandler(selectionData) {
                //DOM确保已经渲染
                //以输入的数据进行选择
                let setChecked = (data, callback) => {
                    data.forEach(item => {
                        selectionData.forEach(itemA => {
                            if (item.id === itemA.id) {
                                this.$refs.table.toggleRowSelection(item, true);
                            }
                        });
                        if (item.children && item.children.length > 0) {
                            callback(item.children, callback);
                            //callback(this.tableData,callback);
                        } else {
                            return
                        }
                    });
                };
                //清空所有选择
                this.$refs.table.clearSelection();
                //重新选择
                setChecked(this.tableData, setChecked)

            },
            //清空所有选择
            clearResultHandler() {
                this.$refs.table.clearSelection();
                this.tempSelectionResult = []
            },
            //关闭前的回调
            handleClose(done) {
                done();
            },
            //当前业务单元发生变化
            /* organizationChangeHandler(data){
                 //请求部门数据
                 //保存到暂存数据

                 //去重
                 this.currentOrganization.id = this.organizationData[0].id;
                 this.currentOrganization.name = this.organizationData[0].name;
                 this.getDepartmentData();
             },*/
            //当前集团发生变化
            /*   groupChangeHandler(data){
                   //请求业务单元数据
                   this.currentGroup.id = this.groupData[0].id;
                   this.currentGroup.name = this.groupData[0].name;
                   this.getOrganizationData();
               },*/
            //集团树树选择处理
            groupSelectionHandler(data) {
                this.currentGroup = data;
                this.organizationData = [];
                this.tableData = [];
                this.getOrganizationData();
                this.currentOrganization = {
                    name: '',
                    id: ''
                }
            },
            //业务单元树选择处理
            organizationSelectionHandler(data) {
                this.tableData = [];
                this.currentOrganization = data;
                this.getDepartmentData()
            },
            //请求集团树目录`
            getGroupData() {
                this.loading = true;
                this.$http({
                    url: this.$http.adornUrl('/orgGroups/list/forApp'),
                    method: 'get',
                    params:this.$http.adornParams({})
                }).then(result => {
                    if (result.data.code === 40000) {

                        this.groupData = result.data.list;
                        if (result.data.list.length > 0) {
                            this.currentGroup.id = this.groupData[0].id;
                            this.currentGroup.name = this.groupData[0].name;
                            this.getOrganizationData();
                        }
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message({
                            type: 'error',
                            message: result.data.msg
                        })
                    }

                })
            },
            //请求业务单元表格数据
            getOrganizationData() {
                this.loading = true;
                let url = '/orgOrganizations/list/all';
                this.$http({
                    url: this.$http.adornUrl(url),
                    method: 'get',
                    params: this.$http.adornParams({
                        'groupId': this.currentGroup.id
                    })
                }).then(result => {
                    console.log(result)
                    if (result.data.code === 40000) {
                        console.log('业务单元', result.data.list)
                        this.organizationData = result.data.list;
                        if (result.data.list.length > 0) {
                            this.currentOrganization.id = this.organizationData[0].id;
                            this.currentOrganization.name = this.organizationData[0].name;
                            this.getDepartmentData();
                        }

                    }
                })
            },
            getNoTreeTableData(datas) {
                for (let i = 0; i < datas.length; i++) {
                    this.noTreeTableData.push(datas[i])
                    if (datas[i].children != undefined && datas[i].children.length > 0) {
                        this.getNoTreeTableData(datas[i].children)
                    }
                }
            },
            // 获取部门数据列表
            getDepartmentData() {
                this.loading = true;
                this.$http({
                    url: this.$http.adornUrl('/orgDepartments'),
                    method: 'get',
                    params: this.$http.adornParams({
                        organizationId: this.currentOrganization.id,
                        withSon: true
                    })
                }).then(({data}) => {
                    console.log(data);

                    // this.tableData = getArrayNameId(data.list);

                    this.tableData = data.dataList;
                    this.noTreeTableData = [];
                    this.getNoTreeTableData(this.tableData);
                    this.loading = false;
                    //重置选择结果
                    this.$nextTick(() => {
                        //是否是初始数据回显
                        if (this.isInit) {
                            this.setInitSelectionHandler(this.importData);
                            this.isInit = false;
                        } else {
                            this.setInitSelectionHandler(this.tempSelectionResult)
                        }
                    });

                })
            },

        }
    }
</script>

<style lang="scss">

</style>
