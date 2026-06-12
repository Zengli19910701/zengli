<template>
    <article>
        <single-page>
        <div slot="header">
            <vxe-toolbar custom print export :refresh="{query:this.getDataList}">
            <template v-slot:buttons>
            <el-row >
                <el-col :span="8">
                    <el-input
                            placeholder="请输入入库单编号/存货编号/名称/入库批次/数量进行搜索"
                            size="small"
                            v-model.trim="search"
                            clearable
                            style="width: 80%;">
                        <el-button slot="append"
                                   icon="el-icon-search" @click="getDataList"/>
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
            </vxe-toolbar>
<!--                <el-col :span="16" class="align-right">-->
<!--                    <el-button-group>-->
<!--                        <el-button class="reset-btn"-->
<!--                                   type="primary"-->
<!--                                   size="small"-->
<!--                                   icon="el-icon-document"-->
<!--                                   @click="">生成入库单-->
<!--                        </el-button>-->
<!--                    </el-button-group>-->
<!--                </el-col>-->
        </div>
<!--            <el-row slot="body">-->
<!--                <el-col :span="24">-->
                    <vxe-table
                            slot="body"
                            :data="dataList"
                            border
                            size="medium"
                            row-key="id"
                            @selection-change="selectionChangeHandle"
                            style="width: 100%;">
                        <vxe-table-column
                                type="checkbox"
                                field="checkbox"
                                width="50"
                                fixed="left"
                        ></vxe-table-column>
                        <vxe-table-column
                                type="seq"
                                width="50"
                                fixed="left"
                        ></vxe-table-column>
                        <vxe-table-column
                                prop="id"
                                v-if="false">
                        </vxe-table-column>
                        <vxe-table-column
                                field="inStorageNo"
                                align="center"
                                title="入库单编号">
                        </vxe-table-column>
                        <vxe-table-column
                                field="orderNo"
                                align="center"
                                title="项目编号">
                        </vxe-table-column>
                        <vxe-table-column
                                field="roomName"
                                align="center"
                                title="仓库名称">
                        </vxe-table-column>
                        <vxe-table-column
                                field="inventoryName"
                                align="center"
                                title="存货名称"
                                width="180"
                                :show-overflow-tooltip="true">
                        </vxe-table-column>
                        <vxe-table-column
                                field="batchNo"
                                align="center"
                                title="批次"
                                :show-overflow-tooltip="true">
                        </vxe-table-column>
                        <vxe-table-column
                                field="quantity"
                                align="center"
                                title="数量"
                                :show-overflow-tooltip="true">
                        </vxe-table-column>
                        <vxe-table-column
                                field="mainUnit"
                                align="center"
                                title="单位"
                                :show-overflow-tooltip="true">
                        </vxe-table-column>
                        <vxe-table-column
                                field="type"
                                align="center"
                                title="规格型号"
                                :show-overflow-tooltip="true">
                        </vxe-table-column>
                        <vxe-table-column
                                field="supplierName"
                                align="center"
                                title="供应商"
                                :show-overflow-tooltip="true">
                        </vxe-table-column>
                        <vxe-table-column
                                field="isSelfMade"
                                align="center"
                                title="是否自制">
                            <template slot-scope="scope">
                                <p v-if="scope.row.isSelfMade === 0" style="color: red">✘</p>
                                <p v-else-if="scope.row.isSelfMade === 1" style="color: blue">✔
                                </p>
                            </template>
                        </vxe-table-column>
                        <vxe-table-column
                                field="submitUserName"
                                align="center"
                                title="登记人"
                                :show-overflow-tooltip="true">
                        </vxe-table-column>
                        <vxe-table-column
                                field="submitTime"
                                align="center"
                                title="登记时间"
                                :show-overflow-tooltip="true">
                        </vxe-table-column>
                        <vxe-table-column
                                field="remarks"
                                align="center"
                                title="备注"
                                :show-overflow-tooltip="true">
                        </vxe-table-column>
                    </vxe-table>
<!--                </el-col>-->
<!--            </el-row>-->
            <vxe-pager
                    slot="footer"
                    perfect
                    size="small"
                    :current-page="current"
                    :page-size="size"
                    :total="total"
                    :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
                    @page-change="currentChangeHandle"
            ></vxe-pager>
        </single-page>
    </article>
</template>
​
<script>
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
            // 当前页
            currentChangeHandle(val) {
                this.current = val
                this.getDataList()
            },
            refresh() {
                this.search = ''
                this.getDataList()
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
                this.dataListLoading = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/inStorageDetail'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'search':this.search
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
        }
    }
</script>
