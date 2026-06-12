<template>
    <div class="split-pane">
        <split-pane :default-percent='18' :max-percent="40" split="vertical">
            <template slot="paneL">
                <el-card shadow="never" class="split-pane__card left-card-menu">
                    <el-scrollbar class="default-scrollbar"
                                  wrap-class="default-scrollbar__wrap"
                                  view-class="scrollbar__view">
                        <div class="split-pane__card__header">
                            <div style="margin-bottom: 10px">
                                <single-selection-tree
                                        :treeData="tableData"
                                        style="margin-bottom: 10px;"
                                        ref="treeInput"
                                        width="100%"
                                        size="small"
                                        placeholder="请选择产品分类"
                                        @listenToChildEvent="categoryTreeClick"
                                        :treeInputWidth="400">
                                </single-selection-tree>
                            </div>

                            <div style="margin-bottom: 10px">
                                <single-selection-tree
                                        :treeData="tableData"
                                        style="margin-bottom: 10px;"
                                        ref="treeInput"
                                        width="100%"
                                        size="small"
                                        placeholder="请选择产品"
                                        @listenToChildEvent="categoryTreeClick"
                                        :treeInputWidth="400">
                                </single-selection-tree>
                            </div>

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
                                :data="treeData"
                                :render-after-expand="false"
                                :props="routeProps"
                                node-key="id"
                                :default-expand-all="true"
                                :expand-on-click-node="false"
                                :check-on-click-node="true"
                                :check-strictly="true"
                                :highlight-current="true"
                                :filter-node-method="filterNode"
                                ref="routeTree"
                                @check-change="checkRoute">
                        </el-tree>
                    </el-scrollbar>
                </el-card>
            </template>
            <template slot="paneR">
                <el-col :span="24" style="margin-top: 10px">
                    <div class="split-pane" style="position: absolute">
                        <split-pane :default-percent='65' :min-percent="35" split="vertical">
                            <template slot="paneL">
                                <div style="margin-top: 10px">
                                    <el-row>
                                        <el-col :span="24">
                                            <vxe-table
                                                    align="center"
                                                    size="small"
                                                    show-overflow
                                                    export-config
                                                    :max-height="maxHeight2"
                                                    highlight-current-row
                                                    highlight-hover-column
                                                    resizable
                                                    row-key
                                                    :loading="dataListLoading1"
                                                    @checkbox-change="selectionChangeHandle"
                                                    @checkbox-all="selectionChangeHandle"
                                                    :data="dataList1"
                                            >
                                                <vxe-table-column
                                                        field="id"
                                                        v-if="false">
                                                </vxe-table-column>
                                                <vxe-table-column
                                                        field="sequence"
                                                        align="center"
                                                        title="工序序号">
                                                </vxe-table-column>
                                                <vxe-table-column
                                                        field="processNo"
                                                        align="center"
                                                        title="工序编号"
                                                        :show-overflow-tooltip="true">
                                                </vxe-table-column>
                                                <vxe-table-column
                                                        field="processName"
                                                        align="center"
                                                        title="工序名称"
                                                        :show-overflow-tooltip="true">
                                                </vxe-table-column>
                                                <vxe-table-column
                                                        field="processCategory"
                                                        align="center"
                                                        title="工序类别"
                                                        :show-overflow-tooltip="true">
                                                </vxe-table-column>
                                                <vxe-table-column
                                                        field="processContent"
                                                        align="center"
                                                        title="工序内容"
                                                        :show-overflow-tooltip="true">
                                                </vxe-table-column>
                                                <vxe-table-column
                                                        field="inspectionRequirement"
                                                        align="center"
                                                        title="检验标准"
                                                        :show-overflow-tooltip="true">
                                                </vxe-table-column>
                                                <vxe-table-column
                                                        field="processCycle"
                                                        align="center"
                                                        title="工序周期"
                                                        :show-overflow-tooltip="true">
                                                </vxe-table-column>
                                                <vxe-table-column
                                                        field="remarks"
                                                        align="center"
                                                        title="备注"
                                                        :show-overflow-tooltip="true">
                                                </vxe-table-column>
                                            </vxe-table>
                                        </el-col>
                                    </el-row>
                                </div>
                            </template>
                            <template slot="paneR">
                                <div style="line-height: 33px;padding: 10px 10px">
                                    <el-col :span="24" style="line-height: 33px;">
                                        <el-col :span="5">
                                            <div style="margin-bottom: 10px">
                                                <el-button @click="$message.warning('暂未启用!!!')" size="mini"
                                                           icon="el-icon-refresh" style="width: 100%">刷新
                                                </el-button>
                                            </div>
                                        </el-col>
                                        <el-col :span="9">
                                            <div style="margin-bottom: 10px;margin-left: 2px;margin-right: 2px">
                                                <el-button type="primary" @click="selectStandardHandler" size="mini"
                                                           plain icon="el-icon-plus" style="width: 100%">选择检验标准
                                                </el-button>
                                            </div>
                                        </el-col>
                                        <el-col :span="10">
                                            <div style="margin-bottom: 10px;margin-right: 20px">
                                                <el-button type="danger" @click="$message.warning('暂未启用!!!')"
                                                           size="mini" plain icon="el-icon-delete" style="width: 100%">
                                                    删除检验标准
                                                </el-button>
                                            </div>
                                        </el-col>
                                    </el-col>
                                </div>
                                <div>
                                    <el-col :span="24" >
                                        <el-table
                                                :data="tableData"
                                                size="mini"
                                                style="width: 100%">
                                            <el-table-column
                                                    type="selection"
                                                    width="55">
                                            </el-table-column>
                                            <el-table-column
                                                    prop="date"
                                                    label="检验项名称">
                                            </el-table-column>
                                            <el-table-column
                                                    prop="name"
                                                    label="检验项分类">
                                            </el-table-column>
                                            <el-table-column
                                                    prop="address"
                                                    label="检验标注">
                                            </el-table-column>
                                            <el-table-column
                                                    prop="address"
                                                    label="检测工具">
                                            </el-table-column>
                                        </el-table>
                                    </el-col>
                                </div>

                            </template>
                        </split-pane>
                    </div>
                </el-col>
                <selectInspectionStandard ref="selectInspectionStandard"></selectInspectionStandard>
            </template>
        </split-pane>
    </div>
</template>

<script>
    import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'
    import FileUploader from "@/platform/common/components/uploader/Uploader"
    import splitPane from 'vue-splitpane';
    import selectInspectionStandard from "../components/SelectInspectionStandard"

    export default {
        name: 'routeManage',
        data() {
            return {
                configurationKey: 'qwerty',
                formId1: '',
                //message实例容器  用于关闭上一个message
                messageBox: null,
                filterText: '',
                //树状目录默认数据格式修改
                routeProps: {
                    label: 'routeName',
                    id: 'id',
                    children: 'children'
                },
                defaultProps: {
                    children: 'children',
                    label: 'name'
                },
                leftMenuVisible: false,
                current: 1,
                size: 100,
                total: 0,
                //	总条目数
                dataListLoading: false,
                dataListLoading1: false,
                tableData: [],
                treeData: [],
                firstDataId: '',
                dataListSelectionsId: [],
                dataListSelectionsName: [],
                search: '',
                scope: '1',
                //表格1数据
                dataList: [],
                //表格1数据
                dataList1: [],
                routeId: '',
                routeName: '',
                moveFlag: '',
                routeProcessId: '',
                //工艺路线表格高度
                maxHeight1: document.documentElement.clientHeight - 177,
                //工艺指导书表格高度
                maxHeight2: document.documentElement.clientHeight - 145,


                allowUpload: '',
                allowDelete: '',
                allowDownload: ''
            };

        },
        watch: {
            filterText(val) {
                this.$refs.routeTree.filter(val)
            },
        },
        components: {
            singleSelectionTree,
            splitPane,
            FileUploader,
            selectInspectionStandard
        },
        created() {
            //获取产品目录
            this.getTreeData()
        },
        activated() {
        },
        methods: {
            checkRoute(data, checked, childChecked) {
                this.routeId = data.id
                this.routeName = data.routeName
                this.dataList = []
                this.current = 1
                this.getRouteProcess()

            },
            filterNode(value, data) {
                if (!value) return true
                return data.routeName.indexOf(value) !== -1
            },

            //选择检验标准
            selectStandardHandler() {
                this.$refs.selectInspectionStandard.openView()
            },

            scopeChange() {
                this.getRouteProcess()
            },

            //产品目录点击触发事件
            categoryTreeClick(val) {
                this.firstDataId = val
                this.getRoutes()
                this.routeId = ''
                this.getRouteProcess()
            },

            cellClassName({row, rowIndex, column, columnIndex}) {
                if (column.property === 'hideFlagProcess') {
                    if (row.hideFlagProcess === 1) {
                        return 'col-red'
                    }
                }
            },

            // // 每页数
            // sizeChangeHandle(val) {
            //     this.size = val
            //     this.current = 1
            //     this.getRouteProcess()
            // },
            //
            // //分页改变
            // currentChangeHandle({type, currentPage, pageSize}) {
            //     if (type === "current") {
            //         this.current = currentPage;
            //         this.getRouteProcess()
            //     } else {
            //         this.sizeChangeHandle(pageSize);
            //     }
            // },

            // 表格checkBox多选
            selectionChangeHandle(val) {
                this.dataListSelectionsId = []
                this.dataListSelectionsName = []
                for (let i = 0; i < val.records.length; i++) {
                    this.dataListSelectionsId.push(val.records[i].id)
                    this.dataListSelectionsName.push(val.records[i].processName)
                }
            },

            getTreeData() {
                this.tableData = []
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/basRoute/queryTree'),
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

            //请求工艺路线的工序信息所有数据
            getRouteProcess() {
                this.dataListLoading1 = true
                let params = {
                    routeId: this.routeId,
                    current: '1',
                    size: '10000',
                    searchString: this.searchString,
                }
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/basRoute/processList'),
                    params: this.appHttp.adornParams(params),
                    method: 'get'
                }).then((response) => {
                    this.dataList1 = response.data.list.page.records
                    this.dataListLoading1 = false
                }).catch(() => {
                    this.dataList1 = []
                    this.dataListLoading1 = false
                })
            },

            //获取当前产品下的工艺路线
            getRoutes() {
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/basRoute', false),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'firstDataId': this.firstDataId
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.treeData = data.list
                    } else {
                        this.treeData = []
                    }
                })
            },

            uploadFinished() {

            },
            uploadError() {

            },
            uploadSuccess() {

            },
            uploadComplete() {

            },
            error() {

            }


        }
    }
</script>
<style lang="scss" scoped>


    .right-content {
        position: absolute;
        left: 0;
        width: auto;
        right: 0;
        padding: 0 5px 10px 5px;
        max-height: 100%;
        overflow-y: auto;

        .el-input-group {
            width: 260px;
        }

        .filter-btn {
            margin: 0;
        }
    }

    .user-left-menu {
        background-color: #FFF;
        position: absolute;
        top: 0;
        left: 0;
        z-index: 100;
        bottom: 0;
        width: 300px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, .2), 0 0 6px rgba(0, 0, 0, .08);
        border-right: 1px solid rgba(0, 0, 0, 0.2);

        .shrink-btn {
            position: absolute;
            width: 40px;
            height: 50px;
            line-height: 50px;
            text-align: center;
            z-index: 10;
            color: #FFF;
            display: block;
            right: -41px;
            top: 30px;
            cursor: pointer;
            background-color: rgba(0, 0, 0, 0.6);
            border-radius: 0 4px 4px 0;
        }

        .shrink-btn:active {
            transition: opacity 0.2s linear;
            opacity: 0.5;
        }

        .el-tree {
            padding: 0;
            border-bottom: none;
            background: #FFF;
            border-right: none;
            border-left: none;

            .el-tree-node {
                padding-top: 0;

                .el-tree-node__content {
                    line-height: 1.5;
                    padding: 10px;
                    box-sizing: content-box;
                }
            }
        }

        .el-card__body {
            padding: 0;
        }

        .el-card {
            padding: 0;
        }

        .el-menu {
            border: none;

            .el-menu-item {
                padding: 0;
                margin: 0;
            }
        }

        .el-collapse-item__header {
            padding-left: 10px;

            span {
                line-height: inherit;
                margin-right: 10px;
            }
        }

        .el-collapse-item__content {
            padding-bottom: 0;
            font-size: 12px;
        }

        .el-tree-node__label {
            font-size: 12px;
        }

        .col-red {
            background-color: red;
            color: #fff;
        }
    }
</style>
