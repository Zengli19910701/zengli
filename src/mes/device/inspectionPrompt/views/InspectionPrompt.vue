<template>
    <article style="padding: 16px">
        <vxe-toolbar custom print export :refresh="{query:this.getDataList}">
            <template v-slot:buttons>
                <el-row>
                    <el-col :span="18">
                        <el-input
                                placeholder="请输入车间/设备编号-名称进行搜索"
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
                <p style="background-color: #99CC66;height: 60%">&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp</p>
                <p style="color: #99CC66">：表示巡检正常</p>&nbsp&nbsp
                <p style="background-color: #FF9933;height: 60%">&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp</p>
                <p style="color: #FF9933">：表示临近巡检</p>&nbsp&nbsp
                <p style="background-color: #FF6666;height: 60%">&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp&nbsp</p>
                <p style="color: #FF6666;margin-right: 25px">：表示巡检超期</p>&nbsp&nbsp
            </template>
        </vxe-toolbar>
        <vxe-table
                :row-class-name="tableRowClassName"
                align="center"
                size="small"
                show-overflow
                export-config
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
                    type="checkbox"
                    header-align="center"
                    align="center"
                    width="50">
            </vxe-table-column>
            <vxe-table-column
                    field="deviceNo"
                    align="center"
                    title="设备编码"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="deviceName"
                    align="center"
                    title="设备名称">
            </vxe-table-column>
            <vxe-table-column
                    field="workshopCombin"
                    align="center"
                    title="车间名称"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="inspectionUserName"
                    align="center"
                    title="巡检人">
            </vxe-table-column>
            <vxe-table-column
                    field="inspectionTime"
                    align="center"
                    title="上次巡检时间">
            </vxe-table-column>
            <vxe-table-column
                    field="nextInspectionTime"
                    align="center"
                    title="此次巡检时间">
            </vxe-table-column>
            <vxe-table-column
                    field="inspectionDepName"
                    align="center"
                    title="巡检部门"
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
                            title="巡检"
                            icon="el-icon-view"
                            @click="addOrUpdateHandle(scope.row.id)">巡检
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
    import addOrUpdate from '../components/AddInspectionPromot'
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

            tableRowClassName({row, rowIndex}) {
                if (rowIndex === 1) {
                    return 'warning-row';
                } else if (rowIndex === 2) {
                    return 'success-row';
                }
                return 'success-row';
            },

            getDataList() {
                this.dataList = []
                this.dataListLoading = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/inspection'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'search': this.search,
                        'deviceId': ''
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
<style>
     .warning-row {
        background: #FF0033;
    }

     .latest-row {
        background: #FF9933;
    }

     .success-row {
        background: #99CC66;
    }
</style>