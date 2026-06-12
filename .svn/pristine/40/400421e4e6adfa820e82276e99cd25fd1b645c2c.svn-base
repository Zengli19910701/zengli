<template>

    <div style="background-color: #1a1a1a;width: 100%;height: 835px;padding: 25px">
        <el-col :span="24">
            <p style="color: white;font-size: 40px;text-align: center;margin-top: 25px">选配方案</p>
        </el-col>

        <el-col :span="24" style="margin-top: 20px">
            <el-col :span="24">
                <vxe-table
                        max-height="450"
                        size="small"
                        ref="xTable"
                        border
                        auto-resize
                        keep-source
                        :header-cell-class-name="headerCellClassName"
                        :row-class-name="rowClassName"
                        show-header-overflow
                        show-overflow
                        align="center"
                        :edit-config="{trigger: 'click', mode: 'row', showStatus: true}"
                        :data="tableData">
                    <vxe-table-column type="seq" width="120px" title="序号"></vxe-table-column>
                    <vxe-table-column field="name" title="部件A"></vxe-table-column>
                    <vxe-table-column field="weight1"title="重量"></vxe-table-column>
                    <vxe-table-column field="name" title="部件B"></vxe-table-column>
                    <vxe-table-column field="weight2" title="重量"></vxe-table-column>
                    <vxe-table-column field="name" title="部件C"></vxe-table-column>
                    <vxe-table-column field="weight3" title="重量"></vxe-table-column>
                    <vxe-table-column field="weight4" title="总重"></vxe-table-column>
                </vxe-table>
            </el-col>

            <el-col :span="12">

            </el-col>
        </el-col>


        <div>
            <el-col :span="24" style="position: absolute;left: 0px;bottom: 30px;right: 0px;width: 100%;margin-left: 10px">
                <el-col :span="18">
                    <div style="margin-left: 30px;">
<!--                        <el-button type="warning" icon="el-icon-warning-outline" style="width: 150px;height:50px;font-size: 20px;">异常呼叫</el-button>-->
<!--                        <el-button type="success" icon="el-icon-document" style="width: 170px;height:50px;font-size: 20px; ">作业指导书</el-button>-->
<!--                        <el-button @click="insertEvent(null)" style="width: 170px;height:50px;font-size: 20px; ">添加</el-button>-->
<!--                        <el-button type="danger" @click="$refs.xTable.removeCheckboxRow()" style="width: 170px;height:50px;font-size: 20px; ">删除选中</el-button>-->
                    </div>
                </el-col>
                <el-col :span="6" style="text-align: right">
                    <div style="margin-right: 50px">
<!--                        <el-button type="danger" style="width: 150px;height:50px;font-size: 20px; ">装配完成</el-button>-->
                    </div>
                </el-col>

            </el-col>
        </div>
    </div>
</template>

<script>
    export default {
        name: "工位3",
        data() {
            return{
                active: 1,
                value: "",
                tableData: [
                    { id: 10001, name: '82031', role: 'Develop', sex: 'AAAAA-111', age: 28, address: 'vxe-table 从入门到放弃' },
                    { id: 10002, name: '82036', role: 'Test', sex: 'AAAAA-112', age: 22, address: 'Guangzhou' },
                    { id: 10003, name: '82035', role: 'PM', sex: 'AAAAA-113', age: 32, address: 'Shanghai' },
                    { id: 10004, name: '82034', role: 'Designer', sex: 'AAAAA-114', age: 24, address: 'Shanghai' },
                    { id: 10005, name: '82032', role: 'Designer', sex: 'AAAAA-115 ', age: 24, address: 'Shanghai' },
                    { id: 10001, name: '82031', role: 'Develop', sex: 'AAAAA-111', age: 28, address: 'vxe-table 从入门到放弃' },
                    { id: 10002, name: '82036', role: 'Test', sex: 'AAAAA-112', age: 22, address: 'Guangzhou' },
                    { id: 10003, name: '82035', role: 'PM', sex: 'AAAAA-113', age: 32, address: 'Shanghai' },
                    { id: 10004, name: '82034', role: 'Designer', sex: 'AAAAA-114', age: 24, address: 'Shanghai' },
                    { id: 10005, name: '82034', role: 'Designer', sex: 'AAAAA-114', age: 24, address: 'Shanghai' },


                    { id: 10001, name: '82031', role: 'Develop', sex: 'AAAAA-111', age: 28, address: 'vxe-table 从入门到放弃' },
                    { id: 10002, name: '82036', role: 'Test', sex: 'AAAAA-112', age: 22, address: 'Guangzhou' },
                    { id: 10003, name: '82035', role: 'PM', sex: 'AAAAA-113', age: 32, address: 'Shanghai' },
                    { id: 10004, name: '82034', role: 'Designer', sex: 'AAAAA-114', age: 24, address: 'Shanghai' },
                    { id: 10005, name: '82032', role: 'Designer', sex: 'AAAAA-115 ', age: 24, address: 'Shanghai' },
                    { id: 10001, name: '82031', role: 'Develop', sex: 'AAAAA-111', age: 28, address: 'vxe-table 从入门到放弃' },
                    { id: 10002, name: '82036', role: 'Test', sex: 'AAAAA-112', age: 22, address: 'Guangzhou' },
                    { id: 10003, name: '82035', role: 'PM', sex: 'AAAAA-113', age: 32, address: 'Shanghai' },
                    { id: 10004, name: '82034', role: 'Designer', sex: 'AAAAA-114', age: 24, address: 'Shanghai' },
                    { id: 10005, name: '82034', role: 'Designer', sex: 'AAAAA-114', age: 24, address: 'Shanghai' },

                ]
            }
        },
        methods: {
            next() {
                if (this.active++ > 2) this.active = 0;
            },
            headerCellClassName ({ column, columnIndex }) {
                return 'row-head'
            },
            rowClassName ({ row, rowIndex }) {
                return 'col-inner'
            },

            insertEvent (row) {
                let xTable = this.$refs.xTable
                const record = {
                    checked: false
                }
                xTable.insertAt(record, row).then(({ row }) => {
                    xTable.setActiveRow(row)
                })
            },
        }
    }
</script>

<style>

    .row-head {
        background-color: black;
        font-size: 25px;
        color: #fff;
    }
    .col-inner {
        background-color: black;
        font-size: 20px;
        color: #fff;
    }
    .col-red {
        background-color: red;
        color: #fff;
    }
    .col-orange {
        background-color: #f60;
        color: #fff;
    }
</style>