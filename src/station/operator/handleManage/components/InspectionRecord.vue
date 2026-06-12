<template>
    <div>
        <el-dialog
                :title="'检验记录'"
                :close-on-click-modal="false"
                append-to-body
                width="900px"
                :visible.sync="visible">
            <el-table v-loading="dataListLoading"
                      highlight-current-row
                      :data="dataList"
                      border
                      :height="500"
                      row-key="id"
                      :default-expand-all="true"
                      style="width: 100%;">
                <el-table-column
                        prop="id"
                        v-if="false">
                </el-table-column>
                <el-table-column
                        prop="orderNo"
                        align="center"
                        label="订单编号"
                        :show-overflow-tooltip="true">
                </el-table-column>
                <el-table-column
                        prop="productName"
                        align="center"
                        label="产品名称"
                        :show-overflow-tooltip="true">
                </el-table-column>
                <el-table-column
                        prop="selfMadeName"
                        align="center"
                        label="自制件名称"
                        :show-overflow-tooltip="true">
                </el-table-column>
                <el-table-column
                        prop="processName"
                        align="center"
                        label="工序"
                        :show-overflow-tooltip="true">
                </el-table-column>
                <el-table-column
                        prop="actualStartTime"
                        align="center"
                        label="检验时间"
                        :show-overflow-tooltip="true">
                </el-table-column>
                <el-table-column
                        prop="inspectorName"
                        align="center"
                        label="检验员"
                        :show-overflow-tooltip="true">
                </el-table-column>
                <el-table-column
                        prop="inspectionResult"
                        align="center"
                        label="检验结果"
                        :show-overflow-tooltip="true">
                </el-table-column>
                <el-table-column
                        prop="category"
                        align="center"
                        label="检验类别"
                        :show-overflow-tooltip="true">
                    <template slot-scope="scope">
                        <p v-if="scope.row.category === 0" style="color: red">专检</p>
                        <p v-else-if="scope.row.category === 1" style="color: blue">自检</p>
                    </template>
                </el-table-column>
<!--                <el-table-column-->
<!--                        header-align="center"-->
<!--                        align="center"-->
<!--                        width="100"-->
<!--                        label="详细">-->
<!--                    <template slot-scope="scope">-->
<!--                        <el-button size="mini" plain type="success" @click="detailHandle(scope.row.id)">查看</el-button>-->
<!--                    </template>-->
<!--                </el-table-column>-->
            </el-table>
            <el-pagination slot="footer"
                           style="text-align: right"
                           @size-change="sizeChangeHandle"
                           @current-change="currentChangeHandle"
                           :current-page="current"
                           :page-sizes="[10, 20, 50, 100]"
                           background
                           :page-size="size"
                           :total="total"
                           layout="total, sizes, prev, pager, next, jumper">
            </el-pagination>

            <span slot="footer" class="dialog-footer">
                <el-button size="larger" @click="visible = false">关闭</el-button>
            </span>
        </el-dialog>
    </div>
</template>

<script>
    export default {
        name: "InspectorRecord",
        data() {
            return {
                visible: false,
                //当前页面索引
                pageIndex: 1,
                //当前页显示多少条
                pageSize: 5,
                //总页数
                totalPage: 0,

                productDefaultProps: {
                    children: 'children',
                    label: 'code'
                },

                productData: [],
                currentProductId: '',
                currentProductName: '',

                dataList: [],
                dataListLoading: false,

                userInfo: ''
            }
        },
        methods: {
            showDialog(taskId) {
                this.visible = true
                this.getDataList(taskId)
            },
            getDataList(taskId) {
                this.dataList = []
                this.dataListLoading = true
                this.$http({
                    url: this.appHttp.adornAppUrl('/operatorHandle/inspectionRecord'),
                    method: 'post',
                    data: this.appHttp.adornData({
                        'current': this.pageIndex,
                        'size': this.pageSize,
                        'taskId': taskId
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.page !== undefined) {
                            this.dataList = data.page.records
                            console.log("here",this.dataList)
                            this.totalPage = data.page.total
                        } else {
                            this.dataList = []
                            this.totalPage = 0
                        }
                        this.dataListLoading = false
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                })
            },
            detailHandle() {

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
        }
    }
</script>

<style scoped>

</style>