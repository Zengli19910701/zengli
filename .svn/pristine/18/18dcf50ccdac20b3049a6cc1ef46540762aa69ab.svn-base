<template>
    <el-dialog
            :title="isInserting ? '新增':'修改'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item label="车间" prop="workshopId">
                <el-input v-model="dataForm.workshopId" placeholder="编号"></el-input>
            </el-form-item>
            <el-form-item label="设备编号" prop="deviceNo">
                <el-input v-model="dataForm.deviceNo" placeholder="名称"></el-input>
            </el-form-item>
            <el-form-item label="设备名称" prop="location">
                <el-input v-model="dataForm.deviceName" placeholder="设备名称"></el-input>
            </el-form-item>
            <el-form-item label="规格型号" prop="model">
                <el-input v-model="dataForm.model" placeholder="规格型号"></el-input>
            </el-form-item>
            <el-form-item label="设备功能" prop="deviceFunction">
                <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 4}"
                          v-model="dataForm.deviceFunction" placeholder="设备功能"></el-input>
            </el-form-item>
            <el-form-item label="设备位置" prop="location">
                <el-input v-model="dataForm.location" placeholder="设备位置"></el-input>
            </el-form-item>
            <el-form-item label="备注" prop="location">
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
                    workshopId: '',
                    deviceNo: '',
                    model:'',
                    deviceFunction:'',
                    location:'',
                    deviceName:'',
                    remarks:'',
                },
                dataRule: {
                    workshopId: [
                        {required: true, message: '车间不能为空', trigger: 'blur'}
                    ],
                    deviceNo: [
                        {required: true, message: '设备编号不能为空', trigger: 'blur'}
                    ],
                    model: [
                        {required: true, message: '类别不能为空', trigger: 'blur'}
                    ],
                    deviceFunction: [
                        {required: true, message: '工序内容不能为空', trigger: 'blur'}
                    ],
                    location: [
                        {required: true, message: '校验要求不能为空', trigger: 'blur'}
                    ],
                    deviceName: [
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
                    this.dataForm.workshopId = ''
                    this.dataForm.deviceNo = ''
                    this.dataForm.model = ''
                    this.dataForm.deviceFunction = ''
                    this.dataForm.location = ''
                    this.dataForm.deviceName=''
                    this.dataForm.remarks = ''
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/device/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.workshopId = data.instance.workshopId
                            this.dataForm.deviceNo = data.instance.deviceNo
                            this.dataForm.model = data.instance.model
                            this.dataForm.deviceFunction = data.instance.deviceFunction
                            this.dataForm.location = data.instance.location
                            this.dataForm.deviceName = data.instance.deviceName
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
                                'workshopId': this.dataForm.workshopId,
                                'deviceNo': this.dataForm.deviceNo,
                                'model':this.dataForm.model,
                                'deviceFunction':this.dataForm.deviceFunction,
                                'location':this.dataForm.location,
                                'deviceName':this.dataForm.deviceName,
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