<template>
    <el-dialog
            :title="title"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item label="分类名称" prop="mtName">
                <el-input v-model="dataForm.mtName" placeholder="分类名称"></el-input>
            </el-form-item>
            <el-form-item label="上级分类" prop="parentMtCodice">
                <el-input v-model="dataForm.parentMtCodice" placeholder="上级分类" readonly></el-input>
            </el-form-item>
            <el-form-item label="分类路径" prop="mtCodice">
                <el-input v-model="dataForm.mtCodice" placeholder="分类路径"></el-input>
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
                    // id: '',
                    parentMtCodice: '',
                    mtCodice: '',
                    mtName: '',
                    tfmCodice: '',
                    level: 1,
                    lingyongFlag: '',
                    // hideFlag: ''
                   
                },
                upperCategoryName: '',
                dataRule: {
                    mtName: [
                        {required: true, message: '分类名称不能为空', trigger: 'blur'}
                    ],
                    mtCodice: [
                        {required: true, message: '分类树路径不能为空', trigger: 'blur'}
                    ],
                }
            }
        },
        methods: {
            init(mtCodice,level,insertFlag) {
                // if (this.$refs['dataForm'] !== undefined) {
                //     // this.$refs['dataForm'].resetFields()
                // }
                
                this.insertFlag = insertFlag
                
                // 新增
                if (this.insertFlag) {
                    if (insertFlag === '1') {
                        // this.dataForm.id = '';
                        this.dataForm.mtCodice = '';
                        this.dataForm.mtName = '';
                        this.dataForm.parentMtCodice = '';
                        this.dataForm.tfmCodice = '';
                        this.dataForm.level = level;
                        this.dataForm.lingyongFlag = '';
                        this.title = '新增顶级分类'
                  
                    }else if (insertFlag === '-1') {
                        console.log(level)
                        this.dataForm.mtCodice = '';
                        this.dataForm.parentMtCodice = mtCodice
                        this.dataForm.level = level+1;
                        this.title = '新增下级分类'
                        // this.upperCategoryName = mtName
                    }
                    this.dataForm.mtName = '';
                    // this.dataForm.sortPath = ''
                   
                } else {
                    this.title = '修改'
                    // 修改
                    this.dataForm.mtCodice = mtCodice
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/deviceCategory/' + this.dataForm.mtCodice),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.mtCodice = data.instance[0].mtCodice
                            this.dataForm.mtName = data.instance[0].mtName
                            this.dataForm.parentMtCodice = data.instance[0].parentMtCodice
                            this.dataForm.tfmCodice = data.instance[0].tfmCodice
                            this.dataForm.level = data.instance[0].level
                            this.dataForm.lingyongFlag = data.instance[0].lingyongFlag
                            // this.dataForm.hideFlag = data.instance[0].hideFlag
                        }
                    })
                }
                this.visible = true
            },
            // 表单提交
            dataFormSubmit() {   
                console.log("lever:"+this.dataForm.level)      
                this.isSubmitDisable = true
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.appHttp({
                            url: this.appHttp.adornAppUrl('/deviceCategory'),
                            method: this.insertFlag ? 'post' : 'put',                 
                            data: this.appHttp.adornParams({
                                'mtCodice': this.dataForm.mtCodice|| undefined,
                                'mtName': this.dataForm.mtName,
                                'parentMtCodice':this.dataForm.parentMtCodice,
                                'tfmCodice':this.dataForm.tfmCodice,
                                'level':this.dataForm.level,
                                'lingyongFlag':this.dataForm.lingyongFlag,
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
                                //this.$emit('refresh')
                                this.$parent.refresh();
                                console.log('addDevice:refresh')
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