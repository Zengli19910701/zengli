<template>
    <el-dialog
            :title="'新增'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <div style=" margin-top: 0px;height: 500px;">
            <split-pane :default-percent='75' :min-percent="25" split="vertical">
                <template slot="paneL">
                    <div>
                        <el-row class="header">
                            <el-col :span="24">
                                <div style="margin-top: 5px;margin-bottom: 10px">
                                    <el-input
                                            v-model.trim="search"
                                            placeholder="请输入编号/名称/类别/内容进行搜索"
                                            style="width: 100%"
                                            size="small"
                                            clearable>
                                        <el-button slot="append" size="small" type="success"
                                                   icon="el-icon-search"
                                                   @click="searchHandler"></el-button>
                                    </el-input>
                                </div>
                                <el-table
                                        height="400px"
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
                                            prop="processCycle"
                                            align="center"
                                            label="定额工时"
                                            :show-overflow-tooltip="true">
                                    </el-table-column>
                                    <el-table-column
                                            prop="remark"
                                            align="center"
                                            label="备注"
                                            :show-overflow-tooltip="true">
                                    </el-table-column>
                                </el-table>
                                <div style="text-align: center;padding: 10px;">
                                    <el-pagination
                                            :pager-count="5"
                                            @size-change="sizeChangeHandle"
                                            @current-change="currentChangeHandle"
                                            :current-page="pageIndex"
                                            background
                                            :page-size="pageSize"
                                            :total="total"
                                            layout="total,  prev, pager, next, jumper, sizes">
                                    </el-pagination>
                                </div>
                            </el-col>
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
                                        @close="tagCloseHandler(item)">{{item.processNo}} {{item.processName}}
                                </el-tag>
                            </div>
                            <div style="position: absolute;left: 0px;bottom: 0px;right: 0px;width: 100%;margin-left: 10px">
                                <el-col :span="12">
                                    <el-button size="medium" @click="clearResultHandler" style="width: 100%">清空
                                    </el-button>
                                </el-col>
                                <el-col :span="12">

                                    <el-button type="success" size="medium"
                                               @click="submitResultHandler" :disabled="isSubmitDisable"
                                               style="width: 100%">保存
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

    export default {
        data() {
            return {
                isSubmitDisable: false,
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
                processResult: {
                    uuid: '',
                    processId: '',
                    processNo: '',
                    processName: '',
                },
                routeId: '',
                sequence: '',
                isInsert: '',
            };
        },
        components: {
            splitPane
        },
        created() {
            this.getDataList()
        },
        methods: {
            openView(val1, val2, val3) {
                this.isInsert = val1
                this.routeId = val2
                this.sequence = val3
                this.visible = true;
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

            //设置所选行
            setCurrent(row) {
                this.$refs.singleTable.setCurrentRow(row);
            },
            handleCurrentChange(val) {
                if (val) {
                    this.currentRow = val;
                    this.processResult.uuid = getUUID();
                    console.log(this.processResult.id)
                    this.processResult.processId = val.id
                    this.processResult.processNo = val.processNo
                    this.processResult.processName = val.processName
                    this.selectionResult.push(JSON.parse(JSON.stringify(this.processResult)))
                    this.setCurrent()
                }
            },

            getDataList() {
                this.dataList = []
                this.dataListLoading = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/basProcess'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'search': this.search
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
            //标签关闭处理
            tagCloseHandler(data) {
                console.log(data)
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

            submitResultHandler() {
                this.isSubmitDisable = true
                //提交结果
                //输出
                let processIds = ""
                this.selectionResult.forEach(function (value) {
                    processIds += value.processId + ","
                })
                if (processIds.length <= 0) {
                    this.visible = false
                    return
                }

                this.appHttp({
                    url: this.appHttp.adornAppUrl('/basRoute/addRouteProcess', false),
                    method: 'post',
                    data: this.appHttp.adornParams({
                        'processIds': processIds,
                        'routeId': this.routeId,
                        'sequence': this.sequence,
                        'isInsert': this.isInsert,
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message({
                            message: data.msg,
                            type: 'success',
                            duration: 1500
                        });
                        this.visible = false;
                        this.$emit('getRouteProcess')
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                    this.$emit('submitProcess', processIds);
                    this.selectionResult = []
                    setTimeout(() => {
                        this.isSubmitDisable = false
                    }, 500);
                    this.visible = false;
                });


            },


        }
    };
</script>