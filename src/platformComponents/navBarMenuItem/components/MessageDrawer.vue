<template>
    <!--弹窗-->
    <el-drawer title="消息通知"
               :visible.sync="visible"
               custom-class="navbar-message-drawer"
               :append-to-body="true"
               direction="rtl">
            <div class="navbar-message-drawer__action-bar">
                <el-col :span="16" class="navbar-message-drawer__action-bar-item">
                    <el-button type="primary" plain icon="fa fa-envelope-open" size="mini" @click="removeAllUnRead"> 全部已读</el-button>
                    <el-button type="primary" plain icon="fa fa-bars" size="mini" @click="getReadMessage"> 所有消息</el-button></el-col>
                <el-col :span="8" class="navbar-message-drawer__action-bar-item text-align-right">
                    <el-switch v-model="allowAutoEject"
                               @change="allowAutoEjectChangeHandler"
                               active-color="#13ce66">
                    </el-switch>
                    <span class="navbar-message-drawer__label">自动弹出</span>
                </el-col>
            </div>
            <div class="navbar-message-drawer__list-box">
                <ul>
                    <li v-for="(item,index) in importData" :key="'messageItem'+index" @click="msgClickHandler(item,index)">
                        <i class="el-icon-arrow-right"></i>
                        <h3>
                            <span v-if="item.title" class="navbar-message-drawer__list-box-title">{{item.title}}</span>
                            <span class="navbar-message-drawer__list-box-datetime">{{item.datetime}}</span>
                        </h3>
                        <p>{{item.content}}</p>
                    </li>
                </ul>
            </div>
    </el-drawer>
</template>

<script>
    import {getAppName} from "../../../platform/utils";
    export default {
        name: "messageDrawer",
        props: {
            importData: {
                type: Array,
                default: () => {
                    return []
                },
            },
        },
        data() {
            return {
                visible: false,
                messageList:[
                    {
                        title:'标题1',
                        content:"您收到一条信息的消息，请注意查收，测试文本长度测试文本长度测试文本长度测试文本长度测试文本长度测试文本长度。",
                        datetime:"2020-04-28 09:26",
                        url:"vue,processTaskPageFromMsm?taskId=3800d7e7-9103-11ea-afd1-0242ac130002",
                        id:"1"
                    },{
                        title:'标题2',
                        content:"您收到一条信息的消息，请注意查收",
                        datetime:"2020-04-28 09:26",
                        url:"vue,processTaskPageFromMsm?formId=00887372-31b1-4144-9212-29cc285e4bf4&flowCode=borrowBookApplication",
                        id:"2"
                    },{
                        title:'标题3标题长度测试【表情】',
                        content:"您收到一条信息的消息，请注意查收",
                        datetime:"2020-04-28 09:26",
                        url:"vue,processTaskPageFromMsm?formId=00887372-31b1-4144-9212-29cc285e4bf4&flowCode=borrowBookApplication",
                        id:"3"
                    },{
                        title:'标题4',
                        content:"您收到一条信息的消息，请注意查收",
                        datetime:"2020-04-28 09:26",
                        url:"vue,processTaskPageFromMsm?formId=00887372-31b1-4144-9212-29cc285e4bf4&flowCode=borrowBookApplication",
                        id:"4"
                    },{
                        title:'标题4Code',
                        content:"您收到一条信息的消息，请注意查收",
                        datetime:"2020-04-28 09:26",
                        url:"code,openTaskWindow({formId:'00887372-31b1-4144-9212-29cc285e4bf4',flowCode:'borrowBookApplication',params:{a:1,b:2},query:{a:1,b:1}})",
                        id:"4"
                    },

                    // {
                    //     title:'',
                    //     content:"测试无标题情况下的样式",
                    //     datetime:"2020-04-28 09:26",
                    //     url:"/processMsg"
                    // },{
                    //     title:'标题4',
                    //     content:"您收到一条信息的消息，请注意查收",
                    //     datetime:"2020-04-28 09:26",
                    //     url:"/processMsg"
                    // },{
                    //     title:'标题5',
                    //     content:"您收到一条信息的消息，请注意查收",
                    //     datetime:"2020-04-28 09:26",
                    //     url:"/processMsg"
                    // },{
                    //     title:'标题6',
                    //     content:"您收到一条信息的消息，请注意查收",
                    //     datetime:"2020-04-28 09:26",
                    //     url:"/processMsg"
                    // },{
                    //     title:'标题7',
                    //     content:"您收到一条信息的消息，请注意查收",
                    //     datetime:"2020-04-28 09:26",
                    //     url:"/processMsg"
                    // },{
                    //     title:'标题8',
                    //     content:"您收到一条信息的消息，请注意查收",
                    //     datetime:"2020-04-28 09:26",
                    //     url:"/processMsg"
                    // },{
                    //     title:'标题9',
                    //     content:"您收到一条信息的消息，请注意查收",
                    //     datetime:"2020-04-28 09:26",
                    //     url:"/processMsg"
                    // },{
                    //     title:'标题10',
                    //     content:"您收到一条信息的消息，请注意查收",
                    //     datetime:"2020-04-28 09:26",
                    //     url:"/processMsg"
                    // },{
                    //     title:'标题11',
                    //     content:"您收到一条信息的消息，请注意查收",
                    //     datetime:"2020-04-28 09:26",
                    //     url:"/processMsg"
                    // },{
                    //     title:'标题12',
                    //     content:"您收到一条信息的消息，请注意查收",
                    //     datetime:"2020-04-28 09:26",
                    //     url:"/processMsg"
                    // }
                    // ,{
                    //     title:'标题13',
                    //     content:"您收到一条信息的消息，请注意查收",
                    //     datetime:"2020-04-28 09:26",
                    //     url:"/processMsg"
                    // }
                    // ,{
                    //     title:'标题14',
                    //     content:"您收到一条信息的消息，请注意查收",
                    //     datetime:"2020-04-28 09:26",
                    //     url:"/processMsg"
                    // }
                    // ,{
                    //     title:'标题15',
                    //     content:"您收到一条信息的消息，请注意查收",
                    //     datetime:"2020-04-28 09:26",
                    //     url:"/processMsg"
                    // }
                    // ,{
                    //     title:'标题16',
                    //     content:"您收到一条信息的消息，请注意查收",
                    //     datetime:"2020-04-28 09:26",
                    //     url:"/processMsg"
                    // }
                    // ,{
                    //     title:'标题17',
                    //     content:"您收到一条信息的消息，请注意查收",
                    //     datetime:"2020-04-28 09:26",
                    //     url:"/processMsg"
                    // }
                    // ,{
                    //     title:'标题18',
                    //     content:"您收到一条信息的消息，请注意查收",
                    //     datetime:"2020-04-28 09:26",
                    //     url:"/processMsg"
                    // }
                    // ,{
                    //     title:'标题19',
                    //     content:"您收到一条信息的消息，请注意查收",
                    //     datetime:"2020-04-28 09:26",
                    //     url:"/processMsg"
                    // }
                    // ,{
                    //     title:'标题20',
                    //     content:"您收到一条信息的消息，请注意查收",
                    //     datetime:"2020-04-28 09:26",
                    //     url:"/processMsg"
                    // }
                   /* {
                        title:'标题1',
                        content:"您收到一条信息的消息，请注意查收，测试文本长度测试文本长度测试文本长度测试文本长度测试文本长度测试文本长度。",
                        datetime:"2020-04-28 09:26",
                        url:"vue,processTaskPageFromMsm?taskId=3689e7ba-8939-11ea-90ca-0242ac130002"
                    },{
                        title:'标题2',
                        content:"您收到一条信息的消息，请注意查收",
                        datetime:"2020-04-28 09:26",
                        url:"vue,processTaskPageFromMsm?formId=5df443df-7545-4957-8efa-7f93533ac5e0&flowCode=borrowBookApplication"
                    },*/

                ],
                appId:''
            }
        },
        components:{

        },
        watch:{
        },
        created() {
            this.appId =getAppName();
            let allowAutoEject = JSON.parse(localStorage.getItem("allowAutoEject"));
            if(typeof allowAutoEject == 'boolean'){
                this.allowAutoEject = allowAutoEject;
            }else{
                this.allowAutoEject = true;
            }
        },
        computed:{
            //允许自动弹出
            allowAutoEject:{
                get(){
                    return this.$store.state.common.allowMsgAutoEject
                },
                set(val){
                    this.$store.commit("common/updateAllowMsgAutoEject",val)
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
        },
        methods: {
            //此处执行通过URL转跳
            msgClickHandler(msg,index){
                //带有url的消息
                if(msg.url){
                    let type = msg.url.split(",")[0];
                    let url = msg.url.substring(type.length+1,msg.url.length+1);
                    if(type==="vue"){
                        this.openUrlFromVue(url)
                    }else if(type==='code'){
                        this.openUrlFromCode(url)
                    }
                }
                this.$emit("msgClick",{id:msg.id,index:index});
            },
            //code类型地址跳转
            openUrlFromCode(code){
                code = 'this.$router.'+code;
                eval(code);
                this.visible = false;
            },
            //vue类型地址转跳
            openUrlFromVue(url){
                this.$router.push({path:"/"+url});
                this.visible = false;
            },
            allowAutoEjectChangeHandler(val){
                localStorage.setItem("allowAutoEject", this.allowAutoEject);
            },
            getReadMessage() {
                this.visible = false;
                this.$router.push({path: '/ReadMessage'})
            },
            removeAllUnRead() {
                if(this.importData.length===0){
                    this.$emit('messageAllRead');
                    return;
                }
                this.$http({
                    url: this.$http.adornMessagerUrl(`/orgauth/orgauth/sysMsgs/action/update/allMsgRead`),
                    method: 'post',
                    params: this.$http.adornParams({
                        appId: this.appId,
                        userId: this.userId
                    })
                }).then((result) => {
                    if (result.status === 200) {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message({
                            message: '全部已读！',
                            type: 'success',
                            duration: 1500
                        });
                        this.$emit('messageAllRead');
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error('操作失败！')
                    }
                })
            },
        }
    }
</script>
<style lang="scss">

    @import "../../../platform/assets/scss/mixi";

    .custom-dark{
        .navbar-message-drawer {
            .el-drawer__header {
                span{
                    color: $dark-drawer-header-color !important;
                    /*font-weight: 700;*/
                }
            }
        }
    }
    .navbar-message-drawer{
        .el-drawer__header{
            margin-bottom:24px !important;
            font-size: 16px;
        }
        .el-drawer__body{
            overflow: hidden;
        }
        &__action-bar{
            height: 32px;
            padding:0 16px;
            margin-bottom: 16px;
            &-item{
                line-height: 32px;
            }
        }
        &__list-box{
            height: calc(100% - 49px);
            overflow-y: auto;
            padding: 0 16px;
            >ul{
                >li:hover{
                    background-color:$light--content-color;
                }
                >li{
                    cursor: pointer;
                    padding: 8px 32px 8px 8px;
                    margin-bottom: 8px;
                    min-height: 10px;
                    border-radius: 4px;
                    position: relative;
                    .el-icon-arrow-right{
                        display: inline-block;
                        height: 14px;
                        top:50%;
                        margin-top: -7px;
                        line-height: 14px;
                        position: absolute;
                        color: $light--color--text-4;
                        right:8px;
                    }
                    >h3{
                        color: $light--color--text-2;
                        line-height: 21px;
                        font-size: 14px;
                        font-weight: normal;
                        .navbar-message-drawer__list-box-title{
                            margin-right: 8px;
                        }
                        .navbar-message-drawer__list-box-datetime{
                            color: $light--color--text-4;
                            font-size:12px;
                            line-height: 21px;
                            display: inline-block;
                            font-weight: normal;
                        }
                    }
                    >p{
                        color: $light--color--text-3;
                        font-size: 12px;
                    }
                }
            }

        }
        width: 400px!important;
        &__label{
            margin-left: 8px;
            font-size: 12px;
            color: $light--color--text-4;
        }
    }
</style>
<style lang="scss" scoped>
    ::v-deep :focus{outline:0;}
</style>
