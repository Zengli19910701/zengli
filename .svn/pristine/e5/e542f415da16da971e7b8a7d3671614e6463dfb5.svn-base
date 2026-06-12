<template>
    <article v-if="buttonFlag==='0'">
        <vxe-toolbar custom print export :refresh="{query:this.getDataList}">
            <template v-slot:buttons>
                <el-row style="margin-right: 10px">
                    <!--                    <el-col :span="12">-->
                    <!--                        <vxe-radio-group v-model="buttonFlag" @change="scopeChange">-->
                    <!--                            <vxe-radio-button label="0" content="不合格审理" ></vxe-radio-button>-->
                    <!--                            <vxe-radio-button label="1" content="已审理记录" ></vxe-radio-button>-->
                    <!--                        </vxe-radio-group>-->
                    <!--                        &lt;!&ndash;                        <el-select&ndash;&gt;-->
                    <!--                        &lt;!&ndash;                                style="width: 400px"&ndash;&gt;-->
                    <!--                        &lt;!&ndash;                                v-model="stateFlag"&ndash;&gt;-->
                    <!--                        &lt;!&ndash;                                size="small"&ndash;&gt;-->
                    <!--                        &lt;!&ndash;                                @change="scopeChange"&ndash;&gt;-->
                    <!--                        &lt;!&ndash;                        >&ndash;&gt;-->
                    <!--                        &lt;!&ndash;                            <el-option value="0" title="不合格审理"></el-option>&ndash;&gt;-->
                    <!--                        &lt;!&ndash;                            <el-option value="1" title="审理记录"></el-option>&ndash;&gt;-->
                    <!--                        &lt;!&ndash;                        </el-select>&ndash;&gt;-->
                    <!--                    </el-col>-->
                    <el-col :span="24" style="text-align: left;">
                        <el-input
                                placeholder="请输入汇报人/问题描述进行搜索"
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
                <!--                <vxe-button title="新增" type="submit" :circle="true" @click="addOrUpdateHandle()"-->
                <!--                            icon="vxe-icon&#45;&#45;plus"></vxe-button>-->
                <!--                <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete" @click="deleteHandle"-->
                <!--                            :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button>-->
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
                :sync-resize="true"
                row-key
                ref="a1"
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
                    type="checkbox"
                    header-align="center"
                    align="center"
                    width="50">
            </vxe-table-column>
            <vxe-table-column
                    field="problemContent"
                    align="center"
                    title="问题描述"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="jointId"
                    align="center"
                    title="联合ID"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="reporterName"
                    align="center"
                    title="汇报人">

            </vxe-table-column>
            <vxe-table-column
                    field="reportTime"
                    align="center"
                    title="汇报时间"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <!--            <vxe-table-column-->
            <!--                    field="handleContent"-->
            <!--                    align="center"-->
            <!--                    title="处理方法"-->
            <!--                    :show-overflow-tooltip="true">-->
            <!--            </vxe-table-column>-->
            <!--            <vxe-table-column-->
            <!--                    field="handlerName"-->
            <!--                    align="center"-->
            <!--                    title="处理人"-->
            <!--                    :show-overflow-tooltip="true">-->
            <!--            </vxe-table-column>-->
            <!--            <vxe-table-column-->
            <!--                    field="handleTime"-->
            <!--                    align="center"-->
            <!--                    title="处理时间"-->
            <!--                    :show-overflow-tooltip="true">-->
            <!--            </vxe-table-column>-->

            <vxe-table-column
                    field="stateFlag"
                    align="center"
                    title="当前状态"
                    :show-overflow-tooltip="true">
                <template slot-scope="scope">
                    <el-tag v-if="scope.row.stateFlag === 0" size="small" type="warning">未处理</el-tag>
                    <el-tag v-else-if="scope.row.stateFlag === 1" size="small" type="success">已处理</el-tag>
                </template>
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
                            title="处理"
                            icon="el-icon-s-promotion"
                            @click="addOrUpdateHandle(scope.row.id)">处理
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
    import addOrUpdate from './UnqualifiedDealing'
    import singleSelectionTree from '@/platform/common/components/SingleSelectionTree'

    export default {
        name: 'Menu',
        data() {
            return {
                buttonFlag: '0',
                dataList: [],
                dataListLoading: false,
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
            setButtonFlag(arg) {
                this.buttonFlag = arg
                if (arg === '0') {
                    this.getDataList();
                }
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
                    url: this.appHttp.adornAppUrl('/unqualified/queryUnqualifiedList'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'search': this.search,
                        'stateFlag': this.buttonFlag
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
        }
    }
</script>