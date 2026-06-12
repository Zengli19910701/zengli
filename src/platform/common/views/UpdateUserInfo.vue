<template>
    <el-dialog
            title="修改个人信息"
            :close-on-click-modal="false"
            width="50%"
            :visible.sync="show"
            append-to-body>
        <el-form :model="dataForm" ref="dataForm" label-width="80px" :rules="validationRules">
            <el-col :span="12">
                <el-form-item label="登录名" prop="userName">
                    <el-input :disabled="true" v-model="userName" autocomplete="off" placeholder="请填写登录名"></el-input>
                </el-form-item>
            </el-col>
            <el-col :span="12">
                <el-form-item label="用户名称" prop="realName">
                    <el-input :disabled="true" v-model="realName" autocomplete="off" placeholder="请填写用户名称"></el-input>
                </el-form-item>
            </el-col>
            <el-col :span="12">
                <el-form-item label="电子邮箱" prop="email">
                    <el-input v-model="dataForm.email" autocomplete="off" placeholder="请填写电子邮箱"></el-input>
                </el-form-item>
            </el-col>
            <el-col :span="12">
                <el-form-item label="联系电话" prop="phoneNumber">
                    <el-input v-model="dataForm.phoneNumber" autocomplete="off" placeholder="请填写联系电话"></el-input>
                </el-form-item>
            </el-col>
            <el-col :span="12">
                <el-form-item label="邮编" prop="userPost">
                    <el-input v-model="dataForm.userPost" autocomplete="off" placeholder="请填写邮编"></el-input>
                </el-form-item>
            </el-col>
        </el-form>
        <span slot="footer" class="dialog-footer">
            <el-button @click="show = false">取消</el-button>
            <el-button type="primary" @click="dataFormSubmit()">确定</el-button>
        </span>
    </el-dialog>
</template>

<script>
    export default {
        data() {
            return {
                loading: false,
                //弹窗是否显示
                show: false,
                //message实例容器  用于关闭上一个message
                messageBox: null,
                dataForm: {
                    email: '',
                    phoneNumber: '',
                    userPost: ''
                },
                validationRules: {
                    // email: [
                    //     {type: 'email', required: true, message: '请填写正确的电子邮箱', trigger: 'change'}
                    // ]
                }
            }
        },
        computed: {
            userName: {
                get() {
                    return this.$store.state.user.name
                }
            },
            realName: {
                get() {
                    return this.$store.state.user.realName
                }
            },
            userId: {
                get() {
                    return this.$store.state.user.id
                }
            }
        },
        methods: {
            init() {
                this.$nextTick(() => {
                    if (this.$refs['dataForm'] !== undefined) {
                        this.$refs['dataForm'].resetFields()
                    }
                })
                this.show = true
                this.loading = true
                this.$http({
                    url: this.$http.adornUrl('/sysUsers/action/info'),
                    method: 'get',
                    params: this.$http.adornParams()
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.loading = false
                        this.dataForm.email = data.user.email
                        this.dataForm.phoneNumber = data.user.phoneNumber
                        this.dataForm.userPost = data.user.userPost
                    }
                })
            },
            // 表单提交
            dataFormSubmit() {
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.$http({
                            url: this.$http.adornUrl('/sysUsers'),
                            method: 'put',
                            data: this.$http.adornData({
                                'id': this.userId,
                                'email': this.dataForm.email,
                                'phoneNumber': this.dataForm.phoneNumber,
                                'userPost': this.dataForm.userPost
                            })
                        }).then(({data}) => {
                            if (data && data.code === 40000) {
                                this.messageBox&&this.messageBox.close();
                                this.messageBox =this.$message({
                                    message: '操作成功',
                                    type: 'success',
                                    duration: 1500,
                                    onClose: () => {
                                        this.show = false
                                    }
                                })
                            } else {
                                this.messageBox&&this.messageBox.close();
                                this.messageBox = this.$message({
                                    message: data.msg,
                                    type: 'error',
                                    duration: 4000
                                })
                            }
                        })
                    }
                })
            }
        }

    }
</script>

<style scoped>
    .el-form-item {
        text-align: left
    }
</style>
