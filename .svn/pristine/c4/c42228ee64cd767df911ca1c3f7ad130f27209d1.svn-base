<template>
    <div style="background-color: #1a1a1a;width: 100%;height: 835px">
        <el-col :span="24">
            <p style="color: white;font-size: 40px;text-align: center;margin-top: 25px">XXX组装生产管理系统</p>
        </el-col>
        <el-col :span="24" style="margin-top: 30px">
            <div style="margin-left: 50px;margin-right: 50px">
                <el-steps :active="active" finish-status="success" process-status="finish ">
                    <el-step title="取料"></el-step>
                    <el-step title="步骤 2"></el-step>
                    <el-step title="步骤 3"></el-step>
                    <el-step title="步骤 4"></el-step>
                    <el-step title="步骤 5"></el-step>
                </el-steps>
            </div>
        </el-col>

        <div style="text-align: center">

            <el-select v-model="value" placeholder="请选择要取的物料" size="large" style="margin-left: 60px;width: 280px;margin-top: 10px">
                <el-option
                        v-for="item in options"
                        :key="item.value"
                        :label="item.label"
                        :value="item.value">
                </el-option>
            </el-select>
        </div>



        <el-row :gutter="24" style="margin-left: 20px;text-align: center">
            <el-col :span="24" style="margin-top: 70px;">
                <el-col :span="6">
                    <p style="color: white;font-size: 20px">①①</p>
                    <el-input size="large" v-model="value" style="font-size: 20px;color: black;width: 320px"></el-input>
                </el-col>
                <el-col :span="6">
                    <p style="color: white;font-size: 20px">①②</p>
                    <el-input size="large" v-model="value" style="font-size: 20px;color: black;width: 320px"></el-input>
                </el-col>
                <el-col :span="6">
                    <p style="color: white;font-size: 20px">①③</p>
                    <el-input size="large" v-model="value" style="font-size: 20px;color: black;width: 320px"></el-input>
                </el-col>
                <el-col :span="6" style="width: 20%">
                    <p style="color: white;font-size: 20px">①④</p>
                    <el-input size="large" v-model="value" style="font-size: 20px;color: black;width: 320px"></el-input>
                </el-col>
            </el-col>

            <el-col :span="24" style="margin-top: 25px;">
                <el-col :span="6">
                    <p style="color: white;font-size: 20px">②①</p>
                    <el-input size="large" v-model="value" style="font-size: 20px;color: black;width: 320px"></el-input>
                </el-col>
                <el-col :span="6">
                    <p style="color: white;font-size: 20px">②②</p>
                    <el-input size="large" v-model="value" style="font-size: 20px;color: black;width: 320px"></el-input>
                </el-col>
                <el-col :span="6">
                    <p style="color: white;font-size: 20px">②③</p>
                    <el-input size="large" v-model="value" style="font-size: 20px;color: black;width: 320px"></el-input>
                </el-col>
                <el-col :span="6" style="width: 20%">
                    <p style="color: white;font-size: 20px">②④</p>
                    <el-input size="large" v-model="value" style="font-size: 20px;color: black;width: 320px"></el-input>
                </el-col>
            </el-col>

            <el-col :span="24" style="margin-top: 25px;">
                <el-col :span="6">
                    <p style="color: white;font-size: 20px">③①</p>
                    <el-input size="large" v-model="value" style="font-size: 20px;color: black;width: 320px"></el-input>
                </el-col>
                <el-col :span="6">
                    <p style="color: white;font-size: 20px">③②</p>
                    <el-input size="large" v-model="value" style="font-size: 20px;color: black;width: 320px"></el-input>
                </el-col>
                <el-col :span="6">
                    <p style="color: white;font-size: 20px">③③</p>
                    <el-input size="large" v-model="value" style="font-size: 20px;color: black;width: 320px"></el-input>
                </el-col>
                <el-col :span="6" style="width: 20%">
                    <p style="color: white;font-size: 20px">③④</p>
                    <el-input size="large" v-model="value" style="font-size: 20px;color: black;width: 320px"></el-input>
                </el-col>
            </el-col>

            <el-col :span="24" style="margin-top: 25px;">
                <el-col :span="6">
                    <p style="color: white;font-size: 20px">④①</p>
                    <el-input size="large" v-model="value" style="font-size: 20px;color: black;width: 320px"></el-input>
                </el-col>
                <el-col :span="6">
                    <p style="color: white;font-size: 20px">④②</p>
                    <el-input size="large" v-model="value" style="font-size: 20px;color: black;width: 320px"></el-input>
                </el-col>
                <el-col :span="6">
                    <p style="color: white;font-size: 20px">④③</p>
                    <el-input size="large" v-model="value" style="font-size: 20px;color: black;width: 320px"></el-input>
                </el-col>
                <el-col :span="6" style="width: 20%">
                    <p style="color: white;font-size: 20px">④④</p>
                    <el-input size="large" v-model="value" style="font-size: 20px;color: black;width: 320px"></el-input>
                </el-col>
            </el-col>

            <el-col :span="24" style="margin-top: 25px;">
                <el-col :span="6">
                    <p style="color: white;font-size: 20px">⑤①</p>
                    <el-input size="large" v-model="value" style="font-size: 20px;color: black;width: 320px"></el-input>
                </el-col>
                <el-col :span="6">
                    <p style="color: white;font-size: 20px">⑤②</p>
                    <el-input size="large" v-model="value" style="font-size: 20px;color: black;width: 320px"></el-input>
                </el-col>
                <el-col :span="6">
                    <p style="color: white;font-size: 20px">⑤③</p>
                    <el-input size="large" v-model="value" style="font-size: 20px;color: black;width: 320px"></el-input>
                </el-col>
                <el-col :span="6" style="width: 20%">
                    <p style="color: white;font-size: 20px">⑤④</p>
                    <el-input size="large" v-model="value" style="font-size: 20px;color: black;width: 320px"></el-input>
                </el-col>
            </el-col>
        </el-row>


        <!--            <el-col :span="12">-->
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
        <!--            </el-col>-->
        <!--        </div>-->


        <div>
            <el-col :span="24" style="width: 100%;margin-left: 10px;margin-top: 30px">
                <el-col :span="12">
                    <div style="margin-left: 30px;">
                        <el-button type="warning" icon="el-icon-warning-outline"
                                   style="width: 150px;height:50px;font-size: 20px;">异常呼叫
                        </el-button>
                        <el-button type="success" icon="el-icon-document"
                                   style="width: 170px;height:50px;font-size: 20px; ">作业指导书
                        </el-button>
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
    import ElSelect from "../../../platform/ace-ui/component/select/select";
    export default {
        name: "工位1",
        components: {ElSelect},
        data() {
            return {
                active: 0,
                value: "",
                options: [{
                    value: '选项1',
                    label: '物料A'
                }, {
                    value: '选项2',
                    label: '物料B'
                }, {
                    value: '选项3',
                    label: '物料C'
                }, {
                    value: '选项4',
                    label: '物料D'
                }],
                tableData: [
                    {id: 10001, name: 'Test1', role: 'Develop', sex: 'Man', age: 28, address: 'vxe-table 从入门到放弃'},
                    {id: 10002, name: 'Test2', role: 'Test', sex: 'Women', age: 22, address: 'Guangzhou'},
                    {id: 10003, name: 'Test3', role: 'PM', sex: 'Man', age: 32, address: 'Shanghai'},
                    {id: 10004, name: 'Test4', role: 'Designer', sex: 'Women ', age: 24, address: 'Shanghai'}
                ]
            }
        },
        methods: {
            next() {
                if (this.active++ > 2) this.active = 0;
            },
            headerCellClassName({column, columnIndex}) {
                return 'row-head'
            },
            rowClassName({row, rowIndex}) {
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