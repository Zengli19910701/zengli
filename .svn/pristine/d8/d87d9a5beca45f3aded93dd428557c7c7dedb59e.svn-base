<template>
    <div style="background-color: #1a1a1a;width: 100%;height: 835px;padding: 25px" v-if="active ===1">
        <el-col :span="24">
            <p style="color: white;font-size: 40px;text-align: center;margin-top: 25px">生产取料工位</p>
        </el-col>
        <el-col :span="24" style="margin-top: 30px;">
                <el-steps :active="active" finish-status="success" process-status="finish ">
                    <el-step title="信息确认"></el-step>
                    <el-step title="开始取料"></el-step>
                    <el-step title="完成取料"></el-step>
                </el-steps>
        </el-col>

        <el-col :span="24" style="margin-top: 40px;font-size: 30px">
            <el-col :span="12">
                <el-col style="margin-top: 30px">
                    <el-col :span="8">
                        <p style="text-align: left;color: white;margin-left: 60px;">工单编号：</p>
                    </el-col>
                    <el-col :span="16">
                        <p style="text-align: left;color: white">A01-001-10</p>
                    </el-col>
                </el-col>
                <el-col style="margin-top: 30px">
                    <el-col :span="8">
                        <p style="text-align: left;color: white;margin-left: 60px">产品型号：</p>
                    </el-col>
                    <el-col :span="16">
                        <p style="text-align: left;color: white;">产品001</p>
                    </el-col>
                </el-col>
                <el-col style="margin-top: 30px">
                    <el-col :span="8">
                        <p style="text-align: left;color: white;margin-left: 60px">产品数量：</p>
                    </el-col>
                    <el-col :span="16">
                        <p style="text-align: left;color: white">20件</p>
                    </el-col>
                </el-col>
            </el-col>

            <el-col :span="12">
                <el-col style="margin-top: 30px">
                    <el-col :span="8">
                        <p style="text-align: left;color: white;margin-left: 60px">领料人：</p>
                    </el-col>
                    <el-col :span="16">
                        <p style="text-align: left;color: white">张三</p>
                    </el-col>
                </el-col>

                <el-col style="margin-top: 30px">
                    <el-col :span="8">
                        <p style="text-align: left;color: white;margin-left: 60px">领料时间：</p>
                    </el-col>
                    <el-col :span="16">
                        <p style="text-align: left;color: white">2020-11-19</p>
                    </el-col>
                </el-col>

                <el-col style="margin-top: 30px">
                    <el-col :span="8">
                        <p style="text-align: left;color: white;margin-left: 60px;">物料名称：</p>
                    </el-col>
                    <el-col :span="16">
                        <el-select v-model="value" placeholder="请选择">
                            <el-option
                                    style="width: 280px"
                                    v-for="item in options"
                                    :key="item.value"
                                    :label="item.label"
                                    :value="item.value"
                                    :disabled="item.disabled">
                            </el-option>
                        </el-select>
                        <!--                        <el-select size="large" v-model="value" >HYLG</el-select>-->
                    </el-col>
                </el-col>






                <!--                <vxe-table-->
<!--                        style="margin-right: 70px;min-height: 300px;"-->
<!--                        border-->
<!--                        :header-cell-class-name="headerCellClassName"-->
<!--                        :row-class-name="rowClassName"-->
<!--                        show-header-overflow-->
<!--                        show-overflow-->
<!--                        align="center"-->
<!--                        :data="tableData">-->
<!--                    <vxe-table-column type="seq" title="序号"></vxe-table-column>-->
<!--                    <vxe-table-column field="name" title="物料名称"></vxe-table-column>-->
<!--                    <vxe-table-column field="sex" title="所需数量"></vxe-table-column>-->
<!--                    <vxe-table-column field="age" title="剩余数量"></vxe-table-column>-->
<!--                </vxe-table>-->
            </el-col>
        </el-col>


        <div>
            <el-col :span="24" style="position: absolute;left: 0px;bottom: 30px;right: 0px;width: 100%;margin-left: 10px">
                <el-col :span="12">
                    <div style="margin-left: 30px;">
                        <el-button type="warning" icon="el-icon-warning-outline" style="width: 150px;height:50px;font-size: 20px;">异常呼叫</el-button>
                        <el-button type="success" icon="el-icon-document" style="width: 170px;height:50px;font-size: 20px; ">作业指导书</el-button>
<!--                        <el-button @click="next" style="width: 170px;height:50px;font-size: 20px; ">下一步</el-button>-->
                    </div>
                </el-col>
                <el-col :span="12" style="text-align: right">
                    <div style="margin-right: 50px">
                        <el-button type="primary" @click="next" style="width: 150px;height:50px;font-size: 20px; ">开始取料</el-button>
                    </div>
                </el-col>

            </el-col>
        </div>
    </div>

    <div style="background-color: #1a1a1a;width: 100%;height: 835px;padding: 25px" v-else-if="active ===2">
        <el-col :span="24">
            <p style="color: white;font-size: 40px;text-align: center;margin-top: 25px">生产取料工位</p>
        </el-col>
        <el-col :span="24" style="margin-top: 30px;">
                <el-steps :active="active" finish-status="success" process-status="finish ">
                    <el-step title="信息确认"></el-step>
                    <el-step title="开始取料"></el-step>
                    <el-step title="完成取料"></el-step>
                </el-steps>
        </el-col>

        <el-col :span="24" style="margin-top: 20px">
            <el-col :span="24">
                <vxe-table
                        ref="xTable"
                        border
                        :header-cell-class-name="headerCellClassName"
                        :row-class-name="rowClassName"
                        show-header-overflow
                        keep-source
                        show-overflow
                        align="center"
                        :edit-config="{trigger: 'click', mode: 'row', showStatus: true}"
                        :data="tableData">
                    <vxe-table-column type="checkbox" width="60"></vxe-table-column>
                    <vxe-table-column type="seq" width="120px" title="序号"></vxe-table-column>
                    <vxe-table-column field="name" title="物料编码" :edit-render="{name: 'input'}"></vxe-table-column>
                        <vxe-table-column field="sex" title="托盘编码" :edit-render="{name: 'input'}"></vxe-table-column>
                </vxe-table>
            </el-col>

            <el-col :span="12">

            </el-col>
        </el-col>


        <div>
            <el-col :span="24" style="position: absolute;left: 0px;bottom: 30px;right: 0px;width: 100%;margin-left: 10px">
                <el-col :span="18">
                    <div style="margin-left: 30px;">
                        <el-button type="warning" icon="el-icon-warning-outline" style="width: 150px;height:50px;font-size: 20px;">异常呼叫</el-button>
                        <el-button type="success" icon="el-icon-document" style="width: 170px;height:50px;font-size: 20px; ">作业指导书</el-button>
                        <el-button @click="insertEvent(null)" style="width: 170px;height:50px;font-size: 20px; ">添加</el-button>
                        <el-button type="danger" @click="$refs.xTable.removeCheckboxRow()" style="width: 170px;height:50px;font-size: 20px; ">删除选中</el-button>

                    </div>
                </el-col>
                <el-col :span="6" style="text-align: right">
                    <div style="margin-right: 50px">
                        <el-button type="danger" style="width: 150px;height:50px;font-size: 20px; ">取料完成</el-button>
                    </div>
                </el-col>

            </el-col>
        </div>
    </div>
</template>

<script>
    export default {
        name: "工位2",
        data() {
            return{
                active: 1,
                value: "",
                options: [{
                    value: '选项1',
                    label: 'HYLG'
                }, {
                    value: '选项2',
                    label: 'DC',
                    disabled: true
                }, {
                    value: '选项3',
                    label: 'CHYH'
                }, {
                    value: '选项4',
                    label: 'DHG'
                }, {
                    value: '选项5',
                    label: 'ZD'
                }],
                tableData: [
                    { id: 10001,},

                    // { id: 10001, name: '82031', role: 'Develop', sex: 'AAAAA-111', age: 28, address: 'vxe-table 从入门到放弃' },
                    // { id: 10002, name: '82036', role: 'Test', sex: 'AAAAA-112', age: 22, address: 'Guangzhou' },
                    // { id: 10003, name: '82035', role: 'PM', sex: 'AAAAA-113', age: 32, address: 'Shanghai' },
                    // { id: 10004, name: '82034', role: 'Designer', sex: 'AAAAA-114', age: 24, address: 'Shanghai' },
                    // { id: 10005, name: '82032', role: 'Designer', sex: 'AAAAA-115 ', age: 24, address: 'Shanghai' },
                    // { id: 10001, name: '82031', role: 'Develop', sex: 'AAAAA-111', age: 28, address: 'vxe-table 从入门到放弃' },
                    // { id: 10002, name: '82036', role: 'Test', sex: 'AAAAA-112', age: 22, address: 'Guangzhou' },
                    // { id: 10003, name: '82035', role: 'PM', sex: 'AAAAA-113', age: 32, address: 'Shanghai' },
                    // { id: 10004, name: '82034', role: 'Designer', sex: 'AAAAA-114', age: 24, address: 'Shanghai' },
                    // { id: 10005, name: '82034', role: 'Designer', sex: 'AAAAA-114', age: 24, address: 'Shanghai' },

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