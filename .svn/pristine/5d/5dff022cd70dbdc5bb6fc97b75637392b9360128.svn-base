<template>
    <article>
        <OutsourceUpLoad ref="OutsourceUpLoad"/>
        <single-page>
            <div slot="header">
                <vxe-toolbar custom print export>
                    <template v-slot:buttons>
                        <el-row>
                            <el-col :span="8">
                                <single-selection-tree ref="treeInput"
                                               :treeInputWidth="400"
                                               :first-data-name="firstDataName"
                                               :treeData="tableData"
                                               :size="'small'"
                                               :width="420"
                                               :placeholder="'请选择产品类别'"
                                               @listenToChildEvent="getSelectedDataId"
                                               @listenToChildEventB="getSelectedDataName"
                                               @listenToChildEventD="getSelectedDataIsLeaf">
                                </single-selection-tree>
                           </el-col>
                           <el-col :span="16" class="text-align-right" style="padding: 0 12px">
                           <el-input
                                placeholder="输入订单编号/编码/产品编码/名称进行搜索"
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
        </vxe-toolbar>
            </div>
        <vxe-table
                slot="body"
                size="small"
                show-overflow
                export-config
                show-header-overflow
                highlight-hover-row
                highlight-hover-column
                resizable
                row-key
                :loading="dataListLoading"
                @checkbox-change="selectionChangeHandle"
                @checkbox-all="selectionChangeHandle"
                :data="dataList">
            <vxe-table-column
                    type="checkbox"
                    header-align="center"
                    align="center"
                    width="50">
            </vxe-table-column>
            <vxe-table-column
                    field="id"
                    v-if="false">
            </vxe-table-column>
            <vxe-table-column
                    field="orderNo"
                    align="center"
                    title="订单编号"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="inventoryNo"
                    align="center"
                    title="产品编码"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="inventoryName"
                    align="center"
                    title="产品名称"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="versionNo"
                    align="center"
                    title="工艺版本"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="planStartTime"
                    align="center"
                    title="计划开始时间"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="planEndTime"
                    align="center"
                    title="计划结束时间"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="state"
                    align="center"
                    title="订单状态"
                    :show-overflow-tooltip="true">
                <template slot-scope="scope">
                    <el-tag type="primary" v-if="scope.row.state === 0">初始化</el-tag>
                    <el-tag type="warning" v-else-if="scope.row.state === 3">工艺审核</el-tag>
                    <el-tag type="info" v-else-if="scope.row.state === 5">订单分配</el-tag>
                    <el-tag type="success" v-else-if="scope.row.state === 7">待产</el-tag>
                    <el-tag type="danger" v-else-if="scope.row.state === 10">在产</el-tag>
                </template>
            </vxe-table-column>
            <vxe-table-column
                    field="originFlag"
                    align="center"
                    title="订单来源"
                    :show-overflow-tooltip="true">
                <template slot-scope="scope">
                    <el-tag type="primary" v-if="scope.row.originFlag === 0">系统</el-tag>
                    <el-tag type="success" v-else-if="scope.row.originFlag === 1">ERP</el-tag>
                </template>
            </vxe-table-column>
            <vxe-table-column
                    field="remark"
                    align="center"
                    title="备注"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    fixed="right"
                    header-align="center"
                    align="center"
                    width="350"
                    title="操作">
                <template slot-scope="scope">
                    <el-button
                            size="mini"
                            type="text"
                            title="查看"
                            @click="GoOutsourceState(scope.row)">状态查看
                    </el-button>
                    <el-button  size="mini"
                                type="text"
                                title="查看"
                                @click="UploadOutsource(scope.row)">询比价
                    </el-button>
                </template>
            </vxe-table-column>
        </vxe-table>
        <vxe-pager
                slot="footer"
                perfect
                size="small"
                :current-page="current"
                :page-size="size"
                :total="total"
                :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
                @page-change="currentChangeHandle"
        />
<!--        <PurchaseUpLoad ref="PurchaseUpLoad"/>-->
        </single-page>
    </article>

</template>
​
<script>
    // import addOrUpdate from '../components/AddErpOrder'
    import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'
    import OutsourceUpLoad from "../components/OutsourceUpLoad";

    export default {
        name: 'Outsource',
        data() {
            return {
                configurationKey:'Outsource',
                formId:'',
                allowUpload: true,
                allowDelete: true,
                allowDownload: true,
                isDisabled: false,
                dataList: [],
                dataListLoading: false,
                currentOrgGroupId: '',
                current: 1,
                size: 10,
                total: 0,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                tableData: [],
                firstDataId: '',
                firstDataName: '',
                dataListSelectionsId: [],
                dataListSelectionsName: [],
                search: '',
                isLeaf: '',
                outsourceState:{
                    path: '',
                    name: '外包状态',
                    title: '外包状态',
                    url:'mes/outsource/components/OutsourceState'
                },
            }
        },
        components: {
            OutsourceUpLoad,
            singleSelectionTree,

        },
        created() {
            this.getTreeData();
            this.getDataList();
        },
        methods: {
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
            refresh() {
                this.search = '';
                this.getDataList();
            },
            getTreeData() {
                this.tableData = [];
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/erpOrder/queryTree'),
                    method: 'get',
                    params: this.appHttp.adornParams({})
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.tableData = data.list;
                    } else {
                        this.tableData = [];
                    }
                })
            },
            getSelectedDataId(val) {
                this.firstDataId = val;
                this.getDataList();
            },
            getSelectedDataName() {
            },
            getSelectedDataIsLeaf(val) {
                this.isLeaf = val;
            },
            // 表格checkBox多选
            selectionChangeHandle(val) {
                this.dataListSelectionsId = [];
                this.dataListSelectionsName = [];
                for (let i = 0; i < val.records.length; i++) {
                    this.dataListSelectionsId.push(val.records[i].id);
                    this.dataListSelectionsName.push(val.records[i].processName);
                }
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
                            this.total = data.page.total;
                        } else {
                            this.dataList = [];
                            this.total = 0;
                        }
                    } else {
                        this.dataList = [];
                    }
                    this.dataListLoading = false;
                })
            },


            GoOutsourceState(row) {
                // console.log("111111"+row.versionId);
                if(row.state == 0){
                    alert("订单初始化中！")
                }else {
                    this.$router.createDynamicRoute(this.outsourceState, {
                        'versionId': row.versionId,
                        'orderNo': row.orderNo
                    }, true);
                }
            },
            UploadOutsource(row){
                // console.log("111"+row.id)
                this.$refs.OutsourceUpLoad.init(row.id);
            }
        }
    }
</script>

