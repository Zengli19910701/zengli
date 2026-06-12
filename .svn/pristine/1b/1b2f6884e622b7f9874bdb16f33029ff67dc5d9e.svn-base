<template>
    <article v-if="buttonFlag ==='1'">
        <vxe-toolbar custom print export :refresh="{query:this.getDataList}" class="vxe-toolbar-bg">
            <template v-slot:buttons>
                <el-row style="margin-right: 10px">
                    <el-col :span="24" style="text-align: left;">
                        <el-input
                                placeholder="请输入问题描述/汇报人进行搜索"
                                size="small"
                                v-model.trim="search"
                                clearable
                                style="margin-right: 10px;width: 80%;">
                            <el-button slot="append"
                                       icon="el-icon-search" @click="getDataList"></el-button>
                        </el-input>
                        <el-button-group>
                            <el-tooltip class="item" content="重置刷新" placement="top-start" effect="light">
                                <el-button class="reset-btn"
                                           type="media"
                                           size="small"
                                           icon="el-icon-refresh"
                                           @click="refresh()">
                                </el-button>
                            </el-tooltip>
                        </el-button-group>

                    </el-col>
                </el-row>
            </template>
            <template v-slot:tools>
                <vxe-button title="新增" type="submit" :circle="true" @click="addOrUpdateHandle()"
                            icon="vxe-icon--plus"></vxe-button>
                <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete" @click="deleteHandle"
                            :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button>
            </template>
        </vxe-toolbar>
        <vxe-table
                align="center"
                size="small"
                show-overflow
                export-config
                highlight-current-row
                highlight-current-column
                resizable
                row-key
                :loading="dataListLoading"
                @cell-dblclick="dbClickHandle"
                @checkbox-change="selectionChangeHandle"
                @checkbox-all="selectionChangeHandle"
                :data="dataList"
        >
            <vxe-table-column
                    field="id"
                    v-if="false">
            </vxe-table-column>
            <vxe-table-column
                    type="checkbox"
                    header-align="center"
                    align="center"
                    width="50">
            </vxe-table-column>
            <vxe-table-column
                    field="workshopName"
                    align="center"
                    title="车间名称"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="sectionName"
                    align="center"
                    title="工段名称"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="teamName"
                    align="center"
                    title="班组名称"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
<!--            <vxe-table-column-->
<!--                    field="codeNo"-->
<!--                    align="center"-->
<!--                    title="单号"-->
<!--                    :show-overflow-tooltip="true">-->
<!--            </vxe-table-column>-->
<!--            <vxe-table-column-->
<!--                    field="taskId"-->
<!--                    align="center"-->
<!--                    title="任务ID"-->
<!--                    :show-overflow-tooltip="true">-->
<!--            </vxe-table-column>-->
<!--            <vxe-table-column-->
<!--                    field="problemName"-->
<!--                    align="center"-->
<!--                    title="问题反馈名称"-->
<!--                    :show-overflow-tooltip="true">-->
<!--            </vxe-table-column>-->
            <vxe-table-column
                    field="problemCategory"
                    align="center"
                    title="问题分类"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="problemPriority"
                    align="center"
                    title="紧急程度"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="problemDescription"
                    align="center"
                    title="问题描述"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="improvementOpinion"
                    align="center"
                    title="改善意见"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="treatmentOpinion"
                    align="center"
                    title="处理意见"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="reporterName"
                    align="center"
                    title="汇报人">
            </vxe-table-column>
            <vxe-table-column
                    field="reportTime"
                    align="center"
                    title="汇报时间"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="closeFlag"
                    align="center"
                    title="当前状态"
                    :show-overflow-tooltip="true">
                <template slot-scope="scope">
                    <el-tag v-if="scope.row.closeFlag === 0" size="small" type="warning">未处理</el-tag>
                    <el-tag v-else-if="scope.row.closeFlag === 1" size="small" type="success">已处理</el-tag>
                </template>
            </vxe-table-column>
        </vxe-table>
        <vxe-pager
                perfect
                size="small"
                :current-page="current"
                :page-size="size"
                :total="total"
                :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
                @page-change="currentChangeHandle"
        ></vxe-pager>
    </article>
</template>
​
<script>
    import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'
    import ElSelect from "@/platform/ace-ui/component/select/select";
    import ElOption from "@/platform/ace-ui/component/select/option";

    export default {
        name: 'Problem',
        data() {
            return {
                buttonFlag: '',
                dataList: [],
                dataListLoading: false,
                currentOrgGroupId: '',
                current: 1,
                size: 10,
                total: 0,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                search: '',
                dataListSelectionsId: '',
                dataListSelectionsName: '',
                isAloneDelete: ''
            }
        },
        components: {
            ElOption,
            ElSelect,
            singleSelectionTree
        },
        created() {

        },
        methods: {

            setButtonFlag(arg) {
                this.buttonFlag = arg
                if (arg === '1') {
                    this.getDataList();
                }
            },
            // 每页数
            sizeChangeHandle(val) {
                this.size = val
                this.current = 1
                this.getDataList()
            },
            //分页改变
            currentChangeHandle({type, currentPage, pageSize}) {
                if (type === "current") {
                    this.current = currentPage;
                    this.getDataList();
                } else {
                    this.sizeChangeHandle(pageSize);
                }
            },
            refresh() {
                this.search = ''
                this.getDataList()
            },

            // 表格checkBox多选
            selectionChangeHandle(val) {
                this.dataListSelectionsId = []
                this.dataListSelectionsName = []
                for (let i = 0; i < val.records.length; i++) {
                    this.dataListSelectionsId.push(val.records[i].id)
                    this.dataListSelectionsName.push(val.records[i].processName)
                }
            },

            //选项卡改变
            scopeChange() {
                if (this.scope === "0") {
                    //未处理
                    this.getDataList()
                } else if (this.scope === "1") {
                    //已处理
                    this.getDataList()
                }
            },

          dbClickHandle(row) {
            this.$router.openTaskWindow({ flowCode: 'FlowFeedback',formId:row.row.id })
          },

            getDataList() {
                this.dataList = []
                this.dataListLoading = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/wipProblem/queryProblemList'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'search': this.search,
                        'stateFlag': this.buttonFlag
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
            //删除
            deleteHandle() {

            }
        }
    }
</script>