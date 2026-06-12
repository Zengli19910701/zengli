<template>
    <div>
        <el-dialog
                :title="'任务详情'"
                :close-on-click-modal="false"
                append-to-body
                width="900px"
                :visible.sync="visible">
            <el-tabs v-model="activeName" ref="tabs">
                <el-tab-pane label="任务信息" name="info">
                    <el-form :model="dataForm" :rules="dataRule" ref="dataForm" label-width="100px">
                        <el-row>
                            <el-col :span="12">
                                <el-form-item label="订单编号" prop="orderNo">
                                    <el-input v-model="dataForm.orderNo" placeholder="订单编号" disabled></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="产品名称" prop="productName">
                                    <el-input v-model="dataForm.productName" placeholder="产品名称" disabled></el-input>
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row>
                            <el-col :span="12">
                                <el-form-item label="在制件名称" prop="selfMadeName">
                                    <el-input v-model="dataForm.selfMadeName" placeholder="在制件名称" disabled></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="工序" prop="processName">
                                    <el-input v-model="dataForm.processName" placeholder="工序" disabled></el-input>
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row>
                            <el-col :span="12">
                                <el-form-item label="任务数量" prop="taskQty">
                                    <el-input v-model="dataForm.taskQty" placeholder="任务数量" disabled></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="任务状态" prop="state">
                                    <el-input v-model="dataForm.state" placeholder="任务状态" disabled></el-input>
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row>
                            <el-col :span="12">
                                <el-form-item label="检验结果" prop="inspectionResult">
                                    <el-input v-model="dataForm.inspectionResult" placeholder="检验结果" disabled></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="定额工时" prop="ratedHour">
                                    <el-input v-model="dataForm.ratedHour" placeholder="定额工时" disabled></el-input>
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row>
                            <el-col :span="12">
                                <el-form-item label="计划开始时间" prop="planStartTime">
                                    <el-input v-model="dataForm.planStartTime" placeholder="计划开始时间" disabled></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="计划结束时间" prop="planEndTime">
                                    <el-input v-model="dataForm.planEndTime" placeholder="计划结束时间" disabled></el-input>
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row>
                            <el-col :span="12">
                                <el-form-item label="实际开始时间" prop="actualStartTime">
                                    <el-input v-model="dataForm.actualStartTime" placeholder="实际开始时间" disabled></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="实际结束时间" prop="actualEndTime">
                                    <el-input v-model="dataForm.actualEndTime" placeholder="实际结束时间" disabled></el-input>
                                </el-form-item>
                            </el-col>
                        </el-row>
                    </el-form>
                </el-tab-pane>

                <el-tab-pane label="材料需求" name="AuthApi">
                    <el-col :span="24" style="margin-top: 10px">
                        <el-table :default-expand-all="true"
                                  border
                                  :data="materialList"
                                  row-key="id"
                                  style="width: 100%;">
                            <el-table-column
                                    prop="id"
                                    v-if="false">
                            </el-table-column>
                            <el-table-column
                                    header-align="center"
                                    align="center"
                                    prop="name"
                                    label="材料名称">
                            </el-table-column>
                            <el-table-column
                                    header-align="center"
                                    align="center"
                                    prop="code"
                                    label="材料编码">
                            </el-table-column>
<!--                            <el-table-column-->
<!--                                    header-align="center"-->
<!--                                    align="center"-->
<!--                                    prop="totalDosage"-->
<!--                                    label="使用数量">-->
<!--                            </el-table-column>-->
                        </el-table>
                        <el-pagination
                                :background="true"
                                style="text-align: right"
                                @size-change="sizeChangeHandle"
                                @current-change="currentChangeHandle"
                                :current-page="pageIndex"
                                :page-sizes="[5, 10, 15, 20]"
                                :page-size="pageSize"
                                :total="totalPage"
                                layout="total, sizes, prev, pager, next, jumper">
                        </el-pagination>
                    </el-col>
                </el-tab-pane>

            </el-tabs>

            <span slot="footer" class="dialog-footer">
          <el-button size="larger" @click="visible = false">关闭</el-button>
      </span>
        </el-dialog>
    </div>
</template>

<script>
    import {formatDate} from "element-ui/lib/utils/date-util";

    export default {
        name: "Detail",
        data() {
            return {
                activeName: '',
                //message实例容器  用于关闭上一个message
                messageBox: null,
                visible: false,
                dataForm: {
                    id: 0,
                    orderNo: '',
                    productName: '',
                    selfMadeName: '',
                    processName: '',
                    taskQty: 0,
                    ratedHour: 0.0,
                    state:'',
                    inspectionResult:'',
                    planStartTime:'',
                    planEndTime:'',
                    actualStartTime:'',
                    actualEndTime:''
                },
                dataRule: {},
                materialList:[],
                //当前页面索引
                pageIndex: 1,
                //当前页显示多少条
                pageSize: 5,
                //总页数
                totalPage: 0,
            }
        },
        methods: {
            showDialog(id) {
                // 重置表单
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.activeName='info'
                this.isInserting = id === ''
                this.dataForm.id = id
                this.visible = true
                this.$http({
                    url: this.appHttp.adornAppUrl(`/operatorHandle`),
                    methods: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.pageIndex,
                        'size': this.pageSize,
                        'taskId': this.dataForm.id
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        let instance=JSON.parse(data.instance)
                        this.materialList=instance.materialModelList.records
                        this.totalPage=instance.materialModelList.records.total

                        console.log("taskModel",instance.taskModel)
                        this.dataForm.orderNo = instance.taskModel.orderNo
                        this.dataForm.productName = instance.taskModel.productName
                        this.dataForm.selfMadeName = instance.taskModel.selfMadeName
                        this.dataForm.processName = instance.taskModel.processName
                        this.dataForm.state=instance.taskModel.state
                        this.dataForm.inspectionResult=instance.taskModel.inspectionResult
                        this.dataForm.planStartTime=formatDate(instance.taskModel.planEndTime, 'yyyy-MM-dd hh:mm')
                        this.dataForm.planEndTime=formatDate(instance.taskModel.planEndTime, 'yyyy-MM-dd hh:mm')
                        this.dataForm.actualStartTime=formatDate(instance.taskModel.actualStartTime, 'yyyy-MM-dd hh:mm')
                        this.dataForm.actualEndTime=formatDate(instance.taskModel.actualEndTime, 'yyyy-MM-dd hh:mm')
                        this.dataForm.taskQty = instance.taskModel.taskQty
                        this.dataForm.ratedHour = instance.taskModel.ratedHour
                    }
                }).catch(() => {
                })
            },
            // 每页数
            sizeChangeHandle(val) {
                this.pageSize = val
                this.pageIndex = 1;
                this.getCheckItems()
            },
            // 当前页
            currentChangeHandle(val) {
                this.pageIndex = val
                this.getCheckItems()
            },
        }
    }
</script>

<style scoped>

</style>