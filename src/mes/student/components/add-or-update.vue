<template>
    <el-dialog
            :title="isInserting ? '新增':'修改'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item label="学号" prop="studentNo">
                <el-input v-model="dataForm.studentNo" placeholder="学号"></el-input>
            </el-form-item>
            <el-form-item label="姓名" prop="studentName">
                <el-input v-model="dataForm.studentName" placeholder="姓名"></el-input>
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
                    studentNo: '',
                    studentName: ''
                },
                dataRule: {
                    studentNo: [
                        {required: true, message: '学号不能为空', trigger: 'blur'}
                    ],
                    studentName: [
                        {required: true, message: '姓名不能为空', trigger: 'blur'}
                    ]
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
                    this.dataForm.studentNo = ''
                    this.dataForm.studentName = ''
                } else {
                    // 修改
                    this.$http({
                        url: this.$http.adornUrl('/demo1/student/' + this.dataForm.id, false),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.studentNo = data.instance.studentNo
                            this.dataForm.studentName = data.instance.studentName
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
                            url: this.$http.adornUrl('/demo1/student', false),
                            method: this.isInserting ? 'post' : 'put',
                            data: this.$http.adornData({
                                'id': this.dataForm.id || undefined,
                                'studentNo': this.dataForm.studentNo,
                                "studentName": this.dataForm.studentName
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