<template>
    <article style="padding: 16px">
        <vxe-toolbar custom print export :refresh="{query:this.getDataList}">
            <template v-slot:buttons>
                <el-row>
                    <el-col :span="12">
                        <el-input
                                placeholder="请输入仓库编号/名称进行搜索"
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
                <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete" @click="$message.warning('暂未启用!!!')"
                            :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button>
            </template>
        </vxe-toolbar>
        <vxe-table
                align="center"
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
                :data="dataList"
        >
            <vxe-table-column
                    field="id"
                    v-if="false">
            </vxe-table-column>
            <vxe-table-column
                    type="checkBox"
                    header-align="center"
                    align="center"
                    width="50">
            </vxe-table-column>
            <vxe-table-column
                    field="roomNo"
                    align="center"
                    title="仓库编号">
            </vxe-table-column>
            <vxe-table-column
                    field="roomName"
                    align="center"
                    title="仓库名称">
            </vxe-table-column>
            <!--                        <vxe-table-column-->
            <!--                                field="roomRating"-->
            <!--                                align="center"-->
            <!--                                title="库房等级">-->
            <!--                        </vxe-table-column>-->
            <!--                        <vxe-table-column-->
            <!--                                field="depName"-->
            <!--                                align="center"-->
            <!--                                title="所属部门"-->
            <!--                                :show-overflow-tooltip="true">-->
            <!--                        </vxe-table-column>-->
            <!--                        <vxe-table-column-->
            <!--                                field="directorName"-->
            <!--                                align="center"-->
            <!--                                title="负责人">-->
            <!--                        </vxe-table-column>-->
            <!--                        <vxe-table-column-->
            <!--                                field="storekeeperName"-->
            <!--                                align="center"-->
            <!--                                title="库管员">-->
            <!--                        </vxe-table-column>-->
            <!--                        <vxe-table-column-->
            <!--                                field="phone"-->
            <!--                                align="center"-->
            <!--                                title="联系电话"-->
            <!--                                :show-overflow-tooltip="true">-->
            <!--                        </vxe-table-column>-->
            <!--                        <vxe-table-column-->
            <!--                                field="isShelves"-->
            <!--                                align="center"-->
            <!--                                title="是否货架管理">-->
            <!--                            <template slot-scope="scope">-->
            <!--                                <p v-if="scope.row.isShelves === 0" style="color: red">✘</p>-->
            <!--                                <p v-else-if="scope.row.isShelves === 1" style="color: blue">✔-->
            <!--                                </p>-->
            <!--                            </template>-->
            <!--                        </vxe-table-column>-->
            <!--                        <vxe-table-column-->
            <!--                                field="address"-->
            <!--                                align="center"-->
            <!--                                title="仓库地址"-->
            <!--                                :show-overflow-tooltip="true">-->
            <!--                        </vxe-table-column>-->
            <!--                        <vxe-table-column-->
            <!--                                field="attribute"-->
            <!--                                align="center"-->
            <!--                                title="仓库描述"-->
            <!--                                :show-overflow-tooltip="true">-->
            <!--                        </vxe-table-column>-->
            <!--                        <vxe-table-column-->
            <!--                                field="remarks"-->
            <!--                                align="center"-->
            <!--                                title="备注"-->
            <!--                                :show-overflow-tooltip="true">-->
            <!--                        </vxe-table-column>-->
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
                            @click="deleteHandle(true,scope.row.id, scope.row.roomName)">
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
        <!-- 弹窗，新增/修改-->
        <add-or-update ref="addOrUpdate" @refreshDataList="getDataList"></add-or-update>
    </article>
</template>
​
<script>
    import addOrUpdate from '../components/AddStorageRoom'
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
                search: '',
                dataListSelectionsId: '',
                dataListSelectionsName: '',
                isAloneDelete: ''
            }
        },
        components: {
            addOrUpdate,
            singleSelectionTree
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
                    url: this.appHttp.adornAppUrl('/storageRoom_a'),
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
            // deleteHandle(isAloneDelete, id, name) {
            //     let ids = isAloneDelete ? [id] : this.dataListSelectionsId
            //     let names = isAloneDelete ? [name] : this.dataListSelectionsName
            //     this.$confirm('p', '提示', {
            //         message: `
            //             <p style="word-wrap:break-word">
            //             您确定要对仓库名称为&nbsp ${names.join(', ')} &nbsp的仓库进行删除操作?
            //             </p>
            //         `,
            //         dangerouslyUseHTMLString: true,
            //         confirmButtonText: '确定',
            //         cancelButtonText: '取消',
            //         type: 'warning'
            //     }).then(() => {
            //         this.appHttp({
            //             url: this.appHttp.adornAppUrl('/storageRoom_a'),
            //             method: 'delete',
            //             data: this.appHttp.adornParams(ids, false)
            //         }).then(result => {
            //             let data = result.data
            //             if (data && data.code === 40000) {
            //                 this.messageBox && this.messageBox.close()
            //                 this.messageBox = this.$message({
            //                     message: '操作成功',
            //                     type: 'success',
            //                     //duration: 1500,
            //                     onClose: () => {
            //                     }
            //                 })
            //                 this.getDataList()
            //             } else {
            //                 this.messageBox && this.messageBox.close()
            //                 this.messageBox = this.$message.error(data.msg)
            //             }
            //         })
            //     }).catch(() => {
            //     })
            // }
        }
    }
</script>