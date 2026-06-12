<template>
    <div>
        <el-dialog
                :title="'完工汇报'"
                :close-on-click-modal="false"
                append-to-body
                width="900px"
                :visible.sync="visible">

            <el-form :model="dataForm" :rules="dataRule" ref="dataForm" label-width="100px">
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="订单编号" prop="orderNo">
                            <el-input v-model="dataForm.orderNo" placeholder="" disabled></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="产品名称" prop="productName">
                            <el-input v-model="dataForm.productName" placeholder="" disabled></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="在制件名称" prop="selfMadeName">
                            <el-input v-model="dataForm.selfMadeName" placeholder="" disabled></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="工序" prop="processName">
                            <el-input v-model="dataForm.processName" placeholder="" disabled></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="计划开始时间" prop="planStartTime">
                            <el-input v-model="dataForm.planStartTime" placeholder="" disabled></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="计划结束时间" prop="planEndTime">
                            <el-input v-model="dataForm.planEndTime" placeholder="" disabled></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="任务数量" prop="taskQty">
                            <el-input v-model="dataForm.taskQty" placeholder="" disabled></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="定额工时" prop="ratedHour">
                            <el-input v-model="dataForm.ratedHour" placeholder="" disabled></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="汇报人员" prop="endUser">
                            <el-input v-model="dataForm.endUser" placeholder="" disabled></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="汇报时间" prop="endTime">
                            <el-input v-model="dataForm.actualEndTime" placeholder="" disabled></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="12">
                        <el-form-item label="实际开始时间" prop="actualStartTime">
                            <el-input v-model="dataForm.actualStartTime" placeholder="" disabled></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="12">
                        <el-form-item label="执行人">
                            <el-select
                                    v-model="dataForm.operatorIds"
                                    class="filter-item"
                                    placeholder="请选择"
                                    multiple
                            >
                                <el-option
                                        v-for="item in operatorsData"
                                        :key="item.id"
                                        :label="item.staffName"
                                        :value="item.id"
                                />
                            </el-select>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="异常原因" prop="abnormalReason">
                            <el-input type="textarea" maxlength="2000" show-word-limit v-model="dataForm.abnormalReason"
                                      :rows="4"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>

            <span slot="footer" class="dialog-footer">
                <el-button size="larger" plain type="success" @click="finishHandle('dataForm')">完成</el-button>
                <el-button size="larger" @click="visible = false">关闭</el-button>
            </span>
        </el-dialog>
    </div>
</template>

<script>

    import {formatDate} from "element-ui/lib/utils/date-util";

    export default {
        name: "Finish",
        data() {
            return {
                activeName: '',
                //message实例容器  用于关闭上一个message
                messageBox: null,
                visible: false,
                dataForm: {
                    id: 0,
                    orderId: '',
                    orderNo: '',
                    productName: '',
                    selfMadeName: '',
                    processName: '',
                    planStartTime: '',
                    planEndTime: '',
                    taskQty: 0,
                    ratedHour: 0.0,
                    endUser: '',
                    actualStartTime: '',
                    endTime: '',
                    operatorIds: [],
                    abnormalReason: ''
                },
                dataRule: {},
                userInfo: '',
                operatorsData: []
            }
        },
        methods: {
            showDialog(id) {
                this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'))
                console.log("userInfo",this.userInfo)
                // 重置表单
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.activeName = 'info'
                this.dataForm.id = id
                this.dataForm.endUser = this.userInfo.user.userName
                this.dataForm.actualEndTime = formatDate(new Date(), 'yyyy-MM-dd hh:mm')
                this.appHttp({
                    url: this.appHttp.adornAppUrl(`operatorHandle/${this.dataForm.id}`),
                    methods: 'get'
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.dataForm.orderId = data.instance.orderId
                        this.dataForm.orderNo = data.instance.orderNo
                        this.dataForm.productName = data.instance.productName
                        this.dataForm.selfMadeName = data.instance.selfMadeName
                        this.dataForm.processName = data.instance.processName
                        this.dataForm.planStartTime = formatDate(data.instance.planEndTime, 'yyyy-MM-dd hh:mm')
                        this.dataForm.planEndTime = formatDate(data.instance.planEndTime, 'yyyy-MM-dd hh:mm')
                        this.dataForm.actualStartTime = formatDate(data.instance.actualStartTime, 'yyyy-MM-dd hh:mm')
                        this.dataForm.taskQty = data.instance.taskQty
                        this.dataForm.ratedHour = data.instance.ratedHour
                    }
                }).catch(() => {
                })

                this.getOperatorList()

                this.visible = true
            },

            getOperatorList(){
                this.dataListLoading = true
                this.$http({
                    url: this.appHttp.adornAppUrl('/operatorHandle/getOperatorList'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'userId': this.userInfo.user.id
                    })
                }).then(({data}) => {
                    if (data.instance !== undefined) {
                        this.operatorsData = data.instance
                    } else {
                        this.dataList = []
                    }
                    this.dataListLoading = false
                })
            },

            finishHandle(formName) {
                let taskObj={
                    'id':this.dataForm.id,
                    'orderId':this.dataForm.orderId,
                    'orderNo':this.dataForm.orderNo,
                    'endUser':this.dataForm.endUser,
                    'actualEndTime':this.dataForm.actualEndTime,
                    'abnormalReason':this.dataForm.abnormalReason,
                }
                this.$refs[formName].validate((valid) => {
                    if (valid) {
                        this.$http({
                            url: this.appHttp.adornAppUrl(`/operatorHandle/finish`),
                            method: 'put',
                            data: this.appHttp.adornParams({
                                'task':JSON.stringify(taskObj),
                                'operatorIds':JSON.stringify(this.dataForm.operatorIds) || undefined
                            })
                        }).then(({data}) => {
                            if (data && data.code === 40000) {
                                this.messageBox && this.messageBox.close();
                                this.messageBox = this.$message({
                                    message: data.msg,
                                    type: 'success',
                                    duration: 1500
                                });
                                this.visible = false;
                                this.$emit('refreshDataList')
                            } else {
                                this.messageBox && this.messageBox.close();
                                this.messageBox = this.$message.error(data.msg)
                            }
                        })
                    }
                });
            }
        }
    }
</script>

<style scoped>

</style>