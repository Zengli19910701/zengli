<template>
    <div>
        <Ace-Fit-Box-Station body-padding="0">
            <div slot="header" class="test-toolbar">
                <el-col :span="12" class="align--left">
                    <span>问题反馈列表</span>
                </el-col>
                <el-button size="large" type="danger" @click="addHandler()">提交问题</el-button>
                <vxe-toolbar
                        custom
                        ref="xtoolbar">
                </vxe-toolbar>
            </div>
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
                    :filter-config="{remote: true}"
                    :sort-config="{trigger: 'cell', orders: ['asc', 'desc', 'null']}">
                <vxe-table-column
                        field="checkbox"
                        type="checkbox"
                        width="50"
                        align="center">
                </vxe-table-column>
                <vxe-table-column
                        title="汇报人"
                        field="reporterName"
                        align="left"
                        width="200px"
                        header-align="left"
                        sortable
                        :remote-sort="true"
                        :filters="[{data: {dynamicItem: [{mode: 'eq', value: 0}],type:'num'}}]"
                        :filter-render="{name: 'FilterNum'}">
                </vxe-table-column>
                <vxe-table-column
                        title="汇报时间"
                        field="reportTime"
                        align="left"
                        width="200px"
                        header-align="left"
                        sortable
                        :remote-sort="true"
                        :filters="[{data: {dynamicItem: [{mode: 'eq', value: 0}],type:'num'}}]"
                        :filter-render="{name: 'FilterNum'}">
                </vxe-table-column>
                <vxe-table-column
                        field="problemCategory"
                        title="问题分类"
                        width="200px"
                        align="center"
                        show-overflow
                        header-align="left"
                        sortable
                        :remote-sort="true"
                        :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"
                        :filter-render="{name: 'FilterText'}">
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.problemCategory === 0"
                                size="small"
                                type="warning">机器问题
                        </el-tag>
                        <el-tag v-else-if="scope.row.problemCategory === 1"
                                size="small"
                                type="warning">材料问题
                        </el-tag>
                        <el-tag v-else-if="scope.row.problemCategory === 2"
                                size="small"
                                type="warning">工具问题
                        </el-tag>
                        <el-tag v-else-if="scope.row.problemCategory === 3"
                                size="small"
                                type="warning">其它问题
                        </el-tag>
                    </template>
                </vxe-table-column>
                <vxe-table-column
                        field="problemPriority"
                        title="问题程度"
                        width="200px"
                        align="center"
                        show-overflow
                        header-align="left"
                        sortable
                        :remote-sort="true"
                        :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"
                        :filter-render="{name: 'FilterText'}">
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.problemPriority === 0"
                                size="small"
                                type="warning">紧急
                        </el-tag>
                        <el-tag v-else-if="scope.row.problemPriority === 1"
                                size="small"
                                type="warning">严重
                        </el-tag>
                        <el-tag v-else-if="scope.row.problemPriority === 2"
                                size="small"
                                type="warning">一般
                        </el-tag>
                    </template>
                </vxe-table-column>
                <vxe-table-column
                        field="problemDescription"
                        title="问题描述"
                        width="200px"
                        align="left"
                        header-align="left"
                        sortable
                        show-overflow
                        :remote-sort="true"
                        :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"
                        :filter-render="{name: 'FilterText'}">
                </vxe-table-column>
                <vxe-table-column field="nodeName"
                                  title="当前流程"
                                  min-width="100px"
                                  show-overflow
                                  align="left"
                                  header-align="left">
                </vxe-table-column>
                <!--                <vxe-table-column-->
                <!--                        field="closeFlag"-->
                <!--                        title="是否结案"-->
                <!--                        width="200px"-->
                <!--                        align="left"-->
                <!--                        header-align="left"-->
                <!--                        sortable-->
                <!--                        :remote-sort="true"-->
                <!--                        :filters="[{data: {dynamicItem: [{mode: 'eq', value: ''}],type:'string'}}]"-->
                <!--                        :filter-render="{name: 'FilterText'}">-->
                <!--                    <template slot-scope="scope">-->
                <!--                        <p v-if="scope.row.closeFlag === 0" style="color: red">否</p>-->
                <!--                        <p v-else-if="scope.row.closeFlag === 1" style="color: blue">是</p>-->
                <!--                    </template>-->
                <!--                </vxe-table-column>-->
                <vxe-table-column
                        field="operate"
                        title="操作"
                        align="center"
                        min-width="50px"
                        header-align="left">
                    <template slot-scope="scope">
                        <el-button
                                size="mini"
                                type="primary"
                                title="详细" icon="el-icon-edit"
                                @click="detailHandle(scope.row.id)" plain>查看
                        </el-button>
                    </template>
                </vxe-table-column>
            </vxe-table>
            <vxe-pager
                    slot="footer"
                    perfect
                    :loading="dataListLoading"
                    :current-page="pageIndex"
                    :page-size="pageSize"
                    :total="totalPage"
                    :layouts="['PrevPage', 'JumpNumber', 'NextPage', 'FullJump', 'Sizes', 'Total']"
                    @page-change="handlePageChange">
            </vxe-pager>
        </Ace-Fit-Box-Station>
    </div>
</template>

<script>

    import AceFitBoxStation from "../../common/components/AceFitBoxStation";

    export default {
        name: "WipProblem",
        data() {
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
                    searchField: 'problemPriority',
                    // 模糊查询值
                    searchValue: '',
                    // 排序字段名
                    orderField: 'reportTime',
                    // 排序方式(asc/desc)
                    orderWay: 'asc',
                    // 筛选字段
                    filterInfo: [
                        // {type: 'num', field: 'sortIndex', dynamicItem: [{mode: 'eq', value: 23}]}
                        // {type:'date',field:'createTime',dynamicItem:[{mode:'eq',value:'2020-04-10'},...]}
                        {type:'string',field:'reporterId',dynamicItem:[{mode:'eq',value:JSON.parse(sessionStorage.getItem('userInfo')).user.id}]}
                        // {type:'boolean',field:'isFinish',dynamicItem:[{mode:'eq',value:0},...]}
                        // {type:'selectOption',field:'wordSizeDeterm',dynamicItem:[{mode:'eq',value:0},...]}
                        // ...
                    ],
                },
                visible: false,
                tempSelectionResult: [],
                problemCategoryList: [
                    {
                        label: '机器问题',
                        value: 0
                    },
                    {
                        label: '材料问题',
                        value: 1
                    },
                    {
                        label: '工具问题',
                        value: 2
                    },
                    {
                        label: '其它问题',
                        value: 3
                    }
                ],
                problemPriorityList: [
                    {
                        label: '紧急',
                        value: 0
                    },
                    {
                        label: '严重',
                        value: 1
                    },
                    {
                        label: '一般',
                        value: 2
                    }
                ],
            }
        },
        components: {
            AceFitBoxStation,
        },
        created() {
            this.$nextTick(() => {
                this.$refs.xtable.connect(this.$refs.xtoolbar)
            })
            this.getDataList()
        },
        mounted() {
            // 手动将表格和工具栏进行关联

        },
        methods: {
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
            getDataList() {
                this.dataList = []
                this.dataListLoading = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('problem/list/paramJson'),
                    method: 'post',
                    data: this.appHttp.adornData({
                        'current': this.pageIndex,
                        'size': this.pageSize,
                        'paramJson': this.paramJson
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
                let rowKeys=this.dataListSelections
                if(rowKeys.length>0&&rowKeys.includes(a.row)){
                    rowKeys.splice(rowKeys.indexOf(a.row),1)
                    this.$refs.xtable.setCheckboxRow(a.row,false)
                }else{
                    rowKeys=[]
                    rowKeys.push(a.row)
                    this.$refs.xtable.clearCheckboxRow();
                    this.$refs.xtable.setCheckboxRow(a.row,true)
                }
                this.dataListSelections=rowKeys
            },
            selectChangeEvent(a) {
                this.dataListSelections = []
                this.dataListSelections = a.selection
            },
            selectAllEvent(a) {
                this.dataListSelections = []
                this.dataListSelections = a.selection
            },
            afterVisibleChange(val) {
                console.log('visible', val);
            },
            selectHandler(selection, row) {
                this.$refs.xtable.clearSelection();
                this.tempSelectionResult = []
                if (selection.length === 0) {
                    return;
                }
                this.$refs.xtable.toggleRowSelection(row, true)

                this.tempSelectionResult = row
            },
            detailHandle(id){
                this.$router.openTaskWindow({ formId:id,flowCode: 'wipProblemApplication' })
            },
            addHandler () {
                this.$router.openTaskWindow({ flowCode: 'wipProblemApplication' })
            },
            // submitProblem(){
            //     this.$nextTick(() => {
            //         this.$refs.Problem.showDialog()
            //     })
            // }
        }
    }
</script>

<style lang="scss">
    .test-toolbar {
        .vxe-toolbar {

        }
    }

    .config-drawer {
        width: 270px !important;
        background-color: #3c4554;

        .container-header {
            font-size: 16px;
            line-height: 30px;
        }

        .el-drawer__header {
            font-size: 16px;
            padding: 15px 15px 0 15px !important;
            margin-bottom: 15px !important;
        }

        .config-drawer-card.el-card {
            cursor: pointer;
            margin-bottom: 10px;

            .el-card__body {
                padding: 0;
                text-align: center;

                .text {
                    font-size: 12px
                }
            }
        }

        .config-drawer-container {
            padding: 50px;

            .button-style {
                width: 150px;
                height: 50px;
                background-color: #1b4872;
                foot-size: 100px;
                color: #ffffff;
            }
        }
    }
</style>
