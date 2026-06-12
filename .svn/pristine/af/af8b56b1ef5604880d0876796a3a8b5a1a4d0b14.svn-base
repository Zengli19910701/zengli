<template>
    <el-dialog
            :title="isInserting ? '新增':'修改'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item label="存货编号" prop="inventoryNo">
                <el-input v-model="dataForm.inventoryNo" placeholder="编号"></el-input>
            </el-form-item>
            <el-form-item label="存货名称" prop="inventoryName">
                <el-input v-model="dataForm.inventoryName" placeholder="名称"></el-input>
            </el-form-item>
            <el-form-item label="单位" prop="unit">
                <el-input v-model="dataForm.unit" placeholder="单位"></el-input>
            </el-form-item>
            <el-form-item label="规格型号" prop="specifications">
                <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 4}"
                          v-model="dataForm.specifications" placeholder="规格型号"></el-input>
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
                //表单重复提交
                isSubmitDisable: false,
                isInserting: true,
                visible: false,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                dataForm: {
                    id: '',
                    inventoryNo: '',
                    inventoryName: '',
                    unit:'',
                    specifications:'',
                    inspectionRequirement:'',
                    processCycle:'',
                    remarks:'',
                },
                dataRule: {
                    inventoryNo: [
                        {required: true, message: '编号不能为空', trigger: 'blur'}
                    ],
                    inventoryName: [
                        {required: true, message: '名称不能为空', trigger: 'blur'}
                    ],
                    unit: [
                        {required: true, message: '单位不能为空', trigger: 'blur'}
                    ],
                    specifications: [
                        {required: true, message: '规格型号不能为空', trigger: 'blur'}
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
                    this.dataForm.inventoryNo = ''
                    this.dataForm.inventoryName = ''
                    this.dataForm.unit = ''
                    this.dataForm.specifications = ''
                    this.dataForm.remarks = ''
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/selfmade/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.inventoryNo = data.instance.inventoryNo
                            this.dataForm.inventoryName = data.instance.inventoryName
                            this.dataForm.unit = data.instance.unit
                            this.dataForm.specifications = data.instance.specifications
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
                        this.$http({
                            url: this.$http.adornUrl('/selfmade'),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.$http.adornData({
                                'id': this.dataForm.id || undefined,
                                'inventoryNo': this.dataForm.inventoryNo,
                                'inventoryName': this.dataForm.inventoryName,
                                'unit':this.dataForm.unit,
                                'specifications':this.dataForm.specifications,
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