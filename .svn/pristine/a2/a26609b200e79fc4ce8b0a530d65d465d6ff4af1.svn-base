<template>
    <el-dialog
            :title="isInserting ? '新增':'修改'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item label="设备名称" prop="deviceName">
                <el-input v-model="dataForm.deviceName" placeholder="编号"></el-input>
            </el-form-item>
            <el-form-item label="保养人" prop="maintainUserName">
                <el-input v-model="dataForm.maintainUserName" placeholder="保养人"></el-input>
            </el-form-item>
            <el-form-item label="保养时间" prop="maintainTime">
                <el-input v-model="dataForm.maintainTime" placeholder="保养时间"></el-input>
            </el-form-item>
            <el-form-item label="下次时间" prop="nextMaintainTime">
                <el-input v-model="dataForm.nextMaintainTime" placeholder="下次时间"></el-input>
            </el-form-item>
            <el-form-item label="保养详情" prop="details">
                <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 4}"
                          v-model="dataForm.details" placeholder="保养详情"></el-input>
            </el-form-item>
            <el-form-item label="备注" prop="details">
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
                    maintainUserName: '',
                    maintainTime:'',
                    nextMaintainTime:'',
                    details:'',
                    remarks:'',
                },
                dataRule: {
                    deviceName: [
                        {required: true, message: '设备名称不能为空', trigger: 'blur'}
                    ],
                    maintainUserName: [
                        {required: true, message: '工序名称不能为空', trigger: 'blur'}
                    ],
                    maintainTime: [
                        {required: true, message: '类别不能为空', trigger: 'blur'}
                    ],
                    nextMaintainTime: [
                        {required: true, message: '工序内容不能为空', trigger: 'blur'}
                    ],
                    details: [
                        {required: true, message: '校验要求不能为空', trigger: 'blur'}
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
                    this.dataForm.maintainUserName = ''
                    this.dataForm.maintainTime = ''
                    this.dataForm.nextMaintainTime = ''
                    this.dataForm.details = ''
                    this.dataForm.remarks = ''
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/device/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.deviceName = data.instance.deviceName
                            this.dataForm.maintainUserName = data.instance.maintainUserName
                            this.dataForm.maintainTime = data.instance.maintainTime
                            this.dataForm.nextMaintainTime = data.instance.nextMaintainTime
                            this.dataForm.details = data.instance.details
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
                                'maintainUserName': this.dataForm.maintainUserName,
                                'maintainTime':this.dataForm.maintainTime,
                                'nextMaintainTime':this.dataForm.nextMaintainTime,
                                'details':this.dataForm.details,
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