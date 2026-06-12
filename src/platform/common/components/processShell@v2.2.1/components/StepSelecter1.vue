<template>
  <el-dialog :visible.sync="visible"
             title="选择步骤（选择左侧流程选项后，鼠标右击或双击鼠标左键进行设置）"
             width="1200px"
             :close-on-click-modal="false"
             custom-class="process-shell-step-selecter"
             append-to-body>
    <div class="process-flow-chart"
         style="height: 660px"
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
                      @change="presetRouteChange">可选流程{{index+1}}</el-radio>
          </li>
        </ul>
      </div>
      <div class="process-flow-chart-main">
        <div class="chart-box"
             :id="chartId"></div>
        <div class="chart-thumnmail"
             :id="'thumbnail'+chartId"></div>
        <div class="process-flow-chart-setting"
             v-if="settingShow">
          <h3>{{(currentNodeData?currentNodeData.text:"")}}</h3>
          <el-form>
            <el-form-item v-if="operation.isSelectHost && isSelected"
                          label="主办人">
              <el-input size="small"
                        readonly
                        :value="getUserName(0)"
                        style="width: 300px">
                <el-button slot="append"
                           @click="selectHandler(0,true)"
                           size="small">选择
                </el-button>
              </el-input>
            </el-form-item>
            <!--协办人-->
            <!--<el-form-item label="协办人" v-if="operation.isSelectCo">
                            &lt;!&ndash;<el-input size="small" readonly :value="getUserName()"
                                      style="width: 400px">
                                <el-button slot="append" @click="selectHandler()"
                                           size="small">选择
                                </el-button>
                            </el-input>&ndash;&gt;
                        </el-form-item>-->
            <!--经办人多选-->
            <el-form-item label="经办人"
                          v-if="operation.isSelectHandle && isSelected">
              <el-input size="small"
                        readonly
                        :value="getUserName(1)"
                        style="width: 300px">
                <el-button slot="append"
                           @click="selectHandler(1,false)"
                           size="small">选择
                </el-button>
              </el-input>
            </el-form-item>
            <!--经办人单选-->
            <el-form-item label="经办人"
                          v-if="operation.isSelectHandleSingle && isSelected">
              <el-input size="small"
                        readonly
                        :value="getUserName(1)"
                        style="width:300px">
                <el-button slot="append"
                           @click="selectHandler(1,true)"
                           size="small">选择
                </el-button>
              </el-input>
            </el-form-item>
          </el-form>
        </div>
        <ul class="legend">
          <li class="legend-01"><span></span>不可操作</li>
          <!--                    <li class="legend-03"><span></span>可操作</li>-->
          <li class="legend-02"><span></span>已选择流程</li>
        </ul>
        <ul class="context-menu"
            ref="contextMenu"
            v-show="contextMenuShow">
          <!--                    <li v-show="allowAdd" class="context-menu_add" @click="addHandler"><i class="el-icon-plus"></i>添加指定步骤</li>-->
          <!--                    <li v-show="!allowAdd" class="context-menu_remove" @click="removeHandler"><i-->
          <!--                            class="el-icon-close"></i>取消指定步骤-->
          <!--                    </li>-->
          <li class="context-menu_edit"
              @click="editHandler"><i class="el-icon-edit"></i>编辑</li>
        </ul>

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
                           :sourceData="userForAll"
                           :importData="selectedUser"
                           :isSingle="isSingle"
                           :isDataFromApi="false"
                           :disabledData="selectUserDisabledData"
                           @submit="selectResultHandler">
      </select-user-for-all>
    </div>
  </el-dialog>
</template>


<script>
//数组去重
import { uniq } from "lodash"
import { getUUID } from "@/platform/utils"
import chartColor from "../base/chartColor";
import selectUserForAll from '@/platform/common/components/select/SelectUserForAll'
import { getUserListForNodeId, getFlowVersion, reqPresetRoute, submitPresetRoute, reqAvailablePresetInfo } from "@/platform/api/bpm"

export default {
  name: "ProcessFlowChart",
  components: {
    selectUserForAll
  },
  data () {
    return {
      loading: false
      , flowVersion: ""
      //人员选择是否是单选
      , isSingle: false
      , userList: []
      //所有用户
      , userForAll: []
      //选定的用户
      , selectedUser: []
      //已选的主办人数据
      , selectUserDisabledData: []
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
      , operation: {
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
  mounted () {
    /*getUserListForNodeId({
        flowId:this.instanceId,
        nodeId:this.nodeId
    }).then(({data})=>{
    }).catch((err)=>{

    });*/


  },
  created () {
  },
  computed: {
    isSelected () {
      return this.selectedSteps.indexOf(this.nodeId) !== -1;
    },
    instanceId () {
      return this.processShell.nodeInfo.flow.flowInstanceId
    },
    nodeInfo () {
      return this.processShell.nodeInfo
    },
    flowCode () {
      return this.processShell.flowCode
    },
    taskId () {
      return this.processShell.nodeInfo.taskId
    },
    chartData: {
      get () {
        return this.processShell.nodeInfo.flow.flowChart
      },
      set (val) {
        this.processShell.nodeInfo.flow.flowChart = val;
      }
    },
    flowInfo: {
      get () {
        return this.processShell.nodeInfo.flow.model
      },
      set (val) {
        this.processShell.nodeInfo.flow.model = val;
      }
    },
    handingProcesses () {
      return this.processShell.handingProcesses
    },
  },
  methods: {
    presetRouteChange (val) {
      this.presetRoutes = this.availablePresetRoute[val].presetRoutes;
      this.selectedSteps = [];
      this.selectedLinks = [];
      this.presetRoutes.forEach((item, index) => {
        this.selectedSteps.push(item.nodeId);
        this.selectedLinks.push(item.flowInLinkId)
      });
      this.setChartModelBySelected()

    },
    getAvailablePresetInfo () {
      reqAvailablePresetInfo(this.taskId).then(({ data }) => {
        this.loading = false;
        if (data.code === 40000) {
          this.availablePresetRoute = data.presetInfos;
        } else {
          this.$message.error(data.msg)
        }
      }).catch((error) => {
        this.loading = false;
        console.error(error);
        this.$message.error("请求可用预设流程失败！");
      })
    },
    currentPresetNode () {
      for (let i = 0; i < this.presetRoutes.length; i++) {
        if (this.presetRoutes[i].nodeId === this.nodeId) {
          return i
        }
      }
      return -1
    },
    getFlowVersion () {
      getFlowVersion(this.instanceId).then(({ data }) => {
        if (data.code === 40000) {
          this.flowVersion = data.flowVersion
        } else {
          this.$message.error(data.msg);
        }
      }).catch((err) => {
        this.$message.error("获取版本号请求失败。");
      })
    },
    submitPresetRouteHandler () {
      this.loading = true;
      submitPresetRoute({
        flowId: this.instanceId,
        taskId: this.taskId,
        flowVersion: this.flowVersion,
        //flowVersion:3,
        presetRoutes: this.presetRoutes
      }).then(({ data }) => {
        if (data.code === 40000) {
          this.flowVersion = data.flowVersion;
          this.$message.success(data.msg)
        } else {
          this.$message.error(data.msg)
        }
        this.loading = false;
      }).catch((e) => {
        this.$message.error("提交预设流程信息失败，请重新尝试。");
        this.loading = false;
      })
    },
    getPresetInfo () {
      this.loading = true;
      reqPresetRoute(this.taskId).then(({ data }) => {
        this.selectedSteps = [];
        if (data.code === 40000) {
          if (data.instance) {
            let presetInfo = JSON.parse(data.instance.presetInfo);
            this.presetRoutes = presetInfo.presetRoutes;
            this.presetRoutes.forEach((item, index) => {
              this.selectedSteps.push(item.nodeId);
              this.selectedLinks.push(item.flowInLinkId)
            })
          } else {
            this.presetRoutes = []
          }
          //根据已选设置图标模型
          this.setChartModelBySelected();
          //获取版本号
          this.getFlowVersion();
          //获取预设路径
          this.getAvailablePresetInfo()
        } else {
          this.$message.error(data.msg);
          this.visible = false;
        }

      }).catch((e) => {
        console.error(e)
        this.$message.error("请求预设流转信息错误，请重新尝试。");
        this.visible = false;
      })
    },
    getUserList () {
      this.userForAll = [];
      getUserListForNodeId({
        flowId: this.instanceId,
        nodeId: this.nodeId
      }).then(({ data }) => {
        if (data.code === 40000) {
          data.users.forEach((user) => {
            this.userForAll.push({
              id: user.id,
              name: user.realName
            })
          });
          this.settingShow = true;
        } else {
          this.$message.error(data.msg);
        }
        this.loading = false;
      }).catch((err) => {
        this.$message.error("请求人员信息错误，请重新尝试。");
        this.loading = false;
      });
    },
    getNodeType () {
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
    selectHandler (type, single) {
      let nodeIndex = this.currentPresetNode();
      this.currentSelectedUserType = type;
      this.isSingle = single;
      this.selectedUser = [];
      this.presetRoutes[nodeIndex].presetUsers.forEach((item) => {
        if (item.userType === type) {
          this.selectedUser.push({
            id: item.userId,
            name: item.realName
          })
        }
      });
      this.$nextTick(() => {
        this.$refs.predefinedSelectUser.init()
      })
    },
    //获取已选用户的数据
    getUserName (userType) {
      let str = '';
      this.presetRoutes.forEach((item) => {
        if (item.nodeId === this.nodeId) {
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
    selectResultHandler (selectionResult) {
      //currentSelectedUserType
      //删除对应模式下的用户
      let nodeIndex = this.currentPresetNode();
      this.selectedUser = [];
      let users = [];
      let presetUsers = this.presetRoutes[nodeIndex].presetUsers.filter((item) => {
        return item.userType !== this.currentSelectedUserType;
      });
      selectionResult.forEach((item) => {
        presetUsers.push({
          realName: item.name,
          userType: this.currentSelectedUserType,
          userId: item.id
        });
      });
      this.$set(this.presetRoutes[nodeIndex], 'presetUsers', presetUsers);

    },
    stepOperationHandler () {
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
    addSwitchHandler (val) {
      if (this.selectedSteps.indexOf(this.nodeId) !== -1) {
        this.removeHandler()
      } else {
        this.addHandler()
      }
    },
    init () {
      this.chartId = getUUID();
      console.log(JSON.parse(this.chartData))
      this.visible = true;
      //判断任务进程是否已获取
      this.$nextTick(() => {
        this.loading = true;
        if (this.isLoadChart) {
          this.chartLoad();
        }
        this.getNextStep(this.nodeInfo.id);
        this.steps = uniq(this.steps);
        //根据 steps 设置图表的样式
        this.getPresetInfo();

      });
    },
    //指定节点转交信息 分页变化事件
    deliverInfoPagingChange (current) {
      this.deliverInfoPagingCurrent = current;
      this.getStepDelivers()
    },
    //递归方法  递归所有连接  取出符合条件的 步骤
    getNextStep (id) {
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
    creatorModeChartLoad () {
      //流程图初始化
      this.chartInit();
      //流程图加载请求到的数据
      this.myDiagram.model = go.Model.fromJson(this.chartData);
      //this.chartOnload = false;
    },
    //根据数据加载图表
    chartLoad () {
      //流程图初始化
      this.chartInit();
      //流程图加载请求到的数据
      this.myDiagram.model = go.Model.fromJson(this.chartData);
      this.myDiagram.scale = 1.2;
      this.myDiagram.commandHandler.scrollToPart(this.myDiagram.findNodeForKey(1.2));

    },
    addHandler () {
      this.presetRoutes.push({
        nodeId: this.nodeId,
        presetUsers: []
      });
      this.selectedSteps.push(this.nodeId);
      //根据 steps 设置图表的样式
      this.setChartModelBySelected();
      this.contextMenuShow = false;
    },
    removeHandler () {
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
    initSettingPanel () {
      this.loading = true;
      this.flowInfo.nodes.forEach((item) => {
        if (item.id === this.nodeId) {
          this.stepData = item;
        }
      });
      this.stepOperationHandler();
      this.getUserList();
    },
    editHandler () {
      this.contextMenuShow = false;
      this.initSettingPanel();
    },
    contextClickHandler (e, node) {
      let left = e.event.offsetX + 10 + 'px'
        , top = e.event.offsetY + 10 + 'px'
        , nodeId = node.data.id;
      this.currentNodeData = node.data;
      this.nodeId = nodeId;
      this.settingShow = false;
      if (this.selectedSteps.indexOf(nodeId) === -1) {
        this.$message.info("未在已选流程中，请先选择左侧流程。");
        return
      }
      //如果已选择的结果里没有则不显示
      let contextMenu = this.$refs.contextMenu;
      contextMenu.style.top = top;
      contextMenu.style.left = left;
      this.contextMenuHandler(nodeId);
      this.contextMenuShow = true;
      e.event.stopPropagation();
    },
    contextMenuHandler (nodeId) {
      this.allowAdd = true;
      this.presetRoutes.forEach((item) => {
        if (item.nodeId === nodeId) {
          this.allowAdd = false;
        }
      });
    },
    nodeDoubleClickHandler (e, node) {
      this.nodeId = node.data.id;
      this.currentNodeData = node.data;
      if (this.selectedSteps.indexOf(this.nodeId) === -1) {
        this.$message.info("未在已选流程中，请先选择左侧流程。");
        return
      }
      this.initSettingPanel();
      e.event.stopPropagation();
    },
    diagramClickHandler (e, node) {
      this.settingShow = false;
      this.contextMenuShow = false;
      e.event.stopPropagation();
    },
    nodeClickHandler (e, node) {
      e.event.stopPropagation();
      //this.contextMenuShow = false;
    },
    setChartModelBySelected () {
      this.myDiagram.model.commit((m) => {
        let nodeDataList = m.nodeDataArray,
          linkDataList = m.linkDataArray;
        //重新设置图表
        nodeDataList.forEach((node) => {
          if (this.steps.indexOf(node.id) === -1) {
            //符合条件的为不可操作的节点  disable
            //状态
            m.set(node, "state", "disable");
          } else {
            //遍历已选列表  筛选出 选中 checked  和 未选中 unchecked
            if (this.selectedSteps.indexOf(node.id) !== -1) {
              m.set(node, "state", "checked");
            } else {
              m.set(node, "state", "unchecked");
            }
          }
        });
        linkDataList.forEach((link) => {
          if (this.selectedLinks.indexOf(link.id) !== -1) {
            m.set(link, "state", "checked");
          } else {
            m.set(link, "state", "unchecked");
          }

        })
        this.myDiagram.layoutDiagram(true)
      });
    },
    /** 图表初始化
     *
     * */
    chartInit () {
      let _this = this;
      if (window.goSamples) goSamples();  // init for these samples -- you don't need to call this
      let $MAKE = go.GraphObject.make;  // for conciseness in defining templates
      let icons = {
        user: "M967.86963 773.575111l-71.755852-71.604148 35.877926-35.764148c11.908741-11.870815 83.626667 59.733333 71.717926 71.604148l-35.877926 35.764148z m-208.402963 207.985778l-71.755852-71.604148 195.015111-193.080889 71.755852 71.566222-195.015111 193.118815zM646.371556 1024l27.382518-100.124444 71.111111 71.035259-98.493629 29.089185z m-34.247112-125.003852l-16.952888 56.471704c-45.397333 2.389333-104.903111 3.413333-160.919704 3.413333-265.367704 0-415.288889-20.555852-415.288889-119.845926 0-80.668444 61.288296-183.637333 272.042667-242.30874 50.479407-11.681185 75.548444-61.591704 30.53037-108.088889h0.379259c-58.785185-56.699259-97.848889-153.069037-97.848889-248.907852C224.06637 90.642963 318.122667 0 434.213926 0c116.091259 0 210.185481 90.718815 210.185481 239.691852 0 96.180148-39.367111 192.853333-98.455703 249.438815-44.145778 46.383407-19.418074 95.383704 30.492444 107.406222 151.021037 52.717037 215.684741 118.139259 215.684741 118.139259l-179.996445 184.32z",
        none: "",
        subFlow: "M391.716612 464.665471a171.551311 171.551311 0 0 1 0 85.207605l294.250262 170.41521a170.41521 170.41521 0 1 1-60.213374 96.568618l-293.114161-170.415209a170.41521 170.41521 0 1 1-6.816608-273.800437L625.7535 197.681643A170.41521 170.41521 0 1 1 796.168709 340.830419a169.279108 169.279108 0 0 1-113.610139-44.307954z",
        close: "M31.708 25.708c-0-0-0-0-0-0l-9.708-9.708 9.708-9.708c0-0 0-0 0-0 0.105-0.105 0.18-0.227 0.229-0.357 0.133-0.356 0.057-0.771-0.229-1.057l-4.586-4.586c-0.286-0.286-0.702-0.361-1.057-0.229-0.13 0.048-0.252 0.124-0.357 0.228 0 0-0 0-0 0l-9.708 9.708-9.708-9.708c-0-0-0-0-0-0-0.105-0.104-0.227-0.18-0.357-0.228-0.356-0.133-0.771-0.057-1.057 0.229l-4.586 4.586c-0.286 0.286-0.361 0.702-0.229 1.057 0.049 0.13 0.124 0.252 0.229 0.357 0 0 0 0 0 0l9.708 9.708-9.708 9.708c-0 0-0 0-0 0-0.104 0.105-0.18 0.227-0.229 0.357-0.133 0.355-0.057 0.771 0.229 1.057l4.586 4.586c0.286 0.286 0.702 0.361 1.057 0.229 0.13-0.049 0.252-0.124 0.357-0.229 0-0 0-0 0-0l9.708-9.708 9.708 9.708c0 0 0 0 0 0 0.105 0.105 0.227 0.18 0.357 0.229 0.356 0.133 0.771 0.057 1.057-0.229l4.586-4.586c0.286-0.286 0.362-0.702 0.229-1.057-0.049-0.13-0.124-0.252-0.229-0.357z"
        , free: "M608 768a64 64 0 0 1 64 64v64a64 64 0 0 1-64 64h-192a64 64 0 0 1-64-64v-64a64 64 0 0 1 64-64h192zM288 480a32 32 0 0 1 0 64H128v288l64-2.624V768l128 96-128 96v-64H128a64 64 0 0 1-64-64v-288a64 64 0 0 1 64-64h160z m224-128l160 128v64.192L512 672l-160-127.808V480l160-128z m384-224a64 64 0 0 1 64 64v288a64 64 0 0 1-64 64h-64v64l-128-96 128-96v61.376L896 480V192h-160a32 32 0 0 1 0-64h160z m-288-64a64 64 0 0 1 64 64v64a64 64 0 0 1-64 64h-192a64 64 0 0 1-64-64V128a64 64 0 0 1 64-64h192z"
      };
      _this.color.blueBrush = $MAKE(go.Brush, "Linear", { 0: "#00B4DB", 1: "#0083B0" });

      _this.myDiagram = $MAKE(go.Diagram, _this.chartId,  // must name or refer to the DIV HTML element
        {
          "toolManager.mouseWheelBehavior": go.ToolManager.WheelZoom,
          //拖动工具#是否能拖动链接
          "draggingTool.dragsLink": true,
          //拖动工具#是否启用网格对齐
          "draggingTool.isGridSnapEnabled": true,
          //链接工具#未链接的连接线是否有效
          //"linkingTool.isUnconnectedLinkValid": false,
          //链接工具#节点上的链接接口热区范围
          // "linkingTool.portGravity": 0,
          //再链接工具(换衬工具)#未链接的连接线是否有效
          "relinkingTool.isUnconnectedLinkValid": false,
          //再链接工具(换衬工具)#节点上的链接接口热区范围
          "relinkingTool.portGravity": 20,
          //再链接工具(换衬工具)#手动转移连接线端点：起点
          "LinkDrawn": showLinkLabel,  // this DiagramEvent listener is defined below
          "LinkRelinked": showLinkLabel,
          //"initialAutoScale":go.Diagram.Uniform(),
          //旋转工具#手柄定位
          /* "rotatingTool.handleAngle": 270,
           //旋转工具#手柄距离
           "rotatingTool.handleDistance": 30,
           //旋转工具#最小旋转角度
           "rotatingTool.snapAngleMultiple": 15,
           //旋转工具#捕捉角度
           "rotatingTool.snapAngleEpsilon": 15,*/
          //撤销工具#启用否
          "undoManager.isEnabled": false,
          //zoomToFit
          "isReadOnly": true
        }, {
        click: _this.diagramClickHandler
      }
      );

      _this.myDiagram.add(
        $MAKE(go.Node, "Auto",
          $MAKE(go.Shape, { fill: "lightgreen" }),
          $MAKE(go.Panel, "Horizontal",
            { margin: 8 },
            $MAKE(go.TextBlock,
              { text: '\uf030', font: '10pt FontAwesome' }),
            $MAKE(go.TextBlock, "an example using FontAwesome",
              { margin: new go.Margin(0, 0, 0, 2) })
          )
        )
      );
      //用来生成图标处理
      function geoFunc (geoname) {
        if (!geoname) return null;
        var geo = icons[geoname];
        if (geo === undefined) geo = icons["heart"];  // use this for an unknown icon name
        if (typeof geo === "string") {
          geo = icons[geoname] = go.Geometry.parse(geo, true);  // 填充每个几何图形
        }
        return geo;
      }

      //节点连接端口生成方法
      function makePort (name, align, spot, output, input) {
        var horizontal = align.equals(go.Spot.Top) || align.equals(go.Spot.Bottom);
        // the port is basically just a transparent rectangle that stretches along the side of the node,
        // and becomes colored when the mouse passes over it

        return $MAKE(go.Shape,
          {
            fill: "transparent",  // changed to a color in the mouseEnter event handler
            strokeWidth: 0,  // no stroke
            width: horizontal ? NaN : 8,  // if not stretching horizontally, just 8 wide
            height: !horizontal ? NaN : 8,  // if not stretching vertically, just 8 tall
            alignment: align,  // align the port on the main Shape
            stretch: (horizontal ? go.GraphObject.Horizontal : go.GraphObject.Vertical),
            portId: name,  // declare this object to be a "port"
            fromSpot: spot,  // declare where links may connect at this port
            fromLinkable: output,  // declare whether the user may draw links from here
            toSpot: spot,  // declare where links may connect at this port
            toLinkable: input,  // declare whether the user may draw links to here
            cursor: "pointer",  // show a different cursor to indicate potential link point
            mouseEnter: function (e, port) {  // the PORT argument will be this Shape
              if (!e.diagram.isReadOnly) port.fill = "rgba(255,0,255,0.5)";
            },
            mouseLeave: function (e, port) {
              port.fill = "transparent";
            },

          });
      }

      //图形节点选择器模板
      let nodeSelectionAdornmentTemplate =
        $MAKE(go.Adornment, "Auto",
          $MAKE(go.Shape, { fill: null, stroke: "deepskyblue", strokeWidth: 1.5, strokeDashArray: [4, 2] }),
          $MAKE(go.Placeholder)
        );
      //节点模板  双
      _this.myDiagram.nodeTemplate = $MAKE(go.Node, "Auto",
        //节点连接线端点定位点模板
        //go#Binding（结合）定义JSON数据来源名称    locatio n(未知):这里定义 loc
        // new go.Binding("figure", "figure"),
        {
          selectable: true,
          selectionAdornmentTemplate: nodeSelectionAdornmentTemplate,
          resizable: true,
          resizeObjectName: "PANEL",
          rotatable: false,
          isShadowed: true,
          shadowBlur: 8,
          shadowColor: 'rgba(0,0,0,0.1)',
          shadowOffset: new go.Point(0, 5)
          /*  fromLinkable: true,
            toLinkable: true,*/
        },

        new go.Binding("location", "loc", go.Point.parse).makeTwoWay(go.Point.stringify),
        //节点是否可选
        new go.Binding("visible", "state", function (state) {
          if (state === "unchecked") {
            return false
          } else {
            return true
          }
        }),
        new go.Binding("fill", "state", function (state) {
          return chartColor[state].fillColor
        }),
        new go.Binding("angle").makeTwoWay(),

        $MAKE(go.Panel, "Auto",
          //矩形面板
          {
            name: "PANEL",
            fromLinkable: true,
            toLinkable: true,
          },
          /** progress的状态，
           *   未执行：unexecuted                             宽度：2 、 颜色：#3a3e4d
           *   进行中：underway                              宽度：2 、 颜色：#3a3e4d
           *   完成：completed                               宽度：2 、 颜色：#4a8aff
           *   完成且相关：completedAndRelevant               宽度：3 、 颜色：#1a9d00
           *   驳回：reject                                  宽度：4 、 颜色：#ff2a44
           **/
          //new go.Binding("figure", "figure"),
          new go.Binding("desiredSize", "size", go.Size.parse).makeTwoWay(go.Size.stringify),

          //矩形面板
          $MAKE(go.Shape, "Rectangle",  // 形状  Rectangle（矩形）、RoundedRectangle（圆角矩形），Ellipse（椭圆形），Triangle（三角形），Diamond（菱形），Circle（圆形）等
            {
              //portId: "", // 默认端口：如果链路数据上没有点，则使用最近的一端
              // fromLinkable: true,
              // toLinkable: true,
              //cursor: "pointer",
              //fill: "#FFF",  // default color
              strokeWidth: 1,
              //stroke: 'rgba(0,0,0,0.4)'
            },
            /* new go.Binding('strokeWidth','type',function(state){

             }),  //边框宽*/
            new go.Binding("cursor", "state", function (state) {
              if (state === "disable") {
                return "no-drop"
              } else {
                return "pointer"
              }
              //no-drop
            }),
            //new go.Binding('stroke'),       //边框颜色
            new go.Binding("figure"),       //图形
            new go.Binding("fill", "state", function (state) {
              return chartColor[state].fill
            }),
            new go.Binding('strokeWidth', 'state', function (state) {
              return chartColor[state].strokeWidth
            }),  //边框宽
            //图形填充
            new go.Binding("stroke", 'state', function (state) {
              return chartColor[state].borderColor
            })
          ),
          $MAKE(go.Shape, {
            margin: 4,
            strokeWidth: 0,
            width: 20,
            alignment: go.Spot.TopRight,
            height: 20,
          },

            new go.Binding("geometry", "geo", geoFunc),
            new go.Binding("fill", "state", function (state) {
              return chartColor[state].fillColor
            }) //'#000'
          ),

          //文本看板
          $MAKE(go.TextBlock,
            {
              font: "12px 微软雅黑, Microsoft Yahei, PingFang SC ,Droid Sans",
              //margin: 4,
              //alignment: go.Spot.BottomRight,
              //maxSize: go.Size(80, NaN),
              wrap: go.TextBlock.WrapFit,
              textAlign: "left",
              editable: false
            },
            new go.Binding("font", "reFont", function (reFont) {
              return reFont
            }),
            new go.Binding("text"),
            new go.Binding("maxSize", "type", (type) => {
              if (type === 'subflow' || type === 'manual') {
                return new go.Size(60, NaN)
              }
            }),
            new go.Binding("stroke", "state", function (state) {
              return chartColor[state].fontColor
            }),
            new go.Binding("alignment", "type", (type) => {
              if (type === 'end' || type === 'start') {
                return go.Spot.Center
              } else {
                return go.Spot.BottomLeft
              }
            }),
            new go.Binding("margin", "type", (type) => {
              if (type === 'end' || type === 'start') {
                return 0
              } else {
                return 5
              }
            }),
          ),
        ),
        makePort("T", go.Spot.Top, go.Spot.TopSide, true, true),
        makePort("L", go.Spot.Left, go.Spot.LeftSide, true, true),
        makePort("R", go.Spot.Right, go.Spot.RightSide, true, true),
        makePort("B", go.Spot.Bottom, go.Spot.BottomSide, true, true),
        {

          click: _this.nodeClickHandler,
          contextClick: _this.contextClickHandler,
          doubleClick: _this.nodeDoubleClickHandler
        }
      );
      _this.myDiagram.linkTemplate = $MAKE(go.Link, {
        routing: go.Link.AvoidsNodes,
        curve: go.Link.JumpOver,
        corner: 6,
        toShortLength: 4,
        relinkableFrom: false,
        relinkableTo: false,
        reshapable: false,
        resegmentable: false,
        // mouse-overs subtly highlight links:
        selectionAdorned: false
      },
        // new go.Binding("visible", "state", function (state) {
        //     if(state==="unchecked"){
        //         return false
        //     }else{
        //         return true
        //     }
        // }),
        new go.Binding("points").makeTwoWay(),
        /*  new go.Binding("fromEndSegmentLength",'fromLength', function (fromLength) {
              return fromLength ? 20 : fromLength;
          }),
          new go.Binding("toEndSegmentLength", 'toLength',function (toLength) {
              return toLength ? 20 : toLength;
          }),*/
        $MAKE(go.Shape,  // the highlight shape, normally transparent
          { isPanelMain: true, strokeWidth: 8, stroke: "transparent", name: "HIGHLIGHT" }),

        $MAKE(go.Shape,  // the link path shape
          { isPanelMain: true },
          new go.Binding("strokeWidth", "state", function (state, obj) {
            if (state === "checked") {
              return 2
            } else {
              return 1
            }

          }),
          new go.Binding("stroke", "state", function (state, obj) {
            if (state === "checked") {
              return '#67C23A'
            } else {
              return '#999'
            }

          }),
        ),

        $MAKE(go.Shape, {
          graduatedStart: 0,
          fromArrow: 'x',
          scale: 2.4,
          stroke: "#FFF",
          visible: false,
          strokeWidth: 1.8,
          segmentIndex: 0,
          alignmentFocus: go.Spot.Center,
          background: 'red'
        },
          new go.Binding("visible", "progress", function (progress) {
            return progress === 'reject'
          }),
        ),
        $MAKE(go.Shape,  // the arrowhead
          { toArrow: "standard" },
          new go.Binding("fill", "state", function (state, obj) {
            if (state === "checked") {
              return '#67C23A'
            } else {
              return '#999'
            }
          }),
          new go.Binding("stroke", "state", function (state, obj) {
            if (state === "checked") {
              return '#67C23A'
            } else {
              return '#999'
            }
          }),
          new go.Binding("strokeWidth", "state", function (state) {
            if (state === "checked") {
              return 2
            } else {
              return 1
            }
          }),
        ),
        $MAKE(go.Panel, "Auto",  // the link label, normally not visible
          { visible: false, name: "LABEL", segmentIndex: 2, segmentFraction: 0.5 },
          new go.Binding("visible", "visible").makeTwoWay(),
          /*$MAKE(go.Shape, "RoundedRectangle",  // the label shape
              {fill: "#F8F8F8", strokeWidth: 0}),*/
          /*$MAKE(go.TextBlock, "Yes",  // the label
              {
                  textAlign: "center",
                  font: "10pt helvetica, arial, sans-serif",
                  stroke: "#333333",
                  editable: true
              },
              new go.Binding("text").makeTwoWay())*/
        )
      );
      //禁用键盘监听事件
      _this.myOverview = $MAKE(go.Overview, 'thumbnail' + _this.chartId, { observed: _this.myDiagram, contentAlignment: go.Spot.Center });
      _this.myDiagram.commandHandler.doKeyDown = function () {
        var e = _this.myDiagram.lastInput;
        var control = e.control || e.meta;
        var key = e.key;
        if (control && (key === 'Z' || key === 'Y')) return;
        if (key === 'Del' || key === 'Backspace') return;
        go.CommandHandler.prototype.doKeyDown.call(this);
      };

      function showLinkLabel (e) {
        var label = e.subject.findObject("LABEL");
        if (label !== null) label.visible = (e.subject.fromNode.data.category === "Conditional");
      }


      //图表是否加载
      this.isLoadChart = false;
    },
  }
}
</script>

<style lang="scss" scoped>
@import "~@/platform/assets/scss/mixi.scss";

::v-deep {
  .process-shell-step-selecter {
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
      height: 600px;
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
      height: 600px;
      width: 1000px;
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
  }
}
::v-deep :focus {
  outline: 0;
}
</style>
