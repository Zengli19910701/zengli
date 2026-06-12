<template>
    <div>
        <vxe-table
                border
                highlight-hover-row
                highlight-hover-column
                resizable
                slot="body"
                ref="xtable"
                :loading="dataListLoading"
                :data="dataList"
                @checkbox-all="selectAllEvent"
                @checkbox-change="selectChangeEvent"
                @cell-click="rowClickEvent"
                @sort-change="getSortChange"
                @filter-change="filterChange"
                :show-footer="true"
                :filter-config="{remote: true}"
                :sort-config="{trigger: 'cell', orders: ['asc', 'desc', 'null']}"
        >
            <vxe-table-column
                    title="订单编号"
                    field="orderNo"
                    align="center"
                    header-align="center"
                    sortable
                    :remote-sort="true"
                    :filters="[{data: {dynamicItem: [{mode: 'eq', value: 0}],type:'num'}}]"
                    :filter-render="{name: 'FilterNum'}">
            </vxe-table-column>
            <vxe-table-column
                    field="productName"
                    title="产品名称"
                    align="center"
                    show-overflow
                    header-align="center"
                    sortable
                    :remote-sort="true"
                    :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"
                    :filter-render="{name: 'FilterText'}">
            </vxe-table-column>
           <vxe-table-column
                   field="selfMadeName"
                   title="自制件名称"
                   align="center"
                   show-overflow
                   header-align="center"
                   sortable
                   :remote-sort="true"
                   :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"
                   :filter-render="{name: 'FilterText'}">
           </vxe-table-column>
            <vxe-table-column
                    field="processName"
                    title="工序名称"
                    align="center"
                    header-align="center"
                    sortable
                    :remote-sort="true"
                    :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"
                    :filter-render="{name: 'FilterText'}">
            </vxe-table-column>
            <vxe-table-column
                    field="isReceive"
                    title="材料准备"
                    align="center"
                    show-overflow
                    header-align="center"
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
                    align="center"
                    show-overflow
                    header-align="center"
                    sortable
                    :remote-sort="true"
                    :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"
                    :filter-render="{name: 'FilterText'}">
            </vxe-table-column>
            <vxe-table-column
                    field="state"
                    title="任务状态"
                    align="center"
                    show-overflow
                    header-align="center"
                    sortable
                    :remote-sort="true"
                    :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"
                    :filter-render="{name: 'FilterText'}">
            </vxe-table-column>
            <vxe-table-column
                    field="ratedHour"
                    title="定额工时"
                    align="center"
                    show-overflow
                    header-align="center"
                    sortable
                    :remote-sort="true"
                    :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"
                    :filter-render="{name: 'FilterText'}">
            </vxe-table-column>
            <vxe-table-column
                    title="操作"
                    align="left"
                    min-width="50px"
                    header-align="center">
                
            </vxe-table-column>
        </vxe-table>
        <vxe-pager
                perfect
                :size="mini"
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
                               <el-col :span="12">
                                   <el-form-item label="在制件名称" prop="selfMadeName">
                                       <el-input v-model="dataForm.selfMadeName" placeholder=""
                                                 disabled></el-input>
                                   </el-form-item>
                               </el-col>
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
                               <el-col :span="12">
                                   <el-form-item label="定额工时" prop="ratedHour">
                                       <el-input v-model="dataForm.ratedHour" placeholder=""
                                                 disabled></el-input>
                                   </el-form-item>
                               </el-col>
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
                <el-tab-pane label="齐套检查" name="integrityCheck">
                    <station-sub-page-card-box v-if="this.check===0">
                        <div slot="body" align="center">本任务无需检查</div>
                    </station-sub-page-card-box>
                    <station-sub-page-card-box v-if="this.check===0">
                        <div slot="body" align="center">本任务已检查</div>
                    </station-sub-page-card-box>
                    <station-sub-page-card-box v-else footer>
                        <el-form slot="header" ref="dataForm"
                                 :model="integrityCheckDataForm"
                                 :rules="dataRule"
                                 label-width="100px">
                            <el-row>
                                <el-col :span="12">
                                    <el-form-item label="接收者" prop="operatorId">
                                        <el-input show-word-limit
                                                  v-model.trim="integrityCheckDataForm.operatorId"
                                                  placeholder="" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="接收时间" prop="ratedHour">
                                        <el-input show-word-limit
                                                  v-model.trim="integrityCheckDataForm.receiveDate"
                                                  placeholder="" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form>
                        <el-table slot="body"
                                  :default-expand-all="true"
                                  :data="integrityCheckDataList"
                                  row-key="id">
                            <el-table-column
                                    prop="id"
                                    v-if="false">
                            </el-table-column>
                            <el-table-column
                                    header-align="center"
                                    align="center"
                                    prop="code"
                                    label="材料编码">
                            </el-table-column>
                            <el-table-column
                                    header-align="center"
                                    align="center"
                                    prop="name"
                                    label="材料名称">
                            </el-table-column>
                            <el-table-column
                                    header-align="center"
                                    align="center"
                                    prop="requireQty"
                                    label="需求数量">
                            </el-table-column>
                            <el-table-column prop="receiveQty" label="接收数量" width="100" show-overflow-tooltip align="center">
                                <template slot-scope="scope">
                                    <el-input ref="inputFocus" placeholder="请输入" size="small" v-model="scope.row.receiveQty" @change="integrityCheck(scope.row)"></el-input>
                                </template>
                            </el-table-column>
                            <el-table-column
                                    header-align="center"
                                    align="center"
                                    prop="isReceive"
                                    label="材料准备">
                                <template slot-scope="scope">
                                    <p v-if="scope.row.isReceive === 1"
                                       style="color: blue; margin-right: 0px;">✔</p>
                                    <el-input
                                            v-else
                                            placeholder="请扫描"
                                            size="small"
                                            @keyup.enter.native="scanCheck(scope.row)">
                                    </el-input>
                                </template>
                            </el-table-column>
                        </el-table>
                        <el-pagination
                                slot="footer"
                                :background="true"
                                style="text-align: right"
                                @size-change="sizeChangeHandle"
                                @current-change="currentChangeHandle"
                                :current-page="pageIndexMaterial"
                                :page-sizes="[5, 10, 15, 20]"
                                :page-size="pageSizeMaterial"
                                :total="totalPageMaterial"
                                layout="total, sizes, prev, pager, next, jumper">
                        </el-pagination>
                    </station-sub-page-card-box>
                </el-tab-pane>
                <el-tab-pane label="开工汇报" name="start">
                    <station-sub-page-card-box footer class="sub-page-card-box">
                        <div slot="header">开工汇报</div>
                        <el-form slot="body" :model="dataForm" :rules="dataRule" ref="dataForm">
                            <el-row>
                                <el-col :span="12">
                                    <el-form-item label="订单编号" prop="orderNo">
                                        <el-input v-model="dataForm.orderNo" placeholder="订单编号"
                                                  disabled></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="产品名称" prop="productName">
                                        <el-input v-model="dataForm.productName" placeholder="产品名称"
                                                  disabled></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                            <el-row>
                                <el-col :span="12">
                                   <el-form-item label="在制件名称" prop="selfMadeName">
                                       <el-input v-model="dataForm.selfMadeName" placeholder="在制件名称"
                                                  disabled></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="工序" prop="processName">
                                        <el-input v-model="dataForm.processName" placeholder="工序"
                                                  disabled></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                            <el-row>
                                <el-col :span="12">
                                    <el-form-item label="计划开始时间" prop="planStartTime">
                                        <el-input v-model="dataForm.planStartTime" placeholder="计划开始时间"
                                                  disabled></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="计划结束时间" prop="author">
                                        <el-input v-model="dataForm.planEndTime" placeholder="计划结束时间"
                                                  disabled></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                            <el-row>
                                <el-col :span="12">
                                    <el-form-item label="任务数量" prop="author">
                                        <el-input v-model="dataForm.taskQty" placeholder="任务数量"
                                                  disabled></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="定额工时" prop="author">
                                        <el-input v-model="dataForm.ratedHour" placeholder="定额工时"
                                                  disabled></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                            <el-row>
                                <el-col :span="12">
                                    <el-form-item label="汇报人员" prop="author">
                                        <el-input v-model="dataForm.startPerson" placeholder="汇报人员"
                                                  disabled></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="汇报时间" prop="author">
                                        <el-input v-model="dataForm.actualStartTime" placeholder="汇报时间"
                                                  disabled></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form>
                        <el-button slot="footer" circle class="start-btn" @click="startHandle('dataForm')">开工</el-button>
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
    import subPagePopper from '@/platform/common/components/SubPagePopper'
    import ElTabs from "../../../../platform/ace-ui/container/tabs/AceTabs";
    import stationSubPagePopTabs from "@/station/common/components/StationSubPagePopTabs";
    import stationSubPageCardBox from "@/station/common/components/StationSubPageCardBox";

    export default {
        name: 'OperatorReceive',
        components: {
            ElTabs,
            ElTabPane,
            splitPane,
            FileUploader,
            subPagePopper,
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
                integrityCheckDataList: [],
                dataListLoading: false,
                //当前页面索引
                pageIndex: 1,
                //当前页显示多少条
                pageSize: 10,
                //总页数
                totalPage: 0,
                pageIndexMaterial: 1,
                //当前页显示多少条
                pageSizeMaterial: 10,
                //总页数
                totalPageMaterial: 0,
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

                    startPerson: '',
                    actualStartTime: ''
                },
                integrityCheckDataForm: {
                    id: '',
                    operatorId: '',
                    receiveDate: ''
                },
                dataRule: {},
                materialList: [],

                productId: '',
                configurationKeyProduct: 'productDrawing',
                configurationKeyProcess: 'technologyDrawing',
                formIdProduct: '',
                formIdProcess: '',
                fileData: [],
                userInfo: [],
                check: 0,
                isReceive: ''
            }
        },

        created() {
            this.init()
            this.keyPress()
        },
        methods: {
            init() {
                this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'))
                console.log("userInfo", this.userInfo)
                this.getDataList()
                this.integrityCheckDataForm.operatorId = this.userInfo.user.userName
                this.integrityCheckDataForm.receiveDate = formatDate(new Date(), 'yyyy-MM-dd hh:mm')
            },
            resize() {
                console.log('resize')
            },

            keyPress() {
                this.$nextTick(() => {
                    this.$refs.inputFocus.focus()
                })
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
            // 每页数
            sizeChangeHandle(val) {
                this.pageSizeMaterial = val
                this.pageIndexMaterial = 1;
                this.getIntegrityCheckDataList()
            },
            // 当前页
            currentChangeHandle(val) {
                this.pageIndexMaterial = val
                this.getIntegrityCheckDataList()
            },
            getDataList() {
                this.dataList = []
                this.dataListLoading = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/operatorReceive'),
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
                            console.log("dataList",this.dataList)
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

                this.queryInfo()
                this.getIntegrityCheckDataList()

                this.formIdProduct=this.dataListSelections[0].tecVersionId
                this.formIdProcess=this.dataListSelections[0].processId

                this.dataForm.startPerson = this.userInfo.user.userName
                this.dataForm.actualStartTime = formatDate(new Date(), 'yyyy-MM-dd hh:mm')

                this.isReceive = this.dataListSelections[0].isReceive || undefined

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
                this.dataForm.id = this.dataListSelections[0].id
                this.$http({
                    url: this.appHttp.adornAppUrl(`/operatorReceive`),
                    methods: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.pageIndexMaterial,
                        'size': this.pageSizeMaterial,
                        'taskId': this.dataForm.id
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        let instance = JSON.parse(data.instance)
                        console.log("instance",instance)
                        // this.materialList = instance.materialModelList.records
                        // this.totalPageMaterial = instance.materialModelList.records.total
                        this.dataForm.orderId = instance.taskModel.orderId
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

            getIntegrityCheckDataList() {
                // this.dataListLoading = true
                this.integrityCheckDataList = []
                this.$http({
                    url: this.appHttp.adornAppUrl('/operatorReceive/getIntegrityCheckDataList'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.pageIndexMaterial,
                        'size': this.pageSizeMaterial,
                        'taskId': this.dataListSelections[0].id
                    })
                }).then(({data}) => {
                    if (data.page !== undefined) {
                        this.integrityCheckDataList = data.page.records
                        this.totalPageMaterial = data.page.total
                        this.check = this.integrityCheckDataList.length
                    } else {
                        this.integrityCheckDataList = []
                        this.totalPageMaterial = 0
                    }
                    // this.dataListLoading = false
                })
            },

            scanCheck(row) {
                this.$http({
                    url: this.appHttp.adornAppUrl(`/operatorReceive/scanCheck`),
                    method: 'put',
                    data: this.appHttp.adornParams({
                        'taskId': this.dataListSelections[0].id,
                        'materialId': row.materialId
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message({
                            message: data.msg,
                            type: 'success',
                            duration: 1500
                        });
                        this.getIntegrityCheckDataList()
                        this.keyPress()
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                })
            },

            integrityCheck(row) {
                this.integrityCheckDataList.find(x => x.id === row.id).receiveQty = row.receiveQty
            },

            startHandle(formName) {
                let a=this.integrityCheckDataList.find(x=>x.isReceive===1)
                console.log("a",a)
                this.$refs[formName].validate((valid) => {
                    if (valid) {
                        if (!this.integrityCheckDataList.find(x=>x.isReceive===0)) {
                            this.$http({
                                url: this.appHttp.adornAppUrl(`/operatorReceive/start`),
                                method: 'put',
                                data: this.appHttp.adornData(this.dataForm)
                            }).then(({data}) => {
                                if (data && data.code === 40000) {
                                    this.messageBox && this.messageBox.close();
                                    this.messageBox = this.$message({
                                        message: data.msg,
                                        type: 'success',
                                        duration: 1500
                                    });
                                    this.visible=false
                                    this.getDataList()

                                } else {
                                    this.messageBox && this.messageBox.close();
                                    this.messageBox = this.$message.error(data.msg)
                                }
                            })
                        } else {
                            this.messageBox && this.messageBox.close();
                            this.messageBox = this.$message.error("请完成齐套性检查后再开工！")
                        }
                    }
                });
            },
            closed(){
                this.$refs.xtable.clearCheckboxRow();
                this.dataListSelections=[]
            }
        }
    }
</script>

