<template>
  <div class="init-config">
    <div class="init-config-bg"
         :style="{backgroundImage:'url('+bgImgUrl+')'}"></div>
    <div class="content-wrapper">
      <h2 class="slogan">
        <p><span><strong>企业管理平台初始化</strong></span></p>
      </h2>
      <div class="form-container">
        <h3 class="form-title">配置项列表</h3>
        <el-form :model="dataForm"
                 :rules="dataRule"
                 ref="dataForm"
                 label-position="right"
                 label-width="120px"
                 status-icon>
          <el-row class="form-item">
            <el-col>
              <el-form-item prop="platformName"
                            label="平台名称">
                <div class="form-line">
                  <i class="el-icon-edit-outline input-icon"></i>
                  <el-input v-model="dataForm.platformName"
                            placeholder="平台名称"
                            clearable></el-input>
                </div>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row class="form-item">
            <el-col>
              <el-form-item prop="defaultPassword"
                            label="初始密码">
                <div class="form-line">
                  <i class="el-icon-edit-outline input-icon"></i>
                  <el-input ref="secretInput"
                            type="password"
                            show-password
                            v-model="dataForm.defaultPassword"
                            placeholder="初始密码"
                            clearable></el-input>
                </div>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row class="form-item">
            <el-col>
              <el-form-item prop="confirmDefaultPassword"
                            label="确认初始密码">
                <div class="form-line">
                  <i class="el-icon-edit-outline input-icon"></i>
                  <el-input ref="secretInput"
                            type="password"
                            show-password
                            v-model="dataForm.confirmDefaultPassword"
                            placeholder="确认初始密码"
                            clearable></el-input>
                </div>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row class="form-item">
            <el-col>
              <el-form-item prop="language"
                            label="语言">
                <div class="form-line">
                  <i class="el-icon-location-outline input-icon"></i>
                  <el-select v-model="dataForm.language"
                             placeholder="请选择">
                    <el-option v-for="item in options"
                               :key="item.value"
                               :label="item.label"
                               :value="item.value">
                    </el-option>
                  </el-select>
                </div>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row class="form-item">
            <el-col>
              <el-form-item prop="secretLevelL"
                            label="密级">
                <div class="form-line">
                  <i class="el-icon-finished  input-icon"></i>
                  <el-select v-model="dataForm.secretLevelL"
                             @change="secretLevelChange"
                             placeholder="请选择">
                    <el-option v-for="item in secretLevel"
                               :key="item.id"
                               :label="item.name"
                               :value="item.id">
                    </el-option>
                  </el-select>
                </div>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row class="form-item">
            <el-col>
              <el-form-item prop="tokenExpireDay"
                            label="Token保存天数">
                <div class="form-line">
                  <i class="el-icon-timer input-icon"></i>
                  <el-select v-model="dataForm.tokenExpireDay"
                             placeholder="请选择">
                    <el-option v-for="item in tokenExpireDays"
                               :key="item.id"
                               :label="item.value"
                               :value="item.id">
                    </el-option>
                  </el-select>
                </div>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row class="form-item">
            <el-col style="text-align: center;">
              <el-form-item prop="file"
                            label="上传授权文件">
                <el-upload class="upload-demo"
                           ref="upload"
                           :action="uploadUrl"
                           :multiple="false"
                           :on-success="uploadSuccessCallback"
                           :file-list="fileList"
                           :limit="1">
                  <el-button slot="trigger"
                             size="small"
                             type="primary">选择文件</el-button>
                  <el-button :disabled="fileList.length === 0"
                             style="margin-left: 10px;"
                             size="small"
                             type="warning"
                             @click="uploadRemoveCallback">撤回上传</el-button>
                </el-upload>
              </el-form-item>
            </el-col>
          </el-row>
          <el-row class="form-item">
            <el-col>
              <el-form-item>
                <el-button class="submit-btn"
                           type="primary"
                           @click="dataFormSubmit()">确定</el-button>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
      </div>
    </div>
  </div>
</template>
<script>
export default {
  data () {
    var validateConfirmPassword = (rule, value, callback) => {
      if (this.dataForm.defaultPassword !== value) {
        callback(new Error('确认密码与密码不一致'))
      } else {
        callback()
      }
    }
    var validateFileList = (rule, value, callback) => {
      if (this.fileList.length === 0) {
        callback(new Error('密钥文件必须上传！'))
      } else {
        callback()
      }
    }
    return {
      dataForm: {
        platformName: '',
        defaultPassword: '',
        secretLevelL: '',
        language: '',
        uuid: '',
        confirmDefaultPassword: '',
        file: '',
        tokenExpireDay: ''
      },
      //免登陆天数
      tokenExpireDays: [
        {
          id: 1,
          value: 1
        }, {
          id: 2,
          value: 2
        }, {
          id: 3,
          value: 3
        }, {
          id: 4,
          value: 4
        }, {
          id: 5,
          value: 5
        }, {
          id: 6,
          value: 6
        }, {
          id: 7,
          value: 7
        }
      ],
      //message实例容器  用于关闭上一个message
      messageBox: null,
      fileList: [],
      uploadUrl: '',
      dataRule: {
        defaultPassword: [
          { required: true, message: '初始密码不能为空', trigger: 'change' }
        ],
        tokenExpireDay: [
          { required: true, message: 'Token保存天数不能为空', trigger: 'blur' }
        ],
        language: [
          { required: true, message: '语言不能为空', trigger: 'blur' }
        ],
        secretLevelL: [
          { required: true, message: '密级不能为空', trigger: 'blur' }
        ],
        confirmDefaultPassword: [
          { required: true, message: '确认密码不能为空', trigger: 'change' },
          { validator: validateConfirmPassword, trigger: 'blur' }
        ]
        // file: [
        //   { validator: validateFileList, trigger: 'change' }
        // ],
      },
      options: [{
        value: 'zh-cn',
        label: '中文简体'
      }, {
        value: 'en-us',
        label: 'English'
      }],
      homePage: 'home'
    }
  },
  created () {
    this.uploadUrl = this.$http.adornUrl('/platform/init/action/upload/?t=' + new Date().getTime(), false)
    this.bgImgUrl = this.$http.adornUrl('/platform/sysConfigs/action/downloadImg/lgbg?t=' + new Date().getTime(), false)
  },
  computed: {
    secretLevel: {
      get () {
        return this.$store.state.common.defaultOption.secretLevel
      }
    },
    bgImgUrl: {
      get () {
        return this.$store.state.platform.bgImgUrl
      },
      set (val) {
        this.$store.commit('platform/setBgImgUrl', val)
      }
    }
  },
  methods: {
    secretLevelChange (val) {
      this.dataForm.secretLevelL = val
    },
    submitUpload () {
      this.$refs.upload.submit();
    },
    //上传成功的回调
    uploadSuccessCallback (data, file, fileList) {
      this.fileList = fileList.slice(-3);
      if (data && data.code === 40000) {
        this.messageBox && this.messageBox.close();
        this.messageBox = this.$message({
          message: '更新授权文件成功',
          type: 'success',
          duration: 1000
        })
      } else {
        this.$refs.upload.clearFiles()
        this.fileList = [];
        this.messageBox && this.messageBox.close();
        this.messageBox = this.$message.error(data.msg);
      }
    },
    //删除文件的回调
    uploadRemoveCallback () {
      this.$http({
        url: this.$http.adornUrl('/init/action/upload'),
        method: 'delete',
        data: this.$http.adornData({})
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.$refs.upload.clearFiles()
          this.fileList = [];
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: '撤回授权文件成功',
            type: 'success',
            duration: 1000
          });
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      })
    },
    // 提交表单
    dataFormSubmit () {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.$http({
            url: this.$http.adornUrl('/init'),
            method: 'post',
            data: this.$http.adornData({
              'defaultPassword': this.dataForm.defaultPassword,
              'language': this.dataForm.language,
              'secretLevel': this.dataForm.secretLevelL,
              'uuid': this.dataForm.uuid,
              'tokenExpireDay': this.dataForm.tokenExpireDay,
              'platformName': this.dataForm.platformName
            })
          }).then(({ data }) => {
            if (data && data.code === 40000) {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message({
                message: '初始化成功',
                type: 'success',
                duration: 1500,
                onClose: () => {
                }
              });
              this.$router.replace({ name: 'login' })
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg);
            }
          })
        }
      })
    }
  }
}
</script>

<style lang="scss">
.init-config {
  .login-captcha {
    overflow: hidden;
    > img {
      width: 100%;
      cursor: pointer;
    }
  }
  .init-config-bg {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-size: cover;
  }
  .el-checkbox__label {
    color: #999;
    font-size: 13px;
  }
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
      color: white;
      font-size: 36px;
      letter-spacing: 2px;
      line-height: 48px;
      margin-top: 10%;
      margin-bottom: 10%;
    }
  }
  .form-container {
    display: flex;
    justify-content: center;
    flex-direction: column;
    padding: 30px 40px;
    background-color: #fff;
    border-radius: 6px;
    box-shadow: 1px 1px 2px #eee;
    opacity: 0.8;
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
      content: "";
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
      content: "";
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
  .el-select {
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
    color: black;
    letter-spacing: 2px;
    font-size: 20px;
  }
  .input-icon {
    color: #999;
  }
  .checkbox {
    margin-left: 5px;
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

@media screen and (max-width: 720px) {
  .init-config {
    .content-wrapper {
      margin: 20px auto;
      top: 40px;
      max-width: 300px;
      display: block;
      .slogan {
        color: #666;
        font-size: 22px;
        line-height: 30px;
      }
    }
  }
}
</style>
