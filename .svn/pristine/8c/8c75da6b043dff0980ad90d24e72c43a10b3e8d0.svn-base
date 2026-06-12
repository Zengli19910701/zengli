<template>
  <div>
    <div class="user-login">
      <div class="user-login-bg"
           :style="{backgroundImage:'url('+bgImgUrl+')'}"></div>
      <div class="content-wrapper">
        <div class="slogan">
          <img :src="bgLogoUrl"
               alt="">
          <span class="title">{{platformName}}</span>
        </div>
        <div class="form-container">

          <h3 class="form-title">刷卡登录</h3>

          <div>
            <el-form :model="dataForm"
                     :rules="dataRule"
                     ref="dataForm"
                     @keyup.enter.native="changeUserName()"
                     @submit.native.prevent
                     status-icon>

              <el-row class="form-item">
                <el-col>
                  <el-form-item prop="userName">
                    <el-input prefix-icon="iconfont icon-user-tie"
                              ref="userNameInput"
                              v-model.trim="dataForm.userName"
                              size="medium"
                              placeholder="请刷卡登陆"
                              clearable></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row class="form-item" v-if="false">
                <el-col>
                  <el-form-item prop="password">
                    <el-input prefix-icon="iconfont icon-unlock-alt"
                              ref="passwordInput"
                              v-model.trim="dataForm.password"
                              type="password"
                              size="medium"
                              placeholder="密码"
                              show-password></el-input>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row class="form-item">
                <el-col>
                  <el-form-item prop="captcha"
                                v-if="showCaptcha">
                    <el-row :gutter="10"
                            style="width: 240px">
                      <el-col :span="12">
                        <div class="form-line">

                          <el-input ref="captchaInput"
                                    v-model.trim="dataForm.captcha"
                                    placeholder="验证码">
                          </el-input>
                        </div>
                      </el-col>
                      <el-col :span="12"
                              class="login-captcha">
                        <img :src="captchaPath"
                             @click="getCaptcha()"
                             alt="">
                      </el-col>
                    </el-row>
                  </el-form-item>
                </el-col>
              </el-row>
              <!-- <el-row class="form-item"
                      v-if="showGotoDefaultApp">
                <el-col>
                  <el-form-item>
                    <el-checkbox v-model="gotoDefaultApp">跳转至默认应用</el-checkbox>
                  </el-form-item>
                </el-col>
              </el-row> -->
              <el-row class="form-item"
                      v-if="defaultSecretLevel === 5">
                <el-col>
                  <el-form-item>
                    <el-checkbox v-model="rememberUserName">记住账号</el-checkbox>
                    <el-checkbox v-model="readWithoutLogin">{{ defaultTokenExpireDay }}天内免登录
                    </el-checkbox>
                  </el-form-item>
                </el-col>
              </el-row>
              <el-row class="form-item" v-if="false">
                <el-col>
                  <el-form-item>
                    <el-button class="submit-btn"
                               size="medium"
                               type="primary"
                               @click="changeUserName()">
                      登录
                    </el-button>
                  </el-form-item>
                </el-col>
              </el-row>
            </el-form>
          </div>
        </div>
      </div>
    </div>
    <update-password v-if="updatePassowrdVisible"
                     ref="updatePassowrd"
                     @gotoLogin="gotoLogin"></update-password>
    <el-dialog title="请选择应用"
               :visible.sync="showApps"
               width="30%"
               append-to-body
               @close="closeChooseApp"
               :close-on-click-modal="false"
               center>
      <el-table highlight-current-row
                :data="apps"
                style="width: 100%;">
        <el-table-column prop="id"
                         v-if="false">
        </el-table-column>
        <el-table-column header-align="center"
                         align="center"
                         label="应用">
          <template slot-scope="scope">
            <p class="key-name">
              <i :class="scope.row.icon"></i>
              {{ scope.row.name }}
            </p>
          </template>
        </el-table-column>
        <el-table-column header-align="center"
                         prop="version"
                         align="center"
                         label="版本">
        </el-table-column>
        <el-table-column prop="isOnline"
                         header-align="center"
                         align="center"
                         label="状态">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.isOnline == 1 || scope.row.isOnline == '1'"
                    size="small"
                    type="success">在线</el-tag>
            <el-tag v-else
                    size="small"
                    type="warning">离线</el-tag>
          </template>
        </el-table-column>
        <el-table-column header-align="center"
                         align="center"
                         fixed="right"
                         label="进入">
          <template slot-scope="scope">
            <el-button :disabled="scope.row.isOnline == 0 || scope.row.isOnline == '0'"
                       type="primary"
                       size="mini"
                       icon="el-icon-position"
                       @click="goto(scope.row)"
                       plain></el-button>
          </template>
        </el-table-column>
      </el-table>
    </el-dialog>
  </div>
</template>
<script>
import UpdatePassword from '@/platform/common/views/UpdatePassword'
import config from "@/platform.config.js"
import router from "@/router";
export default {
  data () {
    return {
      updatePassowrdVisible: false,
      showApps: false,
      gotoDefaultApp: true,
      showGotoDefaultApp: true,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        userName: '',
        password: '',
        uuid: '',
        captcha: ''
      },
      loginTypeList: [{ 'loginType': 1, 'name': '账户密码登录' }],
      defaultTokenExpireDay: 1,
      defaultSecretLevel: 1,
      platformName: '',
      loginType: 1,
      openSso: 0,
      completedValidateUrl: null,
      dataRule: {
        userName: [
          { required: true, message: '帐号不能为空', trigger: 'change' }
        ],
        password: [
          { required: true, message: '密码不能为空', trigger: 'change' }
        ],
        captcha: [
          { required: true, message: '验证码不能为空', trigger: 'blur' }
        ]
      },
      showCaptcha: false,
      currentNumToShowCaptcha: 0,
      captchaPath: '',
      homePage: 'home',
      isUpper: false,
      userInfo: null,
      homePagePath: "",

      //第一次用户名变化
      isbh:0,
    }
  },
  components: {
    UpdatePassword
  },
  computed: {
    userId: {
      get () {
        return this.$store.state.user.id
      },
      set (val) {
        this.$store.commit('user/updateId', val)
      }
    },
    userName: {
      get () {
        return this.$store.state.user.name
      },
      set (val) {
        this.$store.commit('user/updateName', val)
      }
    },
    realName: {
      get () {
        return this.$store.state.user.realName
      },
      set (val) {
        this.$store.commit('user/updateRealName', val)
      }
    },
    exitAvatar: {
      get () {
        return this.$store.state.common.exitAvatar
      },
      set (val) {
        this.$store.commit('common/updateExitAvatar', val)
      }
    },
    rememberUserName: {
      get () {
        return this.$store.state.platform.rememberUserName
      },
      set (val) {
        this.$store.commit('platform/setRememberUserName', val)
      }
    },
    readWithoutLogin: {
      get () {
        return this.$store.state.platform.readWithoutLogin
      },
      set (val) {
        this.$store.commit('platform/setReadWithoutLogin', val)
      }
    },
    appName: {
      get () {
        return this.$store.state.platform.appName
      },
      set (val) {
        this.$store.commit('platform/setAppName', val)
      }
    },
    apps: {
      get () {
        return this.$store.state.platform.apps
      },
      set (val) {
        this.$store.commit('platform/setApps', val)
      }
    },
    bgImgUrl: {
      get () {
        return this.$store.state.platform.bgImgUrl
      },
      set (val) {
        this.$store.commit('platform/setBgImgUrl', val)
      }
    },
    bgLogoUrl: {
      get () {
        return this.$store.state.platform.bgLogoUrl
      },
      set (val) {
        this.$store.commit('platform/setBgLogoUrl', val)
      }
    }
  },
  created () {
    this.$cookie.delete('token')

    if (config.homePageUrl) {
      let homepageUrls = config.homePageUrl.split('/');
      //路径保存至配置项里
      this.homePagePath = homepageUrls[homepageUrls.length - 1];
    }
    this.bgImgUrl = this.$http.adornUrl('/platform/sysConfigs/action/downloadImg/lgbg?t=' + new Date().getTime(), false)
    this.bgLogoUrl = this.$http.adornUrl('/platform/sysConfigs/action/downloadImg/lglo?t=' + new Date().getTime(), false)
  },
  mounted () {
    this.$refs['userNameInput'].focus()

    this.init()
  },
  watch: {
    // 'dataForm.userName':{
    //   handler(){
    //     this.isbh = this.isbh + 1
    //     if(this.isbh > 0){
    //       console.log(this.dataForm.userName.length);
    //       if(this.dataForm.userName.length == 5){
    //         //工号登录
    //         this.getGH(this.dataForm.userName);
    //       }else if(this.dataForm.userName.length >= 8){
    //         // 卡号登录
    //         this.getKH(this.dataForm.userName);
    //       }
    //     }
    //   }
    // },
  },
  methods: {
    changeUserName(){
      this.cardLogin1(this.dataForm.userName);

      // this.isbh = this.isbh + 1
      // if(this.isbh > 1){
        // if(this.dataForm.userName.length == 5){
        //   //工号登录
        //   this.getGH(this.dataForm.userName);
        // }else if(this.dataForm.userName.length >= 8){
          // 卡号登录
          // this.getKH(this.dataForm.userName);
        // }
      // }
    },
    //工号登录
    getGH(username){
      this.cardLogin(username)
    },
    //卡号登录
    getKH(username){
      this.cardLogin1(username)
    },
    //登录跳转
    cardLogin(username){
      //退出
      this.$cookie.delete('token')
      this.$http({
        url: this.$http.adornUrl('/login'),
        method: 'post',
        data: this.$http.adornData({
          // 'userName': this.dataForm.userName,
          // 'password': this.dataForm.password,
          'userName': username,
          'password': '461wmmp***',
          'uuid': this.dataForm.uuid
        })
      }).then(({ data }) => {
        // alert(data.token)
        if(data.token == null || data.token == undefined){
          this.messageBox && this.messageBox.close()
          this.messageBox = this.$message.error('账号错误！')
          window.location.replace(window.location.origin+ '/#/card')
        }else{
          this.$cookie.set('token', data.token);
          window.location.replace(window.location.origin+ '/#/station-operator-problemManage-views-OperatorProblem')
        }
       
      })
    },
    //登录跳转.根据用户名获取token
    getToken(username){
      this.appHttp({
        url: this.appHttp.adornAppUrl("/Person/Token"),
        method: "get",
        params: this.appHttp.adornParams({username: username,}),
      }).then(({ data }) => {
        // alert(data.token)
        //退出
        this.$cookie.delete('token')
        if(data.token == null || data.token == undefined){
          this.messageBox && this.messageBox.close()
          this.messageBox = this.$message.error('账号错误！')
          window.location.replace(window.location.origin+ '/#/card')
        }else{
          this.$cookie.set('token', data.token);
          window.location.replace(window.location.origin+ '/#/station-operator-problemManage-views-OperatorProblem')
        }
       
      })
    },
    //登录，根据卡号获取用户名
    cardLogin1(username){
      // username.replace(/\s*/g, "");
      this.$http({
        url: this.$http.adornUrl('/login'),
        method: 'post',
        data: this.$http.adornData({
          // 'userName': this.dataForm.userName,
          // 'password': this.dataForm.password,
          'userName': '89021',
          'password': '461wmmp***',
          'uuid': ''
        })
      }).then(({ data }) => {
        this.$cookie.set('token', data.token);
        this.getUserbyCard(username);
      })
    },
    //根据卡号获取用户名
    getUserbyCard(card){
      this.appHttp({
        url: this.appHttp.adornAppUrl("/Person/Card"),
        method: "get",
        params: this.appHttp.adornParams({card: card,}),
      }).then(({ data }) => {
        // alert(JSON.stringify(data));
        // //退出
        // this.$cookie.delete('token')
        
        if (data && data.code === 40000) {
          if (data.instance !== undefined) {
            var username = data.instance.code;
            // this.cardLogin(username)
            this.getToken(username)
          } else {
            // this.getToken(card)
            this.messageBox && this.messageBox.close()
            this.messageBox = this.$message.error('登录失败，卡号错误！')
          }
        } else {
          this.messageBox && this.messageBox.close()
          this.messageBox = this.$message.error('登录失败，89021异常！')
        }
      });

    },
    
    // 关闭选择APP页面 应该算作登出
    closeChooseApp () {
      this.$http({
        url: this.$http.adornUrl('/logout'),
        method: 'get',
        data: this.$http.adornParams()
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.$cookie.delete('token')
        }
      }).catch(() => {
        this.$cookie.delete('token')
      })
    },
    //判断键盘是否开启大写
    judgeUpper () {
      let e = window.event
      var capsLockKey = e.keyCode ? e.keyCode : e.which
      var shifKey = e.shiftKey ? e.shiftKey : ((capsLockKey == 16) ? true : false)
      if (((capsLockKey >= 65 && capsLockKey <= 90) && !shifKey) || ((capsLockKey >= 97 && capsLockKey <= 122) && shifKey)) {
        return true
      } else {
        return false
      }
    },
    passwordChange () {
    },
    getQueryString (name) {
      var reg = new RegExp('(^|&)' + name + '=([^&]*)(&|$)')
      var r = window.location.search.substr(1).match(reg)
      if (r != null) {
        return unescape(r[2])
      }
      return null
    },
    // 判断要登录的第三方应用在不在线
    gotoOnlieApp (app) {
      if (app.isOnline == 1 || app.isOnline == '1') {
        if (app.hasUi === 1) {
          window.location.replace(window.location.origin + '/' + app.uiName + '/')
        } else {
          window.location.replace(window.location.origin + '/' + app.id + '/')
        }
      } else {
        this.messageBox && this.messageBox.close();
        this.messageBox = this.$message({
          message: '当前所选应用不在线！',
          type: 'warning',
          duration: 1500
        });
      }
    },
    goto (app) {
      this.appName = app.id
      this.$cookie.set('appName', this.appName)
      if (app.id !== 'platform') {
        this.gotoOnlieApp(app)
      } else {
        this.$router.push({ name: 'Home' })
      }
    },
    loginTypeChange (row, column, event) {
      this.loginType = row.loginType
    },
    init () {
      this.$cookie.set('appName', this.appName)
      // 验证是否记住用户名
      var name = this.$cookie.get('userName')
      if (name) {
        if (name !== 'null' && name !== undefined && name !== null) {
          this.dataForm.userName = name
          this.rememberUserName = true
        }
      }
      let url = this.getQueryString('originUrl')
      if (url !== null && url !== '' && url !== undefined) {
        this.showGotoDefaultApp = false
        this.gotoDefaultApp = true
      }
      this.$http({
        url: this.$http.adornUrl('/init'),
        method: 'get',
        params: this.$http.adornParams({})
      }).then(({ data }) => {
        if (data && data.code == 40000) {
          this.defaultTokenExpireDay = data.defaultTokenExpireDay
          this.defaultSecretLevel = data.defaultSecretLevel
          let platformName = data.platformName;
          if (platformName != null && platformName != undefined && platformName != '') {
            this.$cookie.set('platformName', platformName)
            document.title = platformName
            this.platformName = platformName
          }
          //验证单点登录 是否开启
          // let openSso = data.openSso
          // if (openSso != null && openSso != undefined && openSso === 1) {
          //   let completedValidateUrl = data.completedValidateUrl
          //   //请求单点登录验证地址
          //   if (completedValidateUrl != null && completedValidateUrl != undefined && completedValidateUrl != '') {
          //     this.loginType = 2
          //     this.openSso = 1
          //     this.completedValidateUrl = completedValidateUrl
          //     let obj = new Object()
          //     obj.loginType = 2
          //     obj.name = '第三方验证登录'
          //     this.loginTypeList.push(obj)
          //   }
          // }
        }
      })
    },
    ssoLogin () {
      this.$http({
        url: this.$http.adornUrl(this.completedValidateUrl, false),
        method: 'get',
        params: this.$http.adornParams({})
      }).then(({ data }) => {
        this.handleLoginData(data)
      })
    },
    keyEnter () {
      if (this.dataForm.userName === '') {
        this.$refs['userNameInput'].focus()
      } else if (this.dataForm.password === '') {
        this.$refs['passwordInput'].focus()
      } else if (this.showCaptcha && this.dataForm.captcha === '') {
        this.$refs['captchaInput'].focus()
      } else {
        this.dataFormSubmit()
      }
    },
    gotoLogin () {
      let data = this.userInfo
      this.$cookie.set('token', data.token)
      this.apps = data.apps
      // 记住用户名
      if (this.rememberUserName) {
        // this.$cookie.set('userName', this.dataForm.userName)
        this.$cookie.set('userName', null)

      } else {
        this.$cookie.set('userName', null)
      }
      // 从别的地方重定向到此处登录
      // 登录完成后会重定向回初始请求
      let url = this.getQueryString('originUrl')
      if (url !== null && url !== '' && url !== undefined) {
        // 判断是否是开发平台人员
        if (data.isDevUser) {
          this.$cookie.set('isDevUser', 'true')
          this.$cookie.set('appName', 'dev-platform')
          window.location.replace(window.location.origin + url)
          return
        } else {
          if (data.isAdmin) {
            this.$cookie.set('isAdmin', 'true')
            this.$cookie.set('appName', this.appName)
            window.location.replace(window.location.origin + '/#/Home')
          } else {
            this.$cookie.set('appName', url.split('/')[1])
            window.location.replace(window.location.origin + url)
            return
          }
        }
      }
      // 判断用户是否是管理员
      else if (data.isDevUser) {
        this.$cookie.set('isDevUser', 'true')
        this.$cookie.set('appName', 'dev-platform')
        window.location.replace(window.location.origin + '/dev-platform/')
      } else {
        if (!data.isAdmin) {
          if (data.mainApp !== null && data.mainApp !== undefined && this.gotoDefaultApp) {
            this.$cookie.set('appName', data.mainApp.id)
            this.gotoOnlieApp(data.mainApp)
            // if (data.mainApp.hasUi === 1) {
            //     window.location.replace(window.location.origin + '/' + data.mainApp.uiName + '/')
            // } else {
            //     window.location.replace(window.location.origin + '/' + data.mainApp.id + '/')
            // }
          } else {
            // 如果当前集团只有一个应用
            if (this.apps != null && this.apps.length == 1) {
              this.goto(this.apps[0])
            } else {
              this.showApps = true
            }
          }
        } else {
          this.$cookie.set('isAdmin', 'true')
          this.$cookie.set('appName', this.appName)
          this.$router.push({ name: 'Home' })
        }
      }
      // let data = this.userInfo
      // if (!data.isAdmin) {
      //   if (data.mainApp !== null && data.mainApp !== undefined && this.gotoDefaultApp) {
      //     this.$cookie.set('appName', data.mainApp.id)
      //     if (data.mainApp.hasUi === 1) {
      //       window.location.replace(window.location.origin + '/' + data.mainApp.uiName + '/')
      //     } else {
      //       window.location.replace(window.location.origin + '/' + data.mainApp.id + '/')
      //     }
      //   } else {
      //     this.showApps = true
      //   }
      // } else {
      //   this.$cookie.set('appName', this.appName)
      //   this.$router.push({name: 'Home'})
      // }
    },
    handleLoginData (data) {
      this.userInfo = data
      if (data && data.code == 40000) {
        this.$cookie.set('token', data.token);
        this.apps = data.apps;
        // 记住用户名
        if (this.rememberUserName) {
          this.$cookie.set('userName', this.dataForm.userName)
        } else {
          this.$cookie.set('userName', null)
        }
        // 从别的地方重定向到此处登录
        // 登录完成后会重定向回初始请求
        let url = this.getQueryString('originUrl');
        if (url != null && url !== '' && url != undefined) {
          if (data.isDevUser) {
            this.$cookie.set('isDevUser', 'true')
            this.$cookie.set('appName', 'dev-platform')
            window.location.replace(window.location.origin + url)
            return
          } else {
            if (data.isAdmin) {
              this.$cookie.set('isAdmin', 'true')
              this.$cookie.set('appName', this.appName)
              window.location.replace(window.location.origin + '/#/Home')
            } else {
              this.$cookie.set('appName', url.split('/')[1])
              window.location.replace(window.location.origin + url)
              return
            }
          }
        }
        // 判断用户是否是管理员
        else if (data.isDevUser) {
          this.$cookie.set('isDevUser', 'true')
          this.$cookie.set('appName', 'dev-platform')
          window.location.replace(window.location.origin + '/dev-platform/')
        } else {
          if (!data.isAdmin) {
            if (data.mainApp != null && data.mainApp != undefined && this.gotoDefaultApp) {
              this.$cookie.set('appName', data.mainApp.id)
              this.gotoOnlieApp(data.mainApp)
            } else {
              // 如果当前集团只有一个应用
              if (this.apps != null && this.apps.length == 1) {
                this.goto(this.apps[0])
              } else {
                this.showApps = true
              }
            }
          } else {
            this.$cookie.set('isAdmin', 'true')
            this.$cookie.set('appName', this.appName);
            this.$router.push({ name: 'Home' })
          }
        }
      } else if (data && data.code === 40012) {
        if (data.mainApp !== null && data.mainApp !== undefined) {
          this.$cookie.set('appName', data.mainApp.id)
        }
        if (data.isDevUser) {
          this.$cookie.set('isDevUser', 'true')
        }
        if (data.isAdmin) {
          this.$cookie.set('isAdmin', 'true')
        }
        this.$cookie.set('token', data.token)
        this.updatePassowrdVisible = true
        this.$nextTick(() => {
          this.$refs.updatePassowrd.init(this.dataForm.userName, data.msg, this.dataForm.password)
        })
      } else {
        this.messageBox && this.messageBox.close()
        this.messageBox = this.$message.error(data.msg)
      }
    },
    // 提交表单
    dataFormSubmit () {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.$http({
            url: this.$http.adornUrl('/login'),
            method: 'post',
            data: this.$http.adornData({
              'userName': this.dataForm.userName,
              'password': this.dataForm.password,
              'uuid': this.dataForm.uuid
            })
          }).then(({ data }) => {
            this.handleLoginData(data)
          }
          )
        }
      }
      )
    },
    // 获取验证码
    getCaptcha () {

    }
  }
}
</script>

<style lang="scss" scoped>
.user-login {
  height: 100%;
  width: 100%;

  .login-captcha {
    overflow: hidden;

    > img {
      width: 100%;
      cursor: pointer;
    }
  }

  .user-login-bg {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: no-repeat;
    background-size: 100% 100%;
  }

  .el-checkbox__label {
    color: #999;
    font-size: 13px;
  }

  .content-wrapper {
    border-radius: 6px;
    overflow: hidden;
    width: 800px;
    height: 500px;
    position: absolute;
    right: 50%;
    margin-right: -400px;
    top: 50%;
    margin-top: -250px;
    box-shadow: 0 6px 18px 0 rgba(14, 8, 43, 0.3);
  }

  .slogan {
    float: left;
    text-align: center;
    line-height: 48px;
    background-image: url("~@/platform/assets/img/logo_bg.png");
    /*background-image: -moz-linear-gradient( 0deg, rgba(24,40,72,0.8) 0%, rgba(75,108,183,0.8) 100%);
            background-image: -webkit-linear-gradient( 0deg, rgba(24,40,72,0.8) 0%, rgba(75,108,183,0.8) 100%);
            background-image: -ms-linear-gradient( 0deg, rgba(24,40,72,0.8) 0%, rgba(75,108,183,0.8) 100%);
            background-image: linear-gradient( 0deg, rgba(24,40,72,0.8) 0%, rgba(75,108,183,0.8) 100%);*/
    width: 500px;
    height: 500px;

    img {
      display: block;
      width: 180px;
      height: 120px;
      margin: 140px auto 20px auto;
    }

    .title {
      /*text-shadow:0 2px 6px rgba(0,0,0,0.4);*/
      padding: 0 20px;
      font-size: 36px;
      padding: 0 20px;
      letter-spacing: 8px;
      color: #fff;
      font-weight: bolder;
    }
  }

  .form-container {
    float: right;
    width: 300px;
    height: 500px;
    padding: 50px 30px;
    background-color: rgba(255, 255, 255, 0.7);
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

  .el-input {
    width: 240px;
    background-color: transparent !important;

    input {
      border: none;
      margin: 0;

      font-size: 13px;
    }
  }

  .form-title {
    margin: 50px 0 20px;
    text-align: center;
    color: #3080fe;
    font-size: 18px;
    letter-spacing: 12px;
  }

  .checkbox {
    margin-left: 5px;
  }

  .change-btn {
    margin-top: 5px;
    margin-bottom: 5px;
    border-radius: 4px;
    width: 240px;
    background: #3080fe;
  }

  .submit-btn {
    margin-top: 5px;
    margin-bottom: 5px;
    width: 100%;
    background: #3080fe;
    border-radius: 4px;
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
