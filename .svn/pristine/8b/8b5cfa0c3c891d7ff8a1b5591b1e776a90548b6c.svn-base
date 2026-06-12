<template>
    <el-dialog
            :title="isInserting ? '新增':'修改'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item label="categoryId" prop="categoryId">
                <el-input v-model="dataForm.categoryId" placeholder="categoryId"></el-input>
            </el-form-item>
            <el-form-item label="现场描述" prop="description">
                <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 4}"
                          v-model="dataForm.description" placeholder="处理办法"></el-input>            </el-form-item>

            <el-form-item label="处理办法" prop="treatment">
                <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 4}"
                          v-model="dataForm.treatment" placeholder="处理办法"></el-input>
            </el-form-item>
            <el-form-item label="关键词" prop="remarks">
                <el-input v-model="dataForm.keyWord" placeholder="备注"></el-input>
            </el-form-item>
            <el-form-item label="备注" prop="remarks">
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
                    categoryId: '',
                    description: '',
                    treatment: '',
                    keyWord: '',
                    remarks:'',
                },
                dataRule: {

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
                    this.dataForm.categoryId = ''
                    this.dataForm.description = ''
                    this.dataForm.treatment = ''
                    this.dataForm.keyWord = ''
                    this.dataForm.remarks = ''
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/knowledge/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.categoryId = data.instance.categoryId
                            this.dataForm.description = data.instance.description
                            this.dataForm.treatment = data.instance.treatment
                            this.dataForm.keyWord = data.instance.keyWord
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
                            url: this.appHttp.adornAppUrl('/knowledge'),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.$http.adornData({
                                'id': this.dataForm.id || undefined,
                                'categoryId': this.dataForm.categoryId,
                                'description': this.dataForm.description,
                                'treatment': this.dataForm.treatment,
                                'keyWord': this.dataForm.keyWord,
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