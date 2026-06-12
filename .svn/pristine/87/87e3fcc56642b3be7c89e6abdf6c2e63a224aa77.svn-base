<template>
    <!--意见评论-->
    <el-card>
        <div class="card-header">
            <i class="fa fa-commenting-o"></i>
            <p>意见评论</p>
        </div>
        <div class="process-shell__comments">
            <transition enter-active-class="animated fadeInUp animate__faster"
                        leave-active-class="animated fadeOutDown animate__faster">
                <div v-if="replyVisual" class="reply-mask" @click.self="closeReplyWin">
                    <el-row class="reply-box">
                        <el-col :span="6" class="reply-box__title">
                            <div class="reply-box__title-item">
                                <span class="reply-box__title-left">回复：</span>
                                <span class="reply-box__title-right">{{reply.replyTarget}}</span>
                            </div>
                            <div class="reply-box__title-item">
                                <span class="reply-box__title-left">内容：</span>
                                <span class="reply-box__title-right" :title="reply.replyCommentText">{{reply.replyCommentText.length>60?reply.replyCommentText.slice(0,60)+'...':reply.replyCommentText}}</span>
                            </div>
                        </el-col>
                        <el-col :span="18" class="text-align-right reply-box__form">
                            <el-input v-model="reply.commentText"
                                      placeholder="请输入内容"
                                      size="small"
                                      type="textarea"
                                      maxlength="150"
                                      resize="none"
                                      show-word-limit
                                      :rows="4"></el-input>
                            <div style="margin-top: 10px">
                                <el-button round size="small" style="width: 100px;" @click="closeReplyWin">取消
                                </el-button>
                                <el-button @click="submitReplyHandle" type="primary" round size="small" style="width: 100px;">确认回复</el-button>
                            </div>
                        </el-col>
                    </el-row>
                </div>
            </transition>
            <!--           -->
            <ul class="infinite-list" v-infinite-scroll="listScrollingLoadHandler" :infinite-scroll-disabled="this.commentListLength>=this.total">
                <template v-for="(items,index) in commentList" >
                    <li v-for="item in items" :key="item.id+index">
                        <span v-if="userId!==item.commentUserId" class="reply-button" @click="replyClickHandler(item)">
                            <i  class="iconfont icon-message" title="回复"></i>
                        </span>
                        <span  v-if="userId===item.commentUserId" class="reply-delete" @click="deleteClickHandler(item)">
                            <i class="iconfont icon-delete" title="删除"></i>
                        </span>

                        <div class="comment-header">
                            <span class="comment-node" v-if="item.node">
                                 {{item.node.name}}
                            </span>
                            <span class="comment-name">
                                <i class="iconfont icon-account-circle"></i>
                                {{item.commentUser}}
                            </span>
                            <span class="comment-dateTime">
                                {{item.commentTime}}
                            </span>
                        </div>
                        <div class="comment-body">
                            <!--引用回复-->
                            <div v-if="item.replyComment" class="quote-reply">
                                <div class="comment-header">
                                    <span class="comment-name">
                                         @ {{item.replyComment.commentUser}}
                                    </span><span class="comment-dateTime">
                                        {{item.replyComment.commentTime}}
                                    </span>
                                </div>
                                <div class="comment-body">
                                    <!--引用回复-->
                                    {{item.replyComment.commentText?item.replyComment.commentText:'无意见'}}
                                </div>
                            </div>
                            {{item.commentText?item.commentText:'无意见'}}
                        </div>
                    </li>
                </template>
                <li class="comment-list-load">{{commentListLength < total?'正在加载中..':'没有更多了'}}</li>
            </ul>
            <!--发布意见-->
            <div class="issue-comment" :class="{'isFocus':commentInputState}">
                <el-input v-model="reply.commentText"
                          placeholder="意见评论"
                          size="small"
                          :type="commentInputState?'textarea':'text'"
                          :rows="commentInputState?4:1"
                          maxlength="150"
                          resize="none"
                          @blur="acccs"
                          @focus="issueCommentInputFocusHandler"
                          show-word-limit></el-input><!--
                @focus="issueCommentInputFocusHandler"
                @blur="issueCommentInputBlurHandler"-->
                <el-button @click="submitReplyHandle" type="primary" round size="small" style="width: 100px;">发表意见评论</el-button>
                <el-button @click="closeReplyWin" size="small" round>取消</el-button>
            </div>
        </div>
    </el-card>
</template>

<script>
    import {
        getCommentListByFormId,
        getCommentListByTaskId,
        submitReply,
        deleteReply
    } from '@/platform/api/bpm'

    export default {
        name: "ProcessShellComments",
        data() {
            return {

                //评论列表
                commentList:[
                   /* [{ "id": "65bd389d680f496d9f6e57e13ef74c8c1", "commentUserId": "8ae19f6869284437b3bb41b5b875e8cc", "commentUser": "左刚", "flowId": "0aeb9345-a3aa-11ea-a0e0-0242ac130002", "commentTime": "2020-06-01T09:52:18.629", "taskId": "0af41eee-a3aa-11ea-a0e0-0242ac130002", "commentText": "", "appId": "dv-testapp-platform", "userType": 0 }
                    ,{ "id": "65bd389d680f496d9f6e57e13ef74c8c2", "commentUserId": "8ae19f6869284437b3bb41b5b875e8cc", "commentUser": "左刚", "flowId": "0aeb9345-a3aa-11ea-a0e0-0242ac130002", "commentTime": "2020-06-01T09:52:18.629", "taskId": "0af41eee-a3aa-11ea-a0e0-0242ac130002", "commentText": "", "appId": "dv-testapp-platform", "userType": 0 }
                    ,{ "id": "65bd389d680f496d9f6e57e13ef74c8c3", "commentUserId": "8ae19f6869284437b3bb41b5b875e8cc", "commentUser": "左刚", "flowId": "0aeb9345-a3aa-11ea-a0e0-0242ac130002", "commentTime": "2020-06-01T09:52:18.629", "taskId": "0af41eee-a3aa-11ea-a0e0-0242ac130002", "commentText": "", "appId": "dv-testapp-platform", "userType": 0 }
                    ,{ "id": "65bd389d680f496d9f6e57e13ef74c8c4", "commentUserId": "8ae19f6869284437b3bb41b5b875e8cc", "commentUser": "左刚", "flowId": "0aeb9345-a3aa-11ea-a0e0-0242ac130002", "commentTime": "2020-06-01T09:52:18.629", "taskId": "0af41eee-a3aa-11ea-a0e0-0242ac130002", "commentText": "", "appId": "dv-testapp-platform", "userType": 0 }
                    ,{ "id": "65bd389d680f496d9f6e57e13ef74c8c5", "commentUserId": "8ae19f6869284437b3bb41b5b875e8cc", "commentUser": "左刚", "flowId": "0aeb9345-a3aa-11ea-a0e0-0242ac130002", "commentTime": "2020-06-01T09:52:18.629", "taskId": "0af41eee-a3aa-11ea-a0e0-0242ac130002", "commentText": "", "appId": "dv-testapp-platform", "userType": 0 }
                    ,{ "id": "65bd389d680f496d9f6e57e13ef74c8c6", "commentUserId": "8ae19f6869284437b3bb41b5b875e8cc", "commentUser": "左刚", "flowId": "0aeb9345-a3aa-11ea-a0e0-0242ac130002", "commentTime": "2020-06-01T09:52:18.629", "taskId": "0af41eee-a3aa-11ea-a0e0-0242ac130002", "commentText": "", "appId": "dv-testapp-platform", "userType": 0 }
                    ,{ "id": "65bd389d680f496d9f6e57e13ef74c8c7", "commentUserId": "8ae19f6869284437b3bb41b5b875e8cc", "commentUser": "左刚", "flowId": "0aeb9345-a3aa-11ea-a0e0-0242ac130002", "commentTime": "2020-06-01T09:52:18.629", "taskId": "0af41eee-a3aa-11ea-a0e0-0242ac130002", "commentText": "", "appId": "dv-testapp-platform", "userType": 0 }
                    ,{ "id": "65bd389d680f496d9f6e57e13ef74c8c8", "commentUserId": "8ae19f6869284437b3bb41b5b875e8cc", "commentUser": "左刚", "flowId": "0aeb9345-a3aa-11ea-a0e0-0242ac130002", "commentTime": "2020-06-01T09:52:18.629", "taskId": "0af41eee-a3aa-11ea-a0e0-0242ac130002", "commentText": "", "appId": "dv-testapp-platform", "userType": 0 }
                    ,{ "id": "65bd389d680f496d9f6e57e13ef74c8c9", "commentUserId": "8ae19f6869284437b3bb41b5b875e8cc", "commentUser": "左刚", "flowId": "0aeb9345-a3aa-11ea-a0e0-0242ac130002", "commentTime": "2020-06-01T09:52:18.629", "taskId": "0af41eee-a3aa-11ea-a0e0-0242ac130002", "commentText": "", "appId": "dv-testapp-platform", "userType": 0 }
                    ,{ "id": "65bd389d680f496d9f6e57e13ef74c8c10", "commentUserId": "8ae19f6869284437b3bb41b5b875e8cc", "commentUser": "左刚", "flowId": "0aeb9345-a3aa-11ea-a0e0-0242ac130002", "commentTime": "2020-06-01T09:52:18.629", "taskId": "0af41eee-a3aa-11ea-a0e0-0242ac130002", "commentText": "", "appId": "dv-testapp-platform", "userType": 0 }]
*/
                ],
                current: 0,
                total:0,
                //可视
                replyVisual: false,
                //回复
                reply: {
                    //目标名称
                    replyTarget: '',
                    //回复评论内容
                    replyCommentText: '',
                    //回复评论ID
                    replyCommentId: '',
                    //流程实例id
                    flowId: '',
                    //评论内容
                    commentText: '',
                },
                //评论列表长度
                commentListLength:0,
                //获取评论列表加载层
                getCommentListLoad:true,
                commentInputState:false,

            }
        },
        inject: [
            'processShell'
        ],
        mounted() {
            this.getCommentList()
        },
        created() {

        },
        computed:{
            userId(){
                return this.$store.state.user.id
            }
        },
        methods: {
            //意见评论发布输入框获得焦点
            issueCommentInputFocusHandler(){
                this.commentInputState=true;
                this.reply =  {
                    //流程实例id
                    flowId: this.processShell.nodeInfo.flow.flowInstanceId,
                    //评论内容
                    commentText: ''
                };
            },
            acccs(){

            },
            //垃圾箱删除按钮点击事件
            deleteClickHandler(data){
                this.$confirm('此操作将永久删除该条信息, 是否继续?', '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    deleteReply([data.id]).then(({data})=>{
                        if(data.code===40000){
                            this.commentListInitLoad()
                            this.$message({
                                message:'已成功删除！',
                                type:'success'
                            });
                        }else{
                            this.$message({
                                message:'删除失败，'+data.msg,
                                type:'error'
                            });
                        }
                    })
                }).catch(() => {

                });

            },
            //列表滚动加载
            listScrollingLoadHandler(){
                //不重新加载的条件
                //1.如果当前评论列表的长度小于total

                if(this.commentListLength<this.total){
                    this.getCommentList();
                }
            },
            //请求意见评论列表
            getCommentList(){
                //如果是创建人模式
                if (this.processShell.isCreatorMode) {
                    getCommentListByFormId({
                        formId: this.processShell.formId,
                        flowCode: this.processShell.flowCode,
                        current: this.current
                    }).then(({data}) => {
                        this.commentListHandler(data)
                    }).catch((error)=>{
                        this.$alert('HTTP请求失败！', "错误提示", {
                            type: 'error',
                        });
                    })

                } else if (this.processShell.isManagementMode) {
                    getCommentListByTaskId({
                        taskId: this.processShell.taskId,
                        current: this.current
                    }).then(({data}) => {
                        this.commentListHandler(data)
                    }).catch((error)=>{
                        this.$alert('HTTP请求失败！', "错误提示", {
                            type: 'error',
                        });
                    })

                }
            },
            closeReplyWin(){
                this.commentInputState=false;
                this.replyVisual=false;
                this.reply={
                    //目标名称
                    replyTarget: '',
                    //回复评论内容
                    replyCommentText: '',
                    //回复评论ID
                    replyCommentId: '',
                    //流程实例id
                    flowId: '',
                    //评论内容
                    commentText: '',
                }

            },
            submitReplyHandle(){
                submitReply(this.reply).then(({data})=>{
                    if(data.code===40000){
                        this.$message({
                            message:'回复成功！',
                            type:'success'
                        });
                        this.closeReplyWin();
                        this.commentListInitLoad()
                    }else{
                        this.$message({
                            message:data.msg,
                            type:'error'
                        });
                        this.closeReplyWin()
                    }
                })
            },

            //回复按钮点击事件
            replyClickHandler(data){
                //目标名称
                this.reply =  {
                    //目标名称
                    replyTarget: data.commentUser,
                    //回复评论内容
                    replyCommentText: data.commentText?data.commentText:"",
                    //回复评论ID
                    replyCommentId:data.id,
                    //流程实例id
                    flowId: data.flowId,
                    //评论内容
                    commentText: ''
                };
                this.replyVisual=true;
            },
            //评论列表处理
            commentListHandler(data){
                if(data.code===40000){
                    this.total=data.page.total;
                    this.commentList.push(data.page.records);
                    this.commentListLength+=data.page.records.length;
                    this.current+=1;

                }else{
                    this.$alert(data.msg, "错误提示", {
                        type: 'error',
                    });
                }
            },
            //初始化
            replyInit() {

            },
            //评论列表初始化加载
            commentListInitLoad(){
                this.replyVisual=false;
                this.commentList=[];
                this.current=1;
                this.total=0;
                this.commentListLength=0;
                this.getCommentList()

            },
            //加载评论列表
            commentsLoad() {

            },

        }
    }
</script>

<style lang="scss">

</style>
