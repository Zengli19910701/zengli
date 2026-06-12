<template>
    <el-dialog
            :title="isInserting ? '新增':'修改'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item label="产品名称">
                <el-input v-model="dataForm.inventoryName" placeholder="产品名称" readonly></el-input>
            </el-form-item>
            <el-form-item label="规格型号">
                <el-input v-model="dataForm.type" placeholder="规格型号" readonly></el-input>
            </el-form-item>
            <el-form-item label="版本名称" prop="versionName">
                <el-input v-model="dataForm.versionName" placeholder="版本名称"></el-input>
            </el-form-item>
            <el-form-item label="版本描述" prop="versionDescription">
                <el-input type="textarea" :autosize="{ minRows: 3, maxRows: 4}" v-model="dataForm.versionDescription"
                          placeholder="版本描述"></el-input>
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
        name: "add-route-version",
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
                    inventoryId: '',
                    inventoryName: '',
                    type: '',
                    versionNo: '',
                    versionName: '',
                    versionDescription: ''
                },
                dataRule: {
                    versionName: [
                        {required: true, message: '版本名称不能为空', trigger: 'blur'}
                    ],
                }
            }
        },
        methods: {
            init(id, data) {
                console.log(data)
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields();
                }
                this.isInserting = id === '' || id === undefined
                this.dataForm.id = id
                this.visible = true
                // 新增
                if (this.isInserting) {
                    // this.dataForm.versionNo = ''
                    this.dataForm.inventoryId = data.id
                    this.dataForm.inventoryName = data.inventoryName
                    this.dataForm.type = data.type
                    this.dataForm.versionName = ''
                    this.dataForm.versionDescription = ''
                } else {
                    // 修改
                    // this.appHttp({
                    //     url: this.appHttp.adornAppUrl('/basProcess/' + this.dataForm.id),
                    //     methods: 'get'
                    // }).then(({data}) => {
                    //     if (data && data.code === 40000) {
                    //         this.dataForm.versionNo = data.instance.versionNo
                    //         this.dataForm.versionName = data.instance.versionName
                    //         this.dataForm.versionDescription = data.instance.versionDescription
                    //     }
                    // })
                }
            },


            // 表单提交
            dataFormSubmit() {
                this.isSubmitDisable = true
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.appHttp({
                            url: this.appHttp.adornAppUrl('/routeVersion'),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.appHttp.adornParams({
                                'id': this.dataForm.id || undefined,
                                'inventoryId': this.dataForm.inventoryId,
                                'versionNo': this.dataForm.versionNo,
                                'versionName': this.dataForm.versionName,
                                'versionDescription': this.dataForm.versionDescription,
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