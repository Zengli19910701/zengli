<template>
    <el-dialog
            :title="isInserting ? '新增':'修改'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item label="车间编号" prop="workshopNo">
                <el-input v-model="dataForm.workshopNo" placeholder="编号"></el-input>
            </el-form-item>
            <el-form-item label="车间名称" prop="workshopName">
                <el-input v-model="dataForm.workshopName" placeholder="名称"></el-input>
            </el-form-item>
            <el-form-item label="车间用途" prop="usage">
                <el-input v-model="dataForm.usage" placeholder="类别"></el-input>
            </el-form-item>
            <el-form-item label="车间地址" prop="location">
                <el-input v-model="dataForm.location" placeholder="内容"></el-input>
            </el-form-item>
            <el-form-item label="车间主任" prop="directorName">
                <el-input v-model="dataForm.directorName" placeholder="车间主任"></el-input>
            </el-form-item>
            <el-form-item label="联系人" prop="directorName">
                <el-input v-model="dataForm.liaisonName" placeholder="联系人"></el-input>
            </el-form-item>
            <el-form-item label="联系电话" prop="directorName">
                <el-input v-model="dataForm.phone" placeholder="联系电话"></el-input>
            </el-form-item>
            <el-form-item label="备注" prop="remark">
                <el-input type="textarea" :autosize="{ minRows: 3, maxRows: 4}" v-model="dataForm.remark" placeholder="备注"></el-input>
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
                    workshopNo: '',
                    workshopName: '',
                    usage:'',
                    location:'',
                    directorName:'',
                    liaisonName:'',
                    phone: '',
                    remark:'',
                },
                dataRule: {
                    workshopNo: [
                        {required: true, message: '车间编号不能为空', trigger: 'blur'}
                    ],
                    workshopName: [
                        {required: true, message: '车间名称不能为空', trigger: 'blur'}
                    ],
                    usage: [
                        {required: true, message: '类别不能为空', trigger: 'blur'}
                    ],
                    location: [
                        {required: true, message: '车间地址不能为空', trigger: 'blur'}
                    ],
                    phone: [
                        {required: true, message: '联系电话不能为空', trigger: 'blur'}
                    ],
                    directorName: [
                        {required: true, message: '校验要求不能为空', trigger: 'blur'}
                    ],
                    liaisonName: [
                        {required: true, message: '联系人不能为空', trigger: 'blur'}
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
                    this.dataForm.workshopNo = ''
                    this.dataForm.workshopName = ''
                    this.dataForm.usage = ''
                    this.dataForm.location = ''
                    this.dataForm.directorName = ''
                    this.dataForm.liaisonName=''
                    this.dataForm.phone=''
                    this.dataForm.remark = ''
                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl('/workshop/' + this.dataForm.id),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.workshopNo = data.instance.workshopNo
                            this.dataForm.workshopName = data.instance.workshopName
                            this.dataForm.usage = data.instance.usage
                            this.dataForm.location = data.instance.location
                            this.dataForm.directorName = data.instance.directorName
                            this.dataForm.liaisonName = data.instance.liaisonName
                            this.dataForm.phone = data.instance.phone
                            this.dataForm.remark = data.instance.remark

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
                            url: this.appHttp.adornAppUrl('/workshop'),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.appHttp.adornParams({
                                'id': this.dataForm.id || undefined,
                                'workshopNo': this.dataForm.workshopNo,
                                'workshopName': this.dataForm.workshopName,
                                'usage':this.dataForm.usage,
                                'location':this.dataForm.location,
                                'directorName':this.dataForm.directorName,
                                'liaisonName':this.dataForm.liaisonName,
                                'phone': this.dataForm.phone,
                                'remark': this.dataForm.remark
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