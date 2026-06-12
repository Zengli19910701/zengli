<template>
    <div style="padding: 20px">
        <el-row :gutter="20">
            <el-col :span="6">
                <div class="pf-home-card-panel home-num-panel panel-1" @click="goToList(1)">
                    <div class="left">
                        <i class="fa fa-pencil"></i>
                    </div>
                    <div class="right">
                        <h2>待 办 工 作</h2>
                        <h1>{{jobSummaryTotal}}</h1>
                    </div>
                </div>
            </el-col>
            <el-col :span="6">
                <div class="pf-home-card-panel home-num-panel panel-2" @click="goToList(2)">
                    <div class="left">
                        <i class="fa fa-check-circle-o"></i>
                    </div>
                    <div class="right">
                        <h2>完 成 工 作</h2>
                        <h1>{{jobDoneTotal}}</h1>
                    </div>
                </div>
            </el-col>
            <el-col :span="6">
                <div class="pf-home-card-panel home-num-panel panel-3" @click="goToList(3)">
                    <div class="left">
                        <i class="fa fa-file-text"></i>
                    </div>
                    <div class="right">
                        <h2>已 委 托 工 作</h2>
                        <h1>{{jobDelegateTotal}}</h1>
                    </div>
                </div>
            </el-col>
            <el-col :span="6">
                <div class="pf-home-card-panel home-num-panel panel-4" @click="goToList(4)">
                    <div class="left">
                        <i class="fa fa-heart-o"></i>
                    </div>
                    <div class="right">
                        <h2>关 注 工 作</h2>
                        <h1>{{jobFocusedTotal}}</h1>
                    </div>
                </div>
            </el-col>
            <el-col :span="12" style="margin-top: 20px">
                <div class="pf-home-card-panel">
                    <div class="pf-home-card-panel__header">
                        <el-row>
                            <el-col :span="18" class="title">
                                <i class="fa fa-pencil title-icon"></i>待办工作
                            </el-col>
                            <el-col :span="6" class="option">
                            <span class="fa fa-ellipsis-h option-item"
                                  @click="goToList(1)"
                                  title="更多"></span>
                            </el-col>
                        </el-row>
                    </div>
                    <div class="pf-home-card-panel__body" style="min-height: 260px">
                        <el-table
                                ref="multipleTable1"
                                slot="body"
                                :data="jobSummaryList"
                                :cell-style="{cursor:'pointer'}"
                                row-key="id"
                                size="medium"
                                :default-expand-all="true"
                                @row-click="rowDoubleClickHandler"
                                @row-dblclick="rowDoubleClickHandler">
                            <el-table-column
                                    label="工作1摘要/文号"
                                    header-align="left"
                                    align="left"
                                    show-overflow-tooltip>
                                <template slot-scope="scope">
                                    {{ scope.row.workNo }}
                                </template>
                            </el-table-column>
                            <el-table-column
                                    prop="nodeName"
                                    label="步骤名称"
                                    show-overflow-tooltip>
                            </el-table-column>
                            <el-table-column
                                    label="收到工作时间"
                                    min-width="100">
                                <template slot-scope="scope">
                                    <i class="el-icon-time"></i>
                                    <span style="margin-left: 10px">{{ scope.row.taskStartTime }}</span>
                                </template>
                            </el-table-column>
                        </el-table>
                    </div>
                </div>
            </el-col>
            <el-col :span="12" style="margin-top: 20px">
                <div class="pf-home-card-panel">
                    <div class="pf-home-card-panel__header">
                        <el-row>
                            <el-col :span="18" class="title">
                                <i class="fa fa-check-circle-o title-icon"></i>最近办结
                            </el-col>
                            <el-col :span="6" class="option">
                            <span class="fa fa-ellipsis-h option-item"
                                  @click="goToList(2)"
                                  title="更多"></span>
                            </el-col>
                        </el-row>
                    </div>
                    <div class="pf-home-card-panel__body" style="min-height: 260px">
                        <el-table
                                ref="multipleTable2"
                                slot="body"
                                :data="jobDoneList"
                                size="medium"
                                row-key="id"
                                :default-expand-all="true"
                                :cell-style="{cursor:'pointer'}"
                                @row-click="rowDoubleClickHandler"
                                @row-dblclick="rowDoubleClickHandler">
                            <el-table-column
                                    header-align="left"
                                    align="left"
                                    label="工作摘要/文号"

                                    show-overflow-tooltip>
                                <template slot-scope="scope">
                                    {{ scope.row.workNo }}
                                </template>
                            </el-table-column>
                            <el-table-column
                                    prop="nodeName"
                                    label="步骤名称"
                                    show-overflow-tooltip>
                            </el-table-column>
                            <el-table-column min-width="100"
                                             label="办结时间">
                                <template slot-scope="scope">
                                    <i class="el-icon-time"></i>
                                    <span style="margin-left: 10px">{{ scope.row.flowEndTime }}</span>
                                </template>
                            </el-table-column>
                        </el-table>
                    </div>
                </div>
            </el-col>
            <el-col :span="12" style="margin-top: 20px">
                <div class="pf-home-card-panel">
                    <div class="pf-home-card-panel__header">
                        <el-row>
                            <el-col :span="18" class="title">
                                <i class="fa fa-file-text title-icon"></i>已委托工作
                            </el-col>
                            <el-col :span="6" class="option">
                            <span class="fa fa-ellipsis-h option-item"
                                  @click="goToList(3)"
                                  title="更多"></span>
                            </el-col>
                        </el-row>
                    </div>
                    <div class="pf-home-card-panel__body" style="min-height: 260px">
                        <el-table
                                ref="multipleTable3"
                                slot="body"
                                size="medium"
                                :cell-style="{cursor:'pointer'}"
                                :data="jobDelegateList"
                                @row-click="rowDoubleClickHandler"
                                @row-dblclick="rowDoubleClickHandler"
                                row-key="id"
                                :default-expand-all="true">
                            <el-table-column
                                    header-align="left"
                                    align="left"
                                    label="工作摘要/文号"
                                    show-overflow-tooltip
                                    prop="workNo">
                            </el-table-column>
                            <el-table-column
                                    prop="nodeName"
                                    label="您已委托的工作">
                            </el-table-column>
                            <el-table-column
                                    prop="delegate"
                                    label="被委托人">
                            </el-table-column>
                        </el-table>
                    </div>
                </div>
            </el-col>
            <el-col :span="12" style="margin-top: 20px">
                <div class="pf-home-card-panel">
                    <div class="pf-home-card-panel__header">
                        <el-row>
                            <el-col :span="18" class="title">
                                <i class="fa fa-heart-o title-icon"></i>关注工作
                            </el-col>
                            <el-col :span="6" class="option">
                                <span class="fa fa-ellipsis-h option-item"
                                      @click="goToList(4)"
                                      title="更多"></span>
                            </el-col>
                        </el-row>
                    </div>
                    <div class="pf-home-card-panel__body" style="min-height: 260px">
                        <el-table
                                ref="multipleTable4"
                                slot="body"
                                size="medium"
                                :cell-style="{cursor:'pointer'}"
                                :data="jobFocusedList"
                                @row-click="rowDoubleClickHandler"
                                @row-dblclick="rowDoubleClickHandler"
                                row-key="id"
                                :default-expand-all="true">
                            <el-table-column
                                    header-align="left"
                                    align="left"
                                    label="工作摘要/文号"
                                    show-overflow-tooltip
                                    prop="workNo">
                            </el-table-column>
                            <el-table-column
                                    label="流程状态">
                                <template slot-scope="scope">
                                    <el-tag v-if="scope.row.state === 'end'" size="mini" type="success">已结束</el-tag>
                                    <el-tag v-if="scope.row.state === 'normal'" size="mini"  type="primary">未结束</el-tag>
                                </template>
                            </el-table-column>
                            <el-table-column
                                    prop="currentActName"
                                    label="当前步骤">
                            </el-table-column>
                        </el-table>
                    </div>
                </div>
            </el-col>
            <!--        <el-col :span="12" style="margin-top: 20px">
                        <div class="pf-home-card-panel">
                            <div class="pf-home-card-panel__header">
                                <el-row>
                                    <el-col :span="18" class="title">
                                        <i class="fa fa-rocket title-icon"></i>快速入口 / 便捷导航
                                    </el-col>
                                </el-row>
                            </div>
                            <el-card class="pf-home-card-panel__body quick-start">
                                <el-row :gutter="10">
                                    <el-col v-for="item in menuList" :span="24"  class="quick-start-item">
                                        <div class="sub-menu-box">
                                            <div v-if="item.type===0" class="sub-menu-box__header"><i :class="item.icon"></i>{{item.name}}</div>
                                            <div v-if="item.type===1"><i :class="item.icon"></i>{{item.name}}</div>
                                            &lt;!&ndash;<el-row :gutter="10" class="sub-menu">
                                                <template v-for="childItem in item.children">
                                                    <el-button v-if="childItem.type===0"
                                                               plain
                                                               size="small"
                                                               @click="jump(childItem.url)">
                                                       <span class="center" :title="childItem.name">
                                                        <i :class="childItem.icon"></i>
                                                        {{childItem.name}}
                                                    </span>
                                                    </el-button>
                                                    <el-button v-else
                                                               v-for="subItem in childItem.children"
                                                               @click="jump(subItem.url)"
                                                               size="small"
                                                               plain>
                                                    <span class="center" :title="childItem.name">
                                                        <i :class="subItem.icon"></i>
                                                        {{childItem.name+'__'+subItem.name}}
                                                    </span>
                                                    </el-button>
                                                </template>
                                            </el-row>&ndash;&gt;
                                        </div>
                                    </el-col>

                                </el-row>
                            </el-card>
                        </div>
                    </el-col>-->
        </el-row>
    </div>
</template>

<script>
    import eventBus from "@/utils/eventBus";
    export default {
        name: "Home",
        data(){
            return {
                //待完成工作列表
                jobSummaryList:[],
                //待完成工作总计
                jobSummaryTotal:0,
                //已完成工作列表
                jobDoneList:[],
                //已完成工作总计
                jobDoneTotal:0,
                //已委托工作列表
                jobDelegateList:[],
                //已委托工作总计
                jobDelegateTotal:0,
                //已委托工作列表
                jobFocusedList:[],
                //已委托工作总计
                jobFocusedTotal:0,
                pageSize:6,
                current:1,
                //菜单列表
                menuList:[],

            }
        },
        mounted() {

        },
        created() {
            //获取菜单信息
            //this.menuList = JSON.parse(sessionStorage.getItem('menuList'));
            this.getJobSummaryList();
            this.getJobDoneList();
            this.getJobDelegateList();
            this.getFocusedList();
            //注册事件监听
            eventBus.$on("AceHandOver",this.getSomeList);
            eventBus.$on("AceDrawBack",this.getSomeList);
            eventBus.$on("AceReject",this.getSomeList);
            eventBus.$on("AceEntrust",this.getSomeList);
            eventBus.$on("AceCompleted",this.getSomeList)
        },
        methods:{
            goToList(scope){
                this.$router.push({name:'MyJob',query:{type:scope}})
            },
            getSomeList(){
                this.getJobSummaryList();
                this.getJobDoneList();
                this.getJobDelegateList();
                this.getFocusedList();
            },
            getFocusedList() {
                this.$http({
                    url: this.$http.adornWorkFlowUrl('bpm/listFocusedWorks'),
                    method: 'get',
                    params: this.$http.adornParams({
                        'current':this.current,
                        'size': this.pageSize,
                        'flowCode': 'ALL',
                        'flowType': 'parentNode',
                        'isRead': 'no'
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.list != null && data.list != undefined && data.list.length > 0) {
                            this.jobFocusedList = data.list
                            this.jobFocusedTotal = data.total
                        } else {
                            this.jobFocusedList = []
                            this.jobFocusedTotal = 0
                        }
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                    this.dataListLoading = false
                })
            },
            //请求待办工作列表
            getJobSummaryList() {
                this.jobSummaryList = []
                this.$http({
                    url: this.$http.adornWorkFlowUrl('bpm/listTaskMineByParams'),
                    method: 'get',
                    params: this.$http.adornParams({
                        'current':this.current,
                        'size': this.pageSize,
                        'completed': 0
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.tasks&&data.tasks.length > 0) {
                            this.jobSummaryList = data.tasks;
                            this.jobSummaryTotal = data.total;
                        } else {
                            this.jobSummaryList = []
                            this.jobSummaryTotal = 0
                        }
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                })
            },
            //请求已完成工作列表
            getJobDoneList() {
                this.jobDoneList = [];
                this.$http({
                    url: this.$http.adornWorkFlowUrl('bpm/listTaskMineByParams'),
                    method: 'get',
                    params: this.$http.adornParams({
                        'current':this.current,
                        'size': this.pageSize,
                        'completed': 1
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.tasks&&data.tasks.length > 0) {
                            this.jobDoneList = data.tasks;
                            this.jobDoneTotal = data.total;
                        } else {
                            this.jobDoneList = []
                        }
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                })
            },
            //请求已委托任务列表
            getJobDelegateList() {
                this.$http({
                    url: this.$http.adornWorkFlowUrl('bpm/listTaskDelegate'),
                    method: 'get',
                    params: this.$http.adornParams({
                        'current': 1,
                        'size': 6,
                        'flowCode': 'ALL'
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.tasks&&data.tasks.length > 0) {
                            this.jobDelegateList = data.tasks;
                            this.jobDelegateTotal = data.total;
                        } else {
                            this.jobDelegateList = []
                        }
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                })
            },
            // 得到委托办理人信息
            getSelectUserForAll2(data) {
                this.agentUser.id = data[0].id;
                this.agentUser.name = data[0].name
            },
            // 委托办理
            trustProcessHandler(id) {
                this.$nextTick(() => {
                    this.$refs.selectUserForAll2.init()
                });
            },
            // 多选
            selection1ChangeHandle(val) {
                this.selection1 = val
            },
            // 当表格某一行被双击时触发
            rowDoubleClickHandler(row, column, event) {
                this.$http({
                    url: this.$http.adornWorkFlowUrl("bpm/updateFocusWorkReadTime"),
                    method: "get",
                    params: this.$http.adornParams({
                        'taskId': row.id
                    })
                });
                this.$router.openTaskWindow({taskId:row.id})
                //路由中添加临时路径 并且打卡
                /*this.$router.createDynamicRoute({
                    //路由名称
                    name: row.flowInstanceId,
                    //路由地址
                    path: row.flowInstanceId,
                    //引用组件地址
                    url: 'platform/common/components/ProcessShell.vue',
                    //标签页 title
                    title:row.workNo,
                },{taskId:row.id})*/
            },

        }
    }
</script>

<style lang="scss" scoped>
    @import "@/platform/assets/scss/mixi.scss";
    .pf-home-card-panel{
        min-height: 20px;
        font-size: 12px;
        position: relative;
        overflow: hidden;
        color: #666;
        background: #fff;
        -webkit-box-shadow: 4px 4px 40px rgba(0,0,0,.05);
        box-shadow: 4px 4px 40px rgba(0,0,0,.05);
        border-color: rgba(0,0,0,.05);
    }

    .home-num-panel{
        cursor: pointer;
        height: 120px;
        padding: 0 30px;
        display: flex;
        align-items: center;
        .left{
            display: flex;
            flex-grow:2;
            font-size:48px;
            align-items: center;
            i.fa{
                line-height: 80px;
                text-align: center;
                display: inline-block;
                width:80px;
                height: 80px;
                transition: all 0.38s ease-out 0s;
                border-radius: 6px;
            }
        }
        .right{
            flex-grow:3;
            h2{
                line-height: 30px;
                color: rgba(0, 0, 0, 0.45);
                font-size: 16px;
                margin-bottom: 12px;
                text-align: right;
            }
            h1{
                line-height: 30px;
                font-size:24px;
                text-align: right;
            }
        }

    }
    .panel-4{
        .fa{
            color: rgb(64, 201, 198);
            background-color:rgb(255, 255, 255);
        }

    }
    .panel-3{
        .fa{
            color: rgb(54, 163, 247);
            background-color:rgb(255, 255, 255);
        }

    }
    .panel-2{
        .fa{
            color: rgb(244, 81, 108);
            background-color:rgb(255, 255, 255);
        }

    }
    .panel-1{
        .fa{
            color: rgb(52, 191, 163);
            background-color:rgb(255, 255, 255);
        }

    }
    .home-num-panel.panel-4:hover{
        .fa{
            color:rgb(255, 255, 255);
            background-color:rgb(64, 201, 198);
        }

    }
    .home-num-panel.panel-3:hover{
        .fa{
            color:rgb(255, 255, 255);
            background-color:rgb(54, 163, 247);
        }
    }
    .home-num-panel.panel-2:hover{
        .fa{
            color:rgb(255, 255, 255);
            background-color:rgb(244, 81, 108);
        }
    }
    .home-num-panel.panel-1:hover{
        .fa{
            color:rgb(255, 255, 255);
            background-color:rgb(52, 191, 163);
        }
    }
    .custom-dark{
        .pf-home-card-panel{
            background-color: mix(#000,$dark--bg--color,20%);
            border-color: rgba(0,0,0,.05);
        }
        .home-num-panel{
            .right{
                h2{
                    color: rgba(255, 255, 255, 0.6);
                }
                h1{
                    color:#FFF;
                }
            }
        }

    }
</style>
<style lang="scss">
    @import "@/platform/assets/scss/mixi.scss";
    .pf-home-card-panel__header{
        display: block;
        line-height: 22px;
        border-bottom: 1px solid #e6ebf5;
        .title{
            padding: 10px 20px;
            font-size:15px;
            .title-icon{
                margin-right: 10px;
                font-size:15px;
                color: rgba($light--color--primary,0.8);
            }
        }
        .option{
            text-align: right;
            padding: 10px 20px;
            font-size:14px;
            position: relative;
            .option-item{
                padding: 0 18px;
                position: absolute;
                display: inline-block;height: 42px;
                line-height: 42px;
                right:0;
                top:0;
                border-left:1px solid #e6ebf5;
                cursor: pointer;
                font-size:14px
            }
            .option-item:hover{
                background-color: rgba($light--color--primary,0.6);
                color: #FFF;
            }
        }
    }
    .pf-home-card-panel__body{
        display: block;
        .el-table td.is-left  .cell,.el-table th.is-left  .cell{
            padding-left: 20px !important;
        }

    }


    .custom-dark{
        .pf-home-card-panel__header{
            border-bottom: 1px solid rgba(0,0,0,.4);
            .title{
                color: #FFF;
                .title-icon{
                    color: $dark--color--primary;
                }
            }
            .option{
                .option-item{
                    border-left:1px solid rgba(0,0,0,.4);
                }
                .option-item:hover{
                    background-color: rgba($light--color--primary,0.6);
                    color: #FFF;
                }
            }
        }
    }
</style>
