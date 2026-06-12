<template>
    <el-dialog :visible.sync="visible"
               title="查看预设流程"
               width="60%"
               :close-on-click-modal="false"
               custom-class="process-shell-step-selecter"
               append-to-body>
        <div class="process-flow-chart"
             style="height: 640px"
             v-loading="loading">
            <div class="process-flow-chart-main">
                <!-- <div class="chart-box"
                             :id="chartId"></div> -->
                <div class="steps-box">
                    <ul class="custom-steps"
                        v-if="activities.length>0">
                        <li class="step"
                            v-for="(item,index) in activities"
                            :key="'presetStep'+index">
                            <div class="border"
                                 v-if="index !== activities.length-1"></div>
                            <div class="header">
                                <span class="icon aceicon"
                                      v-if="index !== activities.length-1"
                                      :class="{'aceicon-apartment':true}"></span>
                                <span class="icon aceicon end"
                                      title="结束节点"
                                      v-else
                                      :class="{'aceicon-check':true}"></span>
                                <p class="text">{{item.nodeName}}</p>
                            </div>
                            <div class="body"
                                 v-if="index !== activities.length-1">
                                <el-card shadow="never">
                                    <el-tag v-for="user in item.nodeUsers">{{user.realName}}</el-tag>
<!--                                    <el-tag v-for="sss in 60">姓名{{sss}}</el-tag>-->
                                </el-card>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </el-dialog>
</template>


<script>
    //数组去重
    import {uniq} from "lodash"
    import {getUUID} from "@/platform/utils"

    import {
        getListWfiNodesByFlowId
    } from "@/platform/api/bpm"

    export default {
        name: "PresetInfo",
        components: {},
        data() {
            return {
                activities: [
                    // {
                    //   nodeId: "",
                    //   flowInLinkId: "",
                    //   presetUsers: [],
                    //   state: 0,
                    //   operation:{
                    //       //主办人  否
                    //     isSelectHost: false,
                    //     //协办人  否
                    //     isSelectCo: false,
                    //     //单选经办人 单选
                    //     isSelectHandleSingle: false,
                    //     //多选经办人
                    //     isSelectHandle: false,
                    //     promptInfo: ''
                    //   }
                    // }
                ],
                loading: false
                , visible: false
            }
        },
        props: {},
        watch: {},
        inject: [
            'processShell'
        ],
        mounted() {


        },
        created() {
        },
        computed: {

            flowId() {
                return this.processShell.flowId
            },
            nodeInfo() {
                return this.processShell.nodeInfo
            },
            flowCode() {
                return this.processShell.flowCode
            },
            taskId() {
                return this.processShell.nodeInfo.taskId
            },
        },
        methods: {
            getUserName(userType, step) {
                let str = '';
                this.presetRoutes.forEach((item) => {
                    if (item.nodeId === step.nodeId) {
                        item.presetUsers.forEach((user) => {
                            if (user.userType === userType) {
                                str += (user.realName + "、")
                            }
                        })
                    }
                });
                return str
            },
            getPresetInfo() {
                this.loading = true;
                getListWfiNodesByFlowId(this.flowId).then(({data}) => {
                    this.loading = false;
                    this.activities = [];
                    if (data.code === 40000) {
                        this.activities = data.wfiNodes;

                    } else {
                        this.$message.error(data.msg)

                        this.visible = false;
                    }

                }).catch((err) => {
                    this.$message.error('HTTP请求失败，请重新尝试！')
                    this.loading = false;
                    this.visible = false;
                })
            },
            init() {
                this.chartId = getUUID();
                this.visible = false;
                //判断任务进程是否已获取
                this.$nextTick(() => {
                    //this.loading = true;
                    this.getPresetInfo()
                });
            },
        }
    }
</script>

<style lang="scss" scoped>
    @import "~@/platform/assets/scss/mixi.scss";

    ::v-deep {
        .process-shell-step-selecter {
            margin-top: 10vh !important;

            .el-dialog__header {
                border-radius: 2px 2px 0 0;
                padding: 8px 16px;
                background-color: unset;
                color: #212529;

                .el-dialog__title {
                    font-size: 16px;
                }

                .el-dialog__headerbtn {
                    top: 12px;
                }
            }

            .el-dialog__body {
                padding: 0 !important;
                overflow: unset;
                overflow-y: unset;
            }

            .process-flow-chart-main {
                position: absolute;
                right: 0;
                height: 640px;
                width: 100%;

                .legend {
                    position: absolute;
                    width: 160px;
                    min-height: 30px;
                    border: 1px solid $light--border-color-2;
                    bottom: 16px;
                    left: 16px;
                    background-color: rgba(255, 255, 255, 0.6);
                    z-index: 2000;

                    > li {
                        line-height: 30px;
                        height: 30px;
                        font-size: 12px;
                        padding-left: 16px;
                        display: flex;
                        align-items: center;

                        > span {
                            margin-right: 8px;
                            display: inline-block;
                            width: 18px;
                            height: 18px;
                            border-radius: 2px;
                        }
                    }

                    .legend-01 > span {
                        background-color: #ccc;
                        border: 1px solid rgba(0, 0, 0, 0.2);
                    }

                    .legend-02 > span {
                        background-color: #67c23a;
                    }

                    .legend-03 > span {
                        background-color: #fff;
                        border: 1px solid #409eff;
                    }
                }

                .context-menu {
                    width: 140px;
                    min-height: 40px;
                    background-color: #fff;
                    border-radius: 2px;
                    overflow: hidden;
                    position: absolute;
                    box-shadow: $shadow-1-down;
                    z-index: 2001;

                    > li {
                        padding-left: 8px;
                        height: 40px;
                        line-height: 40px;
                        font-size: 12px;
                        cursor: pointer;
                        border-bottom: 1px solid $light--border-color-3;
                        //color: $light--color--text-3;
                        &:last-child {
                            color: $light--color--text-3;
                            border-bottom: unset;
                        }

                        &:hover {
                            background-color: rgba(0, 0, 0, 0.05);
                        }

                        > i {
                            margin-right: 8px;
                        }
                    }

                    &_remove {
                        color: $light--color--danger;
                    }

                    &_add {
                        color: $light--color--success;
                    }
                }

                .chart-box {
                    width: 100%;
                    height: 600px;
                    position: relative;
                }

                .chart-thumnmail {
                    z-index: 102;
                    position: absolute;
                    width: 180px;
                    height: 180px;
                    top: 10px;
                    right: 10px;
                    background-color: rgba(0, 0, 0, 0.1);
                    border: 1px solid rgba(0, 0, 0, 0.4);
                }

                .process-flow-chart-main-right {
                    width: 300px;
                    height: 100%;

                    border-left: 1px solid $light--border-color-2;
                }

                .process-flow-chart-setting {
                    padding: 16px;
                    position: absolute;
                    top: 0;
                    right: 0;
                    background-color: #fff;
                    height: 100%;
                    box-shadow: $shadow-1-left;
                    z-index: 1999;
                    width: 400px;

                    > h3 {
                        margin-bottom: 16px;
                    }
                }
            }

            .process-flow-chart-reuslt {
                position: absolute;
                width: 100%;
                bottom: 0;
                border-top: 1px solid $light--border-color-2;
                height: 60px;
                display: flex;
                align-items: center;
                padding: 0 16px;
                justify-content: flex-end;
            }

            .steps-box {
                width: 100%;
                height: 100%;
                //position: relative;
                padding: 16px;
                overflow-y: auto;
            }

            .custom-steps {
                .step {
                    position: relative;
                    padding-left: 13px;
                    padding-top: 30px;
                    padding-bottom: 20px;

                    .border {
                        display: block;
                        top: 2px;
                        left: 13px;
                        position: absolute;
                        width: 4px;
                        height: 100%;
                        background-color: #d7dce0;
                    }

                    .body {
                        padding-left: 30px;
                        margin-bottom: 15px;
                        .el-card__body{
                            padding-bottom: 7px;
                        }
                        .el-tag{
                            margin-right: 8px;
                            margin-bottom: 8px;
                        }
                        .el-tag:last-child{

                        }
                        .el-form-item {
                            margin-bottom: 0;
                        }
                    }

                    .header {
                        left: 0;
                        width: 100%;
                        position: absolute;
                        min-height: 20px;
                        top: 0;

                        .icon {
                            float: left;
                            text-align: center;
                            line-height: 30px;
                            color: #fff;
                            font-size: 18px;
                            width: 30px;
                            height: 30px;
                            border-radius: 50%;
                            background-color: #3b79cd;
                        }

                        .icon.end {
                            background-color: #39cd2e;
                        }

                        .text {
                            line-height: 30px;
                            font-weight: bold;
                            padding-left: 42px;
                        }
                    }
                }
            }
        }
    }

    ::v-deep :focus {
        outline: 0;
    }
</style>
