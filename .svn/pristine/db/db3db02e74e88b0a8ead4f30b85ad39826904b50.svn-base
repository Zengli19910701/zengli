<template>
    <el-dialog
            :title="'问题反馈'"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="900px"
            append-to-body>
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                 @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-form-item label="处理意见" prop="treatmentOpinion">
                <el-input type="textarea" :rows="4"
                          v-model="dataForm.treatmentOpinion" placeholder="处理意见"></el-input>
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
                userInfo: '',
                //表单重复提交
                isSubmitDisable: false,
                isInserting: true,
                visible: false,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                dataForm: {
                    id: '',
                    // reporterId: '',
                    handlerId: '',
                    handlerName: '',
                    treatmentOpinion: ''

                },

                dataRule: {
                    treatmentOpinion: [
                        {required: true, message: '回复内容不能为空', trigger: 'blur'}
                    ],
                },
            }
        },

        methods: {
            init(id) {
                this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'))
                console.log(this.userInfo)

                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.dataForm.id = id
                this.visible = true
                // 新增
                // if (this.isInserting) {
                //
                // } else {
                //     // 修改
                //     this.appHttp({
                //         url: this.appHttp.adornAppUrl('/scProblem/' + this.dataForm.id),
                //         methods: 'get'
                //     }).then(({data}) => {
                //         if (data && data.code === 40000) {
                //
                //         }
                //     })
                // }
            },
            // 表单提交
            dataFormSubmit() {
                this.isSubmitDisable = true
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.appHttp({
                            url: this.appHttp.adornAppUrl('/wipProblem/problemFeedBack'),
                            method: "put",
                            data: this.appHttp.adornParams({
                                'id': this.dataForm.id,
                                'handlerId': this.userInfo.user.id,
                                'handlerName': this.userInfo.user.realName,
                                'treatmentOpinion': this.dataForm.treatmentOpinion,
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