<template>
    <el-dialog
            :title="'项目'"
            @close="closeHandle"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="800px"
            append-to-body>
        <div style=" margin-top: 0px;height: 500px;">
            <split-pane :default-percent='75' :min-percent="25" split="vertical">
                <template slot="paneL">
                   <div>
                     <el-row class="header">
                        <el-col :span="24">
                            <div style="margin-top: 5px;margin-bottom: 10px">
                                <el-input
                                        placeholder="输入项目编号进行搜索"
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
                                                   icon="el-icon-refresh"
                                                   @click="refresh()">
                                        </el-button>
                                    </el-tooltip>
                                </el-button-group>
                            </div>
                        </el-col>
                     </el-row>                
                          <el-table
                                  ref="singleTable"
                                  @current-change="handleCurrentChange"
                                  size="medium"
                                  border
                                  row-key="id"
                                  highlight-current-row
                                  :data="dataList"
                                  style="width: 100%;margin-top: 20px"
                                  v-loading="dataListLoading">
                              <el-table-column
                                      prop="id"
                                      v-if="false">
                              </el-table-column>
                              <el-table-column
                                      prop="orderNo"
                                      align="center"
                                      label="项目编号"
                                      :show-overflow-tooltip="true">
                              </el-table-column>
                              <el-table-column
                                      prop="inventoryNo"
                                      align="center"
                                      label="产品编码"
                                      :show-overflow-tooltip="true">
                              </el-table-column>
                              <el-table-column
                                      prop="inventoryName"
                                      align="center"
                                      label="产品名称"
                                      :show-overflow-tooltip="true">
                              </el-table-column>
                              <el-table-column
                                      prop="state"
                                      align="center"
                                      label="订单状态"
                                      :show-overflow-tooltip="true">
                              </el-table-column>
                              <el-table-column
                                      prop="originFlag"
                                      align="center"
                                      label="订单来源"
                                      :show-overflow-tooltip="true">
                                  <template slot-scope="scope">
                                      <el-tag type="primary" v-if="scope.row.originFlag === 0">系统</el-tag>
                                      <el-tag type="success" v-else-if="scope.row.originFlag === 1">ERP</el-tag>
                                  </template>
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
                            <el-header height="30px">选择结果：</el-header>
                            <el-main>
                               <div style="width: auto;height: 400px;">
                                     <el-tag size="small"
                                         style="margin:0 5px 5px 5px;width: 100%;text-align: center;"
                                         v-for="item in setOrderResult"
                                         closable
                                         @close="tagCloseHandler(item)">{{item.OrderNo}}
                                      </el-tag>
                               </div>
                               <div style="position: absolute;left: 0px;bottom: 0px;right: 0px;width: 100%;margin-left: 10px">
                                  <el-col :span="12">
                                     <el-button size="medium" @click="clearResultHandler" style="width: 100%">清空</el-button>
                                  </el-col>
                                  <el-col :span="12">
                                      <el-button type="success" size="medium"
                                       @click="dataFormSubmit" style="width: 100%">保存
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
​
<script>
    import splitPane from 'vue-splitpane';
    import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'
    import {getUUID} from "../../../../platform/utils";

    export default {
        name: "Order",
        data() {
            return {
                isDisabled: false,
                dataList: [],
                dataListLoading: false,
                visible: false,
                currentOrgGroupId: '',
                pageIndex:1,
                pageSize:10,
                current: 1,
                size: 10,
                total: 0,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                //selectionResult: [],
                tableData: [],
                firstDataId: '',
                firstDataName: '',
                setOrderResult:[],
                dataListSelectionsId: [],
                dataListSelectionsName: [],
                OrderResult:{
                    uuid:'',
                    orderId:'',
                    orderName:'',
                    OrderNo:''
                },
                search: '',
                isLeaf: '',
            }
        },
        components: {
            splitPane,
            singleSelectionTree
        },
        created() {
            this.getTreeData();
            this.getDataList();
        },
        methods: {
            open() {
                this.visible = true;
            },
            // 每页数
            sizeChangeHandle(val) {
                this.size = val;
                this.current = 1;
                this.getDataList();
            },
            // 当前页
            currentChangeHandle({type, currentPage, pageSize}) {
                if (type === "current") {
                    this.current = currentPage;
                    this.getDataList();
                } else {
                    this.sizeChangeHandle(pageSize);
                }
            },
            closeHandle() {
                this.setOrderResult = [];
            },
            refresh() {
                this.search = '';
                this.getDataList()
            },
            getTreeData() {
                this.tableData = [];
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/erpOrder/queryTree'),
                    method: 'get',
                    params: this.appHttp.adornParams({})
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.tableData = data.list
                    } else {
                        this.tableData = []
                    }
                })
            },

            getSelectedDataId(val) {
                this.firstDataId = val
                this.getDataList()
            },
            clearResultHandler() {
                this.setOrderResult = [];
            },
            tagCloseHandler(data) {
                // console.log(data);
                this.setOrderResult = this.setOrderResult.filter(item => item.uuid !== data.uuid);
            },
            setCurrent(row){
                this.$refs.singleTable.setCurrentRow(row);
            },
            handleCurrentChange(val){
                if(val){
                    this.currentRow = val;
                    this.OrderResult.uuid = getUUID();
                    this.OrderResult.OrderId = val.id;
                    this.OrderResult.OrderNo = val.orderNo;
                    this.setOrderResult.push(JSON.parse(JSON.stringify(this.OrderResult)));
                    console.log(this.setOrderResult)
                    this.setCurrent();
                }
            },
            dataFormSubmit(){
                this.$emit('setOrderResult',this.setOrderResult);
                this.visible = false;
            },
            getSelectedDataIsLeaf(val) {
                this.isLeaf = val;
            },
            getDataList() {
                this.dataList = [];
                this.dataListLoading = true;
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/erpOrder'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'firstDataId': this.firstDataId,
                        'search': this.search,
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.page !== undefined) {
                            this.dataList = data.page.records;
                            this.total = data.page.total
                        } else {
                            this.dataList = [];
                            this.total = 0
                        }
                    } else {
                        this.dataList = [];
                    }
                    this.dataListLoading = false;
                })
            },
        }
    }
</script>
