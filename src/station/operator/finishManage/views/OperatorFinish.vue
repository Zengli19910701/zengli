<template>
    <div>
        <vxe-table
                border
                highlight-hover-row
                highlight-hover-column
                resizable
                slot="body"
                class="station-vue-table"
                ref="xtable"
                :loading="dataListLoading"
                :data="dataList"
                @checkbox-all="selectAllEvent"
                @checkbox-change="selectChangeEvent"
                @cell-click="rowClickEvent"
                @sort-change="getSortChange"
                @filter-change="filterChange"
                :filter-config="{remote: true}"
                :sort-config="{trigger: 'cell', orders: ['asc', 'desc', 'null']}">
            <vxe-table-column
                    field="checkbox"
                    type="checkbox"
                    width="50"
                    align="center">
            </vxe-table-column>
            <vxe-table-column
                    title="订单编号"
                    field="orderNo"
                    align="left"
                    width="200px"
                    header-align="left"
                    sortable
                    :remote-sort="true"
                    :filters="[{data: {dynamicItem: [{mode: 'eq', value: 0}],type:'num'}}]"
                    :filter-render="{name: 'FilterNum'}">
            </vxe-table-column>
            <vxe-table-column
                    field="productName"
                    title="产品名称"
                    width="200px"
                    align="left"
                    show-overflow
                    header-align="left"
                    sortable
                    :remote-sort="true"
                    :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"
                    :filter-render="{name: 'FilterText'}">
            </vxe-table-column>
<!--            <vxe-table-column-->
<!--                    field="selfMadeName"-->
<!--                    title="自制件名称"-->
<!--                    width="200px"-->
<!--                    align="left"-->
<!--                    show-overflow-->
<!--                    header-align="left"-->
<!--                    sortable-->
<!--                    :remote-sort="true"-->
<!--                    :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"-->
<!--                    :filter-render="{name: 'FilterText'}">-->
<!--            </vxe-table-column>-->
            <vxe-table-column
                    field="processName"
                    title="工序名称"
                    width="200px"
                    align="left"
                    header-align="left"
                    sortable
                    :remote-sort="true"
                    :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"
                    :filter-render="{name: 'FilterText'}">
            </vxe-table-column>
            <vxe-table-column
                    field="isReceive"
                    title="材料准备"
                    width="200px"
                    align="left"
                    show-overflow
                    header-align="left"
                    sortable
                    :remote-sort="true"
                    :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"
                    :filter-render="{name: 'FilterText'}">
                <template slot-scope="scope">
                    <p v-if="scope.row.isReceive === '0'" style="color: red">否</p>
                    <p v-else-if="scope.row.isReceive === '1'" style="color: blue">是</p>
                </template>
            </vxe-table-column>
            <vxe-table-column
                    field="taskQty"
                    title="任务数量"
                    width="200px"
                    align="left"
                    show-overflow
                    header-align="left"
                    sortable
                    :remote-sort="true"
                    :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"
                    :filter-render="{name: 'FilterText'}">
            </vxe-table-column>
            <vxe-table-column
                    field="state"
                    title="任务状态"
                    width="200px"
                    align="left"
                    show-overflow
                    header-align="left"
                    sortable
                    :remote-sort="true"
                    :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"
                    :filter-render="{name: 'FilterText'}">
            </vxe-table-column>
<!--            <vxe-table-column-->
<!--                    field="ratedHour"-->
<!--                    title="定额工时"-->
<!--                    width="200px"-->
<!--                    align="left"-->
<!--                    show-overflow-->
<!--                    header-align="left"-->
<!--                    sortable-->
<!--                    :remote-sort="true"-->
<!--                    :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"-->
<!--                    :filter-render="{name: 'FilterText'}">-->
<!--            </vxe-table-column>-->
            <vxe-table-column
                    field="operate"
                    title=""
                    align="left"
                    min-width="50px"
                    header-align="left">
                <template slot-scope="scope">

                </template>
            </vxe-table-column>
        </vxe-table>
        <vxe-pager
                slot="footer"
                perfect
                :loading="dataListLoading"
                :current-page.sync="pageIndex"
                :page-size.sync="pageSize"
                :total="totalPage"
                :page-sizes="[10, 20, 100, {label: '大量数据', value: 1000}, {label: '全量数据', value: -1}]"
                :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total']"
                @page-change="handlePageChange">
        </vxe-pager>
        <station-sub-page-pop-tabs :visible.sync="visible" @closed="closed">
            <el-tabs v-model="activeName" ref="tabs">
                <el-tab-pane label="任务详情" name="info">
                    <station-sub-page-card-box>
                        <div slot="header">任务详情</div>
                        <el-form slot="body" :model="dataForm" :rules="dataRule" ref="dataForm">
                            <el-row>
                                <el-col :span="12">
                                    <el-form-item label="订单编号" prop="orderNo">
                                        <el-input v-model="dataForm.orderNo" placeholder="" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="产品名称" prop="productName">
                                        <el-input v-model="dataForm.productName" placeholder=""
                                                  disabled></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                            <el-row>
<!--                                <el-col :span="12">-->
<!--                                    <el-form-item label="在制件名称" prop="selfMadeName">-->
<!--                                        <el-input v-model="dataForm.selfMadeName" placeholder=""-->
<!--                                                  disabled></el-input>-->
<!--                                    </el-form-item>-->
<!--                                </el-col>-->
                                <el-col :span="12">
                                    <el-form-item label="工序" prop="processName">
                                        <el-input v-model="dataForm.processName" placeholder=""
                                                  disabled></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                            <el-row>
                                <el-col :span="12">
                                    <el-form-item label="任务数量" prop="taskQty">
                                        <el-input v-model="dataForm.taskQty" placeholder="" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="任务状态" prop="state">
                                        <el-input v-model="dataForm.state" placeholder="" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                            <el-row>
                                <el-col :span="12">
                                    <el-form-item label="检验结果" prop="inspectionResult">
                                        <el-input v-model="dataForm.inspectionResult" placeholder=""
                                                  disabled></el-input>
                                    </el-form-item>
                                </el-col>
<!--                                <el-col :span="12">-->
<!--                                    <el-form-item label="定额工时" prop="ratedHour">-->
<!--                                        <el-input v-model="dataForm.ratedHour" placeholder=""-->
<!--                                                  disabled></el-input>-->
<!--                                    </el-form-item>-->
<!--                                </el-col>-->
                            </el-row>
                            <el-row>
                                <el-col :span="12">
                                    <el-form-item label="计划开始时间" prop="planStartTime">
                                        <el-input v-model="dataForm.planStartTime" placeholder=""
                                                  disabled></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="计划结束时间" prop="planEndTime">
                                        <el-input v-model="dataForm.planEndTime" placeholder=""
                                                  disabled></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form>
                    </station-sub-page-card-box>
                </el-tab-pane>
                <el-tab-pane label="查看图纸" name="drawing">
                    <station-sub-page-card-box>
                        <el-row slot="header">
                            <el-col :span="12">
                                产品图纸
                            </el-col>
                            <el-col :span="12">
                                工艺图纸
                            </el-col>
                        </el-row>
                        <el-row slot="body">
                            <el-col :span="12">
                                <file-uploader style="margin-left: 10px"
                                               :configuration-key="configurationKeyProduct"
                                               :form-id="formIdProduct"
                                               :allow-upload="false"
                                               :allow-delete="false"
                                               :allow-download="true"
                                />
                            </el-col>
                            <el-col :span="12">
                                <file-uploader style="margin-left: 10px"
                                               :configuration-key="configurationKeyProcess"
                                               :form-id="formIdProcess"
                                               :allow-upload="false"
                                               :allow-delete="false"
                                               :allow-download="true"
                                />
                            </el-col>
                        </el-row>
                    </station-sub-page-card-box>
                </el-tab-pane>
                <el-tab-pane label="检验记录" name="inspectionRecord">
                    <station-sub-page-card-box footer>
                        <div slot="header">检验记录</div>
                        <el-table slot="body"
                                  v-loading=""
                                  highlight-current-row
                                  :data="inspectionRecordDataList"
                                  row-key="id"
                                  :default-expand-all="true">
                            <el-table-column
                                    prop="id"
                                    v-if="false">
                            </el-table-column>
                            <el-table-column
                                    prop="orderNo"
                                    align="center"
                                    label="订单编号"
                                    :show-overflow-tooltip="true">
                            </el-table-column>
                            <el-table-column
                                    prop="productName"
                                    align="center"
                                    label="产品名称"
                                    :show-overflow-tooltip="true">
                            </el-table-column>
                            <el-table-column
                                    prop="selfMadeName"
                                    align="center"
                                    label="自制件名称"
                                    :show-overflow-tooltip="true">
                            </el-table-column>
                            <el-table-column
                                    prop="processName"
                                    align="center"
                                    label="工序"
                                    :show-overflow-tooltip="true">
                            </el-table-column>
                            <el-table-column
                                    prop="inspectionTime"
                                    align="center"
                                    label="检验时间"
                                    :show-overflow-tooltip="true">
                            </el-table-column>
                            <el-table-column
                                    prop="inspectorName"
                                    align="center"
                                    label="检验员"
                                    :show-overflow-tooltip="true">
                            </el-table-column>
                            <el-table-column
                                    prop="inspectionResult"
                                    align="center"
                                    label="检验结果"
                                    :show-overflow-tooltip="true">
                            </el-table-column>
                            <el-table-column
                                    prop="category"
                                    align="center"
                                    label="检验类别"
                                    :show-overflow-tooltip="true">
                                <template slot-scope="scope">
                                    <p v-if="scope.row.category === 0" style="color: red">专检</p>
                                    <p v-else-if="scope.row.category === 1" style="color: blue">自检</p>
                                </template>
                            </el-table-column>
                            <!--                <el-table-column-->
                            <!--                        header-align="center"-->
                            <!--                        align="center"-->
                            <!--                        width="100"-->
                            <!--                        label="详细">-->
                            <!--                    <template slot-scope="scope">-->
                            <!--                        <el-button size="mini" plain type="success" @click="detailHandle(scope.row.id)">查看</el-button>-->
                            <!--                    </template>-->
                            <!--                </el-table-column>-->
                        </el-table>
                        <el-pagination slot="footer"
                                       style="text-align: right"
                                       @size-change="sizeChangeHandleRecord"
                                       @current-change="currentChangeHandleRecord"
                                       :current-page="pageIndexRecord"
                                       :page-sizes="[10, 20, 50, 100]"
                                       background
                                       :page-size="pageSizeRecord"
                                       :total="totalPageRecord"
                                       layout="total, sizes, prev, pager, next, jumper">
                        </el-pagination>
                    </station-sub-page-card-box>
                </el-tab-pane>
            </el-tabs>
        </station-sub-page-pop-tabs>
    </div>
</template>

<script>
    import splitPane from 'vue-splitpane'
    import {formatDate} from "element-ui/lib/utils/date-util";
    import FileUploader from "../../../../platform/common/components/uploader/FileUploader";
    import ElTabPane from "../../../../platform/ace-ui/container/tabs/AceTabPane";
    import stationSubPagePopTabs from "@/station/common/components/StationSubPagePopTabs";
    import stationSubPageCardBox from "@/station/common/components/StationSubPageCardBox";

    export default {
        name: 'OperatorFinish',
        components: {
            splitPane,
            ElTabPane,
            FileUploader,
            stationSubPagePopTabs,
            stationSubPageCardBox
        },
        data() {
            return {
                visible: false,
                activeName: 'info',
                messageBox: null,
                //表格数据
                dataList: [],
                dataListLoading: false,
                inspectionRecordDataList: [],
                //当前页面索引
                pageIndex: 1,
                //当前页显示多少条
                pageSize: 10,
                //总页数
                totalPage: 0,
                pageIndexRecord: 1,
                pageSizeRecord: 10,
                totalPageRecord: 0,
                dataListSelections: [],
                paramJson: {
                    // 模糊查询字段名(多字段以英文逗号相隔)
                    searchField: 'name,author',
                    // 模糊查询值
                    searchValue: 'search',
                    // 排序字段名
                    orderField: 'orderField',
                    // 排序方式(asc/desc)
                    orderWay: 'asc',
                    // 筛选字段
                    filterInfo: [
                        {type: 'num', field: 'sortIndex', dynamicItem: [{mode: 'eq', value: 23}]}
                        // {type:'date',field:'createTime',dynamicItem:[{mode:'eq',value:'2020-04-10'},...]}
                        // {type:'string',field:'name',dynamicItem:[{mode:'eq',value:'红楼梦'},...]}
                        // {type:'boolean',field:'isFinish',dynamicItem:[{mode:'eq',value:0},...]}
                        // {type:'selectOption',field:'wordSizeDeterm',dynamicItem:[{mode:'eq',value:0},...]}
                        // ...
                    ],
                },
                tempSelectionResult: [],
                dataForm: {
                    id: '',
                    orderNo: '',
                    productName: '',
                    selfMadeName: '',
                    processName: '',
                    state: '',
                    inspectionResult: '',
                    planStartTime: '',
                    planEndTime: '',
                    taskQty: '',
                    ratedHour: '',
                },
                dataRule: {},
                materialList: [],
                configurationKeyProduct: 'productDrawing',
                configurationKeyProcess: 'technologyDrawing',
                formIdProduct: '',
                formIdProcess: '',
                fileData: [],
            }
        },
        created() {
            this.init()
        },
        methods: {
            init() {
                this.getDataList()
                this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'))
            },
            resize() {
                console.log('resize')
            },

            checkColumnMethod({column}) {
                if (column.property === 'checkbox') {
                    return false
                }
                if (column.property === 'operate') {
                    return false
                }
                return true
            },
            handlePageChange({currentPage, pageSize}) {
                this.pageIndex = currentPage
                this.pageSize = pageSize
                this.getDataList()
            },
            sizeChangeHandleRecord(val) {
                this.pageSizeRecord = val
                this.pageIndexRecord = 1;
                this.queryInspectionRecord()
            },
            currentChangeHandleRecord(val) {
                this.pageIndexRecord = val
                this.queryInspectionRecord()
            },
            getDataList() {
                this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'))
                this.dataList = []
                this.dataListLoading = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/operatorFinish'),
                    method: 'post',
                    data: this.appHttp.adornData({
                        'current': this.pageIndex,
                        'size': this.pageSize,
                        'userId': this.userInfo.user.id
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.page.records.length > 0) {
                            this.dataList = data.page.records;
                            this.totalPage = data.page.total;
                        } else {
                            this.dataList = []
                            if (this.pageIndex > 1) {
                                this.pageIndex--
                                this.getDataList()
                            }
                        }
                        this.dataListLoading = false
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                })
                this.dataListSelections = []
            },
            getSortChange({column, property, order, $event}) {
                this.paramJson.orderField = property
                this.paramJson.orderWay = order
                this.getDataList()
            },
            filterChange({column, property, values, datas, filters, $event}) {
                filters.forEach((item, index) => {
                    if (item.datas.length > 0) {
                        if (this.paramJson.filterInfo.length > 0) {
                            let index1 = this.paramJson.filterInfo.findIndex(item1 => item1.type === item.datas[0].type)
                            // 判断paramJson是否已存在该筛选字段
                            if (index1 > -1) {
                                this.paramJson.filterInfo.splice(index1, 1)
                            }
                        }
                        this.paramJson.filterInfo.push({
                            type: item.datas[0].type,
                            field: item.property,
                            dynamicItem: item.datas[0].dynamicItem
                        })
                    } else {
                        // 判断是否已存在该筛选
                        let index2 = this.paramJson.filterInfo.findIndex(item2 => item2.field === item.property)
                        if (index2 > -1) {
                            this.paramJson.filterInfo.splice(index2, 1)
                        }
                    }
                })
                this.getDataList()
            },

            rowClickEvent(a) {
                let rowKeys = this.dataListSelections
                if (rowKeys.length > 0 && rowKeys.includes(a.row)) {
                    rowKeys.splice(rowKeys.indexOf(a.row), 1)
                    this.$refs.xtable.setCheckboxRow(a.row, false)
                } else {
                    rowKeys = []
                    rowKeys.push(a.row)
                    this.$refs.xtable.clearCheckboxRow();
                    this.$refs.xtable.setCheckboxRow(a.row, true)
                }
                this.dataListSelections = rowKeys

                console.log("row", this.dataListSelections[0])

                this.formIdProduct = this.dataListSelections[0].tecVersionId
                this.formIdProcess = this.dataListSelections[0].processId

                this.queryInfo()
                this.queryInspectionRecord()
                // this.getEndUsers()

                this.visible = true
                this.activeName='info'
            },
            selectChangeEvent(a) {
                this.dataListSelections = []
                this.dataListSelections = a.selection
            },
            selectAllEvent(a) {
                this.dataListSelections = []
                this.dataListSelections = a.selection
            },

            queryInfo() {
                this.materialList = []
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.dataForm.id = this.dataListSelections[0].id
                this.$http({
                    url: this.appHttp.adornAppUrl(`/operatorFinish`),
                    methods: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.pageIndex,
                        'size': this.pageSize,
                        'taskId': this.dataForm.id
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        let instance = JSON.parse(data.instance)
                        this.dataForm.orderNo = instance.taskModel.orderNo
                        this.dataForm.productName = instance.taskModel.productName
                        this.dataForm.selfMadeName = instance.taskModel.selfMadeName
                        this.dataForm.processName = instance.taskModel.processName
                        this.dataForm.state = instance.taskModel.state
                        this.dataForm.inspectionResult = instance.taskModel.inspectionResult
                        this.dataForm.planStartTime = formatDate(instance.taskModel.planEndTime, 'yyyy-MM-dd hh:mm')
                        this.dataForm.planEndTime = formatDate(instance.taskModel.planEndTime, 'yyyy-MM-dd hh:mm')

                        this.dataForm.taskQty = instance.taskModel.taskQty
                        this.dataForm.ratedHour = instance.taskModel.ratedHour
                    }
                }).catch(() => {
                })
            },

            queryInspectionRecord() {
                this.inspectionRecordDataList = []
                // this.dataListLoading = true
                this.$http({
                    url: this.appHttp.adornAppUrl('/operatorHandle/inspectionRecord'),
                    method: 'post',
                    data: this.appHttp.adornData({
                        'current': this.pageIndexRecord,
                        'size': this.pageSizeRecord,
                        'taskId': this.dataListSelections[0].id
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.page !== undefined) {
                            this.inspectionRecordDataList = data.page.records
                            this.totalPageRecord = data.page.total
                        } else {
                            this.inspectionRecordDataList = []
                            this.totalPageRecord = 0
                        }
                        // this.dataListLoading = false
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                })
            },

            // getEndUsers() {
            //     this.dataListLoading = true
            //     this.$http({
            //         url: this.appHttp.adornAppUrl('/operatorFinish/getEndUsers'),
            //         method: 'get',
            //         params: this.appHttp.adornParams({
            //             'current': this.pageIndexHour,
            //             'size': this.pageSizeHour,
            //             'taskId': this.dataListSelections[0].id
            //         })
            //     }).then(({data}) => {
            //         if (data.page !== undefined) {
            //             this.dataListRatedHour = data.page.records
            //             console.log("data", this.dataListRatedHour)
            //             // this.totalPageHour = data.page.total
            //         } else {
            //             this.dataListRatedHour = []
            //             // this.totalPageHour = 0
            //         }
            //         this.dataListLoading = false
            //     })
            // },

            closed(){
                this.$refs.xtable.clearCheckboxRow();
                this.dataListSelections=[]
            }

        }
    }
</script>

<style lang="scss">
</style>
