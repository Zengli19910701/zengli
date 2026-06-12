<template>
    <article style="padding: 4px 12px 0 12px">
        <div>
            <vxe-toolbar custom print export>
                <template v-slot:buttons>
                    <el-row>
                        <el-col :span="12" class="text-align-left">
                            <el-input
                                    placeholder="输入订单编号/产品编码-名称进行搜索"
                                    size="small"
                                    v-model.trim="search"
                                    clearable
                                    style="margin-right: 10px;width: 80%;">
                                <el-button slot="append"
                                           icon="el-icon-search" @click="getDataList()"></el-button>
                            </el-input>

                            <el-button-group>
                                <el-tooltip class="item" content="重置刷新" placement="top-start"
                                            effect="light">
                                    <el-button class="reset-btn"
                                               type="media"
                                               size="small"
                                               icon="el-icon-refresh"
                                               @click="getDataList()">
                                    </el-button>
                                </el-tooltip>
                            </el-button-group>
                        </el-col>
                    </el-row>
                </template>
                <template v-slot:tools>
                    <vxe-button title="新增" type="submit" :circle="true"
                                @click="addHandler()"
                                style="text-align: right;margin-right: 12px"
                                icon="vxe-icon--plus">
                    </vxe-button>
                </template>
            </vxe-toolbar>
        </div>
        <div>
            <vxe-table border
                       highlight-hover-row
                       highlight-hover-column
                       resizable
                       ref="table1"
                       :loading="dataListLoading"
                       :data="dataList"
                       @checkbox-all="selectAllEvent"
                       @checkbox-change="selectChangeEvent"
                       @sort-change="getSortChange"
                       @filter-change="filterChange"
                       :filter-config="{remote: true}"
                       :sort-config="{trigger: 'cell', orders: ['asc', 'desc', 'null']}"
                       @cell-dblclick="cellClickHandler">
                <vxe-table-column field="checkbox"
                                  type="checkbox"
                                  width="50"
                                  align="center">
                </vxe-table-column>
                <vxe-table-column field="userName"
                                  title="申请人"
                                  width="120px"
                                  align="left"
                                  header-align="left"
                                  sortable
                                  :remote-sort="true"
                                  :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"
                                  :filter-render="{name: 'FilterText'}">
                </vxe-table-column>
                <vxe-table-column field="depName"
                                  title="申请部门"
                                  width="150px"
                                  show-overflow
                                  align="left"
                                  header-align="left"
                                  sortable
                                  :remote-sort="true">
                </vxe-table-column>
                <vxe-table-column field="applyTime"
                                  title="申请时间"
                                  width="170px"
                                  align="left"
                                  header-align="left"
                                  sortable
                                  :remote-sort="true"
                                  :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'date'}}]"
                                  :filter-render="{name: 'FilterTime'}">
                </vxe-table-column>
                <vxe-table-column field="name"
                                  title="样品名称"
                                  min-width="100px"
                                  show-overflow
                                  align="left"
                                  header-align="left">
                </vxe-table-column>
                <vxe-table-column field="remark"
                                  title="备注"
                                  min-width="300px"
                                  show-overflow
                                  align="left"
                                  header-align="left">
                </vxe-table-column>
<!--                <vxe-table-column field="fileNames"-->
<!--                                  title="附件名称"-->
<!--                                  min-width="300px"-->
<!--                                  show-overflow-->
<!--                                  align="left"-->
<!--                                  header-align="left">-->
<!--                </vxe-table-column>-->
                <vxe-table-column field="nodeName"
                                  title="当前流程"
                                  min-width="100px"
                                  show-overflow
                                  align="left"
                                  header-align="left">
                </vxe-table-column>
                <vxe-table-column
                        field="operate"
                        title="操作"
                        align="left"
                        min-width="50px"
                        header-align="left">
                    <template slot-scope="scope">
                        <el-button type="primary" @click="editHandler(scope.row.id)">查看</el-button>
                    </template>
                </vxe-table-column>
            </vxe-table>
        </div>
        <vxe-pager perfect
                   :loading="dataListLoading"
                   :current-page="pageIndex"
                   :page-size="pageSize"
                   :total="totalPage"
                   :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total']"
                   @page-change="handlePageChange">
        </vxe-pager>

    </article>
</template>

<script>
    export default {
        name: "ComponentSample",
        data () {
            return {
                messageBox: null,
                //表格数据
                dataList: [],
                dataListLoading: false,
                //当前页面索引
                pageIndex: 1,
                //当前页显示多少条
                pageSize: 10,
                //总页数
                totalPage: 0,
                dataListSelections: [],
                paramJson: {
                    // 模糊查询字段名(多字段以英文逗号相隔)
                    searchField: 'userName',
                    // 模糊查询值
                    searchValue: '',
                    // 排序字段名
                    orderField: 'createTime',
                    // 排序方式(asc/desc)
                    orderWay: 'desc',
                    // 筛选字段
                    filterInfo: [],
                }
            }
        },
        components: {
        },
        created () {
            this.$nextTick(() => {
                // 手动将表格和工具栏进行关联
                this.$refs.table1.connect(this.$refs.tb1)
            })
            this.getDataList()
        },
        methods: {
            checkColumnMethod ({ column }) {
                if (column.property === 'checkbox') {
                    return false
                }
                return true
            },
            handlePageChange ({ currentPage, pageSize }) {
                this.pageIndex = currentPage
                this.pageSize = pageSize
                this.getDataList()
            },
            getDataList () {
                this.dataList = []
                this.dataListLoading = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('componentSample/list/paramJson'),
                    method: 'post',
                    data: this.appHttp.adornData({
                        'current': this.pageIndex,
                        'size': this.pageSize,
                        'paramJson': this.paramJson
                    })
                }).then(({ data }) => {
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
            },
            getSortChange ({ column, property, order, $event }) {
                this.paramJson.orderField = property
                this.paramJson.orderWay = order
                this.getDataList()
            },
            filterChange ({ column, property, values, datas, filters, $event }) {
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
            selectChangeEvent (a) {
                this.dataListSelections = []
                this.dataListSelections = a.selection
            },
            selectAllEvent (a) {
                this.dataListSelections = []
                this.dataListSelections = a.selection
            },
            addHandler () {
                this.$router.openTaskWindow({ flowCode: 'componentSampleApplication' })
            },
            editHandler (id) {
                this.$router.openTaskWindow({formId:id, flowCode: 'componentSampleApplication' })
            },
            cellClickHandler (data) {
                // this.$router.openTaskWindow({ formId: data.row.id, flowCode: data.row.flowCode });
                this.$router.createDynamicRoute({
                    //路由名称
                    name: data.row.id,
                    //路由地址
                    path: data.row.id,
                    //引用组件地址
                    url: 'platform/common/components/processShell@v2.2.1/index.vue',
                    //标签页 title
                    title: '借书申请' + '-' + data.row.applyTime.substring(0, 10),
                }, {formId: data.row.id, flowCode: data.row.flowCode})
            }
        }
    }
</script>

<style scoped>
</style>






<!--<template>-->
<!--    <div>-->
<!--        <Ace-Fit-Box-Station body-padding="0">-->
<!--            <div slot="header" class="test-toolbar">-->
<!--                <el-col :span="12" class="align&#45;&#45;left">-->
<!--                    <span>元器件样本列表</span>-->
<!--                </el-col>-->
<!--                <el-button size="large" type="danger" @click="add">新增样本</el-button>-->
<!--                <vxe-toolbar-->
<!--                        custom-->
<!--                        ref="xtoolbar">-->
<!--                </vxe-toolbar>-->
<!--            </div>-->
<!--            <vxe-table-->
<!--                    border-->
<!--                    highlight-hover-row-->
<!--                    highlight-hover-column-->
<!--                    resizable-->
<!--                    slot="body"-->
<!--                    ref="xtable"-->
<!--                    :loading="dataListLoading"-->
<!--                    :data="dataList"-->
<!--                    @checkbox-all="selectAllEvent"-->
<!--                    @checkbox-change="selectChangeEvent"-->
<!--                    @cell-click="rowClickEvent"-->
<!--                    @sort-change="getSortChange"-->
<!--                    @filter-change="filterChange"-->
<!--                    :filter-config="{remote: true}"-->
<!--                    :sort-config="{trigger: 'cell', orders: ['asc', 'desc', 'null']}">-->
<!--                <vxe-table-column-->
<!--                        field="checkbox"-->
<!--                        type="checkbox"-->
<!--                        width="50"-->
<!--                        align="center">-->
<!--                </vxe-table-column>-->
<!--                <vxe-table-column-->
<!--                        title="名称"-->
<!--                        field="name"-->
<!--                        align="left"-->
<!--                        width="200px"-->
<!--                        header-align="left"-->
<!--                        sortable-->
<!--                        :remote-sort="true"-->
<!--                        :filters="[{data: {dynamicItem: [{mode: 'eq', value: 0}],type:'num'}}]"-->
<!--                        :filter-render="{name: 'FilterNum'}">-->
<!--                </vxe-table-column>-->
<!--                <vxe-table-column-->
<!--                        field="description"-->
<!--                        title="描述"-->
<!--                        width="200px"-->
<!--                        align="left"-->
<!--                        show-overflow-->
<!--                        header-align="left"-->
<!--                        sortable-->
<!--                        :remote-sort="true"-->
<!--                        :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"-->
<!--                        :filter-render="{name: 'FilterText'}">-->
<!--                </vxe-table-column>-->
<!--                <vxe-table-column-->
<!--                        field="remark"-->
<!--                        title="备注"-->
<!--                        width="200px"-->
<!--                        align="left"-->
<!--                        show-overflow-->
<!--                        header-align="left"-->
<!--                        sortable-->
<!--                        :remote-sort="true"-->
<!--                        :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"-->
<!--                        :filter-render="{name: 'FilterText'}">-->
<!--                </vxe-table-column>-->
<!--                <vxe-table-column-->
<!--                        field="attachment"-->
<!--                        title="附件"-->
<!--                        width="200px"-->
<!--                        align="left"-->
<!--                        show-overflow-->
<!--                        header-align="left"-->
<!--                        sortable-->
<!--                        :remote-sort="true"-->
<!--                        :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"-->
<!--                        :filter-render="{name: 'FilterText'}">-->
<!--                </vxe-table-column>-->
<!--                <vxe-table-column-->
<!--                        field="operator"-->
<!--                        title="操作人"-->
<!--                        width="200px"-->
<!--                        align="left"-->
<!--                        header-align="left"-->
<!--                        sortable-->
<!--                        :remote-sort="true"-->
<!--                        :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"-->
<!--                        :filter-render="{name: 'FilterText'}">-->
<!--                </vxe-table-column>-->
<!--                <vxe-table-column-->
<!--                        field="state"-->
<!--                        title="状态"-->
<!--                        width="200px"-->
<!--                        align="left"-->
<!--                        header-align="left"-->
<!--                        sortable-->
<!--                        :remote-sort="true"-->
<!--                        :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"-->
<!--                        :filter-render="{name: 'FilterText'}">-->
<!--                </vxe-table-column>-->
<!--            </vxe-table>-->
<!--            <vxe-pager-->
<!--                    slot="footer"-->
<!--                    perfect-->
<!--                    :loading="dataListLoading"-->
<!--                    :current-page="pageIndex"-->
<!--                    :page-size="pageSize"-->
<!--                    :total="totalPage"-->
<!--                    :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total']"-->
<!--                    @page-change="handlePageChange">-->
<!--            </vxe-pager>-->
<!--        </Ace-Fit-Box-Station>-->

<!--&lt;!&ndash;        <detail ref="Detail" @refreshDataList="getDataList"></detail>&ndash;&gt;-->
<!--        <add ref="Add" @refreshDataList="getDataList"></add>-->
<!--    </div>-->
<!--</template>-->

<!--<script>-->
<!--    import AceFitBoxStation from "../../../../platform/ace-ui/layout/subPage/AceFitBoxStation";-->
<!--    // import Detail from "../components/Detail";-->
<!--    import Add from "../components/Add";-->

<!--    export default {-->
<!--        name: "ComponentSample",-->
<!--        data() {-->
<!--            return {-->
<!--                messageBox: null,-->
<!--                //表格数据-->
<!--                dataList: [],-->
<!--                dataListLoading: false,-->
<!--                //当前页面索引-->
<!--                pageIndex: 1,-->
<!--                //当前页显示多少条-->
<!--                pageSize: 10,-->
<!--                //总页数-->
<!--                totalPage: 0,-->
<!--                dataListSelections: [],-->
<!--                paramJson: {-->
<!--                    // 模糊查询字段名(多字段以英文逗号相隔)-->
<!--                    searchField: 'name,author',-->
<!--                    // 模糊查询值-->
<!--                    searchValue: 'search',-->
<!--                    // 排序字段名-->
<!--                    orderField: 'orderField',-->
<!--                    // 排序方式(asc/desc)-->
<!--                    orderWay: 'asc',-->
<!--                    // 筛选字段-->
<!--                    filterInfo: [-->
<!--                        {type: 'num', field: 'sortIndex', dynamicItem: [{mode: 'eq', value: 23}]}-->
<!--                        // {type:'date',field:'createTime',dynamicItem:[{mode:'eq',value:'2020-04-10'},...]}-->
<!--                        // {type:'string',field:'name',dynamicItem:[{mode:'eq',value:'红楼梦'},...]}-->
<!--                        // {type:'boolean',field:'isFinish',dynamicItem:[{mode:'eq',value:0},...]}-->
<!--                        // {type:'selectOption',field:'wordSizeDeterm',dynamicItem:[{mode:'eq',value:0},...]}-->
<!--                        // ...-->
<!--                    ],-->
<!--                },-->
<!--                visible: false,-->
<!--                tempSelectionResult: [],-->
<!--            }-->
<!--        },-->
<!--        components: {-->
<!--            AceFitBoxStation,-->
<!--            Add,-->
<!--        },-->
<!--        created() {-->
<!--            this.$nextTick(() => {-->
<!--                this.$refs.xtable.connect(this.$refs.xtoolbar)-->
<!--            })-->
<!--            this.getDataList()-->
<!--        },-->
<!--        mounted() {-->
<!--            // 手动将表格和工具栏进行关联-->

<!--        },-->
<!--        methods: {-->
<!--            checkColumnMethod({column}) {-->
<!--                if (column.property === 'checkbox') {-->
<!--                    return false-->
<!--                }-->
<!--                if (column.property === 'operate') {-->
<!--                    return false-->
<!--                }-->
<!--                return true-->
<!--            },-->
<!--            handlePageChange({currentPage, pageSize}) {-->
<!--                this.pageIndex = currentPage-->
<!--                this.pageSize = pageSize-->
<!--                this.getDataList()-->
<!--            },-->
<!--            getDataList() {-->
<!--                this.dataList = []-->
<!--                this.dataListLoading = true-->
<!--                this.appHttp({-->
<!--                    url: this.appHttp.adornAppUrl('/problem'),-->
<!--                    method: 'post',-->
<!--                    data: this.appHttp.adornData({-->
<!--                        'current': this.pageIndex,-->
<!--                        'size': this.pageSize,-->
<!--                        'reporterId':JSON.parse(sessionStorage.getItem('userInfo')).user.id,-->
<!--                        'paramJson': this.paramJson-->
<!--                    })-->
<!--                }).then(({data}) => {-->
<!--                    if (data && data.code === 40000) {-->
<!--                        if (data.page.records.length > 0) {-->
<!--                            this.dataList = data.page.records;-->
<!--                            this.totalPage = data.page.total;-->
<!--                        } else {-->
<!--                            this.dataList = []-->
<!--                            if (this.pageIndex > 1) {-->
<!--                                this.pageIndex&#45;&#45;-->
<!--                                this.getDataList()-->
<!--                            }-->
<!--                        }-->
<!--                        this.dataListLoading = false-->
<!--                    } else {-->
<!--                        this.messageBox && this.messageBox.close();-->
<!--                        this.messageBox = this.$message.error(data.msg)-->
<!--                    }-->
<!--                })-->
<!--            },-->
<!--            getSortChange({column, property, order, $event}) {-->
<!--                this.paramJson.orderField = property-->
<!--                this.paramJson.orderWay = order-->
<!--                this.getDataList()-->
<!--            },-->
<!--            filterChange({column, property, values, datas, filters, $event}) {-->
<!--                filters.forEach((item, index) => {-->
<!--                    if (item.datas.length > 0) {-->
<!--                        if (this.paramJson.filterInfo.length > 0) {-->
<!--                            let index1 = this.paramJson.filterInfo.findIndex(item1 => item1.type === item.datas[0].type)-->
<!--                            // 判断paramJson是否已存在该筛选字段-->
<!--                            if (index1 > -1) {-->
<!--                                this.paramJson.filterInfo.splice(index1, 1)-->
<!--                            }-->
<!--                        }-->
<!--                        this.paramJson.filterInfo.push({-->
<!--                            type: item.datas[0].type,-->
<!--                            field: item.property,-->
<!--                            dynamicItem: item.datas[0].dynamicItem-->
<!--                        })-->
<!--                    } else {-->
<!--                        // 判断是否已存在该筛选-->
<!--                        let index2 = this.paramJson.filterInfo.findIndex(item2 => item2.field === item.property)-->
<!--                        if (index2 > -1) {-->
<!--                            this.paramJson.filterInfo.splice(index2, 1)-->
<!--                        }-->
<!--                    }-->
<!--                })-->
<!--                this.getDataList()-->
<!--            },-->
<!--            rowClickEvent(a) {-->
<!--                let rowKeys=this.dataListSelections-->
<!--                if(rowKeys.length>0&&rowKeys.includes(a.row)){-->
<!--                    rowKeys.splice(rowKeys.indexOf(a.row),1)-->
<!--                    this.$refs.xtable.setCheckboxRow(a.row,false)-->
<!--                }else{-->
<!--                    rowKeys=[]-->
<!--                    rowKeys.push(a.row)-->
<!--                    this.$refs.xtable.clearCheckboxRow();-->
<!--                    this.$refs.xtable.setCheckboxRow(a.row,true)-->
<!--                }-->
<!--                this.dataListSelections=rowKeys-->
<!--            },-->
<!--            selectChangeEvent(a) {-->
<!--                this.dataListSelections = []-->
<!--                this.dataListSelections = a.selection-->
<!--            },-->
<!--            selectAllEvent(a) {-->
<!--                this.dataListSelections = []-->
<!--                this.dataListSelections = a.selection-->
<!--            },-->
<!--            afterVisibleChange(val) {-->
<!--                console.log('visible', val);-->
<!--            },-->
<!--            selectHandler(selection, row) {-->
<!--                this.$refs.xtable.clearSelection();-->
<!--                this.tempSelectionResult = []-->
<!--                if (selection.length === 0) {-->
<!--                    return;-->
<!--                }-->
<!--                this.$refs.xtable.toggleRowSelection(row, true)-->

<!--                this.tempSelectionResult = row-->
<!--            },-->
<!--            add(){-->
<!--                this.$nextTick(() => {-->
<!--                    this.$refs.Add.showDialog()-->
<!--                })-->
<!--            }-->
<!--        }-->
<!--    }-->
<!--</script>-->

<!--<style lang="scss">-->
<!--    .test-toolbar {-->
<!--        .vxe-toolbar {-->

<!--        }-->
<!--    }-->

<!--    .config-drawer {-->
<!--        width: 270px !important;-->
<!--        background-color: #3c4554;-->

<!--        .container-header {-->
<!--            font-size: 16px;-->
<!--            line-height: 30px;-->
<!--        }-->

<!--        .el-drawer__header {-->
<!--            font-size: 16px;-->
<!--            padding: 15px 15px 0 15px !important;-->
<!--            margin-bottom: 15px !important;-->
<!--        }-->

<!--        .config-drawer-card.el-card {-->
<!--            cursor: pointer;-->
<!--            margin-bottom: 10px;-->

<!--            .el-card__body {-->
<!--                padding: 0;-->
<!--                text-align: center;-->

<!--                .text {-->
<!--                    font-size: 12px-->
<!--                }-->
<!--            }-->
<!--        }-->

<!--        .config-drawer-container {-->
<!--            padding: 50px;-->

<!--            .button-style {-->
<!--                width: 150px;-->
<!--                height: 50px;-->
<!--                background-color: #1b4872;-->
<!--                foot-size: 100px;-->
<!--                color: #ffffff;-->
<!--            }-->
<!--        }-->
<!--    }-->
<!--</style>-->