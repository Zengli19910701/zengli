<template>
    <div style="background-color: #1a1a1a;width: 100%;height: 835px">
        <el-col :span="24">
            <p style="color: white;font-size: 40px;text-align: center;margin-top: 25px">XXX组装生产管理系统</p>
        </el-col>
        <el-col :span="24" style="margin-top: 30px">
                <div style="margin-left: 50px;margin-right: 50px">
                    <el-steps :active="active" finish-status="success" process-status="finish ">
                        <el-step title="步骤 1"></el-step>
                        <el-step title="步骤 2"></el-step>
                        <el-step title="步骤 3"></el-step>
                        <el-step title="步骤 4"></el-step>
                        <el-step title="步骤 5"></el-step>
                    </el-steps>
                </div>
        </el-col>

            <el-col :span="24" style="margin-top: 40px">
                <el-col :span="12">
                <div>
                    <el-col :span="6">
                        <p style="text-align: left;color: white;margin-left: 60px;font-size: 20px">序号</p>
                    </el-col>
                    <el-col :span="18">
                        <el-input size="large" v-model="value" style="font-size: 20px;width: 280px;color: black"></el-input>
                    </el-col>
                </div>

                <el-col style="margin-top: 12px">
                    <el-col :span="6">
                        <p style="text-align: left;color: white;margin-left: 60px;font-size: 20px">箱子批号</p>
                    </el-col>
                    <el-col :span="18">
                        <el-input size="large" v-model="value" style="font-size: 20px;width: 280px"></el-input>
                    </el-col>
                </el-col>

                <el-col style="margin-top: 12px">
                    <el-col :span="6">
                        <p style="text-align: left;color: white;margin-left: 60px;font-size: 20px">温度</p>
                    </el-col>
                    <el-col :span="18">
                        <el-input size="large" v-model="value" style="font-size: 20px;width: 280px"></el-input>
                    </el-col>
                </el-col>

                <el-col style="margin-top: 12px">
                    <el-col :span="6">
                        <p style="text-align: left;color: white;margin-left: 60px;font-size: 20px">湿度</p>
                    </el-col>
                    <el-col :span="18">
                        <el-input size="large" v-model="value" style="font-size: 20px;width: 280px"></el-input>
                    </el-col>
                </el-col>

                <el-col style="margin-top: 12px">
                    <el-col :span="6">
                        <p style="text-align: left;color: white;margin-left: 60px;font-size: 20px;">检验员</p>
                    </el-col>
                    <el-col :span="18">
                        <el-input size="large" v-model="value" style="font-size: 20px;width: 280px"></el-input>
                    </el-col>
                </el-col>

                <el-col style="margin-top: 12px">
                    <el-col :span="6">
                        <p style="text-align: left;color: white;margin-left: 60px;font-size: 20px">检验结论</p>
                    </el-col>
                    <el-col :span="18">
                        <el-input type="text" v-model="value" size="large" style="font-size: 20px;width: 280px"></el-input>
                    </el-col>
                </el-col>


                <el-col :span="24" style="margin-top: 108px;">
                    <el-col :span="8">
                        <div style="background-color:#606266;margin-left: 40px">
                            <p style="color: lightpink;font-size: 20px;margin-left: 30px">剩余时间:</p>
                            <p style="color: white;font-size: 40px;margin-left: 70px">299秒</p>
                        </div>
                    </el-col>
                    <el-col :span="8">
                        <div style="background-color:#606266;margin-left: 40px">
                            <p style="color: lightpink;font-size: 20px;margin-left: 30px">额定时间:</p>
                            <p style="color: white;font-size: 40px;margin-left: 70px">300秒</p>

                        </div>
                    </el-col>
                    <el-col :span="6">

                    </el-col>
                </el-col>
                </el-col>

                <el-col :span="12">
                    <vxe-table
                            style="margin-right: 70px;min-height: 300px;"
                            border
                            :header-cell-class-name="headerCellClassName"
                            :row-class-name="rowClassName"
                            show-header-overflow
                            show-overflow
                            align="center"
                            :data="tableData">
                        <vxe-table-column type="seq" title="序号"></vxe-table-column>
                        <vxe-table-column field="name" title="物料名称"></vxe-table-column>
                        <vxe-table-column field="sex" title="所需数量"></vxe-table-column>
                        <vxe-table-column field="age" title="剩余数量"></vxe-table-column>
                    </vxe-table>
                </el-col>
            </el-col>


                    <div>
            <el-col :span="24" style="width: 100%;margin-left: 10px;margin-top: 30px">
                <el-col :span="12">
                    <div style="margin-left: 30px;">
                    <el-button type="warning" icon="el-icon-warning-outline" style="width: 150px;height:50px;font-size: 20px;">异常呼叫</el-button>
                    <el-button type="success" icon="el-icon-document" style="width: 170px;height:50px;font-size: 20px; ">作业指导书</el-button>
                    <el-button @click="next" style="width: 170px;height:50px;font-size: 20px; ">下一步</el-button>
                    </div>
                </el-col>
                <el-col :span="12" style="text-align: right">
                    <div style="margin-right: 50px">
                    <el-button type="danger" style="width: 100px;height:50px;font-size: 20px; ">登出</el-button>
                    </div>
                </el-col>

            </el-col>
    </div>
            </div>
</template>

<script>
    export default {
        name: "工位1",
        data() {
            return{
                active: 2,
                value: "",
                tableData: [
                    { id: 10001, name: 'Test1', role: 'Develop', sex: 'Man', age: 28, address: 'vxe-table 从入门到放弃' },
                    { id: 10002, name: 'Test2', role: 'Test', sex: 'Women', age: 22, address: 'Guangzhou' },
                    { id: 10003, name: 'Test3', role: 'PM', sex: 'Man', age: 32, address: 'Shanghai' },
                    { id: 10004, name: 'Test4', role: 'Designer', sex: 'Women ', age: 24, address: 'Shanghai' }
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