<template>
    <el-dialog
            title="修改密码"
            :close-on-click-modal="false"
            :visible.sync="visible"
            width="30%"
            class="update-passsword"
            append-to-body>
        <div class="form-container">
            <el-alert
                    v-if="msg.length > 0"
                    :title="msg"
                    type="error"
                    :closable="false">
            </el-alert>
            <el-form :model="dataForm" :rules="dataRule" ref="dataForm" @keyup.enter.native="dataFormSubmit()"
                     label-width="80px">
                <el-row class="form-item">
                    <el-col>
                        <el-form-item prop="userName" label="账号">
                            <div class="form-line">
                                <i class="el-icon-edit-outline input-icon"></i>
                                <el-input v-model="dataForm.userName" placeholder="账号" clearable :disabled="msg.length <= 0"></el-input>
                            </div>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row class="form-item">
                    <el-col>
                        <el-form-item prop="oldPassword" label="原密码">
                            <div class="form-line">
                                <i class="el-icon-lock input-icon"></i>
                                <el-input ref="oldPasswordInput" v-model="dataForm.oldPassword" :readonly="oldPasswordReadOnly" type="password" placeholder="原密码"
                                          clearable></el-input>
                            </div>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row class="form-item">
                    <el-col>
                        <el-form-item prop="newPassword" label="新密码">
                            <div class="form-line">
                                <i class="el-icon-document-add input-icon"></i>
                                <el-input ref="newPasswordInput" v-model="dataForm.newPassword" type="password" placeholder="新密码"
                                          clearable show-password></el-input>
                            </div>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row class="form-item">
                    <el-col>
                        <el-form-item prop="confirmPassword" label="确认密码">
                            <div class="form-line">
                                <i class="el-icon-copy-document input-icon"></i>
                                <el-input v-model="dataForm.confirmPassword" type="password" placeholder="确认密码"
                                          clearable show-password></el-input>
                            </div>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row class="form-item">
                    <el-col>
                        <el-form-item>
                            <el-button class="submit-btn" type="primary" @click="dataFormSubmit()">确定</el-button>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
        </div>
    </el-dialog>
</template>
<script>

  export default {
    data () {
      var validateConfirmPassword = (rule, value, callback) => {
        if (this.dataForm.newPassword !== value) {
          callback(new Error('确认密码与新密码不一致'))
        } else {
          callback()
        }
      }
      var validateNewPassword = (rule, value, callback) => {
        if (this.dataForm.oldPassword === value) {
          callback(new Error('新密码不可以与原密码一致'))
        } else {
          callback()
        }
      }
      return {
        visible: false,
        login: false,
        oldPasswordReadOnly: false,
        msg: '',
        dataForm: {
          userName: '',
          oldPassword: '',
          newPassword: '',
          confirmPassword: ''
        },
        dataRule: {
          userName: [
            { required: true, message: '用户名不能为空', trigger: 'blur' }
          ],
          oldPassword: [
            { required: true, message: '原密码不能为空', trigger: 'blur' }
          ],
          newPassword: [
            { required: true, message: '新密码不能为空', trigger: 'blur' },
            { validator: validateNewPassword, trigger: 'blur' }
          ],
          confirmPassword: [
            { required: true, message: '确认密码不能为空', trigger: 'blur' },
            { validator: validateConfirmPassword, trigger: 'blur' }
          ]
        }
      }
    },
    computed: {
      mainTabs: {
        get () {
          return this.$store.state.common.mainTabs
        },
        set (val) {
          this.$store.commit('common/updateMainTabs', val)
        }
      },
      updatePasswordTime: {
        get () {
          return this.$store.state.user.updatePasswordTime
        },
        set (val) {
          this.$store.commit('user/setUpdatePasswordTime', val)
        }
      }
    },
    methods: {
      init (userName, msg, password = '') {
        this.visible = true
        this.$nextTick(() => {
          this.$refs['dataForm'].resetFields()
        })
        this.dataForm.userName = userName
        if (password !== '' && password !== null && password !== undefined ) {
          this.dataForm.oldPassword = password
          this.oldPasswordReadOnly = true
          this.msg = msg
          this.login = true
        } else {
          this.msg = '上次更新密码时间: ' + this.updatePasswordTime.replace('T', ' ')
        }
      },
      dataFormSubmit () {
        this.$refs['dataForm'].validate((valid) => {
          if (valid) {
            this.$http({
              url: this.$http.adornUrl('/sysUsers/updatePassword'),
              method: 'post',
              data: this.$http.adornData({
                'oldPassword': this.dataForm.oldPassword,
                'newPassword': this.dataForm.newPassword,
                'userName': this.dataForm.userName,
              })
            }).then(({ data }) => {
              if (data && data.code === 40000) {
                this.$message({
                  message: '操作成功',
                  type: 'success',
                  duration: 1500,
                  onClose: () => {
                    this.visible = false
                    this.updatePasswordTime = data.updatePasswordTime
                    if (this.login) {
                      this.$nextTick(() => {
                        // this.mainTabs = []
                        this.$emit('gotoLogin')
                      })
                    }
                  }
                })
              } else {
                this.$message({
                  message: data.msg,
                  type: 'error',
                  duration: 2000
                })
              }
            })
          }
        })
      }
    }
  }
</script>

<style lang="scss">
    .update-passsword {
        .content-wrapper {
            position: absolute;
            top: 0px;
            left: 0;
            right: 0;
            bottom: 0;
            max-width: 600px;
            margin: 0 auto;
            flex-direction: column;
            justify-content: space-around;
            align-items: center;

            .slogan {
                text-align: center;
                color: #6dbfff;
                font-size: 36px;
                letter-spacing: 2px;
                line-height: 48px;
            }
        }

        .form-container {
            display: flex;
            justify-content: center;
            flex-direction: column;
            // padding: 30px 40px;
            background-color: #fff;
        }

        .el-form-item {
            margin-bottom: 15px;
        }

        .form-Item {
            position: relative;
            flex-direction: column;
        }

        .form-line {
            position: relative;
            display: flex;
            align-items: center;

            &:after {
                content: '';
                position: absolute;
                bottom: 3px;
                left: 0;
                width: 100%;
                box-sizing: border-box;
                border-width: 1px;
                border-style: solid;
                border-top: 0;
                border-left: 0;
                border-right: 0;
                border-color: #dcdcdc;
                border-radius: 0;
            }
        }

        .form-not-line {
            position: relative;
            display: flex;
            align-items: center;

            &:after {
                content: '';
                position: absolute;
                bottom: 3px;
                left: 0;
                width: 100%;
                box-sizing: border-box;
                border-width: 1px;
                border-style: solid;
                border-top: 0;
                border-left: 0;
                border-right: 0;
                border-bottom: 0;
                border-color: #dcdcdc;
                border-radius: 0;
            }
        }

        .el-input {
            width: 100%;

            input {
                border: none;
                margin: 0;
                padding-left: 10px;
                font-size: 13px;
            }
        }

        .form-title {
            margin: 0 0 20px;
            text-align: center;
            color: #3080fe;
            letter-spacing: 2px;
        }

        .input-icon {
            color: #999;
        }

        .submit-btn {
            margin-top: 5px;
            margin-bottom: 5px;
            width: 100%;
            background: #3080fe;
            border-radius: 28px;
        }

        .tips {
        }

        .link {
            color: #999;
            text-decoration: none;
            font-size: 13px;
        }

        .line {
            color: #dcd6d6;
            margin: 0 8px;
        }
    }

</style>
