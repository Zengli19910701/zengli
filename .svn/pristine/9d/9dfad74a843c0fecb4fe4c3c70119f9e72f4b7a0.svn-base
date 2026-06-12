<template>
    <article style="padding: 16px" v-if="level==1">
        <vxe-toolbar custom print export :refresh="{query:this.getDataList}">
            <template v-slot:buttons>
                <el-row>
                    <el-col :span="8" class="text-align-left">
                        <single-selection-tree ref="treeInput"
                                               :treeInputWidth="400"
                                               :first-data-name="firstDataName"
                                               :treeData="treeData"
                                               :size="'small'"
                                               :width="420"
                                               :placeholder="'请选择产品类别'"
                                               @listenToChildEvent="getSelectedDataId"
                                               @listenToChildEventB="getSelectedDataName"
                                               @listenToChildEventD="getSelectedDataIsLeaf">
                        </single-selection-tree>
                    </el-col>

                    <el-col :span="12" class="align-right">
                        <el-input
                                placeholder="输入订单编号/数量/编码/备注进行搜索"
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
            <template v-slot:tools>

            </template>
        </vxe-toolbar>

        <vxe-table
                align="center"
                size="small"
                show-overflow
                export-config
                highlight-current-row
                highlight-hover-row
                highlight-hover-column
                resizable
                row-key
                :loading="dataListLoading"
                @checkbox-change="selectionChangeHandle"
                @checkbox-all="selectionChangeHandle"
                :data="dataList"
        >
            <vxe-table-column
                    type="checkBox"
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
                    title="订单编号">
            </vxe-table-column>
            <vxe-table-column
                    field="inventoryName"
                    align="center"
                    title="产品名称">
            </vxe-table-column>
            <vxe-table-column
                    field="qty"
                    align="center"
                    title="订单数量">
            </vxe-table-column>
            <vxe-table-column
                    field="soCode"
                    align="center"
                    title="销售编码">
            </vxe-table-column>
            <vxe-table-column
                    field="planStartTime"
                    align="center"
                    title="开始时间">
            </vxe-table-column>
            <vxe-table-column
                    field="planEndTime"
                    align="center"
                    title="结束时间">
            </vxe-table-column>
            <vxe-table-column
                    field="orderState"
                    align="center"
                    title="订单状态">
            </vxe-table-column>
            <vxe-table-column
                    field="remarks"
                    align="center"
                    title="备注">
            </vxe-table-column>
            <vxe-table-column
                    fixed="right"
                    header-align="center"
                    align="center"
                    width="150"
                    title="操作">
                <template slot-scope="scope">
                    <el-button
                            size="mini"
                            type="text"
                            title="编辑产品工艺"
                            @click="technologyEditHandle(scope.row.id)">编辑
                    </el-button>
                </template>
            </vxe-table-column>
        </vxe-table>
        <vxe-pager
                perfect
                size="small"
                :current-page="current"
                :page-size="size"
                :total="total"
                :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
                @page-change="currentChangeHandle"
        ></vxe-pager>
    </article>


    <article v-else-if="level==2">
        <div class="split-pane">
            <split-pane :default-percent='18' :min-percent="50" split="vertical">
                <template slot="paneL">
                    <el-card shadow="never" class="split-pane__card left-card-menu">
                        <el-scrollbar class="default-scrollbar"
                                      wrap-class="default-scrollbar__wrap"
                                      view-class="scrollbar__view">
                                <div class="split-pane__card__header">
                                <el-col :span="24" class="back-btn" style="margin-bottom: 10px;margin-top: 5px">
                                    <div>
                                        <!--                                        产品工艺编制-->
                                        <el-col :span="12">
                                            <el-button
                                                       icon="el-icon-back"
                                                       title="返回"
                                                       size="small"
                                                       round
                                                       @click="backHandle">返回
                                            </el-button>
                                        </el-col>
                                    </div>
                                </el-col>
                                <div>
                                    <el-input size="small"
                                              clearable
                                              placeholder="输入关键字过滤工艺"
                                              v-model.trim="filterText">
                                    </el-input>
                                </div>
                            </div>
                            <el-tree
                                    empty-text="当前产品下无工艺信息"
                                    :data="bomTree"
                                    :render-after-expand="false"
                                    :props="bomProps"
                                    node-key="id"
                                    :default-expand-all="true"
                                    :expand-on-click-node="false"
                                    :check-on-click-node="true"
                                    :check-strictly="true"
                                    :highlight-current="true"
                                    :filter-node-method="filterNode"
                                    ref="bomTree"
                                    @check-change="checkBom">
                            </el-tree>
                        </el-scrollbar>
                    </el-card>
                </template>
                <template slot="paneR">
                    <el-col :span="24">
                        <el-row style="position: absolute; padding: 10px 0 10px 10px;z-index: 999">
                            <el-col :span="24">
                                <vxe-radio-group v-model="scope"
                                                 @change="scopeChange">
                                    <vxe-radio-button label="1">
                                        工艺信息绑定
                                    </vxe-radio-button>
                                    <vxe-radio-button label="2">
                                        产品图纸
                                    </vxe-radio-button>
                                    <vxe-radio-button label="3">
                                        工艺指导书
                                    </vxe-radio-button>
                                    <vxe-radio-button label="4">
                                        材料绑定
                                    </vxe-radio-button>
                                    <vxe-radio-button label="5">
                                        检验标准绑定
                                    </vxe-radio-button>
                                </vxe-radio-group>
                            </el-col>
                        </el-row>
                        <div>
                            <product-process-edit ref="ProductProcessEdit" v-show="scope==1"></product-process-edit>
                            <product-drawing ref="ProductDrawing" v-show="scope==2"></product-drawing>
                            <technology-drawing ref="TechnologyDrawing" v-show="scope==3"></technology-drawing>
                            <material-binding ref="MaterialBinding" v-show="scope==4"></material-binding>
                            <inspection-standard ref="InspectionStandard" v-show="scope==5"></inspection-standard>
                        </div>
                    </el-col>
                </template>
            </split-pane>
        </div>
    </article>
</template>
​
<script>
    import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'
    import ElCarouselItem from "@/platform/ace-ui/container/carousel/AceCarouselItem";
    import ProductProcessEdit from "../components/ProductProcessEdit";
    import ProductDrawing from '../components/ProductDrawing'
    import TechnologyDrawing from '../components/TechnologyDrawing'
    import MaterialBinding from '../components/MaterialBinding'
    import InspectionStandard from '../components/InspectionStandardBind'

    export default {
        name: 'Technology',
        data() {
            return {
                level: '1',
                treeData: [],
                dataList: [],
                dataListLoading: false,
                currentOrgGroupId: '',
                scope: '1',
                current: 1,
                size: 10,
                total: 0,
                filterText: '',
                //树状目录默认数据格式修改
                bomProps: {
                    label: 'name',
                    id: 'id',
                    children: 'children'
                },
                defaultProps: {
                    children: 'children',
                    label: 'name'
                },

                //message实例容器  用于关闭上一个message
                messageBox: null,
                bomTree: [],
                firstDataId: '',
                firstDataName: '',
                dataListSelectionsId: [],
                dataListSelectionsName: [],
                dataListSelectionsParentId: [],
                search: '',
                series: '',
                bomNodeId: '',
            };
        },
        components: {
            ProductProcessEdit,
            ElCarouselItem,
            singleSelectionTree,
            ProductDrawing,
            TechnologyDrawing,
            MaterialBinding,
            InspectionStandard
        },
        created() {
            this.getTreeData();
            this.getDataList();

        },

        watch: {
            filterText(val) {
                this.$refs.bomTree.filter(val)
            },
        },
        methods: {
            backHandle() {
                this.level = 1;
            },
            technologyEditHandle(id) {
                this.series = id;
                this.level = 2;
                this.getBomTree();
            },
            // 每页数
            sizeChangeHandle(val) {
                this.size = val
                this.current = 1
                this.getDataList()
            },
            //分页改变
            currentChangeHandle({type, currentPage, pageSize}) {
                if (type === "current") {
                    this.current = currentPage;
                    this.getDataList();
                } else {
                    this.sizeChangeHandle(pageSize);
                }
            },

            scopeChange() {
                this.current = 1
                if (this.scope === '1') {
                    // alert(111)
                    //工艺路线绑定工序
                    this.$refs.ProductProcessEdit.init(this.bomNodeId);
                } else if (this.scope === '2') {
                    // alert(222)
                    this.$refs.ProductDrawing.init(this.bomNodeId);
                } else if (this.scope === '3') {
                    // alert(333)
                    this.$refs.TechnologyDrawing.init(this.bomNodeId);
                } else if (this.scope === '4') {
                    //材料绑定
                    this.$refs.MaterialBinding.init(this.bomNodeId);
                } else if (this.scope === '5') {
                    this.$refs.InspectionStandard.init(this.bomNodeId);
                }
            },

            refresh() {
                this.search = ''
                this.getDataList()
            },
            getTreeData() {
                this.treeData = []
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/erpOrder/queryTree'),
                    method: 'get',
                    params: this.appHttp.adornParams({})
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.treeData = data.list
                    } else {
                        this.treeData = []
                    }
                })
            },

            getSelectedDataId(val) {
                this.firstDataId = val
                this.getDataList()
            },
            getSelectedDataName(val) {
                this.firstDataName = val.name
            },

            getSelectedDataIsLeaf(val) {
                this.isLeaf = val;
            },

            // 表格checkBox多选
            selectionChangeHandle(val) {
                this.dataListSelectionsId = []
                this.dataListSelectionsName = []
                for (let i = 0; i < val.records.length; i++) {
                    this.dataListSelectionsId.push(val.records[i].id)
                    this.dataListSelectionsName.push(val.records[i].processName)
                }
            },

            getDataList() {
                this.dataList = []
                this.dataListLoading = true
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

            filterNode(value, data) {
                if (!value) return true
                return data.name.indexOf(value) !== -1
            },

            checkBom(data, checked, childChecked) {
                this.bomNodeId = data.id
                this.scopeChange()
            },

            getBomTree() {
                this.bomTree = []
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/bom/queryBOMSelfmadeTreeList'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'series': this.series
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.bomTree = data.list
                    } else {
                        this.bomTree = []
                    }
                })
            },
        }
    }
</script>
<style>
    .back-btn {
        font-size: 14px;
        font-weight: bolder;
        padding: 0 0 0 10px;
        text-align: left;
        line-height: 32px;
    }
</style>