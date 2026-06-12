<template>
    <el-dialog
            :title="'新增'"
            @close="closeHandle"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="1200px"
            append-to-body>
        <div style=" margin-top: 0px;height: 500px;">
            <split-pane :default-percent='75' :min-percent="25" split="vertical">
                <template slot="paneL">
                    <div>
                        <el-row class="header">
                            <el-col :span="10">
                                <div style="margin-top: 5px;margin-bottom: 10px">
                                    <el-select v-model="roomName" placeholder="选择仓库" size="small" @change="selectChange" style="width: 95%;margin-right: 12px">
                                        <el-option label="所有库房" value=""/>
                                        <el-option
                                                v-for="item in roomData"
                                                :key="item.id"
                                                :label="item.roomName"
                                                :value="item.id">
                                        </el-option>
                                    </el-select>
                                </div>
                            </el-col>
                            <el-col :span="14">
                                <div style="margin-top: 5px;margin-bottom: 10px">
                                    <el-input
                                            placeholder="输入存货名称/编码或批次进行搜索"
                                            size="small"
                                            v-model.trim="search"
                                            clearable
                                            style="margin-right: 10px;width: 300px;">
                                        <el-button slot="append"
                                                   icon="el-icon-search" @click="getDataList"/>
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
                        </el-row>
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
                                <el-table-column
                                        prop="roomName"
                                        align="center"
                                        label="仓库名称"
                                        :show-overflow-tooltip="true">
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
                                        prop="batchNo"
                                        align="center"
                                        label="批次编号"
                                        :show-overflow-tooltip="true">
                                </el-table-column>
                                <el-table-column
                                        prop="isSelfMade"
                                        align="center"
                                        label="是否自制"
                                        :show-overflow-tooltip="true">
                                    <template slot-scope="scope">
                                        <el-tag v-if="scope.row.isSelfMade === '-1'" effect="dark">外包</el-tag>
                                        <el-tag v-else-if="scope.row.isSelfMade === '0'" type="info" effect="dark">采购</el-tag>
                                        <el-tag v-else-if="scope.row.isSelfMade === '1'" type="danger" effect="dark">自制</el-tag>
                                    </template>
                                </el-table-column>
                                <el-table-column
                                        prop="amountOfStock"
                                        align="center"
                                        label="库存"
                                        :show-overflow-tooltip="true">
                                </el-table-column>
                                <el-table-column
                                        prop="mainUnit"
                                        align="center"
                                        label="单位"
                                        :show-overflow-tooltip="true">
                                </el-table-column>
                                <el-table-column
                                        prop="remarks"
                                        align="center"
                                        label="备注"
                                        :show-overflow-tooltip="true">
                                </el-table-column>
                                <el-table-column
                                        prop="supplierName"
                                        align="center"
                                        label="供应商"
                                        :show-overflow-tooltip="true">
                                </el-table-column>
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
    import {getUUID} from "../../../../platform/utils";
    import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'

    export default {
        data() {
            return {
                roomId: '',
                roomName: '',
                roomData: [],
                visible: false,
                dataListLoading: false,
                dataList: [],
                current: '1',
                size: "10",
                pageIndex: 1,
                pageSize: 10,
                total: '',
                currentPage: 1,
                selectionResult: [],
                search: '',
                currentRow: [],
                firstDataId: '',
                firstDataName: '',
                inventoryResult: {
                    uuid: '',
                    inventoryId: '',
                    inventoryName: '',
                    code:'',
                    batchNo: '',
                    roomName: '',
                    storageCode: '',
                    instorageDetailId: '',
                    amountOfStock: '',
                    mainUnit: '',
                    type: '',
                    remarks: '',
                    // isSelfMade: '',
                },
                isInsert: '',
            };
        },
        components: {
            splitPane,
            singleSelectionTree
        },
        created() {
            this.getRoomData();
            this.getDataList()
        },
        methods: {
            openView() {
                this.visible = true;
            },

            refresh() {
                this.search = '';
                this.firstDataId = '';
                this.firstDataName = '';
                this.getDataList()
            },

            getSelectedDataId(val) {
                this.firstDataId = val;
                this.getDataList();
            },

            // 每页数
            sizeChangeHandle(val) {
                this.size = val;
                this.current = 1;
                this.getDataList()
            },
            // 当前页
            currentChangeHandle(val) {
                this.current = val;
                this.getDataList()
            },

            closeHandle() {
                this.selectionResult = [];
            },

            //设置所选行
            setCurrent(row) {
                this.$refs.singleTable.setCurrentRow(row);
            },
            handleCurrentChange(val) {
                if (val) {
                    this.currentRow = val;
                    this.inventoryResult.uuid = getUUID();
                    // console.log("156443545"+this.inventoryResult.mainUnit);
                    this.inventoryResult.inventoryId = val.id;
                    this.inventoryResult.code = val.code;
                    this.inventoryResult.inventoryName = val.inventoryName;
                    this.inventoryResult.batchNo = val.batchNo;
                    this.inventoryResult.roomName = val.roomName;
                    this.inventoryResult.amountOfStock = val.amountOfStock;
                    this.inventoryResult.instorageDetailId = val.instorageDetailId;
                    this.inventoryResult.storageCode = val.storageCode;
                    this.inventoryResult.mainUnit = val.mainUnit;
                    this.inventoryResult.type = val.type;
                    this.inventoryResult.remarks = val.remarks;
                    // this.inventoryResult.isSelfMade = val.isSelfMade;
                    this.inventoryResult.supplierName = val.supplierName;
                    this.selectionResult.push(JSON.parse(JSON.stringify(this.inventoryResult)));
                    this.setCurrent();
                }
            },

            getDataList() {
                this.dataList = [];
                this.dataListLoading = true;
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/outStorage/queryNowStorageDetailList'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'roomId': this.roomId,
                        'search': this.search,
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.page !== undefined) {
                            const lists = data.page.records;
                            this.dataList = lists.map(i => {
                                this.$set(i, 'num6' , '');
                                return i
                            });
                            this.dataList = lists;
                            this.total = data.page.total;
                        } else {
                            this.dataList = [];
                            this.total = 0
                        }
                    } else {
                        this.dataList = []
                    }
                    this.dataListLoading = false
                })
            },

            //标签关闭处理
            tagCloseHandler(data) {
                // console.log(data)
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

            getRoomData() {
                this.roomData = [];
                this.appHttp({
                    url: this.appHttp.adornAppUrl(`/inStorage/roomList`),
                    methods: 'get'
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.page !== undefined) {
                            this.roomData = data.page
                        } else {
                            this.roomData = [];
                        }
                    } else {
                        this.roomData = [];
                    }
                })
            },

            selectChange(val) {
                this.roomId = val;
                this.getDataList();
            },

            submitResultHandler() {
                //提交结果
                //输出
                this.$emit('setMaterialResult', this.selectionResult);
                this.visible = false

            },
        }
    };
</script>
