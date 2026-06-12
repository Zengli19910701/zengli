<template>
    <article style="padding: 16px">
            <el-row>
                <el-col :span="24">
                    <el-select v-model="currentAppId" placeholder="请选择服务"
                               size="small" @change="getModelList()" style="width: 500px">
                        <el-option
                                v-for="item in appData"
                                :key="item.id"
                                :label="item.name"
                                :value="item.id">
                        </el-option>
                    </el-select>
                </el-col>
            </el-row>
            <el-row style="height: 90%">
                <div class="text item" style="width: 40%;float:left;padding: 10px">
                    <el-collapse slot="body" v-model="activeName" accordion>
                        <el-collapse-item title="对象模型" name="model">
                            <div class="text item">
                                <div>
                                    <div style="margin-bottom: 10px">
                                        <el-button type=""
                                                   size="small"
                                                   @click="refreshModelHandler()">刷新
                                        </el-button>
                                    </div>
                                    <el-table
                                            ref="table"
                                            :data="modelDataList"
                                            border
                                            max-height="520"
                                            highlight-current-row
                                            v-loading="modelDataListLoading"
                                            @row-click="handleCurrentChange">
                                        <el-table-column
                                                prop="id"
                                                v-if="false">
                                        </el-table-column>
                                        <el-table-column
                                                prop="modelName"
                                                header-align="left"
                                                align="left"
                                                label="模型名称"
                                                width="200"
                                                show-overflow-tooltip>
                                        </el-table-column>
                                        <el-table-column
                                                prop="tableName"
                                                header-align="left"
                                                align="left"
                                                label="模型映射表"
                                                show-overflow-tooltip>
                                        </el-table-column>
                                        <el-table-column
                                                prop="objectName"
                                                header-align="left"
                                                align="left"
                                                label="模型映射服务类"
                                                width="150"
                                                show-overflow-tooltip>
                                        </el-table-column>
                                    </el-table>
                                </div>
                            </div>
                        </el-collapse-item>
                    </el-collapse>
                </div>
                <div class="text item" style="width: 60%;float:right;padding: 10px">
                    <el-tabs type="border-card">
                        <el-tab-pane label="模型属性">
                            <div class="text item">
                                <div style="height: 550px">
                                    <div style="margin-bottom: 10px" v-if="currentModelId">
                                        <el-button type=""
                                                   size="small"
                                                   @click="refreshColHandler()">刷新
                                        </el-button>
                                    </div>
                                    <el-table
                                            ref="colTable"
                                            :data="dataColList"
                                            border
                                            max-height="480"
                                            highlight-current-row
                                            @row-click="handleTableColCurrentChange"
                                            v-loading="dataColListLoading">
                                        <el-table-column
                                                prop="id"
                                                v-if="false">
                                        </el-table-column>
                                        <el-table-column
                                                type="index"
                                                label="序号"
                                                align="center"
                                                width="50">
                                        </el-table-column>
                                        <el-table-column
                                                prop="caption"
                                                header-align="left"
                                                align="left"
                                                label="属性名称"
                                                min-width="80"
                                                show-overflow-tooltip>
                                        </el-table-column>
                                        <el-table-column
                                                prop="tabColName"
                                                header-align="left"
                                                align="left"
                                                label="属性标识"
                                                show-overflow-tooltip>
                                        </el-table-column>
                                        <el-table-column
                                                prop="dataType"
                                                header-align="left"
                                                align="left"
                                                label="数据类型"
                                                min-width="60">
                                        </el-table-column>
                                        <el-table-column
                                                header-align="left"
                                                align="left"
                                                label="能否为空"
                                                min-width="60">
                                            <template slot-scope="scope">
                                                <span v-if="scope.row.nullable === 0">否</span>
                                                <span v-if="scope.row.nullable === 1">能</span>
                                            </template>
                                        </el-table-column>
                                        <el-table-column
                                                header-align="left"
                                                align="left"
                                                label="系统字段"
                                                min-width="60">
                                            <template slot-scope="scope">
                                                <span v-if="scope.row.syscol === 0">否</span>
                                                <span v-if="scope.row.syscol === 1">是</span>
                                            </template>
                                        </el-table-column>
                                        <el-table-column
                                                header-align="left"
                                                align="left"
                                                label="是否为唯一属性"
                                                min-width="60">
                                            <template slot-scope="scope">
                                                <span v-if="scope.row.pkFlg === 0">否</span>
                                                <span v-if="scope.row.pkFlg === 1">是</span>
                                            </template>
                                        </el-table-column>

                                    </el-table>
                                </div>
                            </div>
                        </el-tab-pane>
                        <el-tab-pane label="模型索引配置">
                            <div class="text item">
                                <div style="height: 550px">
                                    <div style="margin-bottom: 10px" v-if="currentModelId">
                                        <el-button type=""
                                                   size="small"
                                                   @click="refreshIdxHandler()">刷新
                                        </el-button>
                                    </div>
                                    <el-table
                                            ref="indexTable"
                                            :data="indexList"
                                            border
                                            max-height="480"
                                            @row-click="handleIndexCurrentChange"
                                            v-loading="indexListLoading">
                                        <el-table-column
                                                prop="id"
                                                v-if="false">
                                        </el-table-column>
                                        <el-table-column
                                                type="index"
                                                label="序号"
                                                align="center"
                                                width="50">
                                        </el-table-column>
                                        <el-table-column
                                                prop="name"
                                                header-align="center"
                                                align="center"
                                                width="200"
                                                label="索引名称"
                                                show-overflow-tooltip>
                                        </el-table-column>
                                        <el-table-column
                                                header-align="center"
                                                align="center"
                                                label="是否唯一"
                                                min-width="60">
                                            <template slot-scope="scope">
                                                <span v-if="scope.row.onlyOne === 0">否</span>
                                                <span v-if="scope.row.onlyOne === 1">是</span>
                                            </template>
                                        </el-table-column>
                                        <el-table-column
                                                prop="cols"
                                                header-align="center"
                                                align="center"
                                                label="包含列"
                                                min-width="300">
                                        </el-table-column>
                                    </el-table>
                                </div>
                            </div>
                        </el-tab-pane>
                        <el-tab-pane label="模型依赖配置">
                            <div>
                                <div style="height: 550px">
                                    <div style="margin-bottom: 10px" v-if="currentModelId">
                                        <el-button type=""
                                                   size="small"
                                                   @click="refreshAssHandler()">刷新
                                        </el-button>
                                    </div>
                                    <el-table
                                            ref="assTable"
                                            :data="assList"
                                            border
                                            max-height="480"
                                            @row-click="handleAssCurrentChange"
                                            v-loading="assListLoading">
                                        <el-table-column
                                                prop="id"
                                                v-if="false">
                                        </el-table-column>
                                        <el-table-column
                                                type="index"
                                                label="序号"
                                                align="center"
                                                width="50">
                                        </el-table-column>
                                        <el-table-column
                                                prop="name"
                                                header-align="center"
                                                align="center"
                                                label="外键名"
                                                show-overflow-tooltip>
                                        </el-table-column>
                                        <el-table-column
                                                prop="colNames"
                                                header-align="center"
                                                align="center"
                                                label="外键列"
                                                show-overflow-tooltip>
                                        </el-table-column>
                                        <el-table-column
                                                prop="refModelName"
                                                header-align="center"
                                                align="center"
                                                label="参照表名"
                                                min-width="100">
                                        </el-table-column>
                                        <el-table-column
                                                prop="refColNames"
                                                header-align="center"
                                                align="center"
                                                label="参照列"
                                                min-width="100"
                                                show-overflow-tooltip>
                                        </el-table-column>
                                        <el-table-column
                                                prop="delAction"
                                                header-align="center"
                                                align="center"
                                                label="删除动作"
                                                min-width="70">
                                            <template slot-scope="scope">
                                                <span v-if="scope.row.delAction === 'NO ACTION'">无动作</span>
                                                <span v-if="scope.row.delAction === 'CASCADE'">级联删除</span>
                                                <span v-if="scope.row.delAction === 'SET NULL'">设置为空</span>
                                            </template>
                                        </el-table-column>
                                        <el-table-column
                                                prop="updAction"
                                                header-align="center"
                                                align="center"
                                                label="更新动作"
                                                min-width="70">
                                            <template slot-scope="scope">
                                                <span v-if="scope.row.updAction === 'NO ACTION'">无动作</span>
                                                <span v-if="scope.row.updAction === 'CASCADE'">级联更新</span>
                                                <span v-if="scope.row.updAction === 'SET NULL'">设置为空</span>
                                            </template>
                                        </el-table-column>
                                    </el-table>
                                </div>
                            </div>
                        </el-tab-pane>
                    </el-tabs>
                </div>
            </el-row>
        </sub-page-card-box>
    </article>
</template>

<script>

    export default {
        name: "ProModel",
        data() {
            return {
                currentAppId: '',
                appDataLoading: false,
                appData: [],
                activeName: ['model'],
                // 模型数据
                currentModelId: '',
                currentModelName: '',
                modelDataList: [],
                modelDataListLoading: false,

                //表数据列数据
                dataColList: [],
                dataColListLoading: false,
                currentTableColId: '',
                currentTableColName: '',
                //索引数据
                indexList: [],
                indexListLoading: false,
                currentIndexId: '',
                currentIndexName: '',
                //关联数据
                assList: [],
                assListLoading: false,
                currentAssId: '',
                currentAssName: '',

            }
        },
        components: {

        },
        created() {
            this.updateAppList()
        },
        methods: {
            updateAppList() {
                this.dataList = []
                this.appDataLoading = true
                this.$http({
                    url: this.$http.adornUrl('/sysGroupApps/list/userOrgApp'),
                    method: 'get',
                    params: this.$http.adornParams({})
                }).then((response) => {
                    if (response.data && response.data.code === 40000) {
                        this.appDataLoading = false
                        this.appData = response.data.list
                        if (response.data.list.length > 0) {
                            this.currentAppId = response.data.list[0].id
                            this.getModelList()
                        } else {
                            this.currentAppId = ''
                        }
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(response.data.msg)
                    }
                }).catch(() => {
                })
            },
            // 获取模型数据
            getModelList() {
                this.currentModelId = ''
                this.currentModelName = ''
                this.modelDataList = []
                this.currentIndexId = ''
                this.currentIndexName = ''
                this.indexList = []
                this.currentAssId = ''
                this.currentAssName = ''
                this.assList = []
                this.currentTableColId = ''
                this.currentTableColName = ''
                this.dataColList = []
                this.modelDataListLoading = true
                this.$http({
                    url: this.$http.adornUrl('/proModelDs/query/list/'+this.currentAppId),
                    method: 'get',
                    params: this.$http.adornParams({})
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.list.length > 0) {
                            this.modelDataList = data.list;
                        } else {
                            this.modelDataList = [];
                        }
                        this.modelDataListLoading = false
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                })
            },
            //获取表列数据
            getTableColDataList() {
                this.dataColListLoading = true
                this.$http({
                    url: this.$http.adornUrl('/proModelColDs/query/list/'+this.currentModelId),
                    method: 'get',
                    params: this.$http.adornParams({})
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.list.length > 0) {
                            this.dataColList = data.list;
                        } else {
                            this.dataColList = [];
                        }
                        this.dataColListLoading = false
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                })
            },
            //获取索引数据
            getIndexDataList() {
                this.indexListLoading = true
                this.$http({
                    url: this.$http.adornUrl('/proModelIndexDs/query/list/'+this.currentModelId),
                    method: 'get',
                    params: this.$http.adornParams({})
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.list.length > 0) {
                            this.indexList = data.list;
                        } else {
                            this.indexList = [];
                        }
                        this.indexListLoading = false
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                })
            },
            //获取关联数据
            getAssDataList() {
                this.assListLoading = true;
                this.$http({
                    url: this.$http.adornUrl('/proModelAssociationDs/query/list/'+this.currentModelId),
                    method: 'get',
                    params: this.$http.adornParams({})
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.list.length > 0) {
                            this.assList = data.list;
                        } else {
                            this.assList = [];
                        }
                        this.assListLoading = false;
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }

                })
            },
            // 表点击事件
            handleCurrentChange(val) {
                this.currentModelId = val.id;
                this.currentModelName = val.tableName;
                this.currentIndexId = '';
                this.currentIndexName = '';
                this.currentAssId = '';
                this.currentAssName = '';
                this.currentTableColId = '';
                this.currentTableColName = '';
                this.getTableColDataList();
                this.getIndexDataList();
                this.getAssDataList();

            },
            // 表列点击事件
            handleTableColCurrentChange(val) {
                this.currentTableColId = val.id;
                this.currentTableColName = val.tabColName;
            },
            // 索引点击事件
            handleIndexCurrentChange(val) {
                this.currentIndexId = val.id;
                this.currentIndexName = val.name;
            },
            // 关联点击事件
            handleAssCurrentChange(val) {
                this.currentAssId = val.id;
                this.currentAssName = val.name;
            },
            // 模型刷新
            refreshModelHandler() {
                this.currentModelId = ''
                this.currentModelName = ''
                this.modelDataList = []
                this.currentIndexId = ''
                this.currentIndexName = ''
                this.indexList = []
                this.currentAssId = ''
                this.currentAssName = ''
                this.assList = []
                this.currentTableColId = ''
                this.currentTableColName = ''
                this.dataColList = []
                this.getModelList()
            },
            // 数据列刷新
            refreshColHandler() {
                this.currentTableColId = ''
                this.currentTableColName = ''
                this.getTableColDataList()
            },
            // 索引刷新
            refreshIdxHandler() {
                this.currentIndexId = ''
                this.currentIndexName = ''
                this.getIndexDataList()
            },
            // 外键刷新
            refreshAssHandler() {
                this.currentAssId = ''
                this.currentAssName = ''
                this.getAssDataList()
            },
        }
    }
</script>

<style lang="scss">
    .el-card__header .el-radio-group {
        float: left;
        margin-top: 9px;

    }

    .pro-model-component .p20-scrollbar__view {
        padding: 0 !important;
    }

    .pro-model-component {
        .el-collapse {
            border: none;
        }

        .el-collapse-item {
            border: none;

            &__header {
                border: none;
                background-color: #434E62;
                padding: 0 10px;
                color: #FFF;
                height: 36px;
                line-height: 36px;
                border-bottom: 1px solid rgba(0, 0, 0, 0.3);
            }

            &__wrap {
                border: none;

            }

            &__content {
                padding: 10px 0;
                overflow: hidden;
            }
        }
    }

    .role-operation-btn .iconfont {
        font-size: 13px;
    }
</style>