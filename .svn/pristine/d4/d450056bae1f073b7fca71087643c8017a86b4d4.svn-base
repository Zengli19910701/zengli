<template>
    <div class="layout-single-box__header">
        <div class="single-index-sidebar">
            <div class="single-index-sidebar__logo">
                <!---->
                <img :src="menuLogoUrl">
                <h4 v-if="!sidebarFold">{{title}}</h4>
            </div>

            <single-nav-bar></single-nav-bar>
            <el-menu class="site-navbar__menu site-navbar__menu--right" mode="horizontal">
                <el-submenu index="1" class="site-navbar__avatar">
                        <span slot="title" class="el-dropdown-link">
                            {{ realName }}
                        </span>
                    <el-menu-item index="1-1" @click="updateUserInfo()">修改个人信息</el-menu-item>
                    <el-menu-item index="1-2" @click="updatePasswordHandle()">修改密码</el-menu-item>
                    <el-menu-item index="1-3" @click="logoutHandle()">退出</el-menu-item>
                </el-submenu>
            </el-menu>
        </div>
        <update-password v-if="updatePassowrdVisible" ref="updatePassowrd"></update-password>
        <update-user-info v-if="updateUserInfoVisible" ref="updateUserInfo"></update-user-info>
    </div>
</template>

<script>
    //单页面风格 顶部导航
    import SingleNavBar from "@/platform/layouts/components/SingleNavbar";

    import {clearLoginInfo} from '@/utils'
    import UpdatePassword from '../../common/views/UpdatePassword'
    import UpdateUserInfo from '../../common/views/UpdateUserInfo'
    import {sidebarNavTitle} from '@/platform.config'
    import {getPlatName} from '@/utils/index'
    export default {
        name: "SingleHeader",
        components:{
            SingleNavBar,
            UpdatePassword,
            UpdateUserInfo
        },
        data(){
            return {
                menuLogoUrl: this.$http.adornUrl('/platform/sysConfigs/action/downloadImg/menulo?t=' + new Date().getTime(),false),
                showInfo: false,
                testShow:true,
                updatePassowrdVisible: false,
                updateUserInfoVisible: false,
                updateAvatarVisible: false,
                dropdownLabel: '',
                beforeUnloadTime: 0,
                gapTime: 0,
                notice:{},
                //messageBox 可视
                messageBoxVisible:false,
                activeName:1,
                //定时器容器
                timerDev:null,
            }
        },
        watch: {
            userId(){
                // this.getUnreadInformation();
                // this.messagePush()
            }
        },
        computed: {
            title(){
                let name = getPlatName();
                return name != null ? name : sidebarNavTitle
            },
            //通知显示长度
            noticeCount:{
                get(){
                    return this.notice.count>=10?10:this.notice.count
                }
            },
            //消息计数
            messageCount:{
                get(){
                    return this.notice.count
                }
            },
            sidebarFold: {
                get() {
                    return this.$store.state.common.sidebarFold
                },
                set(val) {
                    this.$store.commit('common/updateSidebarFold', val)
                }
            },
            navbarLayoutType: {
                get() {
                    return this.$store.state.common.navbarLayoutType
                }
            },
            mainTabs: {
                get() {
                    return this.$store.state.common.mainTabs
                },
                set(val) {
                    this.$store.commit('common/updateMainTabs', val)
                }
            },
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
            imgPath: {
                get() {
                    return this.$store.state.common.imgPath
                }
            },
            exitAvatar: {
                get() {
                    return this.$store.state.common.exitAvatar
                }
            },
            userId: {
                get() {
                    return this.$store.state.user.id
                },
                set(val) {
                    this.$store.commit('user/updateId', val)
                }
            },
            readWithoutLogin: {
                get() {
                    return this.$store.state.platform.readWithoutLogin
                },
                set(val) {
                    this.$store.commit('setReadWithoutLogin', val)
                }
            }
        },
        mounted() {
            this.init()
            window.addEventListener('unload', e => this.closeWindow())
            window.addEventListener('beforeunload', e => this.beforeCloseWindow())
            //userId,appId,businessType,token,callback
            //this.messagePush()
        },
        methods: {
            //清空所有消息
            cleanMessage(){
                let _this = this;
                if(!_this.notice.msgs||_this.notice.msgs.length===0)return;
                this.timerDev = setInterval(()=>{
                    if(_this.notice.msgs.length>0){
                        _this.notice.msgs.pop()
                    }else{
                        this.notice.count = 0;
                        this.timerDev = null;
                    }
                },150)
            },

            // 关闭浏览器前操作
            beforeCloseWindow() {
                if (!this.readWithoutLogin) {
                    this.beforeUnloadTime = new Date().getTime()
                }
            },
            // 关闭浏览器
            closeWindow() {
                if (!this.readWithoutLogin) {
                    this.gapTime = new Date().getTime() - this.beforeUnloadTime;
                    // 判断 操作是刷新 还是 关闭浏览器
                    if (this.gapTime < 2) {
                        this.$http({
                            url: this.$http.adornUrl('/logout'),
                            method: 'get',
                            data: this.$http.adornParams()
                        }).then(({data}) => {
                            if (data && data.code === 40000) {
                                // clearLoginInfo()
                                this.$router.push({name: 'login'})
                            }
                        })
                    }
                }
            },
            init() {
                this.dropdownLabel = '中文简体';
                let theme = localStorage.getItem('theme');
                this.themeLabel = theme;
            },
            updateUserInfo() {
                this.updateUserInfoVisible = true;
                this.$nextTick(() => {
                    this.$refs.updateUserInfo.init()
                })
            },
            updatePasswordHandle() {
                this.updatePassowrdVisible = true;
                this.$nextTick(() => {
                    this.$refs.updatePassowrd.init(this.userName, '')
                })
            },
            //选择语言
            switchLanguage(value) {
                if (value === 'zh-CN') {
                    this.$i18n.locale = 'zh-CN'
                    this.dropdownLabel = '中文简体'
                } else if (value === 'en-US') {
                    this.$i18n.locale = 'en-US';
                    this.dropdownLabel = 'English'
                }
                // 在选择了显示的语言后，将配置保存到Cookie中
                this.$cookie.set('DefaultLanguage', value)
            },

            // 退出
            logoutHandle() {
                this.$confirm(`确定进行[退出]操作?`, '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    this.$http({
                        url: this.$http.adornUrl('/logout'),
                        method: 'get',
                        data: this.$http.adornParams()
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            clearLoginInfo()
                            this.$router.push({name: 'login'})
                        }
                    })
                }).catch(() => {
                })
            },
            //日期时间转格式
            dateTimeFormat(str){
                let dateTime = str.split('T');
                let date = dateTime[0];
                let time = dateTime[1].slice(0,dateTime[1].indexOf('.'))
                return date+' '+time

            }
        }
    }
</script>

<style lang="scss" scoped>
    .single-index-sidebar{
        width: 1200px;
        margin: 0 auto;
    .el-menu--horizontal>.el-menu-item:focus, .el-menu--horizontal>.el-menu-item:hover ,.el-menu--horizontal>.el-submenu .el-submenu__title:hover{
        background-color: unset !important;
    }
    .el-menu.el-menu--horizontal{
        border-bottom: unset !important;
    //: unset;
    .el-submenu__title,.el-menu-item{
    >i,>span{
        color: #FFF;
        margin-right: 4px;
    }
    }
    }
    &__logo{
         width: 20%;
     //: inline-block;
         line-height: 60px;
         float: left;
    >img{
        display: inline-block;
        width:20%;
        margin-right:6%;
    }
    >h4{
        font-weight: unset;
        color: #FFF;
        display: inline-block;
        width: 74%;
        line-height: 60px;
        font-size:16px;
    }
    }
    &__nav{
         width: 60%;
         display: inline-block;
     }

    }
</style>
