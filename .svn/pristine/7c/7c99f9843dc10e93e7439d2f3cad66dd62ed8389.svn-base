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
                            title="BOM编辑"
                            @click="bomEditHandle(scope.row.id)">编辑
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
        <!-- 弹窗，新增/修改-->
        <!--        <move-menu ref="moveMenu" @refreshDataList="getMenuDataList"></move-menu>-->
        <el-row :gutter="10" style="padding: 10px 0 10px 0">
            <el-col :span="12">
                <el-col :span="24" class="back-btn">
                    <div>
                        <!--产品工艺编制-->
                        <el-col :span="12">
                            <el-button type="primary"
                                       icon="el-icon-back"
                                       title="返回"
                                       size="small"
                                       round
                                       @click="backHandle">返回
                            </el-button>
                        </el-col>
                    </div>
                </el-col>
            </el-col>
            <el-col :span="12" class="align-right">
                <el-button type="primary"
                           icon="el-icon-view"
                           title="展开全部"
                           size="small"
                           @click="$refs.xTree.setAllTreeExpand(true)">展开全部
                </el-button>
                <el-button
                        style="margin-right: 12px"
                        type="danger"
                        :disabled="dataListSelectionsId.length <= 0"
                        icon="el-icon-delete"
                        title="删除选择节点"
                        size="small"
                        @click="deleteHandle(false,'','')">批量删除
                </el-button>
            </el-col>
        </el-row>
        <vxe-table
                ref="xTree"
                size="small"
                border
                auto-resize
                show-overflow
                row-id="id"
                :data="bomTree"
                @checkbox-change="selectionChangeHandle"
                @checkbox-all="selectionChangeHandle"
                :tree-config="{children: 'children', expandAll: true, line: true,}">
            <vxe-table-column type="checkbox" width="60px" align="center"></vxe-table-column>
            <vxe-table-column
                    header-align="left"
                    align="left"
                    min-width="240"
                    title="编码-名称"
                    tree-node>
                <template slot-scope="scope">
                    <p class="key-name">
                        {{ scope.row.name }}
                    </p>
                </template>
            </vxe-table-column>
            <vxe-table-column
                    field="num"
                    align="center"
                    title="基础数量">
            </vxe-table-column>
            <vxe-table-column
                    header-align="center"
                    field="inventoryNo"
                    align="center"
                    title="存货编号">
            </vxe-table-column>
            <vxe-table-column
                    header-align="center"
                    align="center"
                    title="规格型号"
                    field="specifications"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="isSelfmade"
                    header-align="center"
                    align="center"
                    title="是否自制">
                <template slot-scope="scope">
                    <p v-if="scope.row.isSelfmade === '0'" style="color: red">✘</p>
                    <p v-else-if="scope.row.isSelfmade === '1'" style="color: blue">✔
                    </p>
                </template>
            </vxe-table-column>
            <vxe-table-column
                    fixed="right"
                    header-align="center"
                    align="center"
                    width="300"
                    title="操作">
                <template slot-scope="scope">
                    <el-button
                            size="mini"
                            type="primary"
                            title="修改"
                            icon="el-icon-edit"
                            @click="addOrUpdateHandle(scope.row.id,scope.row.isSelfmade,scope.row.name,'','',scope.row.inventoryId,scope.row.num)">
                    </el-button>
                    <el-button
                            :disabled="scope.row.parentId==='0'"
                            type="success"
                            size="mini"
                            icon="el-icon-plus"
                            @click="addOrUpdateHandle('','-1','',scope.row.parentId,scope.row.series,'','')"
                            title="新增同级节点">
                    </el-button>
                    <el-button
                            :disabled="scope.row.isSelfmade == 0"
                            type="success"
                            size="mini"
                            icon="el-icon-bottom-left"
                            @click="addOrUpdateHandle('','-1','',scope.row.id,scope.row.series,'','')"
                            title="新增下级节点">
                    </el-button>
                    <el-button
                            :disabled="scope.row.parentId==''||scope.row.parentId==null"
                            title="移动"
                            size="mini"
                            icon="el-icon-sort"
                            type="info"
                            @click="mvBOMShow(scope.row.id,scope.row.name,scope.row.inventoryName,scope.row.parentId,scope.row.parentName,scope.row.series)">
                    </el-button>
                    <el-button
                            :disabled="scope.row.parentId==='0'"
                            size="mini"
                            type="danger"
                            title="删除"
                            icon="el-icon-delete"
                            @click="deleteHandle(true,scope.row.id,scope.row.inventoryName)">
                    </el-button>
                </template>
            </vxe-table-column>
        </vxe-table>
        <AddBOM ref="AddBOM" @refreshDataList="getBomTree"></AddBOM>
        <BOMMove ref="BOMMove" @refreshDataList="getBomTree"></BOMMove>
    </article>


</template>
​
<script>
    import AddBOM from '../components/AddBOM'
    import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'
    import BOMMove from '../components/BOMMove'

    export default {
        name: 'BOM',
        data() {
            return {
                level: 1,
                dataList: [],
                dataListLoading: false,
                currentOrgGroupId: '',
                current: 1,
                size: 10,
                total: 0,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                firstDataId: '',
                firstDataName: '',
                dataListSelectionsId: [],
                dataListSelectionsName: [],
                dataListSelectionsParentId: [],
                isRoot: '',    //用于删除，标记是否是根节点
                search: '',
                series: '931',
                bomTree: [],
                treeData: ''
            }
        },
        components: {
            AddBOM,
            BOMMove,
            singleSelectionTree
        },
        created() {
            this.getTreeData();
            this.getDataList();
        },
        methods: {

            backHandle() {
                this.level = 1;
            },
            bomEditHandle(id) {
                this.series = id;
                this.level = 2;
                this.getBomTree()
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
            refresh() {
                this.search = ''
                this.getDataList()
            },
            getTreeData() {
                this.treeData = []
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/erpOrder/queryTree', false),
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
            getSelectedDataName() {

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
                    this.dataListSelectionsName.push(val.records[i].inventoryName)
                    this.dataListSelectionsParentId.push(val.records[i].parentId)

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

            //获取bom树形数据
            getBomTree() {
                this.bomTree = []
                this.appHttp({
                    // url: this.appHttp.adornAppUrl('/basInventory/queryTree', false),
                    url: this.appHttp.adornAppUrl('bom'),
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

            // 新增 / 修改
            addOrUpdateHandle(id, isSelfmade, name, parentId, series, inventoryId, num) {
                this.$nextTick(() => {
                    this.$refs.AddBOM.init(id, isSelfmade, name, parentId, series, inventoryId, num)
                })
            },
            //BOM 移动界面打开
            mvBOMShow(id, name, inventoryName, parentId, parentName, series) {
                this.$refs.BOMMove.init(id, name, inventoryName, parentId, parentName, series);
            },
            /**
             * 删除方法
             * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
             * @param {String} id isAloneDelete为true的情况下使用
             * @param {Boolean} userName isAloneDelete为true的情况下使用
             * */
            deleteHandle(isAloneDelete, id, name) {
                let ids = ''
                for (var i = 0; i < this.dataListSelectionsId.length; i++) {
                    ids += this.dataListSelectionsId[i] + ",";
                }
                ids = isAloneDelete ? id : ids
                console.log(ids)
                let names = isAloneDelete ? [name] : this.dataListSelectionsName
                if (isAloneDelete === false) {
                    this.dataListSelectionsParentId.forEach(item => {
                        if (item === "0") {
                            this.isRoot = true
                        }
                    });
                    if (this.isRoot) {
                        this.$message.error("根节点不能删除，请重新选择！")
                        this.isRoot = false
                        return
                    }
                }
                this.$confirm('p', '提示', {
                    message: `
                        <p style="word-wrap:break-word">
                        您确定要对名为&nbsp ${names.join(', ')} &nbsp的节点(包括子节点)进行删除操作?

                        </p>
                    `,
                    dangerouslyUseHTMLString: true,
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/bom'),
                        method: 'delete',
                        data: this.appHttp.adornParams({ids: ids, series: this.series})
                    }).then(result => {
                        let data = result.data
                        if (data && data.code === 40000) {
                            this.messageBox && this.messageBox.close()
                            this.messageBox = this.$message({
                                message: '操作成功',
                                type: 'success',
                                //duration: 1500,
                                onClose: () => {
                                }
                            })
                            this.getBomTree()
                        } else {
                            this.messageBox && this.messageBox.close()
                            this.messageBox = this.$message.error(data.msg)
                        }
                    })
                }).catch(() => {
                });
            }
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