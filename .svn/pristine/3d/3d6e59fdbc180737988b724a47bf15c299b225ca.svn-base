<template>
    <div>
        <el-dialog
                :title="'开工汇报'"
                :close-on-click-modal="false"
                append-to-body
                width="900px"
                :visible.sync="visible">
            <el-tabs v-model="activeName" ref="tabs">
                <el-tab-pane label="任务信息" name="info">
                    <el-form :model="dataForm" :rules="dataRule" ref="dataForm" label-width="100px">
                        <el-row>
                            <el-col :span="12">
                                <el-form-item label="订单编号" prop="name">
                                    <el-input v-model="dataForm.orderNo" placeholder="订单编号" disabled></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="产品名称" prop="sortIndex">
                                    <el-input v-model="dataForm.productName" placeholder="产品名称" disabled></el-input>
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row>
                            <el-col :span="12">
                                <el-form-item label="在制件名称" prop="author">
                                    <el-input v-model="dataForm.selfMadeName" placeholder="在制件名称" disabled></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="工序" prop="author">
                                    <el-input v-model="dataForm.processName" placeholder="工序" disabled></el-input>
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row>
                            <el-col :span="12">
                                <el-form-item label="计划开始时间" prop="author">
                                    <el-input v-model="dataForm.planStartTime" placeholder="计划开始时间" disabled></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="计划结束时间" prop="author">
                                    <el-input v-model="dataForm.planEndTime" placeholder="计划结束时间" disabled></el-input>
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row>
                            <el-col :span="12">
                                <el-form-item label="任务数量" prop="author">
                                    <el-input v-model="dataForm.taskQty" placeholder="任务数量" disabled></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="定额工时" prop="author">
                                    <el-input v-model="dataForm.ratedHour" placeholder="定额工时" disabled></el-input>
                                </el-form-item>
                            </el-col>
                        </el-row>
                        <el-row>
                            <el-col :span="12">
                                <el-form-item label="汇报人员" prop="author">
                                    <el-input v-model="dataForm.startPerson" placeholder="汇报人员" disabled></el-input>
                                </el-form-item>
                            </el-col>
                            <el-col :span="12">
                                <el-form-item label="汇报时间" prop="author">
                                    <el-input v-model="dataForm.actualStartTime" placeholder="汇报时间" disabled></el-input>
                                </el-form-item>
                            </el-col>
                        </el-row>
                    </el-form>
                </el-tab-pane>

                <el-tab-pane label="材料信息" name="AuthApi">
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
                <el-button size="larger" plain type="success" @click="startHandle('dataForm')">开工</el-button>
                <el-button size="larger" @click="visible = false">关闭</el-button>
            </span>
        </el-dialog>
    </div>
</template>

<script>

    import {formatDate} from "element-ui/lib/utils/date-util";

    export default {
        name: "Start",
        data() {
            return {
                activeName: '',
                //message实例容器  用于关闭上一个message
                messageBox: null,
                visible: false,
                dataForm: {
                    id: 0,
                    orderId:'',
                    orderNo: '',
                    productName: '',
                    selfMadeName: '',
                    processName: '',
                    planStartTime: '',
                    planEndTime: '',
                    taskQty: 0,
                    ratedHour: 0.0,
                    startPerson: '',
                    actualStartTime: ''
                },
                dataRule: {},
                userInfo:'',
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
            showDialog(id) {
                this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'))
                // 重置表单
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.activeName = 'info'
                this.dataForm.id = id
                this.dataForm.startPerson=this.userInfo.user.userName
                this.dataForm.actualStartTime=formatDate(new Date(), 'yyyy-MM-dd hh:mm')
                this.visible = true

                this.$http({
                    url: this.appHttp.adornAppUrl(`/operatorReceive`),
                    methods: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.pageIndex,
                        'size': this.pageSize,
                        'taskId': this.dataForm.id
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        let instance=JSON.parse(data.instance)
                        console.log("instance",instance)
                        this.materialList=instance.materialModelList.records
                        this.totalPage=instance.materialModelList.records.total
                        this.dataForm.orderId=instance.taskModel.orderId
                        this.dataForm.orderNo = instance.taskModel.orderNo
                        this.dataForm.productName = instance.taskModel.productName
                        this.dataForm.selfMadeName = instance.taskModel.selfMadeName
                        this.dataForm.processName = instance.taskModel.processName
                        this.dataForm.state=instance.taskModel.state
                        this.dataForm.inspectionResult=instance.taskModel.inspectionResult
                        this.dataForm.planStartTime=formatDate(instance.taskModel.planEndTime, 'yyyy-MM-dd hh:mm')
                        this.dataForm.planEndTime=formatDate(instance.taskModel.planEndTime, 'yyyy-MM-dd hh:mm')
                        this.dataForm.taskQty = instance.taskModel.taskQty
                        this.dataForm.ratedHour = instance.taskModel.ratedHour
                    }
                }).catch(() => {
                })
            },
            startHandle(formName){
                this.$refs[formName].validate((valid) => {
                    if (valid) {
                        this.$http({
                            url: this.appHttp.adornAppUrl(`/operatorReceive/start`),
                            method: 'put',
                            data: this.appHttp.adornData(this.dataForm)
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
                                this.$emit('clearSelection')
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