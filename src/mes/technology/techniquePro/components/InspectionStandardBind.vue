<template>
    <article style="margin-top: 52px">
        <div style="width: 100%;height: 4px;background-color: #DDDDDD"></div>
        <div class="split-pane" style="position: absolute;top: 56px">
            <split-pane :default-percent='70' :min-percent="25" split="vertical">
                <template slot="paneL">
                    <div style="margin-top: 10px">
                        <el-row>
                            <el-col :span="24">
                                <vxe-table
                                        align="center"
                                        size="small"
                                        show-overflow
                                        export-config
                                        :max-height="maxHeight"
                                        highlight-current-row
                                        highlight-hover-column
                                        resizable
                                        auto-resize
                                        row-key
                                        :loading="dataListLoading"
                                        @checkbox-change="selectionChangeHandle"
                                        @checkbox-all="selectionChangeHandle"
                                        :data="dataList"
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
                    <div>
                        <el-col :span="24" style="padding: 16px 16px 8px 16px">
                            <el-col :span="5">
                                <div>
                                    <el-button @click="$message.warning('暂未启用!!!')" size="small" icon="el-icon-refresh"
                                               style="width: 100%">刷新
                                    </el-button>
                                </div>
                            </el-col>
                            <el-col :span="9">
                                <div style="margin-left: 2px;margin-right: 2px">
                                    <el-button type="primary" @click="selectStandardHandler" size="small" plain
                                               icon="el-icon-plus" style="width: 100%">选择检验标准
                                    </el-button>
                                </div>
                            </el-col>
                            <el-col :span="10">
                                <div style="margin-right: 20px">
                                    <el-button type="danger" @click="$message.warning('暂未启用!!!')" size="small" plain
                                               icon="el-icon-delete" style="width: 100%">删除检验标准
                                    </el-button>
                                </div>
                            </el-col>
                        </el-col>
                    </div>


                    <div>
                        <el-col :span="24">
                            <vxe-table
                                    :data="tableData"
                                    show-overflow
                                    size="small"
                                    auto-resize
                                    style="width: 100%">
                                <vxe-table-column
                                        type="selection"
                                        width="55">
                                </vxe-table-column>
                                <vxe-table-column
                                        field="date"
                                        title="检验项名称">
                                </vxe-table-column>
                                <vxe-table-column
                                        field="name"
                                        title="检验项分类">
                                </vxe-table-column>
                                <vxe-table-column
                                        field="address"
                                        title="检验标准">
                                </vxe-table-column>
                                <vxe-table-column
                                        field="address"
                                        title="检测工具">
                                </vxe-table-column>
                            </vxe-table>
                        </el-col>
                    </div>

                </template>
            </split-pane>
        </div>
        <select-inspection-standard ref="selectInspectionStandard"></select-inspection-standard>
    </article>
</template>

<script>
    import selectInspectionStandard from './SelectInspectionStandard'

    export default {
        name: "InspectionStandardBind",
        data() {
            return {
                configurationKey: 'qwerty',
                formId1: '',
                bomNodeId: '',
                dataList: [],
                tableData: [],
                dataListLoading: false,
                dataListSelectionsId: [],
                dataListSelectionsName: [],
                //当前页面索引
                current: 1,
                //当前页显示多少条
                size: 100,
                //总页数
                total: 0,
                //表格高度控制
                maxHeight: '',

                allowUpload: '',
                allowDelete: '',
                allowDownload: ''
            }
        },
        created() {
        },
        components: {
            selectInspectionStandard
        },
        methods: {

            init(bomNodeId) {
                this.bomNodeId = bomNodeId;
                this.getDataList()
            },
            // 每页数
            sizeChangeHandle(val) {
                this.size = val
                this.current = 1
                this.getDataList(1)
            },
            // 分页空间 当前页改变 触发事件方法
            currentChangeHandle(val) {
                this.current = val
                this.getDataList(1)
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

            getDataList() {
                this.dataList = []
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/technology'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        current: '1',
                        size: '10000',
                        'bomNodeId': this.bomNodeId
                    })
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

            //选择检验标准
            selectStandardHandler() {
                this.$refs.selectInspectionStandard.openView()
            },

        }
    }
</script>

<style scoped>

</style>