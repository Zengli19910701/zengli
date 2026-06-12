<template>
    <article style="margin-top: 10px">
        <el-row>
            <el-col :span="24" style="text-align: right;padding: 0 10px 10px 10px">
                <el-button :disabled="disabled" type="success" size="small"
                           @click="addProcessHandle('0','')"
                           icon="el-icon-plus">添加工序
                </el-button>
                <el-button
                        :disabled="disabled"
                        size="small"
                        type="success"
                        icon="el-icon-check"
                        @click="selectRouteHandel()">
                    选择工艺路线
                </el-button>
                <el-button
                        size="small"
                        type="danger"
                        icon="el-icon-delete"
                        :disabled="dataListSelectionsId.length <= 0"
                        @click="deleteHandle(false)">
                    批量删除
                </el-button>
            </el-col>
        </el-row>

        <vxe-table
                align="center"
                size="small"
                :max-height="maxHeight"
                show-overflow
                export-config
                highlight-hover-row
                highlight-hover-column
                resizable
                row-key
                auto-resize
                :loading="dataListLoading"
                @checkbox-change="selectionChangeHandle"
                @checkbox-all="selectionChangeHandle"
                :data="dataList"
        >
            <vxe-table-column
                    type="checkbox"
                    width="60">
            </vxe-table-column>
            <vxe-table-column
                    field="id"
                    v-if="false">
            </vxe-table-column>
            <vxe-table-column
                    field="sequence"
                    header-align="center"
                    align="center"
                    min-width="100"
                    title="排序号">
            </vxe-table-column>
            <vxe-table-column
                    field="processNo"
                    header-align="center"
                    align="center"
                    min-width="100"
                    title="工序编号">
            </vxe-table-column>
            <vxe-table-column
                    field="processName"
                    header-align="center"
                    align="center"
                    min-width="100"
                    :show-overflow-tooltip="false"
                    title="工序名称">
            </vxe-table-column>
            <vxe-table-column
                    field="processContent"
                    header-align="center"
                    align="center"
                    min-width="100"
                    title="工序内容"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="ratedHour"
                    header-align="center"
                    align="center"
                    min-width="100"
                    title="工时">
            </vxe-table-column>
            <vxe-table-column
                    field="keyFlag"
                    header-align="center"
                    align="center"
                    min-width="100"
                    title="关键工序">
                <template slot-scope="scope">
                    <p v-if="scope.row.keyFlag === 0" style="color: red">✘</p>
                    <p v-else-if="scope.row.keyFlag === 1" style="color: blue">✔
                    </p>
                </template>
            </vxe-table-column>
            <vxe-table-column
                    field="inspectionFlag"
                    header-align="center"
                    align="center"
                    min-width="100"
                    title="检验标识">
            </vxe-table-column>
            <vxe-table-column
                    field="inspectionRequirement"
                    header-align="center"
                    align="center"
                    min-width="100"
                    title="检验标准"
                    :show-overflow-tooltip="true">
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
                            @click="addOrUpdateHandle(scope.row.id,'')">
                    </el-button>
                    <el-button
                            size="mini"
                            type="primary"
                            title="插入下级工序"
                            icon="el-icon-bottom-left"
                            @click="addProcessHandle(1,scope.row.sequence)">
                    </el-button>
                    <el-button
                            size="mini"
                            type="primary"
                            title="上移"
                            icon="el-icon-arrow-up"
                            @click="processMoveHandle(scope.row.id ,1)"
                            :disabled="scope.row.sequence == 1">
                    </el-button>
                    <el-button
                            size="mini"
                            type="primary"
                            title="下移"
                            icon="el-icon-arrow-down"
                            @click="processMoveHandle(scope.row.id , -1)"
                            :disabled="scope.row.sequence === total">
                    </el-button>
                    <el-button
                            size="mini"
                            type="danger"
                            title="删除"
                            icon="el-icon-delete"
                            @click="deleteHandle(true,scope.row.id,scope.row.processName)">
                    </el-button>
                </template>
            </vxe-table-column>
        </vxe-table>
        <vxe-pager
                style="position: absolute;bottom: 0px;width: 100%"
                perfect
                size="small"
                :current-page="current"
                :page-size="size"
                :total="total"
                :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
                @page-change="currentChangeHandle"
        ></vxe-pager>
        <SelectRoute ref="SelectRoute" @refreshDataList="getDataList"></SelectRoute>
        <addOrUpdate ref="addOrUpdate" @refreshDataList="getDataList"></addOrUpdate>
        <BomProcessEdit ref="BomProcessEdit" @refreshDataList="getDataList"></BomProcessEdit>
    </article>
</template>

<script>
    import SelectRoute from './SelectRoute';
    import BomProcessEdit from './BomProcessEdit';
    import addOrUpdate from './AddBomProcess';

    export default {
        name: "ProductProcessEdit",
        data() {
            return {
                bomNodeId: '',
                dataList: [],
                disabled: true,
                dataListLoading: false,
                dataListSelectionsId: [],
                dataListSelectionsName: [],
                //当前页面索引
                current: 1,
                //当前页显示多少条
                size: 100,
                //总页数
                total: 0,
                //表格最大宽度
                maxHeight:document.documentElement.clientHeight-177,
            }
        },
        created() {
        },
        components: {
            SelectRoute,
            addOrUpdate,
            BomProcessEdit
        },
        methods: {
            init(bomNodeId) {
                this.disabled = false
                this.bomNodeId = bomNodeId;
                this.getDataList()
            },

            selectRouteHandel() {
                this.$refs.SelectRoute.init(this.bomNodeId);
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


            // 表格checkBox多选
            selectionChangeHandle(val) {
                this.dataListSelectionsId = []
                this.dataListSelectionsName = []
                for (let i = 0; i < val.records.length; i++) {
                    this.dataListSelectionsId.push(val.records[i].id)
                    this.dataListSelectionsName.push(val.records[i].processName)
                }
            },

            // 新增 / 修改
            addOrUpdateHandle(id, sequence) {
                this.$nextTick(() => {
                    this.$refs.BomProcessEdit.init(id, sequence, this.bomNodeId)
                })
            },

            //添加工艺路线中的工序  弹出工序列表进行选择
            addProcessHandle(isInsert, sequence) {
                this.$refs.addOrUpdate.openView(isInsert, this.bomNodeId, sequence);
            },

            //工序顺序 改变（移动）事件
            processMoveHandle(id, flag) {
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/technology/processMove'),
                    method: 'put',
                    data: this.appHttp.adornParams({
                        'id': id,
                        'moveFlag': flag,
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message({
                            message: data.msg,
                            type: 'success',
                            duration: 1500
                        });
                        this.getDataList();
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                })
            },


            getDataList() {
                this.dataList = []
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/technology'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        current: this.current,
                        size: this.size,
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


            /**
             * 删除方法
             * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
             * @param {String} id isAloneDelete为true的情况下使用
             * @param {Boolean} userName isAloneDelete为true的情况下使用
             * */
            deleteHandle(isAloneDelete, id, name) {
                let ids = isAloneDelete ? [id] : this.dataListSelectionsId
                let names = isAloneDelete ? [name] : this.dataListSelectionsName
                this.$confirm('p', '提示', {
                    message: `
                        <p style="word-wrap:break-word">
                        您确定要对工序名称为&nbsp ${names.join(', ')} &nbsp的工序进行删除操作?
                        </p>
                    `,
                    dangerouslyUseHTMLString: true,
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/technology/deleteProcess'),
                        method: 'delete',
                        data: this.appHttp.adornParams(ids, false)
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
                            this.getDataList()
                            this.dataListSelectionsId = [];
                        } else {
                            this.messageBox && this.messageBox.close()
                            this.messageBox = this.$message.error(data.msg)
                        }
                    })
                }).catch(() => {
                })
            }
        }
    }
</script>

<style scoped>

</style>