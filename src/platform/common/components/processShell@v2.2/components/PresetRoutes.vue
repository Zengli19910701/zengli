<template>
    <el-dialog :visible.sync="visible"
               title="选择步骤"
               width="70%"
               :close-on-click-modal="false"
               custom-class="process-shell-step-selecter"
               append-to-body>
        <div class="process-flow-chart"
             style="height: 720px"
             v-loading="loading">
            <div class="available-preset-route">
                <h5 class="title">请先选择流程：</h5>
                <ul class="route-list">
                    <li v-for="(item,index) in availablePresetRoute"
                        :key="'listA'+index"
                        class="route-item">
                        <el-radio v-model="routeRadio"
                                  :label="index"
                                  border
                                  @change="presetRouteChange">可选流程{{index+1}}
                        </el-radio>
                    </li>
                </ul>
            </div>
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
                                 v-if="item.state===1"></div>
                            <div class="header">
                                <span class="icon aceicon"
                                      v-if="item.state === 1"
                                      :class="{'aceicon-apartment':true}"></span>
                                <span class="icon aceicon end"
                                      title="结束节点"
                                      v-else
                                      :class="{'aceicon-check':true}"></span>
                                <p class="text">{{item.stepName}}</p>
                            </div>
                            <div class="body"
                                 v-if="item.state===1">
                                <el-card shadow="never">
                                    <el-form label-width="80px">
                                        <el-form-item v-if="item.operation.isSelectHost"
                                                      style="margin-bottom: 12px"
                                                      label="主办人">
                                            <el-input size="small"
                                                      readonly
                                                      :value="getUserName(0,item)">
                                                <el-button slot="append"
                                                           @click="selectHandler(0,true,item)"
                                                           size="small">选择
                                                </el-button>
                                            </el-input>
                                        </el-form-item>
                                        <!--经办人多选-->
                                        <el-form-item label="经办人"
                                                      v-if="item.operation.isSelectHandle">
                                            <el-input size="small"
                                                      readonly
                                                      :value="getUserName(1,item)">
                                                <el-button slot="append"
                                                           @click="selectHandler(1,false,item)"
                                                           size="small">选择
                                                </el-button>
                                            </el-input>
                                        </el-form-item>
                                        <!--经办人单选-->
                                        <el-form-item label="经办人"
                                                      v-if="item.operation.isSelectHandleSingle">
                                            <el-input size="small"
                                                      readonly
                                                      :value="getUserName(1,item)">
                                                <el-button slot="append"
                                                           @click="selectHandler(1,true,item)"
                                                           size="small">选择
                                                </el-button>
                                            </el-input>
                                        </el-form-item>
                                    </el-form>
                                </el-card>
                            </div>
                        </li>
                    </ul>
                </div>
                <!-- <div class="chart-thumnmail"
                             :id="'thumbnail'+chartId"></div> -->
                <!--                <div class="process-flow-chart-setting"-->
                <!--                     v-if="settingShow">-->
                <!--                    <h3>{{(currentNodeData?currentNodeData.text:"")}}</h3>-->
                <!--                    <el-form>-->
                <!--            <el-form-item v-if="operation.isSelectHost && isSelected"-->
                <!--                          label="主办人">-->
                <!--              <el-input size="small"-->
                <!--                        readonly-->
                <!--                        :value="getUserName(0)"-->
                <!--                        style="width: 300px">-->
                <!--                <el-button slot="append"-->
                <!--                           @click="selectHandler(0,true)"-->
                <!--                           size="small">选择-->
                <!--                </el-button>-->
                <!--              </el-input>-->
                <!--            </el-form-item>-->
                <!--            &lt;!&ndash;协办人&ndash;&gt;-->
                <!--            &lt;!&ndash;<el-form-item label="协办人" v-if="operation.isSelectCo">-->
                <!--                            &lt;!&ndash;<el-input size="small" readonly :value="getUserName()"-->
                <!--                                      style="width: 400px">-->
                <!--                                <el-button slot="append" @click="selectHandler()"-->
                <!--                                           size="small">选择-->
                <!--                                </el-button>-->
                <!--                            </el-input>&ndash;&gt;-->
                <!--                        </el-form-item>&ndash;&gt;-->
                <!--            &lt;!&ndash;经办人多选&ndash;&gt;-->
                <!--            <el-form-item label="经办人"-->
                <!--                          v-if="operation.isSelectHandle && isSelected">-->
                <!--              <el-input size="small"-->
                <!--                        readonly-->
                <!--                        :value="getUserName(1)"-->
                <!--                        style="width: 300px">-->
                <!--                <el-button slot="append"-->
                <!--                           @click="selectHandler(1,false)"-->
                <!--                           size="small">选择-->
                <!--                </el-button>-->
                <!--              </el-input>-->
                <!--            </el-form-item>-->
                <!--            &lt;!&ndash;经办人单选&ndash;&gt;-->
                <!--            <el-form-item label="经办人"-->
                <!--                          v-if="operation.isSelectHandleSingle && isSelected">-->
                <!--              <el-input size="small"-->
                <!--                        readonly-->
                <!--                        :value="getUserName(1)"-->
                <!--                        style="width:300px">-->
                <!--                <el-button slot="append"-->
                <!--                           @click="selectHandler(1,true)"-->
                <!--                           size="small">选择-->
                <!--                </el-button>-->
                <!--              </el-input>-->
                <!--            </el-form-item>-->
                <!--                    </el-form>-->
                <!--                </div>-->
                <!-- <ul class="legend">
                          <li class="legend-01"><span></span>不可操作</li>
                          <li class="legend-02"><span></span>已选择流程</li>
                        </ul> -->


            </div>
            <div class="process-flow-chart-reuslt">
                <el-button @click="visible = false"
                           size="medium">
                    取消
                </el-button>
                <el-button type="primary"
                           @click="submitPresetRouteHandler"
                           size="medium">
                    提交
                </el-button>
            </div>
            <select-user-for-all ref="predefinedSelectUser"
                                 :title="'选择人员'"
                                 :sourceData="selectUser.userForAll"
                                 :importData="selectUser.selectedUser"
                                 :isSingle="selectUser.isSingle"
                                 :isDataFromApi="false"
                                 :disabledData="selectUser.selectUserDisabledData"
                                 @submit="selectResultHandler">
            </select-user-for-all>
        </div>
    </el-dialog>
</template>


<script>
    //数组去重
    import {uniq} from "lodash"
    import {getUUID} from "@/platform/utils"
    import chartColor from "../base/chartColor";
    import selectUserForAll from '@/platform/common/components/select/SelectUserForAll'
    import {
        getUserListForNodeId,
        getFlowVersion,
        reqPresetRoute,
        submitPresetRoute,
        reqAvailablePresetInfo
    } from "@/platform/api/bpm"

    export default {
        name: "PresetRoutes",
        components: {
            selectUserForAll
        },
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
                , selectUser: {
                    nodeId: '',
                    activitiesIndex: null,
                    presetRoutesIndex: null,
                    userType:null,
                    //所有用户
                    userForAll: []
                    //选定的用户
                    , selectedUser: []
                    //人员选择是否是单选
                    , isSingle: false
                    //已选的主办人数据
                    , selectUserDisabledData: []
                }
                , flowVersion: ""
                , userList: []
                , userForAll: []
                , contextMenuShow: false
                //是否是重新加载图标
                , isLoadChart: true
                , presetRoutes: []
                //图表节点鼠标进入显示
                , chartNodeInfoIsShow: false
                //设置面板是否显示
                , settingShow: false
                //图表节点鼠标点击显示
                , chartDeliverInfoIsShow: false
                //图表节点点击事件 节点名称 NodeName
                //指定节点的转交信息列表  分页当前页
                , deliverInfoPagingCurrent: 1
                , chartClickNodeName: ''
                , currentNodeInfo: {
                    code: '',
                    completed: 0,
                    endTime: "",
                    flowId: '',
                    id: '',
                    name: '',
                    nodeType: '',
                    relevant: 0
                }
                //图表实例对象
                , myDiagram: null
                , visible: false
                //可操作步骤/路线
                , steps: []
                , links: []
                //已选步骤/路线
                , selectedSteps: []
                , selectedLinks: []
                , color: {}
                , allowAdd: true
                , nodeId: ""
                , currentNodeData: null
                , stepData: null
                , currentSelectedUserType: 0
                , chartId: ""
                , availablePresetRoute: []
                , routeRadio: null
                , presetLinks: []
                , myOverview: null

            }
        },
        props: {},
        watch: {
            // handingProcesses(val) {
            //     this.handingProcesses && this.chartLoad();
            // }
        },
        inject: [
            'processShell'
        ],
        mounted() {


        },
        created() {
        },
        computed: {
            isSelected() {
                return this.selectedSteps.indexOf(this.nodeId) !== -1;
            },
            instanceId() {
                return this.processShell.nodeInfo.flow.flowInstanceId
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
            chartData: {
                get() {
                    return this.processShell.nodeInfo.flow.flowChart
                },
                set(val) {
                    this.processShell.nodeInfo.flow.flowChart = val;
                }
            },
            flowInfo: {
                get() {
                    return this.processShell.nodeInfo.flow.model
                },
                set(val) {
                    this.processShell.nodeInfo.flow.model = val;
                }
            },
            handingProcesses() {
                return this.processShell.handingProcesses
            },
        },
        methods: {
            presetRouteChange(val) {
                //this.stepOperationHandler2
                //console.log(this.availablePresetRoute[val].presetRoutes)
                this.presetRoutes = this.availablePresetRoute[val].presetRoutes;
                //this.selectedSteps = [];
                //this.selectedLinks = [];
                this.activities = [];
                this.presetRoutes.forEach((item, index) => {
                    //this.selectedSteps.push(item.nodeId);
                    //this.selectedLinks.push(item.flowInLinkId)
                    this.activities.push(this.stepOperationHandler2(item.nodeId))
                });
                // this.setChartModelBySelected()
            },
            getAvailablePresetInfo() {
                reqAvailablePresetInfo(this.taskId).then(({data}) => {
                    this.loading = false;
                    if (data.code === 40000) {
                        this.availablePresetRoute = data.presetInfos;
                            this.availablePresetRoute.forEach((item,index)=>{
                                if(item.preseted){
                                    this.routeRadio = index;
                                    if(this.presetRoutes.length<1) {
                                        this.presetRoutes = item.presetRoutes;
                                        this.activities=[];
                                        this.presetRoutes.forEach((step)=>{
                                            this.activities.push(this.stepOperationHandler2(step.nodeId))
                                        })

                                    }
                                }
                            })
                            //this.presetRoutes = this.availablePresetRoute[val].presetRoutes;

                    } else {
                        this.$message.error(data.msg)
                    }
                }).catch((error) => {
                    this.loading = false;
                    console.error(error);
                    this.$message.error("请求可用预设流程失败！");
                })
            },
            getNodeIndex(arr, nodeId) {
                for (let i = 0; i < arr.length; i++) {
                    if (arr[i].nodeId === nodeId) {
                        return i
                    }
                }
                return -1
            },
            currentPresetNode(arr, nodeId) {
                for (let i = 0; i < arr.length; i++) {
                    if (arr[i].nodeId === nodeId) {
                        return i
                    }
                }
                return -1
            },
            getFlowVersion() {
                getFlowVersion(this.instanceId).then(({data}) => {
                    if (data.code === 40000) {
                        this.flowVersion = data.flowVersion
                    } else {
                        this.$message.error(data.msg);
                    }
                }).catch((err) => {
                    this.$message.error("获取版本号请求失败。");
                })
            },
            //验证提交数据
            validationSubmit(){
                //遍历 presetRoutes  验证   presetUsers  数组是否为空
                let result = {
                    type:true,
                    msg:"",
                };
                let failNodes = [];
                this.presetRoutes.forEach((item,index)=>{
                    //如果是结束节点则跳过验证
                    if(index < this.presetRoutes.length-1 && item.presetUsers.length===0){
                        result.type = false;
                        console.log("这个节点没有通过验证",item.nodeId,item);
                        failNodes.push(this.activities.filter(node=>node.nodeId===item.nodeId)[0])
                    }
                });
                console.log(failNodes);
                if(!result.type){
                    let nodeName = [];
                    failNodes.forEach(item=>{
                        nodeName.push(`【${item.stepName}】`);
                    });
                    result.msg = nodeName.join('、') + `步骤需要选择人员后才可提交！`
                }
                return result
            },
            submitPresetRouteHandler() {
                this.loading = true;
                let validationResult  = this.validationSubmit();

                if(validationResult.type){ //校验结果通过
                    submitPresetRoute({
                        flowId: this.instanceId,
                        taskId: this.taskId,
                        flowVersion: this.flowVersion,
                        //flowVersion:3,
                        presetRoutes: this.presetRoutes
                    }).then(({data}) => {
                        if (data.code === 40000) {
                            this.flowVersion = data.flowVersion;
                            this.$message.success(data.msg);
                            this.visible = false;
                        } else {
                            this.$message.error(data.msg)
                        }
                        this.loading = false;
                    }).catch((e) => {
                        this.$message.error("提交预设流程信息失败，请重新尝试。");
                        this.loading = false;
                    })
                }else{  //校验结果没通过
                    this.$message.error(validationResult.msg);
                    this.loading = false
                }

            },
            getPresetInfo() {
                this.loading = true;
                this.getFlowVersion();
                //获取预设路径
                this.getAvailablePresetInfo()
            },
            getUserList(nodeId) {
                getUserListForNodeId({
                    flowId: this.instanceId,
                    nodeId: nodeId
                }).then(({data}) => {
                    if (data.code === 40000) {
                        let stepUserForAll = [];
                        let stepIndex = null;
                        this.activities.forEach((step, index) => {
                            if (step.nodeId === nodeId) {
                                stepIndex = index;
                                data.users.forEach((user) => {
                                    stepUserForAll.push({
                                        id: user.id,
                                        name: user.realName
                                    })
                                });
                            }
                        });
                        this.activities[stepIndex].userForAll = stepUserForAll;
                        this.selectUser.userForAll = stepUserForAll;
                        this.loading = false;
                        this.$nextTick(() => {
                            this.$refs.predefinedSelectUser.init()
                        })
                    } else {
                        this.$message.error(data.msg);
                    }
                    this.loading = false;
                }).catch((err) => {
                    this.$message.error("请求人员信息错误，请重新尝试。");
                    this.loading = false;
                });
            },
            getNodeType() {
                let text = "";
                switch (this.currentNodeData.type) {
                    case "end":
                        text = "结束节点";
                        break;
                    case "start":
                        text = "开始节点";
                        break;
                    case "subFlow":
                        text = "子流程";
                        break;
                    default:
                        text = "人工节点";
                }
                return text
            },
            //人员选择按钮点击事件
            selectHandler(type, single, step) {
                this.loading = true;
                let activitiesIndex = this.getNodeIndex(this.activities, step.nodeId);
                let presetRoutesIndex = this.getNodeIndex(this.presetRoutes, step.nodeId);
                this.currentSelectedUserType = type;
                this.selectUser.isSingle = single;
                this.selectUser.selectedUser = [];
                this.selectUser.nodeId = step.nodeId;
                this.selectUser.activitiesIndex = activitiesIndex;
                this.selectUser.presetRoutesIndex = presetRoutesIndex;
                if(this.presetRoutes[presetRoutesIndex].presetUsers){
                    this.presetRoutes[presetRoutesIndex].presetUsers.forEach((item) => {
                        if (item.userType === type) {
                            this.selectUser.selectedUser.push({
                                id: item.userId,
                                name: item.realName
                            })
                        }
                    });
                }else{
                    this.presetRoutes[presetRoutesIndex].presetUsers = []
                }

                this.getUserList(step.nodeId);

            },
            //获取已选用户的数据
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
            //人员选择结果处理
            selectResultHandler(selectionResult) {
                //currentSelectedUserType
                //删除对应模式下的用户
                // activitiesIndex: null,
                // presetRoutesIndex: null,
                this.selectedUser = [];
                let users = [];
                let presetUsers = this.presetRoutes[this.selectUser.presetRoutesIndex].presetUsers.filter((item) => {
                    return item.userType !== this.currentSelectedUserType;
                });
                selectionResult.forEach((item) => {
                    presetUsers.push({
                        realName: item.name,
                        userType: this.currentSelectedUserType,
                        userId: item.id
                    });
                });
                this.$set(this.presetRoutes[this.selectUser.presetRoutesIndex], 'presetUsers', presetUsers);
            },
            stepOperationHandler2(nodeId) {
                let stepData = null;
                let obj = {
                    nodeId: "",
                    flowInLinkId: "",
                    //选择的人员
                    presetUsers: [],
                    //所有可选人员
                    userForAll: null,
                    stepName: '',
                    state: 1,
                    operation: {
                        isSelected: true,
                        //主办人  否
                        isSelectHost: false,
                        //协办人  否
                        isSelectCo: false,
                        //单选经办人 单选
                        isSelectHandleSingle: false,
                        //多选经办人
                        isSelectHandle: false,
                        promptInfo: ''
                    }
                };
                // presetUsers
                this.flowInfo.nodes.forEach((item) => {
                    if (item.id === nodeId) {
                        stepData = item;
                    }
                });
                obj.stepName = stepData.name
                this.presetRoutes.forEach((item) => {
                    if (item.nodeId === nodeId) {
                        obj.nodeId = item.nodeId;
                        obj.flowInLinkId = item.flowInLinkId
                    }
                });
                //允许手动选人   0：不允许 1：允许
                stepData.enableManualSelParticipant = parseInt(stepData.enableManualSelParticipant);
                // 主办模式   0：最先打开工作的办理人主办  1：指定主办人  2：在允许结转之后办理的办理人主板  3：任何参与人都可主办
                stepData.hostMode = parseInt(stepData.hostMode);
                //是否单人办理  0: 否  1 ：是，   单人办理模式，只允许选择主办人
                stepData.enableHostOnly = parseInt(stepData.enableHostOnly);
                //console.log(stepData)

                if (stepData.nodeType === "end") {
                    obj.state = 0;
                    return obj
                } else {
                    //启用了手动选择
                    if (stepData.hostMode === 0) {
                        //主办模式：最先接收工作的办理人主办
                        //判断是否启用了单人办理模式
                        obj.operation.isSelectHandle = true;
                    } else if (stepData.hostMode === 1) {
                        //主办模式：指定主办人
                        //判断是否启用了单人办理模式
                        if (stepData.enableManualSelParticipant && stepData.enableHostOnly) {
                            //主办人
                            obj.operation.isSelectHost = true;
                        } else {
                            //主办人
                            obj.operation.isSelectHost = true;
                            //多选经办人
                            obj.operation.isSelectHandle = true;
                        }
                    } else if (stepData.hostMode === 3) {
                        //主办模式：任何参与人都可主办
                        //判断是否启用了单人办理模式
                        obj.operation.isSelectHandle = true;
                    }
                }
                return obj
                //this.operation = operation;
            },
            stepOperationHandler() {
                let operation = {
                    //主办人  否
                    isSelectHost: false,
                    //协办人  否
                    isSelectCo: false,
                    //单选经办人 单选
                    isSelectHandleSingle: false,
                    //多选经办人
                    isSelectHandle: false,
                };
                //允许手动选人   0：不允许 1：允许
                this.stepData.enableManualSelParticipant = parseInt(this.stepData.enableManualSelParticipant);

                // 主办模式   0：最先打开工作的办理人主办  1：指定主办人  2：在允许结转之后办理的办理人主板  3：任何参与人都可主办
                this.stepData.hostMode = parseInt(this.stepData.hostMode);

                //是否单人办理  0: 否  1 ：是，   单人办理模式，只允许选择主办人
                this.stepData.enableHostOnly = parseInt(this.stepData.enableHostOnly);
                if (this.currentNodeData.type === "end") {
                    this.operation = operation;
                    return
                } else {
                    //启用了手动选择
                    if (this.stepData.hostMode === 0) {
                        //主办模式：最先接收工作的办理人主办
                        //判断是否启用了单人办理模式
                        operation.isSelectHandle = true;
                    } else if (this.stepData.hostMode === 1) {
                        //主办模式：指定主办人
                        //判断是否启用了单人办理模式
                        if (this.stepData.enableManualSelParticipant && this.stepData.enableHostOnly) {
                            //主办人
                            operation.isSelectHost = true;
                        } else {
                            //主办人
                            operation.isSelectHost = true;
                            //多选经办人
                            operation.isSelectHandle = true;
                        }
                    } else if (this.stepData.hostMode === 3) {
                        //主办模式：任何参与人都可主办
                        //判断是否启用了单人办理模式
                        operation.isSelectHandle = true;
                    }
                }
                this.operation = operation;

                /*return {
                    nodeId: this.stepData.nodeId,
                    deliverUsers: deliverUsers,
                    name: this.stepData.name,
                    operation: operation
                };*/
            },
            addSwitchHandler(val) {
                if (this.selectedSteps.indexOf(this.nodeId) !== -1) {
                    this.removeHandler()
                } else {
                    this.addHandler()
                }
            },
            init() {
                this.chartId = getUUID();
                this.visible = true;
                //判断任务进程是否已获取
                this.$nextTick(() => {
                    this.loading = true;
                    // if (this.isLoadChart) {
                    //   this.chartLoad();
                    // }
                    this.getNextStep(this.nodeInfo.id);
                    this.steps = uniq(this.steps);
                    //根据 steps 设置图表的样式
                    this.getPresetInfo();
                });
            },
            //指定节点转交信息 分页变化事件
            deliverInfoPagingChange(current) {
                this.deliverInfoPagingCurrent = current;
                this.getStepDelivers()
            },
            //递归方法  递归所有连接  取出符合条件的 步骤
            getNextStep(id) {
                let count = 0;
                for (let i = 0; i < this.flowInfo.links.length; i++) {
                    if (this.flowInfo.links[i].fromNodeId === id) {
                        this.steps.push(this.flowInfo.links[i].toNodeId);
                        this.getNextStep(this.flowInfo.links[i].toNodeId)
                    }
                }
                //中断条件是如果 id 在所有link 里都找不到对应的fromNodeId 时则退出
            },
            //新任务流程图加载  for each Node destination for the Node, set Node.isHighlighted
            creatorModeChartLoad() {
                //流程图初始化
                //this.chartInit();
                //流程图加载请求到的数据
                //this.myDiagram.model = go.Model.fromJson(this.chartData);
                //this.chartOnload = false;
            },
            addHandler() {
                this.presetRoutes.push({
                    nodeId: this.nodeId,
                    presetUsers: []
                });
                this.selectedSteps.push(this.nodeId);
                //根据 steps 设置图表的样式
                this.setChartModelBySelected();
                this.contextMenuShow = false;
            },
            removeHandler() {
                this.presetRoutes.forEach((item, index) => {
                    if (item.nodeId === this.nodeId) {
                        this.presetRoutes.splice(index, 1);
                    }
                });
                this.selectedSteps.forEach((item, index) => {
                    if (item === this.nodeId) {
                        this.selectedSteps.splice(index, 1);
                    }
                });
                //根据 steps 设置图表的样式
                this.setChartModelBySelected();
                this.contextMenuShow = false;
            },
            initSettingPanel() {
                this.loading = true;
                this.flowInfo.nodes.forEach((item) => {
                    if (item.id === this.nodeId) {
                        this.stepData = item;
                    }
                });
                this.stepOperationHandler();
                this.getUserList();
            },
            editHandler() {
                this.contextMenuShow = false;
                this.initSettingPanel();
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

            .available-preset-route {
                position: absolute;
                width: 200px;
                left: 0;
                border-right: 1px solid $light--border-color-2;
                height: 660px;
                overflow-y: auto;
                padding: 16px;

                .route-list {
                    margin-top: 16px;

                    .route-item {
                        margin-bottom: 12px;
                    }
                }

                .title {
                    font-weight: unset;
                    font-size: 14px;
                    color: $light--color--text-3;
                }
            }

            .process-flow-chart-main {
                position: absolute;
                right: 0;
                height: 660px;
                width: calc(100% - 200px);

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
                height: 600px;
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
                        .el-form-item{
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
