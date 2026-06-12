<template>
    <article style="margin-top: 52px">
        <div style="width: 100%;height: 1px;background-color: #DDDDDD">
        </div>
        <div class="split-pane" style="position: absolute;top: 56px">
            <split-pane :default-percent='75' :min-percent="25" split="vertical">
                <template slot="paneL">
                    <div>
                        <el-row>
                            <el-col :span="24">
                                <vxe-table
                                        style="padding: 10px"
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
                                        @current-change="handleCurrentChange"
                                        @checkbox-change="selectionChangeHandle"
                                        @checkbox-all="selectionChangeHandle"
                                        :data="dataList"
                                >
                                    <vxe-table-column
                                            field="id"
                                            v-if="false">
                                    </vxe-table-column>
                                    <vxe-table-column
                                            field="workshopCombine"
                                            align="center"
                                            title="车间"
                                            :show-overflow-tooltip="true">
                                    </vxe-table-column>
                                    <vxe-table-column
                                            field="sectionCombine"
                                            align="center"
                                            title="工段"
                                            :show-overflow-tooltip="true">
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
<!--                                    <vxe-table-column-->
<!--                                            field="processCategory"-->
<!--                                            align="center"-->
<!--                                            title="工序类别"-->
<!--                                            :show-overflow-tooltip="true">-->
<!--                                    </vxe-table-column>-->
                                    <vxe-table-column
                                            field="processContent"
                                            align="center"
                                            title="工序内容"
                                            :show-overflow-tooltip="true">
                                    </vxe-table-column>
                                    <vxe-table-column
                                            field="ratedHour"
                                            align="center"
                                            title="定额工时"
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
                    <el-col :span="24" style="line-height: 33px;">
                        <div style="display: flex;padding: 10px" v-if="!hideFlag">
                            <p style="width: 100px">当前工序：</p>
                            <el-input size="small" readonly style="width: 50%" v-model="nowProcess"></el-input>
                            <el-button size="mini" type="primary" @click="materialBindHandle"
                                       :disabled="isSubmitDisable||(!materialNodeId||!tecRouteId)">绑定
                            </el-button>
                        </div>

                        <vxe-table
                                style="padding: 10px"
                                align="center"
                                size="small"
                                show-overflow
                                highlight-current-row
                                highlight-current-column
                                resizable
                                row-key
                                auto-resize
                                sync-resize
                                @current-change="handleCurrentChange1"
                                @checkbox-change="selectionChangeHandle"
                                @checkbox-all="selectionChangeHandle"
                                :data="materialList"
                        >
                            <vxe-table-column field="id" v-if="false"></vxe-table-column>
                            <vxe-table-column type="seq" width="60"></vxe-table-column>
                            <vxe-table-column field="sequence" title="工序序号"></vxe-table-column>
                            <vxe-table-column field="num" title="数量"></vxe-table-column>
                            <vxe-table-column field="inventoryName" title="材料名称"></vxe-table-column>
                            <vxe-table-column title="操作" v-if="!hideFlag">
                                <template slot-scope="scope">
                                    <el-button
                                            type="text"
                                            size="mini"
                                            @click="materialBindCancel(scope.row.tecMaterialBindId)"
                                            title="取消绑定">取消绑定
                                    </el-button>
                                </template>
                            </vxe-table-column>
                        </vxe-table>
                    </el-col>
                </template>
            </split-pane>
        </div>
    </article>
</template>

<script>
    import FileUploader from "@/platform/common/components/uploader/Uploader"

    export default {
        name: "MaterialBinding",
        data() {
            return {
                hideFlag: false,
                isInserting: true,
                isSubmitDisable: false,
                materialNodeId: '',
                tecMaterialBindId: '',
                tecRouteId: '',
                nowProcess: '',
                bomNodeId: '',
                dataList: [],
                materialList: [],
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

            }
        },
        created() {
        },
        components: {
            FileUploader
        },
        methods: {

            init(bomNodeId,hideFlag) {
                this.bomNodeId = bomNodeId;
                this.hideFlag = hideFlag
                this.getDataList()
                this.getMaterialList()
                this.dataClear();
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
                    url: this.appHttp.adornAppUrl('/technology/queryTecRouteList'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        // current: '1',
                        // size: '10',
                        'bomNodeId': this.bomNodeId
                    })
                }).then((response) => {
                    this.dataList = response.data.list
                    // this.total = response.data.list.total
                    this.dataListLoading = false
                }).catch(() => {
                    this.dataList = []
                    // this.total = 0
                    this.dataListLoading = false
                })
            },

            getMaterialList() {
                this.materialList = []
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/technology/getMaterialListByBomNodeId'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'bomNodeId': this.bomNodeId
                    })
                }).then((response) => {
                    this.materialList = response.data.list
                    this.dataListLoading = false
                }).catch(() => {
                    this.materialList = []
                    this.dataListLoading = false
                })
            },

            // 工艺路线表（工序）点击事件
            handleCurrentChange(val) {
                console.log(val);
                this.nowProcess = val.row.processNo + val.row.processName
                this.tecRouteId = val.row.id
            },

            // 材料表点击事件
            handleCurrentChange1(val) {
                console.log(val);
                this.materialNodeId = val.row.id
                if (val.row.tecMaterialBindId) {
                    this.isInserting = false;
                    this.tecMaterialBindId = val.row.tecMaterialBindId;
                } else {
                    this.isInserting = true;
                }
            },

            dataClear() {
                this.materialNodeId = '';
                this.tecMaterialBindId = '';
            },

            materialBindHandle() {
                this.isSubmitDisable = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/technology/materialBind'),
                    method: this.isInserting ? 'post' : 'put',
                    data: this.appHttp.adornParams({
                        'id': this.tecMaterialBindId || undefined,
                        'tecRouteId': this.tecRouteId,
                        'materialNodeId': this.materialNodeId,
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.getMaterialList()
                        this.dataClear();
                    } else {
                        this.$message.warning(data.message)
                    }
                })
                setTimeout(() => {
                    this.isSubmitDisable = false
                }, 500)
            },

            /**
             * 取消绑定
             * @param id
             * @param name
             */
            materialBindCancel(id) {
                let ids = [id]
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/technology/materialBindCancel'),
                    method: 'delete',
                    data: this.appHttp.adornParams(ids)
                }).then(result => {
                    let data = result.data
                    if (data && data.code === 40000) {
                        this.messageBox = this.$message.success(data.msg)
                        this.getMaterialList()
                        this.dataClear();
                    } else {
                        this.messageBox = this.$message.error(data.msg)
                    }
                })
            },


        }
    }
</script>

<style>

</style>
