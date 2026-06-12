<template>
    <article style="padding: 16px">
        <!-- 弹窗，新增/修改-->
        <add-or-update ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>
        <vxe-toolbar custom print export :refresh="{query:this.getDataList}">
            <template v-slot:buttons>
                <el-row>
                    <el-col :span="12">
                        <el-input
                                placeholder="请输入编号/名称/类别/内容进行搜索"
                                size="small"
                                v-model.trim="search"
                                clearable
                                style="margin-right: 10px;width: 80%;">
                            <el-button slot="append"
                                       icon="el-icon-search" @click="getDataList"></el-button>
                        </el-input>
                        <el-button-group>
                            <el-tooltip class="item" content="重置刷新" placement="top-start" effect="light">
                                <el-button class="reset-btn"
                                           type="media"
                                           size="small"
                                           icon="el-icon-refresh"
                                           @click="refresh()">
                                </el-button>
                            </el-tooltip>
                        </el-button-group>
                    </el-col>
                </el-row>
            </template>
            <template v-slot:tools>
                <vxe-button title="新增" type="submit" :circle="true" @click="addOrUpdateHandle()"
                            icon="vxe-icon--plus"></vxe-button>
                <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete" @click="deleteHandle"
                            :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button>
            </template>
        </vxe-toolbar>
        <vxe-table
                size="small"
                show-overflow
                export-config
                highlight-hover-row
                highlight-hover-column
                resizable
                row-key
                :loading="dataListLoading"
                @checkbox-change="selectionChangeHandle"
                @checkbox-all="selectionChangeHandle"
                :data="dataList">
            <vxe-table-column
                    type="checkbox"
                    header-align="center"
                    align="center"
                    width="50">
            </vxe-table-column>
            <vxe-table-column
                    field="id"
                    v-if="false">
            </vxe-table-column>
            <vxe-table-column
                    field="inventoryNo"
                    align="center"
                    title="存货编码"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="inventoryName"
                    align="center"
                    title="存货名称"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="unit"
                    align="center"
                    title="单位"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="specifications"
                    align="center"
                    title="规格型号"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="isSelfmade"
                    align="center"
                    title="是否自制件"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="hideFlag"
                    align="center"
                    title="隐藏标识"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="remarks"
                    align="center"
                    title="备注"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    fixed="right"
                    header-align="center"
                    align="center"
                    width="150"
                    title="操作">
                <template slot-scope="scope">
                    <el-button
                            size="mini"
                            type="primary"
                            title="修改"
                            icon="el-icon-edit"
                            @click="addOrUpdateHandle(scope.row.id)">
                    </el-button>
                    <el-button
                            size="mini"
                            type="danger"
                            title="删除"
                            icon="el-icon-delete"
                            @click="deleteHandle(true,scope.row.id,scope.row.inventoryName)">
                    </el-button>
                </template>
            </vxe-table-column>
        </vxe-table>
        <vxe-pager
                perfect
                size="small"
                :current-page="current"
                :page-size="size"
                :total="total"
                :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
                @page-change="currentChangeHandle"
        ></vxe-pager>
    </article>
</template>
​
<script>
    import addOrUpdate from '../conponents/AddPurchasedParts'
    import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'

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
                messageBox: null,
                tableData: [],
                firstDataId: '',
                firstDataName: '',
                dataListSelectionsId: [],
                dataListSelectionsName: [],
                search: '',

            }
        },
        components: {
            addOrUpdate,
            singleSelectionTree
        },
        created() {
            this.getTreeData();
            this.getDataList()
        },
        methods: {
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
            refresh() {
                this.search = ''
                this.firstDataId = ''
                this.firstDataName = ''
                this.getDataList()
            },
            getTreeData() {
                this.tableData = []
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/purchasedParts/queryTree', false),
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

            getSelectedDataId(val) {
                this.firstDataId = val
                this.getDataList()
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

            getDataList() {
                this.dataList = []
                this.dataListLoading = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/purchasedParts'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'firstDataId': this.firstDataId,
                        'search': this.search,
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
                        您确定要对&nbsp ${names.join(', ')} &nbsp进行删除操作?
                        </p>
                    `,
                    dangerouslyUseHTMLString: true,
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/purchasedParts'),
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