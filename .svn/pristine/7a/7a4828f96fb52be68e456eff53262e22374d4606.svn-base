<template>
    <el-dialog
            :title="title"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item label="分类名称" prop="categoryName">
                <el-input v-model="dataForm.categoryName" placeholder="分类名称"></el-input>
            </el-form-item>
            <el-form-item label="上级分类" prop="underCategory">
                <el-input v-model="upperCategoryName" placeholder="上级分类" readonly></el-input>
            </el-form-item>
            <el-form-item label="分类路径" prop="sortPath">
                <el-input v-model="dataForm.sortPath" placeholder="分类路径"></el-input>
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
                title: '',
                //表单重复提交
                isSubmitDisable: false,
                isInserting: true,
                insertFlag: '',
                visible: false,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                dataForm: {
                    id: '',
                    categoryName: '',
                    sortPath: '',
                    parentId: '',
                    remarks:'',
                },
                upperCategoryName: '',
                dataRule: {
                    categoryName: [
                        {required: true, message: '分类名称不能为空', trigger: 'blur'}
                    ],
                    sortPath: [
                        {required: true, message: '分类树路径不能为空', trigger: 'blur'}
                    ],
                }
            }
        },
        methods: {
            init(id,categoryName,insertFlag) {
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.insertFlag = insertFlag
                // 新增
                if (this.insertFlag) {
                    if (insertFlag === '1') {
                        this.dataForm.id = '';
                        this.dataForm.parentId = '0';
                        this.title = '新增顶级分类'
                        this.upperCategoryName = '顶级分类';
                    }else if (insertFlag === '-1') {
                        this.dataForm.id = '';
                        this.dataForm.parentId = id
                        this.title = '新增下级分类'
                        this.upperCategoryName = categoryName
                    }
                    this.dataForm.categoryName = '';
                    this.dataForm.sortPath = ''
                    this.dataForm.remarks = ''
                } else {
                    this.title = '修改'
                    // 修改
                    this.dataForm.id = id
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/knowledgeCategory/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.categoryName = data.instance.categoryName
                            this.dataForm.sortPath = data.instance.sortPath
                            this.dataForm.parentId = data.instance.parentId
                            this.dataForm.remarks = data.instance.remarks

                            if (this.dataForm.parentId) {
                                this.appHttp({
                                    url: this.appHttp.adornAppUrl('/knowledgeCategory/' + this.dataForm.parentId),
                                    methods: 'get'
                                }).then(({data}) => {
                                    if (data && data.code === 40000) {
                                        this.upperCategoryName = data.instance.categoryName
                                    }
                                });
                            } else {
                                this.upperCategoryName = '一级分类';
                            }

                        }
                    })
                }
                this.visible = true
            },
            // 表单提交
            dataFormSubmit() {
                this.isSubmitDisable = true
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.appHttp({
                            url: this.appHttp.adornAppUrl('/knowledgeCategory'),
                            method: this.insertFlag ? 'post' : 'put',
                            data: this.appHttp.adornParams({
                                'id': this.dataForm.id || undefined,
                                'categoryName': this.dataForm.categoryName,
                                'sortPath': this.dataForm.sortPath,
                                'parentId':this.dataForm.parentId,
                                'remarks':this.dataForm.remarks,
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