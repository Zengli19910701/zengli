<template>
    <el-dialog
            :title="isInserting ? '新增':'修改'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item label="设备编号" prop="deviceName">
                <el-input v-model="dataForm.deviceName" placeholder="编号"></el-input>
            </el-form-item>
            <el-form-item label="巡检员" prop="inspectionUserName">
                <el-input v-model="dataForm.inspectionUserName" placeholder="巡检员"></el-input>
            </el-form-item>
            <el-form-item label="巡检时间" prop="inspectionTime">
                <el-input v-model="dataForm.inspectionTime" placeholder="巡检时间"></el-input>
            </el-form-item>
            <el-form-item label="下次时间" prop="nextInspectionTime">
                <el-input v-model="dataForm.nextInspectionTime" placeholder="下次巡检时间"></el-input>
            </el-form-item>
            <el-form-item label="检验结果" prop="result">
                <el-input v-model="dataForm.result" placeholder="检验结果"></el-input>
            </el-form-item>
            <el-form-item label="问题描述" prop="result">
                <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 4}" v-model="dataForm.problemDescription" :min="1" placeholder="问题描述"></el-input>
            </el-form-item>
            <el-form-item label="备注" prop="result">
                <el-input v-model="dataForm.remarks" placeholder="备注"></el-input>
            </el-form-item>
        </el-form>
        <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="dataFormSubmit()" :disabled="isSubmitDisable">确定</el-button>
      </span>
    </el-dialog>
</template>
​
<script>
    export default {
        name: "add-or-update",
        data() {
            return {
                //表单重复提交
                isSubmitDisable: false,
                isInserting: true,
                visible: false,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                dataForm: {
                    id: '',
                    deviceName: '',
                    inspectionUserName: '',
                    inspectionTime:'',
                    nextInspectionTime:'',
                    result:'',
                    problemDescription:'',
                    remarks:'',
                },
                dataRule: {
                    deviceName: [
                        {required: true, message: '设备编号不能为空', trigger: 'blur'}
                    ],
                    inspectionUserName: [
                        {required: true, message: '设备名称不能为空', trigger: 'blur'}
                    ],
                    inspectionTime: [
                        {required: true, message: '类别不能为空', trigger: 'blur'}
                    ],
                    nextInspectionTime: [
                        {required: true, message: '工序内容不能为空', trigger: 'blur'}
                    ],
                    result: [
                        {required: true, message: '校验要求不能为空', trigger: 'blur'}
                    ],
                    problemDescription: [
                        {required: true, message: '周期不能为空', trigger: 'blur'}
                    ],
                }
            }
        },
        methods: {
            init(id) {
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.isInserting = id === '' || id === undefined
                this.dataForm.id = id
                this.visible = true
                // 新增
                if (this.isInserting) {
                    this.dataForm.deviceName = ''
                    this.dataForm.inspectionUserName = ''
                    this.dataForm.inspectionTime = ''
                    this.dataForm.nextInspectionTime = ''
                    this.dataForm.result = ''
                    this.dataForm.problemDescription=''
                    this.dataForm.remarks = ''
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/device/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.deviceName = data.instance.deviceName
                            this.dataForm.inspectionUserName = data.instance.inspectionUserName
                            this.dataForm.inspectionTime = data.instance.inspectionTime
                            this.dataForm.nextInspectionTime = data.instance.nextInspectionTime
                            this.dataForm.result = data.instance.result
                            this.dataForm.problemDescription = data.instance.problemDescription
                            this.dataForm.remarks = data.instance.remarks

                        }
                    })
                }
            },
            // 表单提交
            dataFormSubmit() {
                this.isSubmitDisable = true
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.appHttp({
                            url: this.appHttp.adornAppUrl('/device'),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.appHttp.adornParams({
                                'id': this.dataForm.id || undefined,
                                'deviceName': this.dataForm.deviceName,
                                'inspectionUserName': this.dataForm.inspectionUserName,
                                'inspectionTime':this.dataForm.inspectionTime,
                                'nextInspectionTime':this.dataForm.nextInspectionTime,
                                'result':this.dataForm.result,
                                'problemDescription':this.dataForm.problemDescription,
                                'remarks': this.dataForm.remarks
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
                setTimeout(() => {
                    this.isSubmitDisable = false
                }, 500)
            }
        }
    }
</script>