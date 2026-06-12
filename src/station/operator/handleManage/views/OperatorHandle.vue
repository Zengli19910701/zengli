<template>
    <div>
        <vxe-table class="station-vue-table"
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
                            <!--                            <el-row>-->
                            <!--                                <el-col :span="12">-->
                            <!--                                    <el-form-item label="检验结果" prop="inspectionResult">-->
                            <!--                                        <el-input v-model="dataForm.inspectionResult" placeholder=""-->
                            <!--                                                  disabled></el-input>-->
                            <!--                                    </el-form-item>-->
                            <!--                                </el-col>-->
                            <!--                                <el-col :span="12">-->
                            <!--                                    <el-form-item label="定额工时" prop="ratedHour">-->
                            <!--                                        <el-input v-model="dataForm.ratedHour" placeholder=""-->
                            <!--                                                  disabled></el-input>-->
                            <!--                                    </el-form-item>-->
                            <!--                                </el-col>-->
                            <!--                            </el-row>-->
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
                <el-tab-pane label="任务自检" name="inspect">
                    <station-sub-page-card-box footer>
                        <el-form slot="header"
                                 :model="dataFormInspection"
                                 :rules="dataRule"
                                 ref="dataFormInspection"
                                 label-width="100px">
                            <el-row>
                                <el-col :span="12">
                                    <el-form-item label="检验员" prop="inspectorName">
                                        <el-input show-word-limit v-model.trim="dataFormInspection.inspectorName"
                                                  placeholder=""
                                                  disabled></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="检验时间" prop="inspectionTime">
                                        <el-input show-word-limit v-model.trim="dataFormInspection.inspectionTime"
                                                  placeholder=""
                                                  disabled></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                        </el-form>
                        <el-table slot="body"
                                  :default-expand-all="true"
                                  :data="dataListInspection"
                                  row-key="id"
                                  style="width: 100%;">
                            <el-table-column
                                    prop="id"
                                    v-if="false">
                            </el-table-column>
                            <el-table-column
                                    header-align="center"
                                    align="center"
                                    prop="description"
                                    label="描述">
                            </el-table-column>
                            <el-table-column
                                    header-align="center"
                                    align="center"
                                    prop="standardContent"
                                    :show-overflow-tooltip="true"
                                    label="检测标准及要求">
                            </el-table-column>
                            <el-table-column
                                    header-align="center"
                                    align="center"
                                    prop="tools"
                                    label="检测工具">
                            </el-table-column>
                            <el-table-column prop="result" label="自检结论" width="400" show-overflow-tooltip
                                             align="center">
                                <template slot-scope="scope">
                                    <el-radio-group v-if="scope.row.category==='1'" v-model="scope.row.result"
                                                    @change="inspect(scope.row)">
                                        <el-radio :label="1" style="color: blue; margin-right: 50px;">✔
                                        </el-radio>
                                        <el-radio :label="0" style="color: red; margin-left: 50px;">✘</el-radio>
                                    </el-radio-group>
                                    <el-input v-else placeholder="请输入" size="small" v-model="scope.row.result"
                                              @change="inspect(scope.row)"></el-input>
                                </template>
                            </el-table-column>
                        </el-table>
                        <el-row slot="footer">
                            <el-col :span="8">
                                <el-pagination
                                        :background="true"
                                        @size-change="sizeChangeHandleInspection"
                                        @current-change="currentChangeHandleInspection"
                                        :current-page="pageIndexInspection"
                                        :page-sizes="[5, 10, 15, 20]"
                                        :page-size="pageSizeInspection"
                                        :total="totalPageInspection"
                                        layout="total, sizes, prev, pager, next, jumper">
                                </el-pagination>
                            </el-col>
<!--                            <el-col :span="16" class="text-align-right">-->
<!--                                <el-button-group>-->
<!--                                    <el-button class="pass-btn" @click="pass()">通过</el-button>-->
<!--                                </el-button-group>-->
<!--                            </el-col>-->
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
                <el-tab-pane label="完工汇报" name="finish">
                    <station-sub-page-card-box footer>
                        <div slot="header">完工汇报</div>
                        <el-form slot="body" :model="dataForm" :rules="dataRule" ref="dataForm">
                            <el-row>
                                <el-col :span="12">
                                    <el-form-item label="订单编号" prop="orderNo">
                                        <el-input v-model="dataForm.orderNo" placeholder="" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="产品名称" prop="productName">
                                        <el-input v-model="dataForm.productName" placeholder="" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                            <el-row>
                                <!--                                <el-col :span="12">-->
                                <!--                                    <el-form-item label="在制件名称" prop="selfMadeName">-->
                                <!--                                        <el-input v-model="dataForm.selfMadeName" placeholder="" disabled></el-input>-->
                                <!--                                    </el-form-item>-->
                                <!--                                </el-col>-->
                                <el-col :span="12">
                                    <el-form-item label="工序" prop="processName">
                                        <el-input v-model="dataForm.processName" placeholder="" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                            <el-row>
                                <el-col :span="12">
                                    <el-form-item label="计划开始时间" prop="planStartTime">
                                        <el-input v-model="dataForm.planStartTime" placeholder="" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="计划结束时间" prop="planEndTime">
                                        <el-input v-model="dataForm.planEndTime" placeholder="" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                            <el-row>
                                <el-col :span="12">
                                    <el-form-item label="任务数量" prop="taskQty">
                                        <el-input v-model="dataForm.taskQty" placeholder="" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                                <!--                                <el-col :span="12">-->
                                <!--                                    <el-form-item label="定额工时" prop="ratedHour">-->
                                <!--                                        <el-input v-model="dataForm.ratedHour" placeholder="" disabled></el-input>-->
                                <!--                                    </el-form-item>-->
                                <!--                                </el-col>-->
                            </el-row>
                            <el-row>
                                <el-col :span="12">
                                    <el-form-item label="汇报人员" prop="reporterName">
                                        <el-input v-model="dataForm.reporterName" placeholder="" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="汇报时间" prop="actualEndTime">
                                        <el-input v-model="dataForm.actualEndTime" placeholder="" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                            <el-row>
                                <el-col :span="12">
                                    <el-form-item label="实际开始时间" prop="actualStartTime">
                                        <el-input v-model="dataForm.actualStartTime" placeholder="" disabled></el-input>
                                    </el-form-item>
                                </el-col>
                                <el-col :span="12">
                                    <el-form-item label="执行人">
                                        <el-select
                                                v-model="dataForm.operatorIds"
                                                class="filter-item"
                                                placeholder="请选择"
                                                multiple
                                        >
                                            <el-option
                                                    v-for="item in operatorsData"
                                                    :key="item.id"
                                                    :label="item.staffName"
                                                    :value="item.id"
                                            />
                                        </el-select>
                                    </el-form-item>
                                </el-col>
                            </el-row>
                            <!--                            <el-row>-->
                            <!--                                <el-col :span="12">-->
                            <!--                                    <el-form-item label="异常原因" prop="abnormalReason">-->
                            <!--                                        <el-input type="textarea"-->
                            <!--                                                  maxlength="2000"-->
                            <!--                                                  show-word-limit-->
                            <!--                                                  v-model="dataForm.abnormalReason"-->
                            <!--                                                  style="width: 400px"-->
                            <!--                                                  :rows="4">-->
                            <!--                                        </el-input>-->
                            <!--                                    </el-form-item>-->
                            <!--                                </el-col>-->
                            <!--                            </el-row>-->
                        </el-form>
                        <el-button slot="footer" circle class="finish-btn" @click="finishHandle('dataForm')">完工
                        </el-button>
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
        name: 'OperatorHandle',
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
                dataListInspection: [],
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
                pageIndexInspection: 1,
                pageSizeInspection: 10,
                totalPageInspection: 0,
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

                    reporterId: '',
                    reporterName: '',

                    startPerson: '',
                    actualStartTime: '',
                    actualEndTime: '',

                    operatorIds: [],
                    abnormalReason: '',
                },
                dataFormInspection: {
                    id: '',
                    selfMadeName: '',
                    processName: '',
                    inspectorName: '',
                    inspectionTime: '',
                    rectificationItem: ''
                },
                dataRule: {},
                materialList: [],
                operatorsData: [],

                productId: '',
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
                this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'))
                this.getDataList()
                this.dataForm.reporterId = this.userInfo.user.userName
                this.dataForm.reporterName = this.userInfo.user.userName
                this.dataForm.actualEndTime = formatDate(new Date(), 'yyyy-MM-dd hh:mm')
                this.dataForm.startPerson = this.userInfo.user.userName
                this.dataForm.actualStartTime = formatDate(new Date(), 'yyyy-MM-dd hh:mm')
                this.getOperatorList()

                this.dataFormInspection.inspectorName = this.userInfo.user.userName
                this.dataFormInspection.inspectionTime = formatDate(new Date(), 'yyyy-MM-dd hh:mm')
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

            sizeChangeHandleInspection(val) {
                this.pageSizeInspection = val
                this.pageIndexInspection = 1;
                this.getInspectionItems()
            },
            currentChangeHandleInspection(val) {
                this.pageIndexInspection = val
                this.getInspectionItems()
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
                    url: this.appHttp.adornAppUrl('/operatorHandle'),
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
                console.log("row", a.row)
                this.dataListSelections = rowKeys

                this.formIdProduct = this.dataListSelections[0].tecVersionId
                this.formIdProcess = this.dataListSelections[0].processId

                this.dataFormInspection.processName = this.dataListSelections[0].processName

                this.queryInfo()
                this.queryInspectionRecord()
                this.getOperatorList()
                this.getInspectionItems()
                this.visible = true
                this.activeName = 'info'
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
                    url: this.appHttp.adornAppUrl(`/operatorHandle`),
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
                        'current': this.pageIndex,
                        'size': this.pageSize,
                        'taskId': this.dataListSelections[0].id
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.page !== undefined) {
                            this.inspectionRecordDataList = data.page.records
                            this.totalPage = data.page.total
                        } else {
                            this.inspectionRecordDataList = []
                            this.totalPage = 0
                        }
                        // this.dataListLoading = false
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                })
            },

            finishHandle(formName) {
                let taskObj = {
                    'id': this.dataForm.id,
                    'orderId': this.dataForm.orderId,
                    'orderNo': this.dataForm.orderNo,
                    'endUser': this.dataForm.endUser,
                    'actualEndTime': this.dataForm.actualEndTime,
                    'abnormalReason': this.dataForm.abnormalReason,
                }
                this.$refs[formName].validate((valid) => {
                    if (valid) {
                        this.$http({
                            url: this.appHttp.adornAppUrl(`/operatorHandle/finish`),
                            method: 'put',
                            data: this.appHttp.adornParams({
                                'task': JSON.stringify(taskObj),
                                'operatorIds': JSON.stringify(this.dataForm.operatorIds) || undefined
                            })
                        }).then(({data}) => {
                            if (data && data.code === 40000) {
                                this.messageBox && this.messageBox.close();
                                this.messageBox = this.$message({
                                    message: data.msg,
                                    type: 'success',
                                    duration: 1500
                                });
                                this.getDataList()
                                this.dataListSelections = []
                                this.inspectionRecordDataList = []
                                this.materialList = []
                                this.operatorsData = []
                                this.dataForm.abnormalReason = ''
                            } else {
                                this.messageBox && this.messageBox.close();
                                this.messageBox = this.$message.error(data.msg)
                            }
                        })
                    }
                });
            },

            getOperatorList() {
                this.dataListLoading = true
                this.$http({
                    url: this.appHttp.adornAppUrl('/operatorHandle/getOperatorList'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'userId': this.userInfo.user.id
                    })
                }).then(({data}) => {
                    if (data.instance !== undefined) {
                        this.operatorsData = data.instance
                    } else {
                        this.operatorsData = []
                    }
                    this.dataListLoading = false
                })
            },

            getInspectionItems() {
                this.dataListInspection = []
                this.dataListLoading = true
                this.$http({
                    url: this.appHttp.adornAppUrl('/operatorHandle/getInspectionItems'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.pageIndexInspection,
                        'size': this.pageSizeInspection,
                        'taskId': this.dataForm.id
                    })
                }).then(({data}) => {
                    if (data.page !== undefined) {
                        this.dataListInspection = data.page.records
                        this.totalPageInspection = data.page.total
                        console.log("Inspection", this.dataListInspection)
                    } else {
                        this.dataListInspection = []
                        this.totalPageInspection = 0
                    }
                    this.dataListLoading = false
                })
            },

            pass() {
                this.inspect('通过')
            },

            inspect(result) {
                // this.dataListInspection.find(x => x.id === result.id).result = result.result
                console.log("result",result)
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.$http({
                            url: this.appHttp.adornAppUrl(`/operatorHandle/inspect`),
                            method: 'post',
                            data: this.appHttp.adornData({
                                "id":result.id,
                                "sheetId":result.sheetId,
                                "tools":result.tools,
                                "standardContent":result.standardContent,
                                "description":result.description,
                                "result":result.result,
                                "unit":result.unit,
                                "category":result.category
                            })
                        }).then(({data}) => {
                            if (data && data.code === 40000) {
                                this.messageBox && this.messageBox.close();
                                this.messageBox = this.$message({
                                    message: data.msg,
                                    type: 'success',
                                    duration: 1500
                                });
                                this.getDataList()
                            } else {
                                this.messageBox && this.messageBox.close();
                                this.messageBox = this.$message.error(data.msg)
                            }
                        })
                    }
                });
            },

            closed() {
                this.$refs.xtable.clearCheckboxRow();
                this.dataListSelections = []
            }
        }
    }
</script>

<style lang="scss">
</style>
