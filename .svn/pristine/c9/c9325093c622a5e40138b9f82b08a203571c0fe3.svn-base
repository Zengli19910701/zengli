<template>
    <sub-page-card-box footer>
        <el-row slot="header">
            <el-col :span="24" class="card-title">
                <el-radio-group v-model="scope"
                                size="medium"
                                class="header-radio-group"
                                @change="scopeChange">
                    <el-radio-button :label="1">
                        <span class="fa fa-pencil-square-o"> 待办中</span>
                    </el-radio-button>
                    <el-radio-button :label="2">
                        <span class="fa fa-check"> 已办结</span>
                    </el-radio-button>
                </el-radio-group>
            </el-col>
        </el-row>
        <el-col :span="24" slot="body" style="margin: 10px 0px" v-if="scope===1">
            <el-col :span="24">
                <el-card shadow="never" style="padding: 10px">
                    <el-col :span="8">
                        <el-select @change="selectChange1" v-model="flowID1" placeholder="请选择流程" style="width: 100%;"
                                   size="small">
                            <el-option
                                    v-for="item in flowData1"
                                    :key="item.id"
                                    :label="item.name"
                                    :value="item.id">
                            </el-option>
                        </el-select>
                    </el-col>
                    <el-col :span="8">
                        <el-input clearable v-model="searchStr1" style="width: 100%;"
                                  size="small" placeholder="输入工作文号检索">
                            <el-button type="primary" slot="append" size="small" icon="el-icon-search"
                                       @click="search1Handler()">查询
                            </el-button>
                        </el-input>
                    </el-col>
                </el-card>
            </el-col>
        </el-col>
        <el-table
                v-loading="dataListLoading"
                ref="multipleTable1"
                v-if="scope===1"
                slot="body"
                :data="jobSummaryList1"
                border
                row-key="id"
                style="width: 100%;margin-top: 10px"
                :default-expand-all="true"
                @row-dblclick="rowDoubleClickHandler">
            <el-table-column
                    prop="id"
                    key="id1"
                    v-if="false">
            </el-table-column>
            <el-table-column
                    prop="workNo"
                    label="工作文号"
                    header-align="left"
                    align="left"
                    key="workNo"
                    width="400">
            </el-table-column>
            <el-table-column
                    prop="starterRealName"
                    label="发起人"
                    key="originator1"
                    header-align="left"
                    align="left">
            </el-table-column>
            <el-table-column
                    prop="name"
                    label="当前步骤"
                    header-align="left"
                    key="nowStep1"
                    align="left"
                    show-overflow-tooltip>
            </el-table-column>
            <el-table-column
                    prop="assigneeRealName"
                    label="办理人"
                    header-align="left"
                    key="transactor1"
                    align="left">
            </el-table-column>
            <el-table-column
                    label="收到工作时间"
                    header-align="left"
                    key="handoverTime1"
                    width="200"
                    align="left">
                <template slot-scope="scope">
                    <i class="el-icon-time"></i>
                    <span style="margin-left: 10px">{{ scope.row.createTime }}</span>
                </template>
            </el-table-column>
        </el-table>
        <el-pagination
                v-if="scope===1"
                slot="footer"
                :background="true"
                @size-change="sizeChange1Handle"
                @current-change="currentChange1Handle"
                :current-page="pageIndex1"
                :page-sizes="[10, 20, 50, 100]"
                :page-size="pageSize1"
                :total="totalPage1"
                layout="total, sizes, prev, pager, next, jumper">
        </el-pagination>
        <el-col :span="24" slot="body" style="margin: 10px 0px" v-if="scope===2">
            <el-col :span="24">
                <el-card shadow="never" style="padding: 10px">
                    <el-col :span="8">
                        <el-select @change="selectChange2" v-model="flowID2" placeholder="请选择流程" style="width: 100%;"
                                   size="small">
                            <el-option
                                    v-for="item in flowData2"
                                    :key="item.id"
                                    :label="item.name"
                                    :value="item.id">
                            </el-option>
                        </el-select>
                    </el-col>
                    <el-col :span="8">
                        <el-input clearable v-model="searchStr2"
                                  size="small" placeholder="输入工作文号检索" style="width: 100%;">
                            <el-button type="primary" size="small" slot="append" icon="el-icon-search"
                                       @click="search2Handler()">查询
                            </el-button>
                        </el-input>
                    </el-col>
                </el-card>
            </el-col>
        </el-col>
        <el-table
                v-loading="dataListLoading"
                ref="multipleTable2"
                v-if="scope===2"
                slot="body"
                :data="jobSummaryList2"
                border
                row-key="id"
                style="width: 100%;margin-top: 10px"
                :default-expand-all="true"
                @row-dblclick="rowDoubleClickHandler">
            <el-table-column
                    prop="id"
                    key="id1"
                    v-if="false">
            </el-table-column>
            <el-table-column
                    prop="workNo"
                    label="工作文号"
                    header-align="left"
                    align="left"
                    key="workNo"
                    width="400">
            </el-table-column>
            <el-table-column
                    prop="starterRealName"
                    label="发起人"
                    key="originator1"
                    header-align="left"
                    align="left">
            </el-table-column>
            <el-table-column
                    prop="name"
                    label="步骤名称"
                    header-align="left"
                    key="nowStep1"
                    align="left"
                    show-overflow-tooltip>
            </el-table-column>
            <el-table-column
                    prop="assigneeRealName"
                    label="办理人"
                    header-align="left"
                    key="transactor1"
                    align="left">
            </el-table-column>
            <el-table-column
                    label="结束时间"
                    header-align="left"
                    key="handoverTime1"
                    align="left"
                    width="200">
                <template slot-scope="scope">
                    <i class="el-icon-time"></i>
                    <span style="margin-left: 10px">{{ scope.row.endTime }}</span>
                </template>
            </el-table-column>
        </el-table>
        <el-pagination
                v-if="scope===2"
                slot="footer"
                :background="true"
                @size-change="sizeChange2Handle"
                @current-change="currentChange2Handle"
                :current-page="pageIndex2"
                :page-sizes="[10, 20, 50, 100]"
                :page-size="pageSize2"
                :total="totalPage2"
                layout="total, sizes, prev, pager, next, jumper">
        </el-pagination>
    </sub-page-card-box>
</template>

<script>
    import SubPageCardBox from '@/platform/common/components/SubPageCardBox'

    export default {
        // 工作查询
        name: "JobQuery",
        data() {
            return {
                messageBox: '',
                scope: 1,
                appId: '',
                flowData: [],
                // 待办中
                flowData1: [],
                flowID1: null,
                searchStr1: '',
                jobSummaryList1: [],
                pageIndex1: 1,
                pageSize1: 10,
                totalPage1: 0,
                // 已办结
                flowData2: [],
                flowID2: null,
                searchStr2: '',
                jobSummaryList2: [],
                pageIndex2: 1,
                pageSize2: 10,
                totalPage2: 0,
                dataListLoading: false
            }
        },
        components: {
            SubPageCardBox
        },
        created() {
            this.appId = this.$cookie.get("appName")
            this.scope = 1
            this.initFlowNature()
        },
        methods: {
            initFlowNature() {
                this.searchStr1 = ''
                this.searchStr2 = ''
                this.listFlowsWithQueryAuth()
            },
            listFlowsWithQueryAuth() {
                this.$http({
                    url: this.$http.adornWorkFlowUrl("bpm/listFlowsWithQueryAuth"),
                    method: "get"
                }).then(({data}) => {
                    if (data && data.code === 40000 && data.list && data.list.length > 0) {
                        this.flowData1 = data.list
                        this.flowData2 = data.list
                        let flow = this.flowData1[0]
                        this.flowID1 = flow.id
                        this.flowID2 = flow.id
                        this.scopeChange()
                    } else {
                        this.flowData1 = []
                        this.flowData2 = []
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg);
                    }
                });
            },
            scopeChange() {
                if (this.scope === 1) {
                    this.jobSummaryList1 = []
                    this.getJobSummary1()
                } else if (this.scope === 2) {
                    this.jobSummaryList2 = []
                    this.getJobSummary2()
                }
            },
            /**
             * scope===1
             */
            // 查询
            search1Handler() {
                this.pageIndex1 = 1
                this.getJobSummary1()
            },
            getJobSummary1() {
                this.getJobSummary(0)
            },
            // 获取工作摘要/ 文号
            getJobSummary(type) {
                this.dataListLoading = true
                this.$http({
                    url: this.$http.adornWorkFlowUrl('bpm/listTaskQuery'),
                    method: 'get',
                    params: this.$http.adornParams({
                        'current': type === 0 ? this.pageIndex1 : this.pageIndex2,
                        'size': type === 0 ? this.pageSize1 : this.pageSize2,
                        'completed': type,
                        'flowId': type === 0 ? this.flowID1 : this.flowID2,
                        'searchStr': type === 0 ? this.searchStr1 : this.searchStr2,
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.tasks && data.tasks.length > 0) {
                            if (type === 0) {
                                this.jobSummaryList1 = data.tasks
                                this.totalPage1 = data.total
                            } else {
                                this.jobSummaryList2 = data.tasks
                                this.totalPage2 = data.total
                            }
                        } else {
                            if (type === 0) {
                                this.jobSummaryList1 = []
                                this.totalPage1 = 0
                            } else {
                                this.jobSummaryList2 = []
                                this.totalPage2 = 0
                            }
                        }
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                    this.dataListLoading = false
                })
            },
            /**
             * scope===2
             */
            getJobSummary2() {
                this.getJobSummary(1)
            },
            selectChange1(val) {
                this.flowID1 = val
                this.pageIndex1 = 1
                this.getJobSummary1()
            },
            selectChange2(val) {
                this.flowID2 = val
                this.pageIndex2 = 1
                this.getJobSummary2()
            },
            search2Handler() {
                this.pageIndex2 = 1
                this.getJobSummary2()
            },
            // 每页数
            sizeChange1Handle(val) {
                this.pageSize1 = val
                this.pageIndex1 = 1
                this.getJobSummary1()
            },
            // 分页空间 当前页改变 触发事件方法
            currentChange1Handle(val) {
                this.pageIndex1 = val
                this.getJobSummary1()
            },
            // 每页数
            sizeChange2Handle(val) {
                this.pageSize2 = val
                this.pageIndex2 = 2
                this.getJobSummary2()
            },
            // 分页空间 当前页改变 触发事件方法
            currentChange2Handle(val) {
                this.pageIndex2 = val
                this.getJobSummary2()
            },
            // 当表格某一行被双击时触发
            rowDoubleClickHandler(row, column, event) {
                this.$http({
                    url: this.$http.adornWorkFlowUrl("bpm/updateFocusWorkReadTime"),
                    method: "get",
                    params: this.$http.adornParams({
                        'taskId': row.id
                    })
                });
                this.$router.openTaskWindow({
                    taskId: row.id
                });
            }
        }
    }
</script>

<style scoped>

</style>
