<template>
  <!--流程办理容器 垂直布局-->
  <section class="process-shell center-screen"
           v-loading="!nodeInfo">
    <more-settings ref="moreSettings"></more-settings>
    <step-selecter ref="stepSelecter"></step-selecter>
    <header v-if="nodeInfo">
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
          <template v-for="(btn,index) in btns"
                    v-if="isDisplayByOperations(btn.operations)">
            <el-button :type="btn.type"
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
                     @click="selectStepClick">预设流程</el-button>
          <el-button type="info"
                     plain
                     @click="moreClickHandler"
                     style="margin-right: 10px"
                     icon="el-icon-more"></el-button>
        </el-col>
      </el-row>
    </header>
    <main v-if="nodeInfo"
          ref="processShellMain"
          @scroll="mainScrollHandler">
      <div class="center-box">
        <ul class="menu-box"
            :style="{right:menuOffsetRight+'px'}">
          <li v-for="(item,index) in elements"
              :class="getMenuActive(item)"
              :key="'menuElement'+index"
              @click="menuSelectHandle(item.index,item)">
            <el-button type="text">
              <i :class="item.icon"></i>
              {{item.name}}
            </el-button>
          </li>
        </ul>
        <div class="content-box">
          <!--业务办理-->
          <el-card id="BusinessHandling"
                   ref="BusinessHandling">
            <div class="card-header">
              <i class="fa fa-pencil-square-o"></i>
              <p>业务办理</p>
            </div>
            <div style="padding: 15px">
              <component :is="fromUrl"
                         v-if="formExists"></component>
            </div>
          </el-card>
          <!--办理结果-->
          <!--                    v-if="nodeInfo.workResultOptions!=undefined && workResultOptions.length>0"-->
          <el-card v-if="nodeInfo.workResultOptions && nodeInfo.workResultOptions.length > 0 && !isCreateMode"
                   id="HandlingResult"
                   ref="HandlingResult">
            <div class="card-header">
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
          </el-card>
          <!--意见评论-->
          <comments id="Comments"
                    ref="Comments"
                    v-if="!isCreateMode && config.showComments == true"></comments>
          <!--办理过程-->
          <el-card id="HandlingProcess"
                   ref="HandlingProcess">
            <div class="card-header">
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
                    <el-table-column label="办理状态"
                                     prop="endTime"
                                     default-expand-all
                                     header-align="left"
                                     fixed="left"
                                     align="left"
                                     show-overflow-tooltip>
                      <template slot-scope="slot">
                        <span v-if="slot.row.endTime">
                          已办结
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
                    <el-table-column label="办理意见"
                                     default-expand-all
                                     header-align="left"
                                     fixed="left"
                                     align="left"
                                     show-overflow-tooltip>
                      <template slot-scope="slot"
                                v-if="slot.row.endTime">
                        <span v-if="slot.row.deliver&&slot.row.deliver.deliverInfo.opinion">
                          {{slot.row.deliver.deliverInfo.opinion}}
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
                <div class="footer">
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
          </el-card>
        </div>
      </div>
      <el-dialog title="转交"
                 v-loading="handOverLoad"
                 :close-on-click-modal="false"
                 @close="handOverCloseHandler"
                 :visible.sync="transferShowFlag"
                 custom-class="custom-form-dialog process-shell-handover-dialog"
                 width="700px"
                 append-to-body>
        <el-form size="medium"
                 ref="handOverForm"
                 label-width="85px">
          <el-row>
            <el-col :span="24">
              <!--   v-if="nodeInfo.allowMultipleSelection === 1"-->
              <el-form-item label="选择步骤"
                            prop="stepIds"
                            class="hand-over-form-item">
                <template v-if="nodeInfo.flowOutMode===1||nodeInfo.flowOutMode===0">
                  <p v-for="(item,index) in nextSteps"
                     :key="'handOverFormItem'+index"
                     class="deliver-step-item">
                    <span class="next-step">下一步：</span>{{item.name}}
                  </p>
                </template>
                <template v-else>
                  <el-checkbox-group v-model="checkboxGroup"
                                     size="small">
                    <el-checkbox v-for="(item,index) in nextSteps"
                                 :key="'stepCheck'+index"
                                 border
                                 :disabled="item.mandatoryLink===1"
                                 style="margin:0 15px 5px 0"
                                 :label="item.nodeId"
                                 @change="selectStepHandler(item)">
                      {{item.name}}
                    </el-checkbox>
                  </el-checkbox-group>
                </template>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-card v-for="(item, index) in deliverInfo.deliverNodes"
                       shadow="never"
                       style="margin-bottom: 10px"
                       :body-style="{padding:'0!important'}"
                       :key="item.nodeId">
                <span class="hand-over-step-header"
                      style="margin-bottom: 15px">步骤：{{item.name}}</span>
                <p v-if="!item.operation.isSelectHost && !item.operation.isSelectCo && !item.operation.isSelectHandle && !item.operation.isSelectHandleSingle"
                   class="process-shell__users-name-box"
                   style="padding: 0 10px 10px 10px"><span style="font-weight: bold;color:#545866">已指定转交人员：</span>{{item.operation.promptInfo}}
                </p>
                <!--主办人-->
                <el-form-item v-if="item.operation.isSelectHost"
                              label="主办人">
                  <el-input size="small"
                            readonly
                            :value="getUserName(item.deliverUsers,0)"
                            style="width: 400px">
                    <el-button slot="append"
                               @click="selectHandler(item.nodeId,true,index,0)"
                               size="small">选择
                    </el-button>
                  </el-input>
                </el-form-item>
                <!--协办人-->
                <el-form-item label="协办人"
                              v-if="item.operation.isSelectCo">
                  <el-input size="small"
                            readonly
                            :value="getUserName(item.deliverUsers,1)"
                            style="width: 400px">
                    <el-button slot="append"
                               @click="selectHandler(item.nodeId,false,index,1)"
                               size="small">选择
                    </el-button>
                  </el-input>
                </el-form-item>
                <!--经办人多选-->
                <el-form-item label="经办人"
                              v-if="item.operation.isSelectHandle">
                  <el-input size="small"
                            readonly
                            :value="getUserName(item.deliverUsers,1)"
                            style="width: 400px">
                    <el-button slot="append"
                               @click="selectHandler(item.nodeId,false,index,1)"
                               size="small">选择
                    </el-button>
                  </el-input>
                </el-form-item>
                <!--经办人单选-->
                <el-form-item label="经办人"
                              v-if="item.operation.isSelectHandleSingle">
                  <el-input size="small"
                            readonly
                            :value="getUserName(item.deliverUsers,1)"
                            style="width:400px">
                    <el-button slot="append"
                               @click="selectHandler(item.nodeId,true,index,1)"
                               size="small">选择
                    </el-button>
                  </el-input>
                </el-form-item>
              </el-card>
            </el-col>
            <!--  <el-col :span="24"
                                              v-if="nodeInfo.workResultOptions!=undefined && nodeInfo.workResultOptions.length>0">
                                          <el-form-item label="办理结果" prop="workResultOptions">
                                              <el-checkbox-group
                                                      v-model="deliverInfo.workResultOptions"
                                                      placeholder="">
                                                  <el-checkbox
                                                          v-for="item in nodeInfo.workResultOptions"
                                                          :label="item"
                                                          :value="item">
                                                  </el-checkbox>
                                              </el-checkbox-group>
                                          </el-form-item>
                                      </el-col>-->
            <el-col :span="24">
              <el-card shadow="never"
                       style="margin-bottom: 10px"
                       :body-style="{padding:'0!important'}">
                <span class="hand-over-step-header"
                      style="margin-bottom: 0">办理意见<span style="color:red;"
                        v-if="config.mustComment == true">&nbsp;*</span></span>
                <el-input type="textarea"
                          class="custom-input-textarea"
                          v-model="deliverInfo.opinion"
                          placeholder="请填写办理意见"
                          :rows="4"></el-input>
              </el-card>
              <!-- <el-form-item label="办理意见">
                                               <el-input type="textarea"
                                                         v-model="deliverInfo.opinion"
                                                         placeholder="办理意见"
                                                         :rows="4"></el-input>
                                           </el-form-item>-->
            </el-col>
          </el-row>
        </el-form>
        <!--选择人员-->
        <select-user-for-all ref="selectUserForAll"
                             :title="'选择人员'"
                             :sourceData="currentIsAll"
                             :importData="currentImportData"
                             :isSingle="isSingle"
                             :isDataFromApi="false"
                             :disabledData="selectUserDisabledData"
                             @submit="selectResultHandler">
        </select-user-for-all>
        <span slot="footer"
              class="dialog-footer">
          <el-button @click="transferShowFlag=false">取消</el-button>
          <el-button type="primary"
                     @click="handOverHandler">确定</el-button>
        </span>
      </el-dialog>
      <!--   转交Dialog显示 END -->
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
  getListNextStepsByTaskId,
  getListNextStepsByNodeId,
} from '@/platform/api/bpm'

import { isObjectValueEqual } from "@/platform/utils";

import comments from "./components/Comments";
import flowChart from "./components/FlowChart"
import MoreSettings from "./components/MoreSettings"
import StepSelecter from "./components/StepSelecter";
export default {
  name: "ProcessShell",
  data () {
    return {
      currentIsAll: [],
      currentImportData: [],
      //人员选择是否是单选
      isSingle: false,
      //已选的主办人数据
      selectUserDisabledData: [],

      //容器的相关配置
      config: config.processShellOption,
      //流程实例ID flowInstanceId
      btns: [],
      flowId: '',
      //存在的模块
      module: [],
      //模块Dom属性
      moduleDomAttr: null,
      centerBoxMinWidth: 900,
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
      checkboxGroup: [],
      currentTaskId: ''
      //驳回步骤的双向绑定数据
      , rejectSteps: []
      //转交步骤数据
      , nextSteps: [],
      //当前tab页索引
      currentMenuIndex: 1,
      disabledOperations: [],
      currentNodeId: '',
      // 转交
      radio: null,
      //转交弹窗显示
      transferShowFlag: false,
      //驳回弹窗显示
      rejectShowFlag: false,
      // 取消接收
      cancelAcceptShowFlag: false,
      cancelAcceptDataForm: {
        opinion: ''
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
      //转交数据
      , deliverInfo: {
        taskId: '',
        opinion: '',
        workResultOptions: [],
        operationType: 0,
        //转交节点
        deliverNodes: []
      }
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
      //转交窗口加载
      , handOverLoad: false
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
  components: {
    selectUserForAll,
    comments,
    flowChart,
    MoreSettings,
    StepSelecter
  },
  inject: ["reload", "closeCurrentTab"],
  computed: {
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
    this.isFocusWork()
    if (!this.config) {
      this.config = {}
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
    //转交窗口关闭回调方法
    handOverCloseHandler () {
      this.deliverInfo = {
        taskId: '',
        opinion: '',
        workResultOptions: [],
        operationType: 0,
        deliverNodes: []
      };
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
            this.getTabs()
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
            this.getTabs()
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
            this.getTabs()
          });
        });
      }
    },
    //根据滚动位置高亮标签
    getTabs () {
      //元素高合集
      let elements = [];
      let tabs = [
        { id: "BusinessHandling", index: 1, name: "业务办理", icon: "fa fa-pencil-square-o" },
        { id: "HandlingResult", index: 2, name: "办理结果", icon: "fa fa-check-square-o" },
        { id: "Comments", index: 3, name: "意见评论", icon: "fa fa-commenting-o" },
        { id: "HandlingProcess", index: 4, name: "办理过程", icon: "fa fa-random" }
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

      elements.forEach((item) => {
        item.scrollTop = this.$refs[item.id].$el.offsetTop - 16;
        item.scrollBottom = this.$refs[item.id].$el.offsetTop + this.$refs[item.id].$el.offsetHeight
      });
      this.elements = elements;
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
    //转交请求方法
    beginHandOver (callback) {
      /*deliverInfo: {
          taskId: '',
              opinion: '',
              workResultOptions: [],
              operationType: 0,
              deliverNodes: []
      },*/
      if (callback) this.handOverCallback = callback;
      this.transferShowFlag = true;
      this.$nextTick(() => {
        this.$refs.handOverForm.resetFields();
      });
      this.getNextStepsByTaskId()

      // 重置表单
      this.checkboxGroup = [];
      this.deliverInfo = {
        taskId: '',
        opinion: '',
        operationType: 0,
        deliverNodes: []
      }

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

    //根据传入的步骤数据判断此步骤可能存在的操作交互
    stepOperationHandler (item) {
      let operation = {
        //主办人  否
        isSelectHost: false,
        //协办人  否
        isSelectCo: false,
        //单选经办人 单选
        isSelectHandleSingle: false,
        //多选经办人
        isSelectHandle: false,
        promptInfo: ''
      };
      let deliverUsers = [];

      if (item.nodeType === "end") {
        operation.promptInfo = "此步骤为结束步骤，转交后此流程将会结束。";
      } else {
        if (!item.enableManualSelParticipant) {
          //主办模式：0 、 启用手动选人（）
          // 遍历获取所有的人员名称，并且展示到界面
          let users = [];
          item.nextStepUsers.forEach((itemA, index) => {
            users.push(itemA.realName);
          });
          operation.promptInfo = users.join("，");
          //如果主办模式为 1 指定主办人
          //找到人员里的默认主办人
          //将其存到转交人员数组里
          if (item.hostMode === 1) {
            item.nextStepUsers.forEach((user, userIndex) => {
              //将默认主办人设为主办人
              if (user.userType === 0) {
                operation.promptInfo = "指定主办人：" + user.realName;
                deliverUsers.push(user);
              }
            })
          } else {
            //其他模式选中所有人员
            deliverUsers = JSON.parse(JSON.stringify(item.nextStepUsers));
          }
        } else {
          //启用了手动选择
          if (item.hostMode === 0) {
            //主办模式：最先接收工作的办理人主办
            //判断是否启用了单人办理模式
            if (item.enableHostOnly) {
              //单选经办人
              operation.isSelectHandleSingle = true;
            } else {
              //多选经办人
              operation.isSelectHandle = true;
            }
          } else if (item.hostMode === 1) {
            //主办模式：指定主办人
            //判断是否启用了单人办理模式
            if (item.enableHostOnly) {
              //主办人
              operation.isSelectHost = true;
            } else {
              //主办人
              operation.isSelectHost = true;
              //多选经办人
              operation.isSelectHandle = true;
            }
          } else if (item.hostMode === 2) {
            //主办模式：在允许结转之后办理的办理人主办
            //判断是否启用了单人办理模式
            if (item.enableHostOnly) {
              //单选经办人
              operation.isSelectHandleSingle = true;
            } else {
              //多选经办人
              operation.isSelectHandle = true;
            }
          } else if (item.hostMode === 3) {
            //主办模式：任何参与人都可主办
            //判断是否启用了单人办理模式
            if (item.enableHostOnly) {
              //单选经办人
              operation.isSelectHandleSingle = true;
            } else {
              //多选经办人
              operation.isSelectHandle = true;
            }
          }
        }
      }
      return {
        nodeId: item.nodeId,
        deliverUsers: deliverUsers,
        name: item.name,
        operation: operation
      };
    },
    //转交步骤选择结果处理
    selectStepHandler (data) {
      //默认操作是选择
      let isChecked = true;
      let isSelectManyNextStep = false;
      if (this.nodeInfo.flowOutMode === 2 && this.nodeInfo.allowMultipleSelection === 1) {
        isSelectManyNextStep = true
      }
      //判断当前操作是选择还是取消选择
      this.deliverInfo.deliverNodes.forEach((item, index) => {
        //如果存在
        if (item.nodeId === data.nodeId) {
          this.deliverInfo.deliverNodes.splice(index, 1);
          //当前操作为取消选择
          isChecked = false;
        }
      });
      //当前操作是选择
      if (isChecked) {
        //判断是否可以多选
        //不可多选的情况下先清空选择
        if (!isSelectManyNextStep) {
          //取消所有已选
          this.$set(this.deliverInfo, 'deliverNodes', []);
          this.checkboxGroup = [];
          //再将数据抛入
          this.checkboxGroup.push(data.nodeId);
        }
        //获取选择步骤的操作
        let nextStepData = this.stepOperationHandler(data);
        //添加转交步骤结果
        //存储转交步骤详情
        this.deliverInfo.deliverNodes.push(nextStepData);
      } else {
        //当前操作为取消选择
        //删除已选转交步骤结果
        this.deliverInfo.deliverNodes.forEach((item, index) => {
          if (item.nodeId === data.nodeId) {
            this.deliverInfo.deliverNodes.splice(index, 1)
          }
        });
      }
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
      //判断是否有办理结果  并且判断是否通过办理记过验证
      let result = this.validWorkResults();
      if (result.type) {
        //办理结果通过验证  继续
        if (this._events['beforeHandOver']) {
          this.$emit('beforeHandOver', this.beginHandOver, this.nodeInfo.flow.formSaveOperate);
        } else {
          this.beginHandOver(result => { })
        }
      } else {
        this.$message({
          message: result.message,
          type: 'error'
        });
        return
      }
    },
    // 转交确定按钮点击事件
    handOverHandler () {
      let validationResult = this.handOverValidation();
      if (this.config.mustComment == true && !this.deliverInfo.opinion) {
        this.$message({
          message: '请填写办理意见！',
          type: 'warning'
        })
        return
      }
      if (validationResult.type) {
        this.handOverLoad = true;
        this.deliverInfo.taskId = this.currentTaskId;
        this.deliverInfo.workResultOptions = this.workResultOptions;
        let result = {
          type: true,
          message: '转交成功！'
        };
        reqDeliverWork(this.deliverInfo).then(({ data }) => {
          this.handOverLoad = false;
          if (data.code === 40000) {
            //请求成功
            this.handOverCallback && this.handOverCallback(result);
            this.$message({
              type: 'success',
              message: result.message
            });
            this.closePage();
            this.transferShowFlag = false;
          } else {
            //请求成功，但是服务端发生错误
            result.type = false;
            result.message = "错误信息：" + data.msg;
            this.$alert(result.message, "转交任务", {
              type: 'error',
            });
            this.handOverCallback && this.handOverCallback(result);
          }
        }).catch(() => {
          result.type = false;
          result.message = 'HTTP请求失败';
          this.$alert(result.message, "转交任务", {
            type: 'error',
          });
          this.handOverCallback && this.handOverCallback(result);
        });
      } else {
        this.$message.error(validationResult.message);
      }
    },
    //人员选择按钮点击事件
    selectHandler (nodeId, isSingle, index, userType) {
      //传入当前数据
      let importUsers = [];
      //当前所选用户类型
      this.currentSelectedUserType = userType;
      //当前所选步骤
      this.deliverNodeIndex = index;
      //取出所选转交步骤人员
      let users = this.deliverInfo.deliverNodes[index].deliverUsers;
      if (users.length > 0) {
        users.forEach((item, index) => {
          if (userType === item.userType) {
            importUsers.push({
              name: item.realName,
              id: item.userId
            })
          }
        })
      }
      this.currentImportData = importUsers;
      this.isSingle = isSingle;
      this.currentNodeId = nodeId;
      this.nextSteps.forEach(item => {
        if (item.nodeId === nodeId) {
          this.currentIsAll = [];
          item.nextStepUsers.forEach((user) => {
            this.currentIsAll.push({
              name: user.realName,
              id: user.userId
            })
          });
        }
      });
      this.$nextTick(() => {
        this.$refs.selectUserForAll.init()
      })
    },
    //获取已选用户的数据
    getUserName (data, userType) {
      let str = '';
      data.forEach((item, index) => {
        if (userType === item.userType) {
          str += item.realName;
          str += "，";
        }
      });
      return str
    },
    //人员选择结果
    selectResultHandler (selectionResult) {
      //currentSelectedUserType
      //当前选人所选的用户类型
      //是单选模式 为主办人
      let users = this.deliverInfo.deliverNodes[this.deliverNodeIndex].deliverUsers;
      //清空用户
      //this.$set(this.deliverInfo.deliverNodes[this.deliverNodeIndex], 'deliverUsers', []);
      if (this.isSingle) {
        //清空用户
        this.$set(this.deliverInfo.deliverNodes[this.deliverNodeIndex], 'deliverUsers', []);
      } else {
        //如果为协办人
        //清空协办人用户
        users = users.filter((item) => {
          return item.userType !== 1
        });
        this.$set(this.deliverInfo.deliverNodes[this.deliverNodeIndex], 'deliverUsers', users);
      }
      //如果选择类型为主办人选择   则将ID 存放到禁用选择数据里
      if (this.currentSelectedUserType === 0) {
        //清空历史数据
        this.selectUserDisabledData = [];
        selectionResult.forEach(item => {
          this.selectUserDisabledData.push(item.id);
        })
      }
      if (selectionResult.length > 0) {
        //判断当前所选步骤的nodeId  当前的是否单选  单选为主办人  非单选为协办人
        this.deliverInfo.deliverNodes.forEach((itemA, indexA) => {
          //找到当前步骤的结果数据
          if (itemA.nodeId === this.currentNodeId) {
            //将选择出来的数据推入
            selectionResult.forEach((item, index) => {
              this.deliverInfo.deliverNodes[indexA].deliverUsers.push({
                userId: item.id,
                realName: item.name,
                //如果是单选模式选出的结果 为主办人 否则就是协办人
                userType: this.currentSelectedUserType
              })
            });
          }
        })
      }
    },
    // 回复
    replyHandler (id) {

    },
    // 保存附言
    commitHandler () {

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

    /**  获取到转交步骤后的处理程序
     *
     * */
    nextStepsHandler () {
      //是否需要推入第一个结果为默认选择
      let allowDefaultStep = true;
      //流出模式为2
      if (this.nodeInfo.flowOutMode !== 2) {
        allowDefaultStep = false;
        //重置选择结果合集
        this.checkboxGroup = [];
        //如果不为手动选择
        this.nextSteps.forEach((step, index) => {
          //将转交数据直接放到转交信息里 initData.handOverData.deliverNodes
          let nextStepData = this.stepOperationHandler(step);
          this.deliverInfo.deliverNodes.push(nextStepData);
        });
      } else {
        this.nextSteps.forEach((step, index) => {
          //判断转交步骤是否可以选择  是否有默认路径  是否有必选路径
          if (step.defaultLink || step.mandatoryLink) {
            allowDefaultStep = false;
            this.checkboxGroup.push(step.nodeId);
            let nextStepData = this.stepOperationHandler(step);
            this.deliverInfo.deliverNodes.push(nextStepData);
          }
        })
      }
      //如果没有默认或者强制选择的路径 并且可以手动选择步骤
      //将第一个步骤推进选择结果
      if (allowDefaultStep) {
        let defaultStep = this.nextSteps[0];
        this.checkboxGroup.push(defaultStep.nodeId);
        let nextStepData = this.stepOperationHandler(defaultStep);
        this.deliverInfo.deliverNodes.push(nextStepData);
      }
    },
    /**
     * 按 nodeId flowCode formId 获取转交步骤
     * reqNextStepsByNodeId({formId,flowCode,nodeId})
     * */
    getNextStepsByNodeId () {
      getListNextStepsByNodeId({
        formId: this.formId,
        flowCode: this.flowCode,
        nodeId: this.nodeInfo.id,
        workResults: this.workResultOptions
      }).then(({ data }) => {
        if (data.code === 40000) {
          if (data.nextSteps) {
            this.nextSteps = data.nextSteps;
            this.nextStepsHandler()
          } else {
            this.nextSteps = [];
            if (data.msg == "必须预设流转路径") {
              this.$alert(data.msg, '提示', {
                confirmButtonText: '确定',
                type: 'warning'
              });
            } else {
              this.$alert("错误信息：没有可转交步骤，请修改流程定义。", '错误提示', {
                confirmButtonText: '确定',
                type: 'error'
              });
            }

          }


        } else {
          this.$alert("错误信息：" + data.msg, '错误提示', {
            confirmButtonText: '确定',
            type: 'error'
          });
        }
      }).catch((err) => {
        this.$alert('HTTP请求失败。', '错误提示', {
          confirmButtonText: '确定',
          type: 'error'
        });
      });
    },
    /**s
     * 按 taskId formId 获取转交步骤
     * reqNextStepsByNodeId
     * */
    getNextStepsByTaskId () {
      getListNextStepsByTaskId({
        taskId: this.nodeInfo.taskId,
        workResults: this.workResultOptions
      }).then(({ data }) => {
        if (data.code === 40000) {
          if (data.nextSteps) {
            this.nextSteps = data.nextSteps;
            this.nextStepsHandler()
          } else {
            this.nextSteps = [];
            this.$alert("错误信息：没有可转交步骤，请修改流程定义。", '错误提示', {
              confirmButtonText: '确定',
              type: 'error'
            });
          }
        } else {
          this.transferShowFlag = false;
          if (data.msg == "必须预设流转路径") {
            this.$alert(data.msg, '提示', {
              confirmButtonText: '确定',
              type: 'warning'
            });
          } else {
            this.$alert("错误信息：" + data.msg, '错误提示', {
              confirmButtonText: '确定',
              type: 'error'
            });
          }

        }
      }).catch((err) => {
        this.$alert('HTTP请求失败。', '错误提示', {
          confirmButtonText: '确定',
          type: 'error'
        });
      });
    },

    /**  转交验证
     *
     * */
    handOverValidation () {
      var nodeInfo = this.nodeInfo;
      var handOverInfo = this.deliverInfo;
      var result = {
        type: true,
        message: '验证成功!'
      };
      //this.transferDataForm
      //结果长度小于最小结果长度
      /* if (handOverInfo.workResultOptions.length < nodeInfo.minSelResult) {
           result = {
               type: false,
               message: '办理结果至少需要选择' + nodeInfo.minSelResult + '个！'
           }
       } else*/
      if (nodeInfo.flowOutMode === 2) {
        //判断步骤选择
        if (handOverInfo.deliverNodes.length < 1) {
          result = {
            type: false,
            message: '至少选择一个转交步骤！'
          }
        } else {
          //有了下一步骤的选择结果
          //遍历选择结果
          handOverInfo.deliverNodes.forEach((itemA, i) => {
            //遍历步骤规则数据
            this.nextSteps.forEach((itemB, j) => {
              //找到nodeId对应规则
              if (itemA.nodeId === itemB.nodeId) {
                //判断下一步骤类型不是结束节点  执行以下验证
                if (itemB.nodeType !== 'end') {
                  var num = 0;
                  itemA.deliverUsers.forEach((itemD, s) => {
                    if (itemD.userType == 0) {
                      num++;
                    }
                  });
                  if (!itemA.operation.isSelectHost && !itemA.operation.isSelectHandle && !itemA.operation.isSelectHandleSingle && !itemA.operation.isSelectCo) {
                    return result;
                  }
                  //验证规则
                  //主办人选择  并且人员长度为0
                  if (itemA.operation.isSelectHost && itemA.deliverUsers.length < 1) {
                    result = {
                      type: false,
                      message: '转交步骤【' + itemA.name + '】至少选择一位主办人！'
                    }
                  } else if ((itemA.operation.isSelectHandle || itemA.operation.isSelectHandleSingle) && itemA.deliverUsers.length < 1) {
                    result = {
                      type: false,
                      message: '转交步骤【' + itemA.name + '】请选择至少一位经办人！'
                    }
                  } else if (itemA.operation.isSelectCo && itemA.deliverUsers.length < 1) {
                    result = {
                      type: false,
                      message: '转交步骤【' + itemA.name + '】请选择至少一位协办人！'
                    }
                  }
                }
              }
            })
          })
        }
      }
      return result;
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
          this.$alert(result.message, "错误提示", {
            type: 'error',
          });
          callback(result)
        }
      }).catch(() => {
        result.type = false;
        result.message = 'HTTP请求失败。';
        this.$alert(result.message, "错误提示", {
          type: 'error',
        });
        callback(result)
      });
    },
  },

}
</script>
<style lang="scss">
@import "@/platform/common/components/processShell@v2.1/style/process-shell.scss";
</style>

