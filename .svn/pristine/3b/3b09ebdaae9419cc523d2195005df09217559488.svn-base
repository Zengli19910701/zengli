<template>
    <div class="split-pane process-list" slot="body">
        <split-pane :default-percent="25" :max-percent="40" split="vertical">
            <template slot="paneL">
                <add-bom-version ref="addBomVersion" @refreshDataList="versionAddFinishHandle"></add-bom-version>
                <el-card shadow="never" class="split-pane__card left-card-menu">
                    <el-scrollbar
                            class="default-scrollbar"
                            wrap-class="default-scrollbar__wrap"
                            view-class="scrollbar__view">
                        <div class="split-pane__card__header">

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
                            <el-input
                                    style="margin-top: 10px"
                                    size="small"
                                    clearable
                                    placeholder="输入关键字过滤存货信息"
                                    v-model.trim="filterText">
                            </el-input>

                        </div>
                        <el-tree
                                ref="selectTree"
                                :data="dataList"
                                :expand-on-click-node="false"
                                highlight-current
                                node-key="id"
                                default-expand-all
                                :filter-node-method="filterNode"
                                @node-click="nodeClickHandle">
                          <span class="custom-tree-node" slot-scope="{node, data }">
                            <span class="custom-tree-node__title" style="font-size: 14px">
<!--                              <i v-if="data.nodeFlag === 'childNode'" :class="'iconfont icon-clipboard-list'"></i>-->
                                <!--                              <i v-if="data.nodeFlag === 'parentNode' || data.nodeFlag === 'categoryNode'" :class="'iconfont icon-folder-open'"></i>-->

                                <i :class="'iconfont icon-clipboard-list'"></i>
                                <!--                                <i :class="'iconfont icon-folder-open'"></i>-->
                              {{ data.inventoryName }} &nbsp;&nbsp;  {{data.type}}
                            </span>
                            <span>
                              <el-button
                                      class="success-text-btn"
                                      title="添加BOM版本"
                                      type="text"
                                      @click="addVersionHandle(data)"
                                      size="mini">
                                  <i class="fa fa-plus"></i>
                              </el-button>
                            </span>
                          </span>
                        </el-tree>
                    </el-scrollbar>
                </el-card>
            </template>
            <template slot="paneR">
                <el-col :span="24" class="right-card-content" v-if="currentType==='parentNode'">
                    <div class="right-card-content__box">
                        <el-table
                                highlight-current-row
                                align="center"
                                :data="versionList">
                            <el-table-column
                                    prop="id"
                                    v-if="false"
                            ></el-table-column>
                            <el-table-column
                                    label="产品名称"
                            >{{inventoryName}}
                            </el-table-column>
                            <el-table-column
                                    prop="versionNo"
                                    label="版本号"
                                    align="center"
                            ></el-table-column>
                            <el-table-column label="版本名称" align="center">
                                <template slot-scope="scope">{{ scope.row.versionName }}</template>
                            </el-table-column>
                            <el-table-column
                                    prop="versionDescription"
                                    label="版本描述"
                                    align="center"
                            ></el-table-column>
                            <el-table-column
                                    header-align="center"
                                    align="center"
                                    fixed="right"
                                    min-width="200px"
                                    label="操作"
                            >
                                <template slot-scope="scope">                                   
                                    <el-button
                                            size="mini"
                                            type="text"
                                            title="查看"
                                            @click="bomEditHandle(0,scope.row)"
                                    >查看
                                    </el-button>
                                    <el-button
                                            size="mini"
                                            type="text"
                                            @click="bomEditHandle(1,scope.row)"
                                            title="编辑"
                                    >编辑
                                    </el-button>
                                    <el-button
                                            size="mini"
                                            type="text"
                                            title="删除"
                                    >删除
                                    </el-button>
                                </template>
                            </el-table-column>
                        </el-table>
                        <vxe-pager
                                perfect
                                size="small"
                                :current-page="current"
                                :page-size="size"
                                :total="total"
                                :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
                                @page-change="currentChangeHandle"
                        ></vxe-pager>
                    </div>
                </el-col>
            </template>
        </split-pane>
    </div>
</template>

<script>
    import splitPane from "vue-splitpane";
    import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'
    import addBomVersion from "../components/AddBOMVersion"
    import AddBOM from '../components/AddBOM'
    import BOMMove from '../components/BOMMove'

    export default {
        name: "工艺BOM编辑",
        data() {
            return {
                firstDataId: '',
                firstDataName: '',
                filterText: '',
                versionList: '',
                dataListSelectionsId: [],
                dataListSelectionsName: [],
                bomTree: [],

                current: 1,
                size: 10,
                total: 0,

                inventoryName: '',
                versionNo: '',
                versionName: '',
                versionDescription: '',

                data: {
                    path: '',
                    name: '',
                    title: '',
                    url: 'mes/technology/bom/components/BOMEditRouter'
                },

                messageBox: "",
                treeData: [],
                dataList: [],
                currentType: "parentNode",
                version: "修订状态",
                versionList: [],
                isFullScreen: false,
                //右侧内容弹窗样式
                elCardStyle: {
                    height: "100%",
                },
            };
        },
        components: {
            AddBOM,
            BOMMove,
            splitPane,
            singleSelectionTree,
            addBomVersion,
        },

        watch: {
            filterText(val) {
                this.$refs.selectTree.filter(val)
            },
        },
        mounted() {
        },
        created() {
            this.getTreeData();
            this.getDataList();
        },
        methods: {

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
            getSelectedDataName() {

            },
            getSelectedDataIsLeaf(val) {
                this.isLeaf = val;
            },

            filterNode(value, data) {
                if (!value) return true
                return (data.inventoryName.indexOf(value) !== -1 || data.type.indexOf(value) !== -1)
            },

            nodeClickHandle(value, data) {
                this.inventoryId = value.id
                this.inventoryName = value.inventoryName
                this.getVersionList();
            },

            changeDropdownHandler(val) {
                this.version = val.versionNo
                this.versionName = val.versionName
                this.versionDescription = val.versionDescription
                this.getBomTree()
            },

            getDataList() {
                this.dataList = [];
                this.dataList.push({
                    label: "全部菜单",
                    id: "0",
                    node: "parentNode",
                    children: [],
                });
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/basInventory/queryAllInventory'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'firstDataId': this.firstDataId,
                        'isSelfMade': 1,
                        // 'search': this.search,
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.dataList = data.list
                        this.getVersionList();
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(response.data.msg);
                    }
                })
            },

            addVersionHandle(data) {
                this.$nextTick(() => {
                    this.$refs.addBomVersion.init('', data)
                })
            }
            ,

            versionAddFinishHandle() {
                this.getVersionList()
            }
            ,

            getVersionList() {
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/bomVersion/queryVersionPage'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'inventoryId': this.inventoryId,
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.page !== undefined) {
                            this.versionList = data.page.records
                            this.total = data.page.total
                        } else {
                            this.versionList = []
                            this.total = 0
                        }
                    } else {
                        this.versionList = []
                    }
                })
            }
            ,

            // 每页数
            sizeChangeHandle(val) {
                this.size = val
                this.current = 1
                this.getVersionList()
            }
            ,
            //分页改变
            currentChangeHandle({type, currentPage, pageSize}) {
                if (type === "current") {
                    this.current = currentPage;
                    this.getVersionList();
                } else {
                    this.sizeChangeHandle(pageSize);
                }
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

            bomEditHandle(editFlag, row) {
                if(typeof row.versionNo =='undefined')
                {
                    this.data.title=this.inventoryName;
                }
                else
                {
                    this.data.title = this.inventoryName + "  " + row.versionNo
                }                
                
                this.data.path = row.id + editFlag;
                this.data.name = row.id + editFlag;

                this.$router.createDynamicRoute(this.data, {'versionId': row.id, editFlag: editFlag}, true)

            },

            //全屏窗口
            fullScreen() {
                let flowBox = this.$refs.flowBox.$el;
                this.isFullScreen = !this.isFullScreen;
                if (!this.isFullScreen) {
                    this.elCardStyle = {
                        height: "100%",
                    };
                } else {
                    this.elCardStyle = {
                        position: "fixed",
                        top: "0",
                        left: "0",
                        width: "100%",
                        height: "100%",
                        zIndex: "2000",
                    };
                }
            }
            ,
        }
        ,
    }
    ;
</script>
<style lang="scss">
    @import "~@/platform/assets/scss/mixi.scss";

    .process-list {
        .right-card-content {

            &__box {
                box-shadow: $shadow-1-down;
            }
        }

        .splitter-paneL {
            box-shadow: $shadow-1-right !important;
        }

        .right-card-content.process-chart {
            .el-dropdown__icon {
                margin: -1px 3px;
            }
        }

        .project-dropdown {
            //设置高度才能显示出滚动条 !important
            height: 200px;
            overflow: auto;
        }

        .project-dropdown::-webkit-scrollbar {
            width: 5px;
            height: 5px;
            background-color: #f5f5f5;
        }

        .project-dropdown::-webkit-scrollbar-track {
            //-webkit-box-shadow: inset 0 0 6px rgba(0,0,0,0.3);
            border-radius: 10px;
            background-color: #f5f5f5;
        }
    }

</style>

