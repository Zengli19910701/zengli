<template>
    <article>
        <vxe-table
                align="center"
                size="small"
                show-overflow
                export-config
                highlight-hover-row
                highlight-hover-column
                resizable
                row-key
                auto-resize
                :height="tableHeight"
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
                    field="inspectionUserName"
                    align="center"
                    title="巡检人">
            </vxe-table-column>
            <vxe-table-column
                    field="inspectionTime"
                    align="center"
                    title="保养时间">
            </vxe-table-column>
            <vxe-table-column
                    field="nextInspectionTime"
                    align="center"
                    title="下次保养时间">
            </vxe-table-column>
            <vxe-table-column
                    field="inspectionDepName"
                    align="center"
                    title="巡检部门"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="result"
                    align="center"
                    title="巡检结果"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="problemDescription"
                    align="center"
                    title="问题描述"
                    :show-overflow-tooltip="true">
            </vxe-table-column>
            <vxe-table-column
                    field="remarks"
                    align="center"
                    title="备注"
                    :show-overflow-tooltip="true">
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

    export default {
        data() {
            return {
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
                tableHeight:(document.documentElement.clientHeight)/2-235,
            }
        },
        components: {},
        created() {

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
            getDataList(id) {
                this.dataList = []
                this.dataListLoading = true
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/inspection'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'search': this.search,
                        'deviceId': id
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