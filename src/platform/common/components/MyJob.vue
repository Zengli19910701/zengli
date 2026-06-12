<template>
    <sub-page-card-box footer>
        <el-row slot="header">
            <el-col :span="24" class="card-title">
                <el-radio-group v-model="scope"
                                size="medium"
                                class="header-radio-group"
                                @change="scopeChange">
                    <el-radio-button :label="1">
                        <span class="fa fa-pencil-square-o"> 等待办理</span>
                    </el-radio-button>
                    <el-radio-button :label="2">
                        <span class="fa fa-check"> 已办结</span>
                    </el-radio-button>
                    <el-radio-button :label="3">
                        <span class="fa fa-hand-o-right"> 已委托</span>
                    </el-radio-button>
                    <el-radio-button :label="4">
                        <span class="fa fa-heart-o"> 已关注</span>
                    </el-radio-button>
                    <!--                            <el-radio-button :label="3">-->
                    <!--                                <span class="fa fa-heart"> 关注中</span>-->
                    <!--                            </el-radio-button>-->
                </el-radio-group>
            </el-col>
        </el-row>
        <el-col :span="24" slot="body" style="margin: 10px 0px" v-if="scope==1">
            <el-col :span="24">
                <el-card shadow="never" style="padding: 10px">
                    <el-col :span="8">
                        <flow-selection-tree style="margin-right: 10px"
                                             ref="treeInput"
                                             size="small"
                                             width="100%"
                                             :treeInputWidth="400"
                                             @listenToChildEvent="getJobSummary1">
                        </flow-selection-tree>
                    </el-col>
                    <el-col :span="8">
                        <el-input clearable v-model="flowNature1.searchStr"
                                  placeholder="输入工作摘要/文号检索"
                                  style="width: 100%"
                                  size="small">
                            <el-button type="primary" size="small" slot="append" icon="el-icon-search"
                                       @click="search1Handler()">查询
                            </el-button>
                        </el-input>
                    </el-col>
                    <el-col :span="8" class="text-align-right">
                        <el-button-group>
                            <!--                    <el-button title="新建工作"-->
                            <!--                               style="margin-right: 5px"-->
                            <!--                               size="small"-->
                            <!--                               type="success" icon="el-icon-plus"-->
                            <!--                               @click="addHandler()">新建-->
                            <!--                    </el-button>-->
                            <el-button title="删除工作"
                                       size="small"
                                       style="margin-right: 5px"
                                       type="primary" icon="el-icon-close"
                                       :disabled="selection1.length <= 0"
                                       @click="delHandler()">删除
                            </el-button>
                            <el-button title="批量结转待办工作"
                                       size="small"
                                       style="margin-right: 5px"
                                       type="primary" icon="fa fa-stack-overflow"
                                       :disabled="selection1.length <= 0"
                                       @click="carryForwardHandler()"> 批量结转
                            </el-button>
                            <el-button title="刷新"
                                       size="small"
                                       style="margin-right: 5px"
                                       icon="el-icon-refresh"
                                       @click="refresh1Handler()">刷新
                            </el-button>
                        </el-button-group>
                    </el-col>
                </el-card>
            </el-col>
            <el-dialog
                    title="批量结转操作结果"
                    :visible="multiDeliverWorkVisiable"
                    width="24%"
                    :show-close="false"
                    :append-to-body="true">
                <div style="max-height: 600px;overflow-scrolling: auto;">

                    <div v-for="data in multiDeliverWorkData">
                        <el-alert effect="dark" v-if="!data.result" :closable="false" type="info">
                            办理{{data.workNo}}-{{data.nodeName}}
                        </el-alert>
                        <br>
                        <el-alert effect="dark" :closable="false" type="success" v-if="!data.result && data.success">
                            办结成功
                        </el-alert>
                        <el-alert effect="dark" :closable="false" type="error" v-if="!data.result && !data.success">
                            办结失败,信息：{{data.errorInfo}}
                        </el-alert>
                        <el-divider v-if="!data.result"/>
                        <el-alert :closable="false" v-if="data.result" effect="dark" type="warning">
                            {{data.resultInfo}}
                        </el-alert>
                    </div>
                </div>
                <span slot="footer" class="dialog-footer">
            <el-button type="primary" @click="multiDeliverWorkOver">确 定</el-button>
          </span>
            </el-dialog>
            <el-dialog
                    title="任务删除结果"
                    :visible="deleteWorkVisiable"
                    width="24%"
                    :show-close="false"
                    :append-to-body="true">
                <div style="height: 600px;overflow-scrolling: auto;">

                    <div v-for="data in deleteWorkData">
                        <el-alert effect="dark" :closable="false" type="info">删除：{{data.flowNo}}</el-alert>
                        <br>
                        <el-alert effect="dark" :closable="false" type="success" v-if="data.success == 1">
                            {{data.message}}
                        </el-alert>
                        <el-alert effect="dark" :closable="false" type="error" v-if="data.success == 0">
                            删除失败,信息：{{data.message}}
                        </el-alert>
                        <el-divider/>
                    </div>
                </div>
                <span slot="footer" class="dialog-footer">
            <el-button type="primary" @click="deleteWorkOver">确 定</el-button>
          </span>
            </el-dialog>
        </el-col>
        <el-table
                key="multipleTable1"
                ref="multipleTable1"
                v-show="scope==1"
                v-loading="dataListLoading"
                slot="body"
                :data="jobUnCompleteList"
                border
                row-key="id"
                style="width: 100%;margin-top: 10px"
                :default-expand-all="true"
                @selection-change="selection1ChangeHandle"
                @row-dblclick="rowDoubleClickHandler">
            <select-user-for-secret-level ref="selectUserForAll2" :title="'选择人员'"
                                          :isSingle="true"
                                          :isDataFromApi="true"
                                          @submit="getSelectUserForAll2">
            </select-user-for-secret-level>
            <el-table-column
                    type="selection"
                    header-align="left"
                    align="left"
                    width="50">
            </el-table-column>
            <el-table-column
                    prop="id"
                    v-if="false">
            </el-table-column>
            <el-table-column
                    label="工作摘要/文号"
                    header-align="left"
                    align="left"
                    width="400">
                <template slot-scope="scope">
                    <p class="key-name">
                        {{ scope.row.workNo }}
                    </p>
                </template>
            </el-table-column>
            <!--            <el-table-column-->
            <!--                    label="任务号"-->
            <!--                    prop="id"-->
            <!--                    header-align="center"-->
            <!--                    align="center"-->
            <!--                    width="300">-->
            <!--            </el-table-column>-->
            <el-table-column
                    prop="flowStarter"
                    label="发起人"
                    header-align="left"
                    align="left"
                    width="200">
            </el-table-column>
            <el-table-column
                    prop="nodeName"
                    label="步骤名称"
                    header-align="left"
                    align="left"
                    show-overflow-tooltip
                    width="300">
            </el-table-column>
            <el-table-column
                    label="收到工作时间"
                    header-align="left"
                    align="left"
                    width="200">
                <template slot-scope="scope">
                    <i class="el-icon-time"></i>
                    <span style="margin-left: 10px">{{ scope.row.taskStartTime }}</span>
                </template>
            </el-table-column>
            <el-table-column
                    header-align="left"
                    align="left"
                    fixed="right"
                    label="操作"
                    min-width="150px">
                <template slot-scope="scope">
                    <el-button
                            size="mini"
                            type="primary"
                            :key="'btn'+scope.row.id"
                            icon="el-icon-s-custom"
                            @click="trustProcessHandler(scope.row)" plain>
                        委托办理
                    </el-button>
                </template>
            </el-table-column>
        </el-table>
        <el-pagination
                v-if="scope==1"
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
        <el-col :span="24" slot="body" style="margin: 10px 0px" v-if="scope==2">
            <el-col :span="24">
                <el-card shadow="never" style="padding: 10px">
                    <el-col :span="8">
                        <el-date-picker
                                v-model="timeValue2"
                                type="daterange"
                                unlink-panels
                                style="width: 100%"
                                size="small"
                                class="datepicker-input-class"
                                value-format="yyyy-MM-dd"
                                range-separator="-"
                                start-placeholder="办理时间起始日期"
                                end-placeholder="办理时间截止日期"
                                :picker-options="pickerOptions">
                        </el-date-picker>
                    </el-col>
                    <el-col :span="8">
                        <flow-selection-tree style="margin: 0px 10px 0px 1px"
                                             ref="treeInput"
                                             size="small"
                                             :treeInputWidth="400"
                                             @listenToChildEvent="getJobSummary2">
                        </flow-selection-tree>
                    </el-col>
                    <el-col :span="8">
                        <el-input clearable v-model="flowNature2.searchStr"
                                  placeholder="输入工作摘要/文号检索"
                                  size="small">
                            <el-button type="primary"
                                       size="small"
                                       slot="append"
                                       icon="el-icon-search"
                                       @click="search2Handler()">查询
                            </el-button>
                        </el-input>
                    </el-col>
                </el-card>
            </el-col>
        </el-col>
        <el-table
                key="multipleTable2"
                v-show="scope == 2"
                ref="multipleTable2"
                v-loading="dataListLoading"
                :data="jobCompleteList"
                border
                slot="body"
                row-key="id"
                style="width: 100%;margin-top: 10px"
                :default-expand-all="true"
                @selection-change="selection2ChangeHandle"
                @row-dblclick="rowDoubleClickHandler">
            <el-table-column
                    type="selection"
                    header-align="center"
                    align="center"
                    width="50">
            </el-table-column>
            <el-table-column
                    prop="id"
                    v-if="false">
            </el-table-column>
            <el-table-column
                    label="工作摘要/文号"
                    header-align="left"
                    align="left"
                    width="400">
                <template slot-scope="scope">
                    <p class="key-name">
                        {{ scope.row.workNo }}
                    </p>
                </template>
            </el-table-column>
            <!--                    <el-table-column-->
            <!--                            prop="id"-->
            <!--                            label="任务号"-->
            <!--                            header-align="center"-->
            <!--                            align="center"-->
            <!--                            width="200">-->
            <!--                    </el-table-column>-->
            <el-table-column
                    prop="flowStarter"
                    label="发起人"
                    header-align="left"
                    align="left"
                    width="200">
            </el-table-column>
            <el-table-column
                    prop="nodeName"
                    label="步骤名称"
                    header-align="left"
                    align="left"
                    show-overflow-tooltip
                    width="300">
            </el-table-column>
            <el-table-column
                    label="办结时间"
                    header-align="left"
                    align="left"
                    width="200">
                <template slot-scope="scope">
                    <i class="el-icon-time"></i>
                    <span style="margin-left: 10px">{{ scope.row.flowEndTime }}</span>
                </template>
            </el-table-column>
            <el-table-column
                    header-align="left"
                    align="left"
                    fixed="right"
                    label="操作"
                    min-width="150px">
                <template slot-scope="scope">
                    <el-button
                            size="mini"
                            type="primary"
                            :key="'btn'+scope.row.id"
                            icon="el-icon-refresh-left"
                            @click="drawback(scope.row)" plain>
                        撤回
                    </el-button>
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
        <el-col :span="24" slot="body" style="margin: 10px 0px" v-if="scope==3">
            <el-col :span="24">
                <el-card shadow="never" style="padding: 10px">
                    <!--                    <el-col :span="8">-->
                    <!--                        <el-date-picker-->
                    <!--                                v-model="timeValue3"-->
                    <!--                                type="daterange"-->
                    <!--                                unlink-panels-->
                    <!--                                size="small"-->
                    <!--                                style="width: 100%;"-->
                    <!--                                range-separator="-"-->
                    <!--                                start-placeholder="开始日期"-->
                    <!--                                end-placeholder="结束日期"-->
                    <!--                                :picker-options="pickerOptions">-->
                    <!--                        </el-date-picker>-->
                    <!--                    </el-col>-->
                    <el-col :span="8">
                        <flow-selection-tree ref="treeInput"
                                             placeholder="流程类别筛选"
                                             size="small"
                                             :treeInputWidth="400"
                                             @listenToChildEvent="getJobSummary3Before">
                        </flow-selection-tree>
                    </el-col>
                    <el-col :span="8">
                        <el-input clearable
                                  v-model="flowNature3.searchStr"
                                  placeholder="输入工作摘要/文号检索"
                                  size="small">
                            <el-button type="primary"
                                       slot="append"
                                       size="small" icon="el-icon-search"
                                       @click="search3Handler()">查询
                            </el-button>
                        </el-input>
                    </el-col>
                </el-card>
            </el-col>
        </el-col>
        <el-table
                key="multipleTable3"
                v-show="scope == 3"
                ref="multipleTable3"
                v-loading="dataListLoading"
                :data="jobDelegateList"
                style="width: 100%;margin-top: 10px"
                border
                slot="body"
                row-key="id"
                :default-expand-all="true"
                @selection-change="selection3ChangeHandle"
                @row-dblclick="rowDoubleClickHandler">
            <el-table-column
                    prop="id"
                    v-if="false">
            </el-table-column>
            <el-table-column
                    label="工作摘要/文号"
                    header-align="left"
                    align="left"
                    prop="workNo">
            </el-table-column>
            <el-table-column
                    prop="nodeName"
                    label="您已委托的工作"
                    header-align="left"
                    align="left">
            </el-table-column>
            <el-table-column
                    prop="delegate"
                    label="被委托人"
                    header-align="left"
                    align="left">
            </el-table-column>
            <el-table-column
                    label="结束时间"
                    header-align="left"
                    align="left">
                <template slot-scope="scope">
                    <i v-if="scope.row.endTime" class="el-icon-time"></i>
                    <span style="margin-left: 10px">{{ scope.row.endTime }}</span>
                </template>
            </el-table-column>
        </el-table>

        <el-pagination
                v-if="scope===3"
                slot="footer"
                :background="true"
                @size-change="sizeChange3Handle"
                @current-change="currentChange3Handle"
                :current-page="pageIndex3"
                :page-sizes="[10, 20, 50, 100]"
                :page-size="pageSize3"
                :total="totalPage3"
                layout="total, sizes, prev, pager, next, jumper">
        </el-pagination>
        <el-col :span="24" slot="body" style="margin: 10px 0px" v-if="scope===4">
            <el-col :span="24">
                <el-card shadow="never" style="padding: 10px">
                    <el-col :span="8">
                        <flow-selection-tree style="margin: 0px 10px 0px 1px"
                                             placeholder="流程类别筛选"
                                             ref="treeInput"
                                             size="small"
                                             :treeInputWidth="400"
                                             @listenToChildEvent="getJobSummary4Before">
                        </flow-selection-tree>
                    </el-col>
                    <el-col :span="8">
                        <el-input clearable v-model="flowNature4.searchStr"
                                  placeholder="输入工作摘要/文号检索"
                                  size="small">
                            <el-button type="primary" slot="append"
                                       size="small" icon="el-icon-search"
                                       @click="search4Handler()">查询
                            </el-button>
                        </el-input>

                    </el-col>
                    <el-col :span="8" class="text-align-right">
                        <el-button-group>
                            <el-button title="取消关注"
                                       style="margin-right: 5px"
                                       size="small"
                                       :disabled="selection4.length <= 0"
                                       type="primary" icon="fa fa-reply"
                                       @click="removeConcerns()"> 取消关注
                            </el-button>
                        </el-button-group>
                    </el-col>
                </el-card>
            </el-col>
        </el-col>
        <el-table
                key="multipleTable4"
                ref="multipleTable4"
                v-show="scope===4"
                v-loading="dataListLoading"
                slot="body"
                :data="focusWorks"
                border
                row-key="id"
                style="width: 100%;margin-top: 10px"
                :default-expand-all="true"
                @selection-change="selection4ChangeHandle"
                @row-dblclick="rowDoubleClickHandler"
                :row-class-name="tableRowClassName4">
            <el-table-column
                    type="selection"
                    header-align="center"
                    align="center"
                    width="50">
            </el-table-column>
            <el-table-column
                    prop="id"
                    v-if="false">
            </el-table-column>
            <el-table-column
                    label="工作摘要/文号"
                    header-align="left"
                    align="left"
                    prop="workNo">
            </el-table-column>
            <el-table-column
                    label="发起人"
                    header-align="left"
                    align="left"
                    prop="starterRealName">
            </el-table-column>
            <el-table-column
                    label="发起时间"
                    header-align="left"
                    align="left">
                <template slot-scope="scope">
                    <i v-if="scope.row.startTime" class="el-icon-time"></i>
                    <span style="margin-left: 10px">{{ scope.row.startTime }}</span>
                </template>
            </el-table-column>
            <el-table-column
                    label="流程状态"
                    header-align="left"
                    align="left">
                <template slot-scope="scope">
                    <el-tag v-if="scope.row.state === 'end'" type="success">已结束</el-tag>
                    <el-tag v-if="scope.row.state === 'normal'" type="primary">未结束</el-tag>
                </template>
            </el-table-column>
            <el-table-column
                    prop="currentActName"
                    label="当前步骤"
                    header-align="left"
                    align="left">
            </el-table-column>
        </el-table>
        <el-pagination
                v-if="scope===4"
                slot="footer"
                :background="true"
                @size-change="sizeChange4Handle"
                @current-change="currentChange4Handle"
                :current-page="pageIndex4"
                :page-sizes="[10, 20, 50, 100]"
                :page-size="pageSize4"
                :total="totalPage4"
                layout="total, sizes, prev, pager, next, jumper">
        </el-pagination>
    </sub-page-card-box>
</template>

<script>
    import flowSelectionTree from '../../common/components/flowSelectionTree'
    import selectUserForAll from './select/SelectUserForAll'
    import SelectUserForSecretLevel from './select/SelectUserForSecretLevel'
    //src/platform/common/components/SubPageCardBox.vue
    import SubPageCardBox from '@/platform/common/components/SubPageCardBox'
    import eventBus from "@/utils/eventBus";

    export default {
        name: "MyJob",
        data() {
            return {
                intoFlag: false,
                deleteWorkVisiable: false,
                deleteWorkData: [],
                timer: null,
                multiDeliverWorkVisiable: false,
                multiDeliverWorkDataSuccessCount: 0,
                multiDeliverWorkDataFailedCount: 0,
                multiDeliverWorkDataCount: 0,
                multiDeliverWorkData: [],
                delegateWork: null,
                messageBox: '',
                scope: 1,
                appId: '',
                dataListLoading: false,
                jobUnCompleteList: [],
                jobCompleteList: [],
                jobDelegateList: [],
                // 等待办理
                flowNature1: {
                    flowId: 'ALL',
                    flowName: '所有流程',
                    flowType: 'parentNode',
                    searchStr: ''
                },
                selection1: [],
                deleteFlowinstIds: [],
                pageIndex1: 1,
                pageSize1: 10,
                totalPage1: 0,
                // 已办结
                flowNature2: {
                    flowId: 'ALL',
                    flowName: '所有流程',
                    flowType: 'parentNode',
                    searchStr: ''
                },
                selection2: [],
                timeValue2: [],
                pageIndex2: 1,
                pageSize2: 10,
                totalPage2: 0,
                // 已委托
                flowNature3: {
                    flowId: '0',
                    flowName: '所有流程',
                    flowType: 'parentNode',
                    searchStr: ''
                },
                selection3: [],

                timeValue3: '',
                pageIndex3: 1,
                pageSize3: 10,
                totalPage3: 0,

                focusWorks: [],
                // 关注中
                flowNature4: {
                    flowId: '0',
                    flowName: '所有流程',
                    flowType: 'parentNode',
                    searchStr: ''
                },
                selection4: [],
                deleteFocusWorkIds: [],
                timeValue4: '',
                pageIndex4: 1,
                pageSize4: 10,
                totalPage4: 0,

                // 委托办理人
                agentUser: {
                    id: '',
                    name: ''
                },
                pickerOptions: {
                    shortcuts: [{
                        text: '最近一周',
                        onClick(picker) {
                            const end = new Date();
                            const start = new Date();
                            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
                            picker.$emit('pick', [start, end]);
                        }
                    }, {
                        text: '最近一个月',
                        onClick(picker) {
                            const end = new Date();
                            const start = new Date();
                            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
                            picker.$emit('pick', [start, end]);
                        }
                    }, {
                        text: '最近三个月',
                        onClick(picker) {
                            const end = new Date();
                            const start = new Date();
                            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
                            picker.$emit('pick', [start, end]);
                        }
                    }]
                },
            }
        },
        components: {
            flowSelectionTree,
            selectUserForAll,
            SubPageCardBox,
            SelectUserForSecretLevel
        },
        created() {
            this.appId = this.$cookie.get('appName');
            //this.scopeChange()
            eventBus.$on("AceHandOver", this.getSomeList);
            eventBus.$on("AceDrawBack", this.getSomeList);
            eventBus.$on("AceReject", this.getSomeList);
            eventBus.$on("AceEntrust", this.getSomeList);
            eventBus.$on("AceCompleted", this.getSomeList)
            if (!this.intoFlag) {
                this.scopeChange()
            }
        },
        //路由守卫
        beforeRouteEnter(to, from, next) {
            next(vm => {
                // 通过 `vm` 访问组件实例
                vm.scope = to.query.type ? to.query.type : (vm.scope ? vm.scope : 1);
                vm.scopeChange()
                return true
            })
        },
        methods: {
            getSomeList() {
                this.scope = this.$route.query.type ? to.query.type : 1;
                this.scopeChange()
            },
            deleteWorkOver() {
                this.deleteWorkVisiable = false
                this.getJobSummaryList(0)
            },
            drawback(row) {
                this.$confirm(`您确定要撤回此工作：${row.nodeName}?`, {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    this.$http({
                        url: this.$http.adornWorkFlowUrl('bpm/recoverFlowInstance/' + row.flowInstanceId + '/' + row.id),
                        method: 'get'
                    }).then(({data}) => {
                        if (data && data.code == 40000) {
                            this.$message({
                                type: "success",
                                message: data.msg
                            });
                            this.getJobSummaryList(1)
                        } else {
                            this.messageBox && this.messageBox.close();
                            this.messageBox = this.$message.error(data.msg);
                        }
                    }).catch()
                }).catch()
            },
            scopeChange() {
                this.intoFlag = true;
                this.selection1 = [];
                this.selection2 = [];
                this.selection3 = [];
                this.selection4 = [];
                if (this.scope == 1) {
                    // this.$nextTick(() => {
                    //     this.$refs.treeInput.treeSelectedData = this.flowNature1
                    // })
                    this.getJobSummary1(this.flowNature1)
                } else if (this.scope == 2) {
                    this.$nextTick(() => {
                        this.$refs.treeInput.treeSelectedData = this.flowNature2
                    })
                    this.getJobSummary2(this.flowNature2)
                } else if (this.scope == 3) {
                    this.$nextTick(() => {
                        this.$refs.treeInput.treeSelectedData = this.flowNature3
                    })
                    this.getJobSummary3(this.flowNature3)
                } else if (this.scope == 4) {
                    this.$nextTick(() => {
                        this.$refs.treeInput.treeSelectedData = this.flowNature4
                    })
                    this.getJobSummary4(this.flowNature4)
                }
            },

            /**
             * scope===1
             */
            // 多选
            selection1ChangeHandle(val) {
                this.selection1 = val
                this.deleteFlowinstIds = []
                if (val != null && val != undefined && val.length > 0) {
                    for (let i = 0; i < val.length; i++) {
                        this.deleteFlowinstIds.push(val[i].flowInstanceId)
                    }
                }
            },
            // 查询
            search1Handler() {
                this.pageIndex1 = 1
                this.getJobSummary1(this.flowNature1)
            },
            // 刷新
            refresh1Handler() {
                this.getJobSummary1(this.flowNature1)
            },
            // 获取工作摘要/ 文号
            getJobSummary1(data) {
                this.flowNature1.flowId = data.flowId
                this.flowNature1.flowName = data.flowName
                this.flowNature1.flowType = data.flowType

                // 得到jobSummaryList
                this.getJobSummaryList(0)
            },
            getJobSummaryList(type) {
                if (type === 0) {
                    this.jobUnCompleteList = []
                } else {
                    this.jobCompleteList = []
                }
                this.dataListLoading = true
                this.$http({
                    url: this.$http.adornWorkFlowUrl('bpm/listTaskMineByParams'),
                    method: 'get',
                    params: this.$http.adornParams({
                        'current': type === 0 ? this.pageIndex1 : this.pageIndex2,
                        'size': type === 0 ? this.pageSize1 : this.pageSize2,
                        'completed': type,
                        'flowType': type === 0 ? this.flowNature1.flowType : this.flowNature2.flowType,
                        'flowCode': type === 0 ? (this.flowNature1.flowId === '0' ? 'ALL' : this.flowNature1.flowId) : (this.flowNature2.flowId === '0' ? 'ALL' : this.flowNature2.flowId),
                        'startDate': this.timeValue2 != null ? (this.timeValue2.length > 1 ? this.timeValue2[0] : null) : null,
                        'endDate': this.timeValue2 != null ? (this.timeValue2.length > 1 ? this.timeValue2[1] : null) : null,
                        'searchStr': type === 0 ? this.flowNature1.searchStr : this.flowNature2.searchStr,
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.tasks.length > 0) {
                            if (type === 0) {
                                this.jobUnCompleteList = data.tasks
                            } else {
                                this.jobCompleteList = data.tasks
                            }
                            if (type === 0) {
                                this.totalPage1 = data.total
                            } else {
                                this.totalPage2 = data.total
                            }
                        } else {
                            if (type === 0) {
                                this.totalPage1 = 0
                            } else {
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
            // 新建工作
            addHandler() {
                this.$router.push({path: '/CreatWork'})
            },
            // 删除工作
            delHandler() {
                this.$confirm("确定删除选中的工作流程", "提示", {
                    confirmButtonText: "确定",
                    cancelButtonText: "取消",
                    type: "warning"
                }).then(() => {
                    this.deleteWorkData = []
                    this.$http({
                        url: this.$http.adornWorkFlowUrl("bpm/delete"),
                        method: "post",
                        data: this.$http.adornData(this.deleteFlowinstIds)
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            // this.$message({
                            //     type: "success",
                            //     message: data.msg
                            // });
                            // this.getJobSummaryList(0);
                            this.deleteWorkData = data.results
                            this.deleteWorkVisiable = true
                        } else {
                            this.messageBox && this.messageBox.close();
                            this.messageBox = this.$message.error(data.msg);
                        }
                    });
                });
            },
            multiDeliverWorkOver() {
                this.multiDeliverWorkVisiable = false
                this.getJobSummaryList(0)
            },
            // 批量结转待办工作
            carryForwardHandler() {
                this.$confirm("确定批量结转选中的工作", "提示", {
                    confirmButtonText: "确定",
                    cancelButtonText: "取消",
                    type: "warning"
                }).then(() => {
                    this.multiDeliverWorkVisiable = true
                    this.multiDeliverWorkData = []
                    this.multiDeliverWorkDataCount = 0
                    this.multiDeliverWorkDataSuccessCount = 0
                    this.multiDeliverWorkDataFailedCount = 0
                    this.multiDeliverWork();
                });

            },
            multiDeliverWork() {
                if (this.multiDeliverWorkDataCount < this.selection1.length) {
                    let row = this.selection1[this.multiDeliverWorkDataCount]
                    this.$http({
                        url: this.$http.adornWorkFlowUrl("bpm/deliverWorkByTaskId/" + row.id),
                        method: "post"
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            row.success = true
                            this.multiDeliverWorkDataSuccessCount++
                        } else {
                            row.success = false
                            row.errorInfo = data.msg
                            this.multiDeliverWorkDataFailedCount++
                        }
                        this.multiDeliverWorkDataCount++;
                        this.multiDeliverWorkData.push(row);
                        this.multiDeliverWork();
                    }).catch(() => {
                        this.multiDeliverWorkDataCount++;
                    });
                } else {
                    this.multiDeliverWorkData.push({
                        result: true,
                        resultInfo: '批量办结转交办理完成，共成功办理' + this.multiDeliverWorkDataSuccessCount + '项，处理失败' + this.multiDeliverWorkDataFailedCount + '项'
                    });
                }
            },
            // 委托办理
            trustProcessHandler(row) {
                this.delegateWork = row
                this.$nextTick(() => {
                    this.$refs.selectUserForAll2.init()
                });
            },
            // 得到委托办理人信息
            getSelectUserForAll2(data) {
                if (data != null && data != undefined) {
                    this.agentUser.id = data[0].id
                    this.agentUser.name = data[0].name
                    this.$http({
                        url: this.$http.adornWorkFlowUrl("bpm/delegateWork"),
                        method: "post",
                        data: this.$http.adornData({
                            'taskId': this.delegateWork.id,
                            'userId': this.agentUser.id
                        })
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.$message({
                                type: "success",
                                message: data.msg
                            });
                            this.getJobSummaryList(0);
                        } else {
                            this.messageBox && this.messageBox.close();
                            this.messageBox = this.$message.error(data.msg);
                        }
                    });
                }
            },

            /**
             * scope===2
             */
            selection2ChangeHandle(val) {
                this.selection2 = val
            },
            getJobSummary2(data) {
                this.flowNature2.flowId = data.flowId
                this.flowNature2.flowName = data.flowName
                this.flowNature2.flowType = data.flowType

                // 得到jobSummaryList
                this.getJobSummaryList(1)
            },
            search2Handler() {
                this.pageIndex2 = 1
                this.getJobSummary2(this.flowNature2)
            },
            /**
             * scope===3
             */
            selection3ChangeHandle(val) {
                this.selection3 = val
            },
            selection4ChangeHandle(val) {
                this.selection4 = val
                this.deleteFocusWorkIds = []
                if (val != null && val != undefined && val.length > 0) {
                    for (let i = 0; i < val.length; i++) {
                        this.deleteFocusWorkIds.push(val[i].id)
                    }
                }
            },
            getJobSummary3Before(data) {
                this.pageIndex3 = 1
                this.getJobSummary3(data)
            },
            getJobSummary3(data) {
                this.flowNature3.flowId = data.flowId
                this.flowNature3.flowName = data.flowName
                this.flowNature3.flowType = data.flowType

                this.dataListLoading = true
                this.$http({
                    url: this.$http.adornWorkFlowUrl('bpm/listTaskDelegate'),
                    method: 'get',
                    params: this.$http.adornParams({
                        'current': this.pageIndex3,
                        'size': this.pageSize3,
                        'flowType': this.flowNature3.flowType,
                        'flowCode': this.flowNature3.flowId === '0' ? 'ALL' : this.flowNature3.flowId,
                        'searchStr': this.flowNature3.searchStr
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.tasks != null && data.tasks != undefined && data.tasks.length > 0) {
                            this.jobDelegateList = data.tasks
                            this.totalPage3 = data.total
                        } else {
                            this.jobDelegateList = []
                            this.totalPage3 = 0
                        }
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                    this.dataListLoading = false
                })
            },
            getJobSummary4Before(data) {
                this.pageIndex4 = 1
                this.getJobSummary4(data)
            },
            getJobSummary4(data) {
                this.flowNature4.flowId = data.flowId
                this.flowNature4.flowName = data.flowName
                this.flowNature4.flowType = data.flowType

                this.dataListLoading = true
                this.$http({
                    url: this.$http.adornWorkFlowUrl('bpm/listFocusedWorks'),
                    method: 'get',
                    params: this.$http.adornParams({
                        'current': this.pageIndex4,
                        'size': this.pageSize4,
                        'flowType': this.flowNature4.flowType,
                        'flowCode': this.flowNature4.flowId === '0' ? 'ALL' : this.flowNature4.flowId,
                        'searchStr': this.flowNature4.searchStr
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.list != null && data.list != undefined && data.list.length > 0) {
                            this.focusWorks = data.list
                            this.totalPage4 = data.total
                        } else {
                            this.focusWorks = []
                            this.totalPage4 = 0
                        }
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                    this.dataListLoading = false
                })
            },
            search3Handler() {
                this.pageIndex3 = 1
                this.getJobSummary3(this.flowNature3)
            },
            refresh3Handler() {
                this.getJobSummary3(this.flowNature3)
            },
            search4Handler() {
                this.pageIndex4 = 1
                this.getJobSummary4(this.flowNature3)
            },
            refresh4Handler() {
                this.getJobSummary4(this.flowNature3)
            },
            // 取消关注
            removeConcerns() {
                this.$http({
                    url: this.$http.adornWorkFlowUrl("bpm/focusWork"),
                    method: "post",
                    data: this.$http.adornData({
                        'taskIdList': this.deleteFocusWorkIds
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.$message({
                            type: "success",
                            message: data.msg
                        });
                        this.getJobSummary4Before(this.flowNature4)
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg);
                    }
                });
            },
            // 每页数
            sizeChange1Handle(val) {
                this.pageSize1 = val
                this.pageIndex1 = 1
                this.getJobSummary1(this.flowNature1)
            },
            // 分页空间 当前页改变 触发事件方法
            currentChange1Handle(val) {
                this.pageIndex1 = val
                this.getJobSummary1(this.flowNature1)
            },
            // 每页数
            sizeChange2Handle(val) {
                this.pageSize2 = val
                this.pageIndex2 = 1
                this.getJobSummary2(this.flowNature2)
            },
            // 分页空间 当前页改变 触发事件方法
            currentChange2Handle(val) {
                this.pageIndex2 = val
                this.getJobSummary2(this.flowNature2)
            },
            // 每页数
            sizeChange3Handle(val) {
                this.pageSize3 = val
                this.pageIndex3 = 1
                this.getJobSummary3(this.flowNature3)
            },
            // 分页空间 当前页改变 触发事件方法
            currentChange3Handle(val) {
                this.pageIndex3 = val
                this.getJobSummary3(this.flowNature3)
            },
            // 每页数
            sizeChange4Handle(val) {
                this.pageSize4 = val
                this.pageIndex4 = 1
                this.getJobSummary4(this.flowNature3)
            },
            // 分页空间 当前页改变 触发事件方法
            currentChange4Handle(val) {
                this.pageIndex4 = val
                this.getJobSummary4(this.flowNature3)
            },
            tableRowClassName4({row, rowIndex}) {
                if (row.latestReadFlag == 1) {
                    return 'success-row';
                }
                return '';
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
                // let newDate = new Date()
                // let dateStr = newDate.getFullYear().toString() + newDate.getMonth().toString() +
                //     newDate.getDate().toString() + '-' + newDate.getMilliseconds().toString()
                // this.$router.createDynamicRoute({
                //     //路由名称
                //     name: '工艺编制-' + dateStr,
                //     //路由地址
                //     path: dateStr,
                //     //引用组件地址
                //     url: 'platform/common/components/processShell@v2.2.1/index.vue',
                //     //标签页 title
                //     title: '工艺编制-' + dateStr,
                // }, {taskId:row.id})
            }
        }
    }
</script>

<style>
    .el-table .success-row {
        background: #f0f9eb;
    }
</style>
<style lang="scss">
    @import '@/platform/assets/scss/mixi.scss';
    .custom-dark{
        .datepicker-input-class{
            .el-range-input{
                background-color: $dark--bg--color;
                color: $dark-common-color;
            }
        }

        .el-table .success-row {
            background: #4a91ff;
        }
    }
</style>
