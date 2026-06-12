<template>
    <el-menu-item index="message" class="site-navbar__avatar message-btn" @click="messageHandle">
        <template slot="title">
            <el-tooltip class="item" effect="dark" content="消息" placement="bottom">
                <el-badge :value="totalPage" :hidden="totalPage<=0" class="item">
                    <i class="aceicon aceicon-message"></i>
                </el-badge>
            </el-tooltip>
        </template>
        <message-drawer ref="messageDrawer" :importData="dataList" @messageAllRead="messageAllRead"
                        @msgClick="msgClick"></message-drawer>
    </el-menu-item>
</template>
<script>
    import messageDrawer from "./components/MessageDrawer";
    import eventBus from "@/utils/eventBus.js"
    import {getAppName} from "../../platform/utils";

    export default {
        name: "message",
        data() {
            return {
                //定时器容器
                timerDev: null,
                unReadNum: 0,
                dataList: [],
                totalPage: 0,
                socket: null,
                userInfo: '',
                // userId: '',
                appId: '',
            }
        },
        components: {
            messageDrawer
        },
        watch: {
            userId() {
                this.getUnreadInformation();
            }
        },
        computed: {
            //允许自动弹出
            allowAutoEject: {
                get() {
                    return this.$store.state.common.allowMsgAutoEject
                },
                set(val) {
                    this.$store.commit("common/updateAllowMsgAutoEject", val)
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
        created() {
            this.appId = getAppName();
            // this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'))
            // this.userId = this.userInfo.user.id
            // this.getUnreadInformation();
            eventBus.$on("aceNotifyEvent", this.messageRecvHandle)
        },
        methods: {
            messageHandle() {
                this.$refs.messageDrawer.visible = true
            },
            messageRecvHandle(data) {
              console.log("===>",data)
                this.totalPage = this.totalPage + 1
                this.dataList.unshift({
                    title: data.title,
                    content: data.content,
                    url: data.url,
                    createTime: data.datetime
                });
                if (this.allowAutoEject) {
                    this.$refs.messageDrawer.visible = true
                }

            },
            messageAllRead() {
                this.dataList = []
                this.totalPage = 0
                this.$refs.messageDrawer.visible = false
            },
            msgClick(data) {
                this.$http({
                    url: this.$http.adornMessagerUrl(`/orgauth/orgauth/sysMsgs/action/update/msgRead`),
                    method: 'post',
                    params: this.$http.adornParams({
                        msgId: data.id,
                        userId: this.userId
                    })
                }).then((result) => {
                    if (result.status === 200) {
                        this.dataList.splice(data.index, 1)
                        this.totalPage = this.totalPage - 1
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error('更新失败！')
                    }
                })
            },
            //首次登录获取未读信息
            getUnreadInformation() {
                this.$http({
                    url: this.$http.adornMessagerUrl(`/orgauth/orgauth/sysMsgs/query/noReadMsg/${this.userId}/${this.appId}`, false),
                    method: 'get',
                }).then((result) => {
                    console.log(result)
                    if (result.status === 200) {
                        if (result.data != '' && result.data.length > 0) {
                            this.dataList = result.data;
                            this.totalPage = result.data.length;
                            if (this.totalPage > 0) {
                                if (this.allowAutoEject) {
                                    this.$refs.messageDrawer.visible = true
                                }
                            }
                        } else {
                            this.dataList = [];
                            this.totalPage = 0;
                        }

                    } else {
                        this.dataList = []
                        this.totalPage = 0
                    }

                })

            },
        }
    }
</script>

<style scoped>

</style>
