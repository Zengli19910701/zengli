<template>
<el-dialog
        :title="'新增'"
        @close="closeHandle"
        :close-on-click-modal="false"
        :visible.sync="visible"
        width="900px"
        append-to-body>
    <div  style=" margin-top: 0px;height: 500px;">
        <split-pane :default-percent='75' :min-percent="25" split="vertical">
            <template slot="paneL">
                <div>
                    <el-row class="header">
                        <el-col :span="10" >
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
                        <el-col :span="14" >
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
                                            prop="code"
                                            align="center"
                                            label="存货编码"
                                            :show-overflow-tooltip="true">
                                    </el-table-column>
                                    <el-table-column
                                            prop="inventoryName"
                                            align="center"
                                            label="存货名称"
                                            :show-overflow-tooltip="true">
                                    </el-table-column>
                                    <el-table-column
                                            prop="categoryName"
                                            align="center"
                                            label="存货类别"
                                            :show-overflow-tooltip="true">
                                    </el-table-column>
                                    <el-table-column
                                            prop="mainUnit"
                                            align="center"
                                            label="单位"
                                            :show-overflow-tooltip="true">
                                    </el-table-column>
                                    <el-table-column
                                            prop="type"
                                            align="center"
                                            label="规格型号"
                                            :show-overflow-tooltip="true">
                                    </el-table-column>
                                    <el-table-column
                                            prop="isSelfMade"
                                            align="center"
                                            label="是否自制"
                                            :show-overflow-tooltip="true">
                                      <template slot-scope="scope">
                                        <el-tag v-if="scope.row.isSelfMade === '-1'" effect="dark">外包</el-tag>
                                        <el-tag v-else-if="scope.row.isSelfMade === '0'" type="info" effect="dark">材料</el-tag>
                                        <el-tag v-else-if="scope.row.isSelfMade === '1'" type="danger" effect="dark">自制</el-tag>
                                      </template>
                                    </el-table-column>
<!--                                    <el-table-column-->
<!--                                            prop="hideFlag"-->
<!--                                            align="center"-->
<!--                                            label="隐藏标识"-->
<!--                                            :show-overflow-tooltip="true">-->
<!--                                    </el-table-column>-->
                                </el-table>
                            <div style="text-align: center">
                            <el-pagination
                                        @size-change="sizeChangeHandle"
                                        @current-change="currentChangeHandle"
                                        :current-page="pageIndex"
                                        background
                                        :page-size="pageSize"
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
                                    @close="tagCloseHandler(item)">{{item.inventoryName}}  {{item.inventoryNo}}
                            </el-tag>
                        </div>
                        <div style="position: absolute;left: 0px;bottom: 0px;right: 0px;width: 100%;margin-left: 10px">
                            <el-col :span="12">
                            <el-button size="medium" @click="clearResultHandler" style="width: 100%">清空</el-button>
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
    import {getUUID} from "../../../platform/utils";
    import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'

    export default {
        data() {
            return {
                visible: false,
                dataListLoading: false,
                dataList: [],
                current: '1',
                size: '10',
                pageIndex: 1,
                pageSize: 10,
                total: '',
                currentPage: 1,
                selectionResult: [],
                search: '',
                currentRow: [],
                firstDataId: '',
                firstDataName:'',
                inventoryResult: {
                    uuid: '',
                    inventoryId: '',
                    inventoryNo: '',
                    inventoryName: '',
                },
                isInsert: '',
            };
        },
        components:{
            splitPane,
            singleSelectionTree
        },
        created() {
            this.getTreeData()
            this.getDataList()
        },
        methods: {
            openView(isInsert){
                this.isInsert = isInsert
                this.visible = true;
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
                    if (!this.isInsert) {
                        this.selectionResult = [];
                        this.currentRow = val;
                        this.inventoryResult.uuid = getUUID();
                        this.inventoryResult.inventoryId = val.id;
                        this.inventoryResult.inventoryNo = val.inventoryNo;
                        this.inventoryResult.inventoryName = val.inventoryName;
                        this.selectionResult.push(JSON.parse(JSON.stringify(this.inventoryResult)));
                    } else {
                        this.currentRow = val;
                        this.inventoryResult.uuid = getUUID();
                        this.inventoryResult.inventoryId = val.id;
                        this.inventoryResult.inventoryNo = val.inventoryNo;
                        this.inventoryResult.inventoryName = val.inventoryName;
                        this.selectionResult.push(JSON.parse(JSON.stringify(this.inventoryResult)));
                    }
                    this.setCurrent();
                }
            },

            getDataList() {
                this.dataList = []
                this.dataListLoading = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/basInventory'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'firstDataId': this.firstDataId,
                        'search': this.search,
                        'isSelfMade': 88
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

            // getDataList() {
            //     this.dataList = []
            //     this.dataListLoading = true
            //     this.appHttp({
            //         url: this.appHttp.adornAppUrl('/basProcess'),
            //         method: 'get',
            //         params: this.appHttp.adornParams({
            //             'current': this.current,
            //             'size': this.size,
            //             'search':this.search
            //         })
            //     }).then(({data}) => {
            //         if (data && data.code === 40000) {
            //             if (data.page !== undefined) {
            //                 this.dataList = data.page.records
            //                 this.totalPage = data.page.total
            //             } else {
            //                 this.dataList = []
            //                 this.total = 0
            //             }
            //         } else {
            //             this.dataList = []
            //         }
            //         this.dataListLoading = false
            //     })
            // },
            //标签关闭处理
            tagCloseHandler(data) {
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
                    url: this.appHttp.adornAppUrl('/selfmade/queryTree'),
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
                let inventoryIds = ""
                let inventoryNos = ""
                let inventoryNames = ""

                this.selectionResult.forEach(function (value) {
                    inventoryIds += value.inventoryId+","
                    inventoryNos += value.inventoryNo +" "
                    inventoryNames += value.inventoryName +" "
                })
                if (inventoryIds.length <= 0) {
                    this.visible =false
                    return
                }
                this.$emit('setMaterialResult',inventoryIds,inventoryNos,inventoryNames)
                this.visible =false

            },
        }
    };
</script>