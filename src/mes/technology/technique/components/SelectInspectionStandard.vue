<template>
    <el-dialog
            :title="'新增'"
            @close="closeHandle"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <div style=" margin-top: 0px;height: 500px;">
            <split-pane :default-percent='75' :min-percent="25" split="vertical">
                <template slot="paneL">
                    <div>
                        <el-row class="header">
                            <el-col :span="10">
                                <div style="margin-top: 5px;margin-bottom: 10px">

                                    <single-selection-tree ref="treeInput"
                                                           :treeInputWidth="400"
                                                           :first-data-name="firstDataName"
                                                           :treeData="tableData"
                                                           :size="'small'"
                                                           :width="420"
                                                           :placeholder="'请选择存货类别'"
                                                           @listenToChildEvent="getSelectedDataId"
                                                           @listenToChildEventB="getSelectedDataName">
                                    </single-selection-tree>
                                </div>
                            </el-col>
                            <el-col :span="14">
                                <div style="margin-top: 5px;margin-bottom: 10px">
                                    <el-input
                                            placeholder="输入名称或编码进行搜索"
                                            size="small"
                                            v-model.trim="search"
                                            clearable
                                            style="margin-right: 10px;width: 300px;">
                                        <el-button slot="append"
                                                   icon="el-icon-search" @click="getDataList"></el-button>
                                    </el-input>

                                    <el-button-group>
                                        <el-tooltip class="item" content="重置刷新" placement="top-start" effect="light">
                                            <el-button class="reset-btn"
                                                       type="primary"
                                                       size="small"
                                                       icon="el-icon-loading"
                                                       @click="refresh()">
                                            </el-button>
                                        </el-tooltip>
                                    </el-button-group>
                                </div>
                            </el-col>
                            <el-table
                                    ref="singleTable"
                                    :data="dataList"
                                    border
                                    height="400px"
                                    size="medium"
                                    highlight-current-row
                                    v-loading="dataListLoading"
                                    @current-change="handleCurrentChange"
                                    row-key="id"
                                    style="width: 100%;">
                                <!--                                    <el-table-column-->
                                <!--                                            type="selection"-->
                                <!--                                            header-align="center"-->
                                <!--                                            align="center"-->
                                <!--                                            width="50">-->
                                <!--                                    </el-table-column>-->
                                <el-table-column
                                        prop="id"
                                        v-if="false">
                                </el-table-column>
                                <el-table-column
                                        prop="checkItemName"
                                        align="center"
                                        label="检验项名称"
                                        :show-overflow-tooltip="true">
                                </el-table-column>
                                <el-table-column
                                        prop="tools"
                                        align="center"
                                        label="检验工具"
                                        :show-overflow-tooltip="true">
                                </el-table-column>
                                <el-table-column
                                        prop="standardContent"
                                        align="center"
                                        label="检验标准"
                                        :show-overflow-tooltip="true">
                                </el-table-column>
                                <el-table-column
                                        prop="inspectionFlag"
                                        align="center"
                                        label="检验标识"
                                        :show-overflow-tooltip="true">
                                    <template slot-scope="scope">
                                        <el-tag v-if="scope.row.inspectionFlag == '1'" effect="success">自检</el-tag>
                                        <el-tag v-else-if="scope.row.inspectionFlag == '0'" type="dark" effect="dark">专检</el-tag>
                                        <el-tag v-else-if="scope.row.inspectionFlag == '2'" type="warning" effect="dark">互检</el-tag>
                                        <el-tag v-else-if="scope.row.inspectionFlag == '3'" type="danger" effect="dark">军检</el-tag>
                                    </template>
                                </el-table-column>
                                <el-table-column
                                        prop="remark"
                                        align="center"
                                        label="备注"
                                        :show-overflow-tooltip="true">
                                </el-table-column>
                            </el-table>
                            <div style="text-align: center;margin-top: 10px">
                                <el-pagination
                                        @size-change="sizeChangeHandle"
                                        @current-change="currentChangeHandle"
                                        :current-page="pageIndex"
                                        background
                                        :pager-count="5"                                        :page-size="pageSize"
                                        :total="total"
                                        layout="total,  prev, pager, next, jumper, sizes">
                                </el-pagination>
                            </div>
                        </el-row>
                    </div>
                </template>
                <template slot="paneR">
                    <el-container class="select-result-box" direction="vertical">
                        <el-header height="20px">选择结果：</el-header>
                        <el-main>
                            <div style="width: auto;height: 400px;">
                                <el-tag size="small"
                                        style="margin:0 5px 5px 5px;width: 100%;text-align: center;"
                                        v-for="item in selectionResult"
                                        closable
                                        @close="tagCloseHandler(item)">{{item.checkItemName}}
                                </el-tag>
                            </div>
                            <div style="position: absolute;left: 0px;bottom: 0px;right: 0px;width: 100%;margin-left: 10px">
                                <el-col :span="12">
                                    <el-button size="medium" @click="clearResultHandler" style="width: 100%">清空
                                    </el-button>
                                </el-col>
                                <el-col :span="12">

                                    <el-button type="success" size="medium"
                                               @click="submitResultHandler" style="width: 100%">保存
                                    </el-button>
                                </el-col>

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
    import {getUUID} from "@/platform/utils";
    import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'

    export default {
        name: 'selectInspectionStandard',
        data() {
            return {
                tecRouteId: '',
                visible: false,
                dataListLoading: false,
                dataList: [],
                current: '1',
                size: "10",
                pageIndex: 1,
                pageSize: 10,
                total: '',
                currentPage: 1,
                selectionResult: [],
                search: '',
                currentRow: [],
                firstDataId: '',
                firstDataName: '',
                standardResult: {
                    uuid: '',
                    standardId: '',
                    checkItemName: '',
                },
            };
        },
        components: {
            splitPane,
            singleSelectionTree
        },
        created() {
            this.getTreeData()
            this.getDataList()
        },
        methods: {
            openView(tecRouteId) {
                this.visible = true;
                this.tecRouteId = tecRouteId;
            },

            refresh() {
                this.search = ''
                this.firstDataId = ''
                this.firstDataName = ''
                this.getDataList()
            },

            getSelectedDataId(val) {
                this.firstDataId = val
                this.getDataList()
            },
            getSelectedDataName(val) {

            },

            // 每页数
            sizeChangeHandle(val) {
                this.size = val
                this.current = 1
                this.getDataList()
            },
            // 当前页
            currentChangeHandle(val) {
                this.current = val
                this.getDataList()
            },

            closeHandle() {
                this.selectionResult = []
            },

            //设置所选行
            setCurrent(row) {
                this.$refs.singleTable.setCurrentRow(row);
            },
            handleCurrentChange(val) {
                if (val) {
                    this.currentRow = val;
                    this.standardResult.uuid = getUUID();
                    this.standardResult.standardId = val.id;
                    this.standardResult.checkItemName = val.checkItemName;
                    this.selectionResult.push(JSON.parse(JSON.stringify(this.standardResult)));
                    this.setCurrent();
                }
            },

            getDataList() {
                this.dataList = []
                this.dataListLoading = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/inspectionStandard'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'firstDataId': this.firstDataId,
                        'search': this.search,
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.page !== undefined) {
                            this.dataList = data.page.records
                            this.total = data.page.total
                        } else {
                            this.dataList = []
                            this.total = 0
                        }
                    } else {
                        this.dataList = []
                    }
                    this.dataListLoading = false
                })
            },

            //标签关闭处理
            tagCloseHandler(data) {
                console.log(data)
                this.selectionResult = this.selectionResult.filter(item => item.uuid !== data.uuid);
            },
            //清空所有选择
            clearResultHandler() {
                this.selectionResult = [];
            },
            //工序查找方法
            searchHandler() {
                this.getDataList()
            },

            getTreeData() {
                this.tableData = []
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/basInventory/queryTree', false),
                    method: 'get',
                    params: this.appHttp.adornParams({})
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.tableData = data.list
                    } else {
                        this.treeData = []
                    }
                })
            },

            submitResultHandler() {
                //提交结果
                //输出
                let standardIds = ""
                this.selectionResult.forEach(function (value) {
                    standardIds += value.standardId + ","
                })
                if (standardIds.length <= 0) {
                    return
                }else {
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/technology/inspectionStandardBind'),
                        method:'post',
                        data: this.appHttp.adornParams({
                            'standardIds': standardIds,
                            'tecRouteId':this.tecRouteId
                        })
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.messageBox && this.messageBox.close();
                            this.messageBox = this.$message({
                                message: data.msg,
                                type: 'success',
                                duration: 1500
                            });
                            this.visible = false;
                            this.$emit('refreshDataList')
                        } else {
                            this.messageBox && this.messageBox.close();
                            this.messageBox = this.$message.error(data.msg)
                        }
                    })
                }
                this.visible = false
            },
        }
    };
</script>