<template>
    <article class="sub-page parent-dom">
        <!-- 弹窗，新增/修改-->
        <add-or-update ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>
        <sub-page-card-box footer>
            <el-row slot="body">
                <el-col :span="24" class="text-align-right">
                    <el-tooltip class="item" effect="dark" content="新增" placement="top-start">
                        <el-button type="success" icon="el-icon-plus"
                                   size="medium"
                                   @click="addOrUpdateHandle()"></el-button>
                    </el-tooltip>
                </el-col>
                <el-col :span="24">
                    <el-table
                            :data="dataList"
                            border
                            row-key="id"
                            style="width: 100%;">
                        <el-table-column
                                prop="id"
                                v-if="false">
                        </el-table-column>
                        <el-table-column
                                prop="studentNo"
                                align="center"
                                label="学号"
                                :show-overflow-tooltip="true">
                        </el-table-column>
                        <el-table-column
                                prop="studentName"
                                align="center"
                                label="姓名"
                                :show-overflow-tooltip="true">
                        </el-table-column>
                        <el-table-column
                                fixed="right"
                                header-align="center"
                                align="center"
                                width="150"
                                label="操作">
                            <template slot-scope="scope">
                                <el-button
                                        size="mini"
                                        type="primary"
                                        plain
                                        title="修改"
                                        icon="el-icon-edit"
                                        @click="addOrUpdateHandle(scope.row.id)">
                                </el-button>
                                <el-button
                                        size="mini"
                                        type="danger"
                                        plain
                                        title="删除"
                                        icon="el-icon-delete"
                                        @click="deleteHandle(scope.row.id, scope.row.studentNo)">
                                </el-button>
                            </template>
                        </el-table-column>
                    </el-table>
                </el-col>
            </el-row>
            <el-pagination slot="footer"
                           @size-change="sizeChangeHandle"
                           @current-change="currentChangeHandle"
                           :current-page="current"
                           :page-sizes="[10, 20, 50, 100]"
                           :page-size="size"
                           :total="total"
                           layout="total, sizes, prev, pager, next, jumper">
            </el-pagination>
        </sub-page-card-box>
    </article>
</template>
​
<script>
    import addOrUpdate from '../components/add-or-update'

    export default {
        name: 'Menu',
        data() {
            return {
                dataList: [],
                dataListLoading: false,
                currentOrgGroupId: '',
                current: 1,
                size: 10,
                total: 0,
                //message实例容器  用于关闭上一个message
                messageBox: null
            }
        },
        components: {
            addOrUpdate
        },
        created() {
            this.getDataList()
        },
        methods: {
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
            getDataList() {
                this.dataList = []
                this.dataListLoading = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/student', false),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size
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
            // 新增 / 修改
            addOrUpdateHandle(id) {
                this.$nextTick(() => {
                    this.$refs.addOrUpdate.init(id)
                })
            },
            // 删除
            deleteHandle(id, studentNo) {
                this.$confirm(`确定对学号为[${studentNo}]进行[删除]操作?`, '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    this.$http({
                        url: this.appHttp.adornAppUrl('/student', false),
                        method: 'delete',
                        data: this.appHttp.adornParams([id])
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.messageBox && this.messageBox.close();
                            this.messageBox = this.$message({
                                message: '操作成功',
                                type: 'success',
                                duration: 1500,
                                onClose: () => {
                                }
                            });
                            this.getDataList()
                        } else {
                            this.messageBox && this.messageBox.close();
                            this.messageBox = this.$message.error(data.msg);
                        }
                    })
                }).catch(() => {
                })
            }
        }
    }
</script>