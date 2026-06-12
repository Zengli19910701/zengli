<template>
    <div class="split-pane">
        <split-pane :default-percent='50' :max-percent="40" split="horizontal">
            <template slot="paneL">
                <div style="height: 100%;background-color: #FFF">
                    <div class="newJob-main-box">
                        <div class="header" style="margin-bottom: 10px">
                            <i class="el-icon-star-on"></i><span>入库单据</span>
<!--                            <el-button type="primary" icon="el-icon-plus" size="mini" style="margin-left: 10px">新增</el-button>-->
<!--                            <el-button type="success" icon="el-icon-edit" size="mini">编辑</el-button>-->
<!--                            <el-button type="danger" icon="el-icon-delete" size="mini">删除</el-button>-->
                        </div>
                        <div style="margin-left: 10px">
                            <el-col :span="5">
                                <el-button type="primary" icon="el-icon-plus" size="mini" @click="addOrUpdateHandle('1','')">新增</el-button>
                                <el-button type="success" icon="el-icon-edit" size="mini" @click="addOrUpdateHandle('0',inStorageId)">编辑</el-button>
                                <el-button type="danger" icon="el-icon-delete" size="mini">删除</el-button>
                            </el-col>
                            <el-col :span="1">
                                <span style="font-size: 12px">单据号:</span>
                            </el-col>
                            <el-col :span="3">
                                <el-input size="mini" style="width: 80%" placeholder="单据号"/>
                            </el-col>
                            <el-col :span="1">
                               <span style="font-size: 12px">制单人:</span>
                            </el-col>
                            <el-col :span="3">
                                <el-input size="mini" style="width: 80%" placeholder="制单人"/>
                            </el-col>
                            <el-col :span="1">
                                <span style="font-size: 12px">经手人 :</span>
                            </el-col>
                            <el-col :span="3">
                                <el-input size="mini" style="width: 80%" placeholder="经手人"/>
                            </el-col>
                            <el-col :span="3">
                                <el-button size="mini" type="primary">查询</el-button>
                                <el-button size="mini" type="danger">清空</el-button>
                            </el-col>

                        </div>

                        <div class="body" style="margin-top: 40px">
                            <el-scrollbar class="default-scrollbar"
                                          wrap-class="default-scrollbar__wrap"
                                          view-class="scrollbar__view">

                                <vxe-table
                                        :data="dataList"
                                        border
                                        height="200px"
                                        size="mini"
                                        highlight-current-row
                                        style="width: 100%;margin-top: 10px"
                                        @current-change="clickHandler">
                                    <vxe-table-column
                                            type="checkbox"
                                            field="checkbox"
                                            width="50"
                                            fixed="left"
                                    />
                                    <vxe-table-column title="单据号" field="code"/>
                                    <vxe-table-column title="制单人" field="createUserName"/>
                                    <vxe-table-column title="经手人" field="handler"/>
                                    <vxe-table-column title="仓库" field="roomName"/>
                                    <vxe-table-column title="制单日期" field="createTime"/>



                                </vxe-table>
                                <vxe-pager
                                        perfect
                                        size="small"
                                        :current-page="current"
                                        :page-size="size"
                                        :total="total"
                                        :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
                                        @page-change="currentChangeHandle"
                                />
                            </el-scrollbar>
                        </div>
                    </div>
                </div>
            </template>
            <template slot="paneR">
                <div style="height: 100%;background-color: #FFF">
                    <div class="newJob-main-box">
                        <div class="header" style="margin-bottom: 10px">
                            <i class="el-icon-time"/><span>入库明细</span>
                        </div>
                        <div style="margin-left: 10px">
                            <el-button type="primary" icon="el-icon-plus" size="mini" >新增</el-button>
                            <el-button type="success" icon="el-icon-edit" size="mini">编辑</el-button>
                            <el-button type="danger" icon="el-icon-delete" size="mini">删除</el-button>
                        </div>
                        <div class="body" style="margin-top: 40px">
                            <el-scrollbar class="default-scrollbar"
                                          wrap-class="default-scrollbar__wrap"
                                          view-class="scrollbar__view">
                                <vxe-table
                                        :data="detailList"
                                        size="mini"
                                        border
                                        :highlight-current-row="true"
                                        style="width: 100%;margin-top: 10px"
                                        :default-expand-all="true"
                                        >
                                    <vxe-table-column
                                            prop="id"
                                            key="id"
                                            v-if="false">
                                    </vxe-table-column>
                                    <vxe-table-column title="物品名称" field="inventoryName"/>
                                    <vxe-table-column title="物品编号" field="code"/>
                                    <vxe-table-column title="物品规格" field="type"/>
                                    <vxe-table-column title="批次编号" field="batchNo"/>
                                    <vxe-table-column title="单件编码" field="singleCode"/>
                                    <vxe-table-column title="数量" field="num"/>
                                    <vxe-table-column title="单位" field="unit"/>
                                    <vxe-table-column title="备注" field="remarks"/>
                                </vxe-table>
                                <vxe-pager
                                        style="position: absolute;bottom: 0px;right: 0px;width: 100%"
                                        perfect
                                        size="small"
                                        :current-page="current1"
                                        :page-size="size1"
                                        :total="total1"
                                        :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
                                        @page-change="currentChangeHandle1"
                                />
                            </el-scrollbar>
                        </div>
                    </div>
                </div>
            </template>
        </split-pane>
        <add-or-update ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>
    </div>
</template>

<script>
    import splitPane from 'vue-splitpane';
    import addOrUpdate from '../components/AddInStorage';
    export default {
        name: 'inStorage_a',
        data() {
            return {

                inStorageId: '',

                dataList:[],
                current: 1,
                size: 10,
                total: 0,
                search: '',
                detailList: [],
                current1: 1,
                size1: 10,
                total1: 0,

            }
        },
        components: {
            splitPane,
            addOrUpdate,
        },

        watch: {},
        mounted() {
        },
        created() {
            this.getDataList();
        },
        methods: {
            // 每页数
            sizeChangeHandle(val) {
                this.size = val
                this.current = 1
                this.getDataList()
            },
            //分页改变
            currentChangeHandle({ type, currentPage, pageSize }) {
                if (type === "current") {
                    this.current = currentPage;
                    this.getDataList();
                } else {
                    this.sizeChangeHandle(pageSize);
                }
            },

            clickHandler(row, column, event) {
                this.inStorageId = row.row.id
                this.getDetailList();
            },

            getDataList() {
                this.dataList = []
                this.dataListLoading = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/inStorage_a'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'search':this.search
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

            // 新增 / 修改
            addOrUpdateHandle(eventFlag,id) {
                if (eventFlag === 0&&id.length===0) {
                    this.$message.warning("请先选择一条入库单才可以进行编辑")
                }
                this.$nextTick(() => {
                    this.$refs.addOrUpdate.init(eventFlag,id)
                });
            },

            // 每页数
            sizeChangeHandle1(val) {
                this.size1 = val
                this.current1 = 1
                this.getDataList()
            },
            //分页改变
            currentChangeHandle1({ type, currentPage, pageSize }) {
                if (type === "current") {
                    this.current1 = currentPage;
                    this.getDetailList();
                } else {
                    this.sizeChangeHandle1(pageSize);
                }
            },

            getDetailList() {
                this.detailList = []
                this.dataListLoading = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/inStorage_a/queryInStorageDetailByInStorageId'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current1,
                        'size': this.size1,
                        'inStorageId': this.inStorageId
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.page !== undefined) {
                            this.detailList = data.page.records
                            this.total1 = data.page.total
                        } else {
                            this.detailList = []
                            this.total1 = 0
                        }
                    } else {
                        this.detailList = []
                    }
                    this.dataListLoading = false
                })
            },
        }
    }
</script>
<style lang="scss">
    @import "@/platform/assets/scss/mixi.scss";

    .newJob-main-box {
        position: relative;
        width: 100%;
        height: 100%;

        .header {
            position: relative;
            line-height: 40px;
            padding: 0 10px;
            height: 40px;
            background-color: #F2F6FC;
            color: #303133;
            font-weight: bold;
            border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }

        .body {
            position: absolute;
            width: 100%;
            top: 40px;
            bottom: 0;
        }
    }

    .right-card-content {
        .el-card {
            box-shadow: 0 2px 4px rgba(0, 0, 0, .16), 0 0 6px rgba(0, 0, 0, .08);
        }
    }

    .right-card-content.process-chart {
        .el-dropdown__icon {
            margin: -1px 3px;

        }
    }

    .custom-dark {
        .newJob-main-box {
            .header {
                background-color: $dark--bg--color;
                color: #eee;
            }

            .body {
                background-color: $dark--bg--color;
            }
        }
    }
</style>
