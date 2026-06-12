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
                                        placeholder="请选择产品"
                                        @listenToChildEvent="categoryTreeClick"
                                        :treeInputWidth="400">
                                </single-selection-tree>
                            </div>
                            <el-col :span="12">
                                <div style="margin-bottom: 10px">
<!--                                    <el-button @click="addRoutesHandle" size="small" style="width: 100%">新增工艺路线</el-button>-->
                                </div>
                            </el-col>
                            <el-col :span="12">
                                <div style="margin-bottom: 10px">
<!--                                    <el-button @click="deleteRouteHandle" size="small" style="width: 100%">删除工艺路线</el-button>-->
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
                <el-col :span="24" class="right-card-content">
                        <el-row>
                            <el-col :span="18" style="position: absolute">
                                <el-radio-group v-model="scope"
                                                size="small"
                                                @change="scopeChange">
                                    <el-radio-button :label="1">
                                        检验标准预设
                                    </el-radio-button>
                                    <el-radio-button :label="2">
                                        工艺指导书
                                    </el-radio-button>
                                </el-radio-group>
                            </el-col>
                            <el-col :span="6" class="align-right">

                            </el-col>
                        </el-row>

                        <div  v-if="scope==1" class="split-pane" style="margin-top: 50px">
                            <split-pane :default-percent='70' :min-percent="30" split="vertical">
                                <template slot="paneL">
                                                <el-table
                                                        ref="singleTable"
                                                        :data="dataList"
                                                        border
                                                        :height="maxTableHeight"
                                                        :max-height="maxTableHeight"
                                                        size="small"
                                                        highlight-current-row
                                                        v-loading="dataListLoading"
                                                        @current-change="handleCurrentChange"
                                                        row-key="id"
                                                        style="width: 100%;">
                                                    <el-table-column
                                                            prop="id"
                                                            v-if="false">
                                                    </el-table-column>
                                                    <el-table-column
                                                            prop="processNo"
                                                            align="center"
                                                            label="工序编号"
                                                            :show-overflow-tooltip="true">
                                                    </el-table-column>
                                                    <el-table-column
                                                            prop="processName"
                                                            align="center"
                                                            label="工序名称"
                                                            :show-overflow-tooltip="true">
                                                    </el-table-column>
                                                    <el-table-column
                                                            prop="processCategory"
                                                            align="center"
                                                            label="工序类别"
                                                            :show-overflow-tooltip="true">
                                                    </el-table-column>
                                                    <el-table-column
                                                            prop="processContent"
                                                            align="center"
                                                            label="工序内容"
                                                            :show-overflow-tooltip="true">
                                                    </el-table-column>
                                                    <el-table-column
                                                            prop="inspectionRequirement"
                                                            align="center"
                                                            label="检验标准"
                                                            :show-overflow-tooltip="true">
                                                    </el-table-column>
                                                    <el-table-column
                                                            prop="processCycle"
                                                            align="center"
                                                            label="工序周期"
                                                            :show-overflow-tooltip="true">
                                                    </el-table-column>
                                                    <el-table-column
                                                            prop="remarks"
                                                            align="center"
                                                            label="备注"
                                                            :show-overflow-tooltip="true">
                                                    </el-table-column>
                                                </el-table>
                                                <div style="text-align: center">
                                                    <el-pagination
                                                            slot="footer"
                                                            @size-change="sizeChangeHandle"
                                                            @current-change="currentChangeHandle"
                                                            :current-page="current"
                                                            background
                                                            :page-size="size"
                                                            :total="total"
                                                            layout="total,  prev, pager, next, jumper, sizes">
                                                    </el-pagination>
                                                </div>
                                </template>
                                <template slot="paneR">
                                    <el-col :span="24" style="line-height: 33px;margin-bottom: 10px;margin-left: 10px;margin-top: 10px">
                                        <el-col :span="5">
                                            <div style="margin-bottom: 10px">
                                                <el-button @click="addRoutesHandle" size="mini" icon="el-icon-refresh" style="width: 100%">刷新</el-button>
                                            </div>
                                        </el-col>
                                        <el-col :span="9">
                                            <div style="margin-bottom: 10px;margin-left: 2px;margin-right: 2px">
                                                <el-button type="primary" @click="selectStandardHandler" size="mini" plain icon="el-icon-plus" style="width: 100%">选择检验标准</el-button>
                                            </div>
                                        </el-col>
                                        <el-col :span="10">
                                            <div style="margin-bottom: 10px;margin-right: 20px">
                                                <el-button type="danger" @click="deleteRouteHandle" size="mini" plain icon="el-icon-delete" style="width: 100%">删除检验标准</el-button>
                                            </div>
                                        </el-col>
                                        <el-col :span="24" style="margin-top:-22px">
                                            <el-divider ></el-divider>
                                        <el-table
                                                :data="tableData"
                                                size="mini"
                                                style="width: 100%;margin-top: -20px">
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
                                    </el-col>
                                </template>
                            </split-pane>
                        </div>

                        <div  v-if="scope==2" slot="body" class="split-pane">
                            <split-pane :default-percent='75' :min-percent="25" split="vertical">
                                <template slot="paneL">
                                    <div>
                                        <el-row class="header">
                                            <el-col :span="24" >
                                                <el-table
                                                        ref="singleTable"
                                                        :data="dataList"
                                                        border
                                                        :height="maxTableHeight"
                                                        :max-height="maxTableHeight"
                                                        size="small"
                                                        highlight-current-row
                                                        v-loading="dataListLoading"
                                                        @current-change="handleCurrentChange"
                                                        row-key="id"
                                                        style="width: 100%;">
                                                    <el-table-column
                                                            prop="id"
                                                            v-if="false">
                                                    </el-table-column>
                                                    <el-table-column
                                                            prop="processNo"
                                                            align="center"
                                                            label="工序编号"
                                                            :show-overflow-tooltip="true">
                                                    </el-table-column>
                                                    <el-table-column
                                                            prop="processName"
                                                            align="center"
                                                            label="工序名称"
                                                            :show-overflow-tooltip="true">
                                                    </el-table-column>
                                                    <el-table-column
                                                            prop="processCategory"
                                                            align="center"
                                                            label="工序类别"
                                                            :show-overflow-tooltip="true">
                                                    </el-table-column>
                                                    <el-table-column
                                                            prop="processContent"
                                                            align="center"
                                                            label="工序内容"
                                                            :show-overflow-tooltip="true">
                                                    </el-table-column>
                                                    <el-table-column
                                                            prop="inspectionRequirement"
                                                            align="center"
                                                            label="检验标准"
                                                            :show-overflow-tooltip="true">
                                                    </el-table-column>
                                                    <el-table-column
                                                            prop="processCycle"
                                                            align="center"
                                                            label="工序周期"
                                                            :show-overflow-tooltip="true">
                                                    </el-table-column>
                                                    <el-table-column
                                                            prop="remarks"
                                                            align="center"
                                                            label="备注"
                                                            :show-overflow-tooltip="true">
                                                    </el-table-column>
                                                </el-table>
                                                <div style="text-align: center">
                                                    <el-pagination
                                                            slot="footer"
                                                            @size-change="sizeChangeHandle"
                                                            @current-change="currentChangeHandle"
                                                            :current-page="current"
                                                            background
                                                            :page-size="size"
                                                            :total="total"
                                                            layout="total,  prev, pager, next, jumper, sizes">
                                                    </el-pagination>
                                                </div>
                                            </el-col>
                                        </el-row>
                                    </div>
                                </template>
                                <template slot="paneR">
                                    <el-col :span="24" style="line-height: 33px;margin-bottom: 10px;margin-left: 10px;margin-top: 10px">
                                        <file-uploader
                                                style="margin-right: 20px"
                                                :configuration-key="configurationKey"
                                                :form-id="formId1"
                                                :allow-upload="allowUpload"
                                                :allow-delete="allowDelete"
                                                :allow-download="allowDownload"
                                                @uploadComplete="uploadComplete"
                                                @uploadSuccess="uploadSuccess"
                                                @uploadError="uploadError"
                                                @uploadFinished="uploadFinished"
                                                @error="error"/>
                                    </el-col>
                                </template>
                            </split-pane>
                        </div>
                    <selectInspectionStandard ref="selectInspectionStandard"></selectInspectionStandard>
                    <AddRouteProcess ref="AddRouteProcess" @getRouteProcess="getRouteProcess"></AddRouteProcess>
                </el-col>


            </template>
        </split-pane>
    </div>
</template>

<script>
    import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'
    import selectInspectionStandard from "../components/SelectInspectionStandard"
    import AddRouteProcess from '../components/AddRouteProcess'
    import FileUploader from "@/platform/common/components/uploader/FileUploader"
    import splitPane from 'vue-splitpane';

    export default {
        name: 'InspectionStandardPreset',
        data() {
            return {
                screenWidth: document.body.clientWidth,     // 屏幕宽
                maxTableHeight: document.body.clientHeight-220,    // 屏幕高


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
                //搜索框筛选
                // searchString: '',
                page: 0,
                //当前页面索引
                current: 1,
                //当前页显示多少条
                size: 100,
                //总页数
                total: 0,
                //	总条目数
                dataListLoading: false,
                tableData: [],
                treeData: [],
                firstDataId: '',
                dataListSelectionsId: [],
                dataListSelectionsName: [],
                search: '',
                scope: '1',
                //表格1数据
                dataList: [],
                routeId: '',
                routeName: '',
                isEdit: false,
                moveFlag: '',
                routeProcessId: '',


            };

        },
        watch: {
            filterText(val) {
                this.$refs.routeTree.filter(val)
            },
        },
        components: {
            selectInspectionStandard,
            singleSelectionTree,
            splitPane,
            AddRouteProcess,
            FileUploader
        },
        created() {
            //获取产品目录
            this.getTreeData()
            console.log(this.maxTableHeight)
            //this.getSysPersonnel()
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
            abc(arg) {
                console.log(arg)
            },
            scopeChange() {
                this.current = 1
                if (this.scope === 1) {
                    //工艺路线绑定工序
                } else if (this.scope === 2) {
                    //工艺路线绑定工艺指导书
                }
            },

            //产品目录点击触发事件
            categoryTreeClick(val) {
                this.firstDataId = val
                this.getRoutes()
                this.routeId = ''
                this.getRouteProcess()
            },

            handleCurrentChange(val) {
                console.log(val)
            },


            isEditHandle() {
                this.isEdit = true
            },
            inputBlue() {
                alert(11)
                this.isEdit = false
            },

            // 表格checkBox多选
            selectionChangeHandle(val) {
                this.dataListSelectionsId = []
                this.dataListSelectionsName = []
                for (let i = 0; i < val.length; i++) {
                    this.dataListSelectionsId.push(val[i].id)
                    this.dataListSelectionsName.push(val[i].processName)
                }
            },
            //选择检验标准
            selectStandardHandler() {
                this.$refs.selectInspectionStandard.openView()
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

            /**
             * 请求工艺路线的工序信息表格数据和分页数据
             */
            getRouteProcess() {
                this.dataListLoading = true
                let params = {
                    //业务单元ID
                    routeId: this.routeId,
                    current: this.current,
                    size: this.size,
                    searchString: this.searchString,
                }

                this.appHttp({
                    url: this.appHttp.adornAppUrl('/basRoute/processList'),
                    params: this.appHttp.adornParams(params),
                    method: 'get'
                }).then((response) => {
                    this.dataList = response.data.list.records
                    this.total = response.data.list.total
                    this.dataListLoading = false
                }).catch(() => {
                    this.dataList = []
                    this.total = 0
                    this.dataListLoading = false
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
                    console.log(data)
                    if (data && data.code === 40000) {
                        this.treeData = data.list
                    } else {
                        this.treeData = []
                    }
                })
            },





            // 每页数
            sizeChangeHandle(val) {
                this.size = val
                this.current = 1
                this.getRouteProcess(1)
            },
            // 分页空间 当前页改变 触发事件方法
            currentChangeHandle(val) {
                this.current = val
                this.getRouteProcess(1)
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
    }
</style>
