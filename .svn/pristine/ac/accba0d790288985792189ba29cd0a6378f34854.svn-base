<template>
    <el-dialog
            :title="'新增设备种类'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item label="设备种类" prop="deviceCategoryName">
                <el-input v-model="dataForm.deviceCategoryName" placeholder="设备种类" readonly disabled></el-input>
            </el-form-item>
            <el-form-item label="设备名称" prop="deviceName">
                <el-input v-model="dataForm.deviceName" placeholder="设备名称"></el-input>
            </el-form-item>
            <el-form-item label="设备功能" prop="deviceFunction">
                <el-input v-model="dataForm.deviceFunction" placeholder="设备功能"></el-input>
            </el-form-item>
            <el-form-item label="排序号" prop="deviceFunction">
                <el-input-number v-model="dataForm.sortPath" placeholder="排序号"></el-input-number>
            </el-form-item>
            <el-form-item label="备注" prop="inspectionRequirement">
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
                sectionList: '',
                //表单重复提交
                isSubmitDisable: false,
                isInserting: true,
                visible: false,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                dataForm: {
                    id: '',
                    deviceCategoryId: '',
                    deviceCategoryName: '',
                    deviceName: '',
                    deviceFunction: '',
                    sortPath: '',
                    remarks: '',
                },
                dataRule: {
                    deviceName: [
                        {required: true, message: '设备名称不能为空', trigger: 'blur'}
                    ],
                }
            }
        },
        methods: {
            init(firstDataId, firstDataName) {
                this.dataForm.deviceCategoryId = firstDataId
                this.dataForm.deviceCategoryName = firstDataName
                this.visible = true

                this.dataForm.deviceName = ''
                this.dataForm.deviceFunction = ''
                this.dataForm.sortPath = ''
                this.dataForm.remarks = ''
            },

            // 表单提交
            dataFormSubmit() {
                this.isSubmitDisable = true
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.appHttp({
                            url: this.appHttp.adornAppUrl('/deviceType'),
                            method: 'post',
                            data: this.appHttp.adornParams({
                                'id': this.dataForm.id || undefined,
                                'categoryId': this.dataForm.deviceCategoryId,
                                'deviceName': this.dataForm.deviceName,
                                'deviceFunction': this.dataForm.deviceFunction,
                                'sortPath': this.dataForm.sortPath,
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