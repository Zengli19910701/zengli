<template>
  <!--流程办理容器 垂直布局-->
  <section class="process-shell center-screen"
           v-loading="!nodeInfo">
    <hand-over-dialog ref="HandOverDialog"></hand-over-dialog>
    <more-settings ref="moreSettings"></more-settings>
    <Preset-Routes ref="stepSelecter"></Preset-Routes>
    <Preset-Info ref="presetInfo"></Preset-Info>
    <header v-if="nodeInfo"
            :class="{'tabs-header':isTabs}">
      <el-row>
        <el-col :span="12"
                class="text-align-left processShell__header-title">
          <h4>
            <i class="fa fa-pencil-square-o"></i>
            <span v-if="!customTitle"
                  class="text">{{isCreateMode?nodeInfo.flow.name:nodeInfo.flow.flowNo}}</span>
            <span v-if="customTitle"
                  class="text">{{customTitle}}</span>
          </h4>
        </el-col>
        <el-col :span="12"
                class="process-shell__btnBox">
          <template v-for="(btn,index) in btns">
            <el-button :type="btn.type"
                       v-if="isDisplayByOperations(btn.operations)"
                       :key="'topBtn'+index"
                       @click="customBtnClick(btn)">{{btn.name}}
            </el-button>
          </template>
          <el-divider v-if="btns.length>0"
                      direction="vertical"></el-divider>
          <el-button v-if="upDateBtnVisible"
                     type="primary"
                     plain
                     @click="updateHandler()">保存
          </el-button>
          <el-divider v-if="upDateBtnVisible"
                      direction="vertical"></el-divider>
          <!--                    v-if="taskState.cancelReceive"-->
          <el-button v-if="taskState.cancelReceive"
                     @click="cancelAcceptHandler()">取消接收
          </el-button>
          <!--                    v-if="taskState.receive"-->
          <el-button v-if="taskState.receive"
                     type="primary"
                     @click="acceptHandler()">接收
          </el-button>
          <!--                    v-if="taskState.completed"-->
          <el-button v-if="taskState.completed"
                     type="success"
                     @click="completedHandler()">办理完毕
          </el-button>
          <!--                    v-if="taskState.reject"-->
          <el-button v-if="taskState.reject"
                     type="danger"
                     @click="rejectClickHandler">驳回
          </el-button>
          <!--                    v-if="taskState.handOver"-->
          <el-button v-if="taskState.handOver"
                     type="success"
                     @click="transferHandler()">转交
          </el-button>
          <el-button v-if="saveBtnVisible"
                     type="primary"
                     @click="saveHandler()">保存
          </el-button>
          <el-divider direction="vertical"></el-divider>
          <el-button v-if="nodeInfo.allowPresetRoute"
                     type="primary"
                     plain
                     @click="selectStepClick">预设流程</el-button>
          <el-button @click="viewPresetInfo">查看流程</el-button>
          <el-button type="info"
                     plain
                     @click="moreClickHandler"
                     style="margin-right: 10px"
                     icon="el-icon-more"></el-button>
        </el-col>
      </el-row>
    </header>
    <main v-if="nodeInfo">
      <ul class="menu-box"
          v-if="!isTabs">
        <li v-for="(item,index) in elements"
            :class="getMenuActive(item)"
            :key="'menuItem'+index"
            @click="menuSelectHandle(item.index,item)">
          <el-button type="text">
            <i :class="item.icon"></i>
            {{item.name}}
          </el-button>
        </li>
      </ul>
      <ul class="menu-box-2"
          v-else>
        <li v-for="(item,index) in elements"
            :class="{active:currentTab===item.id}"
            @click="tabClickHandle(item.index,item)"
            :key="'menuItem'+index">
          <i :class="item.icon"></i>
          {{item.name}}
        </li>
      </ul>
      <!-- <ul class="menu-box-2"
          v-if="!isTabs">
        <li v-for="(item,index) in elements"
            :class="getMenuActive(item)"
            :key="'menuItem'+index"
            @click="menuSelectHandle(item.index,item)">
          <i :class="item.icon"></i>
          {{item.name}}
        </li>
      </ul>
      <ul class="menu-box-3"
          v-else>
        <li v-for="(item,index) in elements"
            :class="getMenuActive(item)"
            :key="'menuItem'+index"
            @click="menuSelectHandle(item.index,item)">
          <i :class="item.icon"></i>
          {{item.name}}
        </li>
      </ul> -->
      <div class="center-box"
           :class="{'tab-box':isTabs}"
           :style="{backgroundColor:isTabs?'#FFF':'initial'}"
           ref="processShellMain"
           @scroll="mainScrollHandler">
        <div :class="isTabs?`content-box-1`:`content-box`">
          <!--业务办理-->

            <component :is="isCard"
                       :class="{'module-box':isTabs}"
                       v-show="!isTabs || currentTab === 'BusinessHandling'"
                       id="BusinessHandling"
                       ref="BusinessHandling">
              <!-- <el-card id="BusinessHandling"
                     ref="BusinessHandling"> -->
              <div class="custom-card-header"
                   v-if="!isTabs">
                <i class="aceicon aceicon-snippets"></i>
                <p>业务办理</p>
              </div>
              <div style="padding: 15px">
                <component :is="fromUrl"
                           v-if="formExists"></component>
              </div>
              <!-- </el-card> -->
            </component>

          <!--办理结果-->
          <!--                    v-if="nodeInfo.workResultOptions!=undefined && workResultOptions.length>0"-->
          <!-- <el-card v-if="nodeInfo.workResultOptions && nodeInfo.workResultOptions.length > 0 && !isCreateMode"
                   id="HandlingResult"
                   ref="HandlingResult"> -->

            <component :is="isCard"
                       id="HandlingResult"
                       v-show="!isTabs || currentTab==='HandlingResult'"
                       ref="HandlingResult"
                       v-if="nodeInfo.workResultOptions && nodeInfo.workResultOptions.length > 0 && !isCreateMode">
              <div class="custom-card-header" v-if="!isTabs">
                <i class="fa fa-check-square-o"></i>
                <p>办理结果</p>
              </div>
              <div class="results-box">
                <h4 v-if="nodeInfo.workResultPrompt">{{nodeInfo.workResultPrompt}}</h4>
                <el-checkbox-group size="small"
                                   v-model="workResultOptions">
                  <!--办理结果选择-->
                  <el-checkbox border
                               v-for="(item,index) in nodeInfo.workResultOptions"
                               @change="resultChangeHandler(item)"
                               :key="'WorkResult'+index"
                               :label="item"
                               :value="item">
                  </el-checkbox>
                </el-checkbox-group>
              </div>
            </component>
          <!-- </el-card> -->
          <!--意见评论-->
            <comments id="Comments"
                      ref="Comments"
                      v-show="!isTabs || currentTab === 'Comments'"
                      :isCard='isCard'
                      :is-tabs="isTabs"
                      :class="{'module-box':isTabs}"
                      v-if="!isCreateMode && config.showComments == true"></comments>

          <!--办理过程-->

            <component :is="isCard"
                       :class="{'module-box':isTabs}"
                       v-show="!isTabs || currentTab === 'HandlingProcess'"
                       id="HandlingProcess"
                       ref="HandlingProcess">
              <!-- <el-card id="HandlingProcess"
                     ref="HandlingProcess"> -->
              <div class="custom-card-header" v-if="!isTabs">
                <i class="fa fa-random"></i>
                <p>办理过程</p>
              </div>
              <el-tabs v-model="activeTab"
                       tab-position="left"
                       @tab-click="processTabsClickHandler">
                <!--                       v-model="activeName" @tab-click="handleClick"-->
                <el-tab-pane label="流程图"
                             name="tab1"
                             v-if="config.showFlowChart == true">
                  <flow-chart ref="flowChart"></flow-chart>
                </el-tab-pane>
                <el-tab-pane class="process-list"
                             label="流程列表"
                             name="tab2">
                  <div class="process-list__table-box">
                    <el-table default-expand-all
                              v-loading="deliversLoading"
                              stripe
                              :data="processAllList"
                              style="width: 100%"
                              :span-method="objectSpanMethod"
                              row-key="id">
                      <el-table-column label="步骤名称"
                                       default-expand-all
                                       header-align="left"
                                       prop="nodeName"
                                       width="200"
                                       fixed="left"
                                       align="left"
                                       show-overflow-tooltip>
                      </el-table-column>
                      <el-table-column label="办理人"
                                       default-expand-all
                                       header-align="left"
                                       fixed="left"
                                       align="left"
                                       show-overflow-tooltip>
                        <template slot-scope="slot">
                          {{slot.row.hostRealName}}
                          <span v-if="slot.row.deliverNodeNames"
                                style="color: #0eb182;font-weight: bold">
                            （主办人）
                          </span>
                        </template>
                      </el-table-column>
                      <el-table-column label="办理意见"
                                       default-expand-all
                                       header-align="left"
                                       fixed="left"
                                       min-width="300px"
                                       align="left"
                                       show-overflow-tooltip>
                        <template slot-scope="slot"
                                  v-if="slot.row.endTime">
                          <span v-if="slot.row.deliver&&slot.row.deliver.deliverInfo.opinion">
                            {{slot.row.deliver.deliverInfo.opinion}}
                          </span>
                        </template>
                      </el-table-column>
                      <el-table-column label="办理状态"
                                       prop="endTime"
                                       default-expand-all
                                       header-align="left"
                                       fixed="left"
                                       align="left"
                                       show-overflow-tooltip>
                        <template slot-scope="slot">
                          <span v-if="slot.row.endTime">
                            已分发
                          </span>
                          <span v-else-if="slot.row.state === 'WORKING'"
                                style="color:#4a8aff">
                            办理中
                          </span>
                          <span v-else-if="slot.row.state === 'UN_CLAIM'"
                                style="color:orange">
                            未接收
                          </span>
                          <span v-else
                                style="color:red">
                            未阅读
                          </span>
                        </template>
                      </el-table-column>
                      <el-table-column label="办结时间"
                                       prop="endTime"
                                       default-expand-all
                                       header-align="left"
                                       fixed="left"
                                       align="left"
                                       show-overflow-tooltip>
                        <template slot-scope="slot">
                          <span v-if="slot.row.endTime">
                            {{slot.row.endTime}}
                          </span>
                        </template>
                      </el-table-column>

                      <el-table-column label="转向步骤"
                                       default-expand-all
                                       header-align="left"
                                       fixed="left"
                                       align="left"
                                       show-overflow-tooltip>
                        <template slot-scope="slot">
                          <span v-if="slot.row.deliverNodeNames">
                            {{slot.row.deliverNodeNames}}
                          </span>
                          <span v-if="!slot.row.deliverNodeNames&&slot.row.endTime">
                            非主办人
                          </span>
                        </template>
                      </el-table-column>
                    </el-table>
                  </div>
                  <div class="footer"
                       style="margin-top: 12px">
                    <el-pagination @size-change="getAllDelivers"
                                   @current-change="getAllDelivers"
                                   background
                                   :current-page.sync="processAllListCurrent"
                                   :page-size.sync="processAllListSize"
                                   layout="prev, pager, next,sizes"
                                   :total="processAllListTotal">
                    </el-pagination>
                  </div>
                </el-tab-pane>
              </el-tabs>
              <!-- </el-card> -->
            </component>
        </div>
      </div>
      <!--   驳回Dialog显示 -->
      <el-dialog title="驳回"
                 :close-on-click-modal="false"
                 :visible.sync="rejectShowFlag"
                 @close="rejectCloseHandler"
                 v-loading="rejectLoading"
                 custom-class="custom-form-dialog"
                 width="700px"
                 append-to-body>
        <el-form size="medium"
                 ref="rejectForm"
                 label-width="85px">
          <el-row>
            <el-col :span="24">
              <!--                                    v-if="nodeInfo.allowMultipleSelection === 1"-->
              <el-form-item label="驳回步骤"
                            prop="stepIds"
                            class="hand-over-form-item">
                <!-- 驳回类型为0:驳回到第一步 -->
                <template v-if="rejectToType===0">
                  <span>驳回到第一步:</span>
                  <p class="step-item reject-step"
                     style="padding:0 10px">
                    <el-tag>
                      {{rejectStepList.nodeName}}
                    </el-tag>
                  </p>
                </template>
                <template v-if="rejectToType===1">
                  <p style="font-size: 12px;">驳回到上一步:</p>
                  <el-checkbox-group v-if="nodeInfo.allowConfigReject"
                                     v-model="rejectSteps"
                                     size="small">
                    <el-checkbox v-for="(rejectStep,index) in rejectStepList"
                                 rejectListData
                                 :key="'stepCheck'+rejectStep.taskId"
                                 border
                                 style="margin:0 15px 5px 0"
                                 :label="rejectStep.taskId"
                                 @change="rejectStepSelectHandler(rejectStep,index)">
                      {{rejectStep.nodeName||'无名称'}}
                    </el-checkbox>
                  </el-checkbox-group>
                  <p v-else
                     v-for="(rejectStep,index) in rejectStepList"
                     :key="'rejectStep'+index"
                     class="deliver-step-item">
                    <span style="color: #0eb182;font-weight: bold">{{rejectStep.nodeName||'无名称'}}</span>
                  </p>
                </template>

                <template v-if="rejectToType===2"
                          v-for="(rejectBranch,index) in rejectStepList">
                  <p style="font-size: 12px;">驳回到任务分支 {{index+1}}：</p>
                  <el-radio-group v-model="rejectSteps[index]"
                                  size="small">
                    <el-radio v-for="rejectStep in rejectBranch"
                              rejectListData
                              :key="'stepCheck'+rejectStep.taskId"
                              border
                              style="margin:0 15px 5px 0"
                              :label="rejectStep.taskId"
                              @change="rejectStepSingleHandler(rejectStep,index)">
                      {{rejectStep.nodeName||'无名称'}}
                    </el-radio>
                  </el-radio-group>
                </template>
              </el-form-item>

            </el-col>
            <el-col :span="24">
              <el-form-item label="驳回原因"
                            prop="opinion">
                <el-input type="textarea"
                          v-model="rejectData.rejectReason"
                          placeholder="驳回原因"
                          :rows="4"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <!--选择人员-->
        <span slot="footer"
              class="dialog-footer">
          <el-button @click="rejectShowFlag=false">取消</el-button>
          <el-button type="primary"
                     @click="rejectHandler">确定</el-button>
        </span>
      </el-dialog>

      <!--   办理完毕Dialog显示   -->
      <el-dialog title="办理完毕"
                 :close-on-click-modal="false"
                 :visible.sync="completedShowFlag"
                 width="400px"
                 append-to-body>
        <el-form :model="completedDataForm"
                 ref="completedDataForm"
                 label-width="70px">
          <el-row>
            <el-col :span="24">
              <el-form-item label="办理意见"
                            prop="opinion">
                <el-input type="textarea"
                          v-model="deliverInfo.opinion"
                          placeholder="办理意见"
                          :rows="4"></el-input>
              </el-form-item>
            </el-col>
          </el-row>
        </el-form>
        <span slot="footer"
              class="dialog-footer">
          <el-button @click="completedShowFlag=false">取消</el-button>
          <el-button type="primary"
                     @click="beforeCompleted">确定</el-button>
        </span>
      </el-dialog>
      <!--   办理完毕Dialog显示 END -->
    </main>

  </section>
</template>
<script>
import config from "@/platform.config.js"
import selectUserForAll from '@/platform/common/components/select/SelectUserForAll'

//   reqAllHandingProcessByTaskId  reqListProcessTasksByBusinessKey  reqListProcessTasksByTaskId   reqTaskProcesses  reqRejectWork  reqListTasksRejectTo
import {
  reqAllHandingProcessByTaskId,
  reqClaimTask,
  reqDeliverWork,
  reqListProcessTasksByBusinessKey,
  reqListProcessTasksByTaskId,
  reqListTasksRejectTo,
  reqNextStepsByNodeId,
  reqNextStepsByTaskId,
  reqNodeInfoByFlowCode,
  reqNodeInfoByFormId,
  reqNodeInfoByTaskId,
  reqRejectWork,
  reqRevokeClaimTask,
  reqTaskProcessByBusinessKey,
  reqTaskProcessByTaskId,
} from '@/platform/api/bpm'

import { isObjectValueEqual } from "@/platform/utils";

import comments from "./components/Comments";
import flowChart from "./components/FlowChart"
import MoreSettings from "./components/MoreSettings"
import PresetRoutes from "./components/PresetRoutes";
import HandOverDialog from './components/HandOverDialog'
import PresetInfo from "./components/PresetInfo";
export default {
  name: "ProcessShell",
  components: {
    selectUserForAll,
    comments,
    flowChart,
    MoreSettings,
    PresetRoutes,
    HandOverDialog,
    PresetInfo
  },
  data () {
    return {
      //是否是选项卡布局
      isTabs: !!config.processShellOption.isTabs,
      //容器的相关配置
      config: config.processShellOption,
      //选项卡模式下，当前标签
      currentTab:"BusinessHandling",
      //流程实例ID flowInstanceId
      btns: [],
      flowId: '',
      //存在的模块
      module: [],
      //模块Dom属性
      moduleDomAttr: null,
      menuOffsetRight: 0,
      //任务发起后 保存按钮是否可见
      upDateBtnVisible: false,
      //全局加载层
      globalLoading: null,
      //保存按钮是否可见
      saveBtnVisible: false,
      cascaderTitle: "",
      currentFormId: "",
      fromUrl: "",
      //关注工作
      focusWork: true,
      formExists: false,
      renderForm: null,
      taskId: "",
      formId: "",
      flowCode: "",
      userPage: {
        id: '',
        userId: '',
        wfdId: '',
        pageCode: '',
        pageSize: 10
      },
      defaultPageLabel: '',
      posCount: 0,
      spanArr: [],
      //图表初始化loading层
      chartOnload: false,
      currentTaskId: ''
      //驳回步骤的双向绑定数据
      , rejectSteps: [],
      //当前tab页索引
      currentMenuIndex: 1,
      disabledOperations: [],
      currentNodeId: '',
      // 转交
      radio: null,
      //驳回弹窗显示
      rejectShowFlag: false,
      // 取消接收
      cancelAcceptShowFlag: false,
      cancelAcceptDataForm: {
        opinion: ''
      },
      //转交数据
      deliverInfo: {
        taskId: '',
        opinion: '',
        workResultOptions: [],
        operationType: 0,
        //转交节点
        deliverNodes: []
      },
      //图表节点鼠标进入显示
      chartNodeInfoIsShow: false,
      //图表节点鼠标点击显示
      chartDeliverInfoIsShow: false,
      // 办理完毕
      completedShowFlag: false,
      // 成员意见列表
      completedDataForm: {
        opinion: ''
      },
      //转交步骤
      deliversInfo: null,
      // 我的附言
      postComment: '',
      // 提醒查看人数:
      reminderNum: 0
      , reminderList: []
      //当前任务详情
      , nodeInfo: null
      //是否是失败状态
      , nodeInfoInitError: false
      , deliverNodeIndex: 0
      //驳回数据
      , rejectData: {
        //驳回原因
        rejectReason: '',
        //当前任务ID
        taskId: '',
        //驳回到的步骤
        taskRejectTos: []
      }
      //加载中
      , pageLoad: false
      //任务状态
      , taskState: {
        //接受
        receive: false,
        //取消接收
        cancelReceive: false,
        //办理完毕
        completed: false,
        //转交
        handOver: false
      },
      //是否是创建人模式  默认为false  传入了 formId flowCode
      isCreatorMode: false,
      //是创建模式   默认为false  传入了flowCode
      isCreateMode: false,
      //是否是办理模式  默认false  传入了taskId
      isManagementMode: false,
      handOverCallback: null
      , handingProcesses: null
      , delivers: null
      //驳回步骤列表
      , rejectStepList: []
      //驳回类型
      , rejectToType: 0
      //驳回线路对象
      , rejectObj: []
      //办理过程tabs 的当前tab
      , activeTab: 'tab1'
      //当前正在执行步骤索引
      , underwayStepIndex: null
      //图表节点点击事件 节点ID nodeId
      , chartClickNodeId: ''
      //图表节点点击事件 节点名称 NodeName
      , chartClickNodeName: ''
      //指定节点的转交信息列表  分页当前页
      , deliverInfoPagingCurrent: 1
      //选择人员，当前选定的人员类型
      , currentSelectedUserType: 0
      //流程列表
      , processAllList: []
      //流程列表分页大小
      , processAllListSize: 10
      //流程列表当前页
      , processAllListCurrent: 1
      //流程列表总页数
      , processAllListTotal: 0
      //指定步骤的转交信息模块 加载
      , stepDeliversLoading: false
      , deliversLoading: false
      , rejectLoading: false
      //办理结果选项
      , workResultOptions: []
      //自定义标题
      , customTitle: ''
      , elements: []
      , currentMainScrollTop: 0
      , presetRouteShow: false

    }
  },
  provide () {
    return {
      processShell: this,
    }
  },

  inject: ["reload", "closeCurrentTab"],
  computed: {
    isCard () {
      return this.isTabs ? 'div' : 'ElCard'
    },
    mainTabs: {
      get () {
        return this.$store.state.common.mainTabs
      },
      set (val) {
        this.$store.commit('common/updateMainTabs', val)
      }
    },

    documentClientWidth: {
      get () {
        return this.$store.state.common.documentClientWidth
      }
    },
  },
  props: {},
  mounted () {
    this.menuOffsetRight = (this.documentClientWidth - 250) * 0.08;

  },
  watch: {
    documentClientWidth (val, oldval) {
      if (val < 1280) return;
      this.menuOffsetRight = (val - 250) * 0.08
    }
  },
  updated () {
  },
  created () {
    //页面初始化
    this.init();
    //获取任务进度列表
    this.isFocusWork();
    if (!this.config) {
      this.config = {};
      this.config.mustComment = false;
      this.config.showFlowChart = true;
      this.config.showComments = true;
    }
    //this.activeTab = this.config.showFlowChart?"tab1":"tab2"
  },
  beforeRouteUpdate (to, from, next) {
    next();
  },
  methods: {
    viewPresetInfo () {
      console.log("111")
      this.$refs.presetInfo.init()
    },
    allowPresetRoute () {
      this.nodeInfo.flow.model.nodes.forEach((node) => {
        if (node.id === this.nodeInfo.id) {
          if (node.allowPresetRoute) {
            this.presetRouteShow = true
          }
        }
      })
    },
    selectStepClick () {
      this.$refs.stepSelecter.init()
    },
    getMenuActive (item) {
      if (this.currentMainScrollTop >= item.scrollTop && this.currentMainScrollTop < item.scrollBottom) {
        return "active"
      } else {
        return ""
      }
    },
    moreClickHandler () {
      this.$nextTick(() => {
        this.$refs.moreSettings.init()
      });

    },
    rename (title) {
      this.customTitle = title;
    },
    getStepAuth () {
      return this.processShell.nodeInfo.availableOperations
    },
    isDisplayByOperations (operations) {
      let isDisplay = false;
      //如果按钮没有操作配置  显示
      if (!operations.length) return true;
      //如果按钮有操作配置 但是该步骤没有操作权限  不显示
      if (!this.nodeInfo.availableOperations.length && operations.length) return false;
      //遍历按钮的操作配置  TMD真绕
      operations.forEach((item) => {
        //在该步骤的操作权限里找相关的操作
        let index = this.nodeInfo.availableOperations.indexOf(item);
        //如果有相关的操作
        if (index !== -1) {
          isDisplay = true;
        }
      });
      return isDisplay
    },
    /** 创建自定义按钮
     * @param {Object,Array} options - 自定义按钮选项
     * @param {String} options[].type - 按钮类型，决定了按钮的样式
     * @param {String} options[].name - 按钮名称
     * @param {String} options[].eventName - 按钮点击事件名称
     * @param {String} options[].callback - 按钮点击事件执行回调
     * @param {Array}  options[].operations - 操作集合
     * @param {String} options.type - 按钮类型，决定了按钮的样式
     * @param {String} options.name - 按钮名称
     * @param {String} options.eventName - 按钮点击事件名称
     * @param {String} options.callback - 按钮点击事件执行回调
     * @param {Array}  options.operations - 操作集合
     * */
    createButton (options) {
      if (options instanceof Array) {
        options.forEach((option, index) => {
          this.btns.push({
            type: option.type ? option.type : '',
            name: option.name ? option.name : '按钮' + (index + 1),
            eventName: option.eventName,
            operations: options.operations ? options.operations : [],
            callback: option.callback ? option.callback : null
          })
        })
      } else {
        this.btns.push({
          type: options.type ? options.type : '',
          name: options.name ? options.name : '按钮',
          eventName: options.eventName,
          operations: options.operations ? options.operations : [],
          callback: options.callback ? options.callback : null
        })
      }
    },
    customBtnClick (btnObj) {
      this.$emit(btnObj.eventName, this.nodeInfo.availableOperations);
      if (btnObj.callback !== null) {
        btnObj.callback();
      }
    },
    resultChangeHandler (val) {
      if (this.workResultOptions.length > this.nodeInfo.maxSelResult) {
        let hasVal = this.workResultOptions.indexOf(val);
        if (hasVal !== -1) {
          this.workResultOptions = this.workResultOptions.filter(item => item !== val);
          this.$message({
            type: 'warning',
            message: '办理结果最多选择' + this.nodeInfo.maxSelResult + '个！'
          })
        }
      }

    },
    //main 标签鼠标滚动事件
    mainScrollHandler (e) {
      this.currentMainScrollTop = e.target.scrollTop;
    },
    // 验证办理结果选择情况
    // 确认没有问题  带上办理结果请求nextStep
    validWorkResults () {
      let result = {
        type: true,
        message: '验证成功!'
      };
      //this.transferDataForm
      //结果长度小于最小结果长度
      if (this.workResultOptions.length < this.nodeInfo.minSelResult) {
        result = {
          type: false,
          message: '办理结果至少需要选择' + this.nodeInfo.minSelResult + '个！'
        }
      }
      return result
    },

    // 判断是否关注此流程
    // 返回 data.isFocus
    isFocusWork () {
      let formId = this.formId ? this.formId : this.currentFormId
      if (((this.flowCode == null || this.flowCode === '')
        && (formId == null || formId === '')) || (this.currentTaskId == null || this.currentTaskId === '')) {
        return
      }
      this.$http({
        url: this.$http.adornWorkFlowUrl("bpm/isFocusWork"),
        method: "get",
        params: this.$http.adornParams({
          'flowCode': this.flowCode,
          'formId': formId,
          'taskId': this.currentTaskId
        })
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.focusWork = data.isFocus
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },

    updateHandler () {
      this.$emit("beforeUpdate", this.nodeInfo.availableOperations)
    },
    //保存按钮触发事件
    saveHandler () {
      //触发保存事件
      this.$emit('beforeSave', this.reloadPage);
    },
    //驳回窗口关闭回调方法
    rejectCloseHandler () {
      this.rejectData = {
        //驳回原因
        rejectReason: '',
        //当前任务ID
        taskId: '',
        //驳回到的步骤
        taskRejectTos: []
      }
    },
    //获取已注册组件
    loadedComponents () {
      var loaded = [];
      var components = this.$options.components;
      for (var key in components) {
        loaded.push(key);
      }
      return loaded;
    },
    //判断组件是否存在
    componentExists (component) {
      let components = this.loadedComponents();
      let str = component;
      str = str.replace(str[0], str[0] ? str[0].toUpperCase() : '');
      if (components.indexOf(str) !== -1) {
        return true;
      }
      return false;
    },
    //关闭当前Tab页面
    configChangeHandler (val) {

    },
    closePage () {
      this.closeCurrentTab()
    },

    getUserPage (flowCode) {
      this.$http({
        url: this.$http.adornWorkFlowUrl('bpm/wfdUserPage/' + flowCode),
        method: 'get'
      }).then(({ data }) => {
        this.userPage = data.userPage;
        this.activeTab = this.config.showFlowChart ? this.userPage.pageCode : "tab2";
        this.processAllListSize = this.userPage.pageSize;
        if (this.activeTab === 'tab2') {
          //请求数据
          this.getAllDelivers()
        }
      })
    },
    getSpanArr (data) {
      this.spanArr = []
      for (var i = 0; i < data.length; i++) {
        if (i === 0) {
          this.spanArr.push(1);
          this.posCount = 0
        } else {
          // 判断当前元素与上一个元素是否相同
          if (data[i].nodeName === data[i - 1].nodeName) {
            this.spanArr[this.posCount] += 1;
            this.spanArr.push(0);
          } else {
            this.spanArr.push(1);
            this.posCount = i;
          }
        }
      }
    },
    objectSpanMethod ({ row, column, rowIndex, columnIndex }) {
      if (columnIndex === 0) {
        const _row = this.spanArr[rowIndex];
        const _col = _row > 0 ? 1 : 0;
        return {
          rowspan: _row,
          colspan: _col
        }
      }
    },
    //办理过程内容选项卡单击处理程序
    processTabsClickHandler (data) {
      let tabName = data.paneName;
      //如果是tab2 流程列表
      if (tabName === 'tab2') {
        //请求数据
        this.getAllDelivers()
      }
    },
    getDisabled (operationName) {
      // 根据办理人、禁用操作资源判断是否操作资源是否被禁用
      if (this.nodeInfo.availableOperations) {
        let isD = this.nodeInfo.availableOperations.indexOf(operationName) === -1;
        return isD
      }
    },
    getStepByArr (arr) {
      var str = '';
      for (var i = 0; i < arr.length; i++) {
        str += (arr[i].name + '、');
      }
      return str
    },
    getNodeInfoByParams () {
      if (this.taskId) {
        //判断是否传入taskId
        this.isManagementMode = true;
        this.currentTaskId = this.taskId;
        //使用taskId请求nodeInfo
        this.getNodeInfoByTaskId(() => {
          this.setTaskState();
          this.getUserPage(this.flowCode);
          //获取是否已经关注
          this.isFocusWork();
          //获取意见评论内容
          this.$nextTick(() => {
            this.chartOnload = true;
            !this.handingProcesses && this.getTaskProcess();
            this.allowPresetRoute()
            //获取可用模块
            this.getModules();
            !this.isTabs && this.getTabs()
          });
        });
      } else if (this.flowCode && !this.formId) {
        //判断是否传入流程标识 并且 formId为空，来判断当前是否是创建模式。
        //创建模式下，没有真实创建任务实例，用于编辑展示表单。
        this.isCreateMode = true;
        //使用flowCode 请求 nodeInfo
        this.getNodeInfoByFlowCode(() => {
          this.setTaskState();
          this.getUserPage(this.flowCode);
          this.$nextTick(() => {
            this.chartOnload = true;
            this.$refs.flowChart.creatorModeChartLoad()
            this.allowPresetRoute()
            //获取可用模块
            this.getModules();
            !this.isTabs && this.getTabs()
          });
        });
      } else if (this.flowCode && this.formId) {
        //判断是否传入流程标识和formId ，来判断当前是否是创建人模式
        //创建人进入模式  用于办理和查看任务的进度，与传入taskId相同。
        this.isCreatorMode = true;
        this.getNodeInfoByFormId(() => {
          this.setTaskState();
          this.getUserPage(this.flowCode);
          this.$nextTick(() => {
            this.chartOnload = true;
            !this.handingProcesses && this.getTaskProcess();
            this.allowPresetRoute()
            //获取可用模块
            this.getModules();
            !this.isTabs && this.getTabs()
          });
        });
      }
    },
    //获取可显示模块
    getModules () {
      let elements = [];
      let tabs = [
        { id: "BusinessHandling", index: 1, name: "业务办理", icon: "aceicon aceicon-snippets" },
        { id: "HandlingResult", index: 2, name: "办理结果", icon: "aceicon aceicon-filedone" },
        { id: "Comments", index: 3, name: "意见评论", icon: "aceicon aceicon-message" },
        { id: "HandlingProcess", index: 4, name: "办理过程", icon: "aceicon aceicon-cluster" }
      ];

      //如果是创建者模式
      if (this.isCreateMode) {
        elements = [tabs[0], tabs[3]]
      } else {
        //如果有办理结果
        if (this.nodeInfo.workResultOptions && this.nodeInfo.workResultOptions.length > 0) {
          elements = tabs
        } else {
          if (this.config.showComments == true) {
            elements = [tabs[0], tabs[2], tabs[3]]
          } else {
            elements = [tabs[0], tabs[3]]
          }
        }
      }
      this.elements = elements;
    },
    //根据滚动位置高亮标签
    getTabs () {
      //元素高合集
      this.elements.forEach((item, index) => {
        //console.log(index, item.id, this.$refs[item.id]);
        item.scrollTop = this.$refs[item.id].$el.offsetTop - 16;
        item.scrollBottom = this.$refs[item.id].$el.offsetTop + this.$refs[item.id].$el.offsetHeight
      });
    },
    //重新加载
    reloadPage (query = null, params = null) {
      //比对参数,如果都一样直接执行this.reload方法
      // let oldQuery = this.$route.query;
      // let isChange = !isObjectValueEqual(oldQuery,query);
      let tab = this.$route;
      //获取当前tab 路由名称
      let name = tab.name;
      //获取当前打开的tabs
      let index = null;
      let tabs = null;
      let currentTab = null;
      this.mainTabs = this.mainTabs.filter((item, tabIndex) => {
        if (item.name === name) {
          index = tabIndex;
          currentTab = item;
        }
        return item.name !== name
      });
      //获取删除后的标签集
      tabs = JSON.parse(JSON.stringify(this.mainTabs));
      this.$nextTick(() => {
        tabs.splice(index, 0, currentTab);
        this.mainTabs = tabs;
        //重新跳转

        this.$router.push({
          name: tab.name,
          query: query ? query : tab.query,
          params: params ? params : tab.params
        })
      })
    },
    //初始化
    init () {
      //从路径中获取参数
      this.taskId = this.$route.query.taskId ? this.$route.query.taskId : "";
      this.formId = this.$route.query.formId ? this.$route.query.formId : "";
      this.flowCode = this.$route.query.flowCode ? this.$route.query.flowCode : "";
      this.currentFormId = this.formId;
      this.pageLoad = true;
      this.getNodeInfoByParams()
    },
    /**
     * 根据formId和flowCode请求当前任务信息nodeInfo信息 （只读模式）
     * 根据 flowCode 获取第一步 nodeInfo信息
     * **/
    getNodeInfoByFlowCode (callback) {
      let result = {
        type: true,
        message: '步骤信息请求成功！'
      };
      //回调函数调用 并传入参数
      reqNodeInfoByFlowCode({ flowCode: this.flowCode }).then(({ data }) => {
        if (data.code === 40000) {
          //获取步骤信息
          //请求成功
          this.nodeInfo = data.nodeInfo;
          this.nodeInfo.flow.model = JSON.parse(this.nodeInfo.flow.model);
          this.fromUrl = data.nodeInfo.flow.formUrl;
          this.formExists = this.componentExists(this.fromUrl);
          callback && callback(result);
          if (this._events['initReturn']) {
            this.$emit('initReturn', this.nodeInfo);
          }
          //判断是否注册了保存事件，如果注册了此事件则显示保存按钮
          this.$nextTick(() => {
            if (this._events['beforeSave']) {
              this.saveBtnVisible = true;
            }
          });
          this.pageLoad = false;
        } else {
          //请求成功，但是服务端发生错误
          result.type = false;
          result.message = "错误信息：" + data.msg;
          this.$alert(result.message, '错误提示', {
            confirmButtonText: '确定',
            callback: action => {
              this.closePage();
            }
          });
        }
      }).catch(() => {
        result.type = false;
        result.message = 'HTTP请求失败!';
        this.$alert(result.message, '错误提示', {
          confirmButtonText: '确定',
          callback: action => {
            this.closePage();
          }
        });
      })
    },

    /**根据任务ID请求nodeInfo
     *
     * **/
    getNodeInfoByTaskId (callback) {
      let result = {
        type: true,
        message: '步骤信息请求成功！'
      };
      reqNodeInfoByTaskId(this.taskId).then(({ data }) => {
        if (data.code === 40000) {
          this.nodeInfo = data.nodeInfo;
          this.nodeInfo.flow.model = JSON.parse(this.nodeInfo.flow.model);
          this.flowCode = data.nodeInfo.flow.id;
          this.fromUrl = data.nodeInfo.flow.formUrl;
          this.formExists = this.componentExists(this.fromUrl);
          this.flowId = data.nodeInfo.flow.flowInstanceId;
          callback && callback(this.nodeInfo);
          //判断此步骤信息里是否有保存操作
          let allowSaveEvent = false;
          this.nodeInfo.availableOperations.forEach((item) => {
            if (item === this.nodeInfo.flow.formSaveOperate) {
              allowSaveEvent = true;
            }
          });
          this.$nextTick(() => {
            //判断表单页是否注册了beforeUpdate事件
            if (this._events['beforeUpdate'] && allowSaveEvent) {
              this.upDateBtnVisible = true;
            }
          });

          this.$emit('initReturn', this.nodeInfo);
          this.pageLoad = false;
          this.currentFormId = this.nodeInfo.flow.businessKey;
        } else {
          result.type = false;
          result.message = "错误信息：" + data.msg;
          this.$alert(result.message, '错误提示', {
            confirmButtonText: '确定',
            callback: action => {
              this.closePage();
            }
          });
        }
      }).catch(() => {
        result.type = false;
        result.message = 'HTTP请求失败!';
        this.$alert(result.message, '错误提示', {
          confirmButtonText: '确定',
          callback: action => {
            this.closePage();
          }
        });

      });
    },
    /**
     * 使用 formId & flowCode 获取步骤信息
     * */
    getNodeInfoByFormId (callback) {
      let result = {
        type: true,
        message: '步骤信息请求成功！'
      };
      reqNodeInfoByFormId({ businessKey: this.formId, code: this.flowCode }).then(({ data }) => {
        if (data.code === 40000) {
          this.nodeInfo = data.nodeInfo;
          this.nodeInfo.flow.model = JSON.parse(this.nodeInfo.flow.model);
          this.fromUrl = data.nodeInfo.flow.formUrl;
          this.currentTaskId = this.nodeInfo.taskId;
          this.formExists = this.componentExists(this.fromUrl);
          this.$emit('initReturn', this.nodeInfo);
          this.pageLoad = false;
          this.flowId = data.nodeInfo.flow.flowInstanceId;
          callback && callback(result);
          //判断此步骤信息里是否有保存操作
          let allowSaveEvent = false;
          this.nodeInfo.availableOperations.forEach((item) => {
            if (item === this.nodeInfo.flow.formSaveOperate) {
              allowSaveEvent = true;
            }
          });
          this.$nextTick(() => {
            //判断表单页是否注册了beforeUpdate事件
            if (this._events['beforeUpdate'] && allowSaveEvent) {
              this.upDateBtnVisible = true;
            }
          });
        } else {
          result.type = false;
          result.message = "错误信息：" + data.msg;
          this.$alert(result.message, '错误提示', {
            confirmButtonText: '确定',
            callback: action => {
              this.closePage();
            }
          });
        }
      }).catch(() => {
        result.type = false;
        result.message = 'HTTP请求失败。';
        this.$alert(result.message, '错误提示', {
          confirmButtonText: '确定',
          callback: action => {
            this.closePage();
          }
        });
      });
    },
    /**
     * 只传flowCoede 的查看模式 转 办理模式
     * */
    beginTask (data) {
      var result = {
        type: true,
        message: '请求成功！'
      };
      reqNodeInfoByFormId({ businessKey: data.formId, code: data.flowCode }).then(({ data }) => {
        if (data.code === 40000) {
          this.nodeInfo = data.nodeInfo;
          this.nodeInfo.flow.model = JSON.parse(this.nodeInfo.flow.model);
          data.callback && data.callback(result);
          this.$emit('initReturn', this.nodeInfo);
          //是否是创建人模式  默认为false  传入了 formId flowCode
          this.isCreatorMode = true;
          //是创建模式   默认为false  传入了flowCode
          this.isCreateMode = false;
          //是否是办理模式  默认false  传入了taskId
          this.isManagementMode = false;
          this.pageLoad = false;
        } else {
          result.type = false;
          result.message = "错误信息：" + data.msg;
          data.callback && data.callback(result);
          this.$alert(result.message, '提示', {
            confirmButtonText: '确定',
          });
        }
      }).catch(() => {
        result.type = false;
        result.message = 'HTTP请求失败。';
        data.callback && data.callback(result);
        this.$alert(result.message, '请求步骤信息', {
          confirmButtonText: '确定',
        });
      });
    },
    //办理完毕请求方法
    beginCompleted (callback) {
      this.deliverInfo.operationType = 1;
      this.deliverInfo.taskId = this.currentTaskId;

      this.deliverInfo.workResultOptions = this.workResultOptions;
      //回调函数调用 并传入参数
      var result = {
        type: true,
        message: '办理完毕！'
      };
      reqDeliverWork(this.deliverInfo).then(({ data }) => {
        if (data.code === 40000) {
          //请求成功
          this.completedShowFlag = false;
          this.$message({
            type: "success",
            message: result.message
          });
          callback && callback(result);
          this.closePage()
        } else {
          //请求成功，但是服务端发生错误
          result.type = false;
          result.message = "错误信息：" + data.msg;
          this.$alert(result.message, "办理任务", {
            type: 'error',
          });
          callback && callback(result);
        }
      }).catch(() => {
        result.type = false;
        result.message = 'HTTP请求失败';
        this.$alert(result.message, "办理任务", {
          type: 'error',
        });
        callback && callback(result);
      });
    },
    //接收请求方法
    beginReceive (callback) {
      var result = {
        type: true,
        message: '已成功接收任务'
      };
      reqClaimTask(this.currentTaskId).then(({ data }) => {
        if (data.code === 40000) {
          //请求成功
          callback && callback(result);
          this.$message({
            type: "success",
            message: result.message
          });
          //重新加载任务
          this.reloadPage()
        } else {
          //请求成功，但是服务端发生错误
          result.type = false;
          result.message = "错误信息：" + data.msg;
          this.$alert(result.message, "接受任务", {
            type: 'error',
          });
          callback && callback(result);
        }
      }).catch(() => {
        result.type = false;
        result.message = 'HTTP请求失败';
        this.$alert(result.message, "接受任务", {
          type: 'error',
        });
        callback && callback(result);
      });
    },
    //取消接受请求方法
    beginCancelReceive (callback) {
      let result = {
        type: true,
        message: '已取消接受任务！'
      };
      //回调函数调用 并传入参数
      ///bpm-demo/bpm/claimTask/任务ID
      reqRevokeClaimTask(this.currentTaskId).then(({ data }) => {
        //.log(data);
        if (data.code === 40000) {
          //请求成功
          callback && callback(result);
          this.$message({
            type: "success",
            message: result.message
          });
          this.closePage()
        } else {
          //请求成功，但是服务端发生错误
          result.type = false;
          result.message = "错误信息：" + data.msg;
          callback && callback(result);
          this.$alert(result.message, "取消接受任务", {
            type: "error"
          })
        }
      }).catch(() => {
        result.type = false;
        result.message = 'HTTP请求失败。';
        callback && callback(result);
        this.$alert(result.message, "取消接受任务", {
          type: "error"
        })
      });
    },
    //根据当前的任务状态判断界面的显示
    setTaskState () {
      this.taskState = {
        //接受
        receive: false,
        //取消接收
        cancelReceive: false,
        //办理完毕
        completed: false,
        //转交
        handOver: false,
        //驳回
        reject: false
      };
      //userType= 0  state=1  hostMode=0
      //  d.nodeInfo.state===1&&d.nodeInfo.userType===0
      if (!this.isCreateMode && this.nodeInfo.allowClaim) {
        //接受
        this.taskState.receive = true;
      }
      if (!this.isCreateMode && this.nodeInfo.state === 1 && this.nodeInfo.userType === 0 && this.nodeInfo.operationType === 0) {
        //转交
        this.taskState.handOver = true;
      }
      if (!this.isCreateMode && this.nodeInfo.allowRevokeClaim) {
        //取消接收
        this.taskState.cancelReceive = true;
      }
      if (!this.isCreateMode && this.nodeInfo.state === 1 && this.nodeInfo.userType === 1 && !this.nodeInfo.allowClaim && this.nodeInfo.operationType === 1) {
        //办理完毕
        this.taskState.completed = true;
      }
      if (!this.isCreateMode && this.nodeInfo.allowReject) {
        this.taskState.reject = true;
      }
    },
    tabClickHandle(index,tab){


      this.currentTab = tab.id;
    },
    //选项卡点击
    menuSelectHandle (index, item) {
      this.currentMenuIndex = index;
      let elId = '';
      switch (index) {
        case 1:
          elId = 'BusinessHandling';
          break;
        case 2:
          elId = 'HandlingResult';
          break;
        case 3:
          elId = 'Comments';
          break;
        default:
          elId = 'HandlingProcess';
      }
      let scrollTop = this.$refs[elId].$el.offsetTop - 16;
      this.$refs['processShellMain'].scrollTop = scrollTop;
      //document.documentElement.scrollTop = 0
    },
    // 接收 按钮按下
    acceptHandler () {
      this.$confirm('您确定要接收此项任务？', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'info'
      }).then(() => {
        if (this._events['beforeReceive']) {
          this.$emit('beforeReceive', this.beginReceive)
        } else {
          this.beginReceive((result) => {
          })
        }
      }).catch(() => {

      });
    },
    // 取消接收 按钮按下
    cancelAcceptHandler () {
      this.$confirm(`您确定要取消接受此任务?`, {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        if (this._events['beforeCancelReceive']) {
          this.$emit('beforeCancelReceive', this.beginCancelReceive)
        } else {
          this.beginCancelReceive((result) => {
          })
        }
      }).catch()
    },
    // 办结完毕 按钮
    completedHandler () {
      //判断是否有办理结果  并且判断是否通过办理记过验证
      let result = this.validWorkResults();

      // if (result.type) {
      //   //弹出确认弹窗
      //   this.$confirm(`您确定要办理【${this.nodeInfo.flow.flowNo}】？`, '办理确认信息', {
      //     distinguishCancelAndClose: true,
      //     confirmButtonText: '办理完毕',
      //     cancelButtonText: '取消'
      //   }).then(() => {
      //     this.beforeCompleted()
      //   }).catch(action => {

      //   });
      // } else {
      //   this.$message({
      //     message: result.message,
      //     type: 'error'
      //   });
      // }

      if (result.type) {
        this.completedShowFlag = true;
        // 重置表单
        if (this.$refs['completedDataForm'] !== undefined) {
          this.$refs['completedDataForm'].resetFields()
        }
        this.completedDataForm.opinion = ''
      } else {
        this.$message({
          message: result.message,
          type: 'error'
        });
        return
      }

    },
    // 办结完毕 确定按钮
    beforeCompleted () {
      if (this._events['beforeCompleted']) {
        this.$emit('beforeCompleted', this.beginCompleted)
      } else {
        this.beginCompleted((result) => {
        })
      }
    },
    // 转交按钮点击事件
    transferHandler () {
      this.$refs.HandOverDialog.init()
    },
    // 提醒查看
    reminderViewHandler () {
      this.$nextTick(() => {
        this.$refs.selectUserForAll2.init()
      })
    },
    selectResult2Handler (data) {
      this.reminderList = data;
      this.reminderNum = data.length
    },

    /** 获取任务进程 在创建模式下不用获取
     *
     * */
    getTaskProcess () {
      if (this.isCreateMode) return;
      //判断是否有taskId
      if (this.isManagementMode && this.currentTaskId) {
        //使用taskId请求
        reqTaskProcessByTaskId(this.currentTaskId).then(({ data }) => {
          if (data.code === 40000) {
            this.handingProcesses = data.flow;
          } else {
            this.$alert(data.msg, "错误提示", {
              type: "error"
            })
          }
        }).catch((e) => {
          this.$alert("HTTP请求失败。", "错误提示", {
            type: "error"
          })
        });
      } else {
        reqTaskProcessByBusinessKey({ formId: this.formId, flowCode: this.flowCode }).then(({ data }) => {
          if (data.code === 40000) {
            this.handingProcesses = data.flow;
          } else {
            this.$alert("错误信息：" + data.msg, "错误提示", {
              type: "error"
            })
          }
        }).catch(() => {
          this.$alert("HTTP请求失败。", "错误提示", {
            type: "error"
          })
        })
      }
    },
    /** 获取当前流程所有的办理步骤信息
     *
     * */
    getAllDelivers () {
      //获取任务进程 在创建模式下不用获取
      if (this.isCreateMode) return;
      this.deliversLoading = true;
      //进入流程需要获取
      if (this.currentTaskId) {
        reqAllHandingProcessByTaskId({
          taskId: this.currentTaskId,
          current: this.processAllListCurrent,
          size: this.processAllListSize,
        }).then(({ data }) => {
          this.deliversLoading = false;
          if (data.code === 40000) {
            this.processAllListTotal = data.total;
            this.getSpanArr(data.tasks);
            this.processAllList = data.tasks;
          } else {
            this.$message({
              showClose: true,
              message: '错误信息：' + data.msg,
              type: 'error'
            });
          }
        }).catch(() => {
          this.$message({
            showClose: true,
            message: 'HTTP请求失败！',
            type: 'error'
          });
        })
      }
    },

    /** 获取指定步骤 指定节点的办理意见
     *
     * */
    getStepDelivers (callBack) {
      this.stepDeliversLoading = true;
      if (this.isCreateMode) return;
      let deliverInfoParams = {};
      if (this.isManagementMode && this.currentTaskId) {
        deliverInfoParams = {
          taskId: this.currentTaskId,
          nodeId: this.chartClickNodeId,
          size: 10,
          current: this.deliverInfoPagingCurrent,
        }
      } else {
        deliverInfoParams = {
          flowCode: this.flowCode,
          businessKey: this.formId,
          nodeId: this.chartClickNodeId,
          size: 10,
          current: this.deliverInfoPagingCurrent,
        }
      }
      if (this.isManagementMode && this.currentTaskId) {
        reqListProcessTasksByTaskId(deliverInfoParams).then(({ data }) => {
          if (data.code === 40000) {
            this.deliversInfo = data;
            this.stepDeliversLoading = false;
            callBack && callBack(data)
          }
        }).catch(() => {
        })
      } else {
        reqListProcessTasksByBusinessKey(deliverInfoParams).then(({ data }) => {
          if (data.code === 40000) {
            this.deliversInfo = data;
            callBack && callBack(data)
          }
        }).catch(() => {
        });
      }
    },
    /** 获取驳回步骤列表
     *
     * */
    getRejectList (callback) {
      reqListTasksRejectTo(this.currentTaskId).then(({ data }) => {
        if (data.code === 40000) {
          this.rejectToType = data.rejectTo;
          this.rejectStepList = data.switchTasks;
          //如果驳回类型为第一步
          if (this.rejectToType === 0) {
            this.rejectData.taskRejectTos.push({
              taskId: data.switchTasks.taskId,
              nodeName: data.switchTasks.nodeName
            })
          }
          //如果驳回类型为上一步
          else if (this.rejectToType === 1) {
            //不可选择步骤
            if (!this.nodeInfo.allowConfigReject) {
              this.rejectStepList.forEach((rejectStep, rejectIndex) => {
                this.rejectData.taskRejectTos.push({
                  taskId: rejectStep.taskId,
                  nodeName: rejectStep.nodeName
                })
              })
            }
          }
          //如果驳回类型为指定步骤
          else if (this.rejectToType === 2) {
            //是否有多个分支
            this.rejectStepList.forEach((itemA, indexA) => {
              //动态设置双向绑定数据
              this.rejectSteps[indexA] = '';
            });
          }
          callback && callback()
        }
      }).catch(() => {
        this.$message.error(data.msg)
      })
    },
    //驳回按钮点击事件
    rejectClickHandler () {
      this.getRejectList(() => {
        //获取驳回列表成功后回调
        //驳回类型为第一步
        this.rejectData.taskId = this.nodeInfo.taskId;
        if (this.rejectToType === 0) {
          this.rejectData.taskRejectTos.push({
            taskId: this.rejectStepList.taskId,
            nodeName: this.rejectStepList.nodeName
          })
        }
        //驳回类型为上一步
        //并且不可配置选择
        if (this.rejectToType === 1 && !this.nodeInfo.allowConfigReject) {
          this.rejectStepList.forEach((rejectStep, rejectIndex) => {
            this.rejectData.taskRejectTos.push({
              taskId: rejectStep.taskId,
              nodeName: rejectStep.nodeName
            })
          })
        }
      });
      this.rejectShowFlag = true;
    },

    //上一部 驳回步骤 checkbox 选择事件处理
    rejectStepSelectHandler (step, index) {
      //是否允许修改驳回步骤
      //如果允许则可变更
      //判断当前是选择还是取消选择
      let isChecked = true;
      this.rejectData.taskRejectTos.forEach((rejectStep, rejectStepIndex) => {
        if (step.taskId === rejectStep.taskId) {
          isChecked = false;
        }
      });
      if (isChecked) {
        this.rejectData.taskRejectTos.push(step);
      } else {
        //如果是取消选择
        //删除原有驳回数据里已选的数据
        this.rejectData.taskRejectTos = this.rejectData.taskRejectTos.filter((taskReject) => {
          return taskReject.taskId !== step.taskId;
        });
      }
    },
    //驳回步骤 radio 选择事件处理
    rejectStepSingleHandler (step, index) {
      let msg = '';
      let branch = index;
      let isHas = false;
      //判断当前是否已经选择
      this.rejectData.taskRejectTos.forEach((item, rejectIndex) => {
        if (step.taskId === item.taskId && branch === item.branch) {
          isHas = true;
        }
      });
      //如果不存在,清空当前分支下的所有数据   并将数据存入
      if (!isHas) {
        //清空当前分支的数据
        this.rejectData.taskRejectTos = this.rejectData.taskRejectTos.filter((item) => {
          return item.branch !== branch;
        });
        //将数据存入
        this.rejectData.taskRejectTos.push({
          branch: branch,
          taskId: step.taskId,
          nodeName: step.nodeName
        })
      }
    },
    //驳回 确定按钮 提交驳回数据
    rejectHandler () {
      if (this._events['beforeReject']) {
        this.$emit("beforeReject", this.beginReject);
      } else {
        this.beginReject((result) => {
        })
      }
    },
    beginReject (callback) {
      this.deliverInfo.taskId = this.currentTaskId;
      let result = {
        type: true,
        message: '驳回成功！'
      };
      this.rejectLoading = true;
      reqRejectWork(this.rejectData).then(({ data }) => {
        if (data.code === 40000) {
          //请求成功
          this.$message({
            type: "success",
            message: result.message
          });
          this.rejectLoading = false;
          callback(result);
          this.closePage();
        } else {
          result.type = false;
          result.message = "错误信息：" + data.msg;
          this.$message.error(result.message);
          // this.$alert(result.message, "错误提示", {
          //   type: 'error',
          // });
          this.rejectLoading = false;
          callback(result)
        }
      }).catch(() => {
        result.type = false;
        result.message = 'HTTP请求失败。';
        this.$alert(result.message, "错误提示", {
          type: 'error',
        });
        this.rejectLoading = false;
        callback(result)
      });
    },
  },

}
</script>
<style lang="scss">
@import "./style/process-shell.scss";
</style>

