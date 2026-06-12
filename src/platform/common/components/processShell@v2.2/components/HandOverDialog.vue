<template>
  <!--   转交Dialog显示 -->
  <el-dialog title="转交"
             :close-on-click-modal="false"
             @close="handOverCloseHandler"
             :visible.sync="transferShowFlag"
             custom-class="custom-form-dialog process-shell-handover-dialog"
             width="900px"
             append-to-body>
    <el-form size="medium"
             v-loading="handOverLoad"
             v-if="transferShowFlag"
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
              <el-checkbox-group size="small"
                                 v-model="checkedData">
                <el-checkbox v-for="(item,index) in nextSteps"
                             :key="'stepCheckbox'+index"
                             border
                             :disabled="item.mandatoryLink===1"
                             style="margin:0 15px 5px 0"
                             :label="item.nodeId"
                             @change="selectStepHandler(item)">
                  <!-- :checked="isCheckedHandler(item.nodeId)" @change="selectStepHandler(item)" -->
                  {{item.name}}
                </el-checkbox>
              </el-checkbox-group>
            </template>
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-card style="margin-bottom: 10px"
                   v-if="freeStepInfo"
                   :body-style="{padding:'0!important'}"
                   shadow="never">
            <span class="hand-over-step-header"
                  style="margin-bottom: 4px">自由流步骤：
            </span>
            <!-- {{item.name}} -->
            <div style="padding:12px 12px">
              <el-button type="primary"
                         icon="el-icon-plus"
                         size="small"
                         @click="addFreeStep"
                         plain>添加自定义步骤</el-button>
              <el-button type="success"
                         v-if="freeStepInfo.freeSteps.length>0"
                         size="small"
                         @click="updateFreeStep">保存</el-button>
            </div>
            <div class="free-steps-box">
              <el-timeline>
                <el-timeline-item color="#67C23A"
                                  v-for="(item,index) in freeStepInfo.freeSteps"
                                  :key="'freeStep'+index"
                                  size="large">
                  <!-- v-for="(item,index) in freeStepInfo.freeSteps" -->
                  <div class="free-step-title">
                    步骤
                    <span>{{item.stepNo}}</span>
                    <el-link type="danger"
                             @click="removeFreeStep(item)"
                             style="float:right">删除</el-link>
                  </div>
                  <el-card shadow="hover"
                           class="free-step">
                    <el-row :gutter="20">
                      <el-col :span="9">
                        <el-form-item label="主办模式"
                                      size="small">
                          <el-select v-model="item.hostMode"
                                     @change="hostModeChange(item)">
                            <el-option :value="0"
                                       label="最先打开工作的办理人主办"></el-option>
                            <el-option :value="1"
                                       label="指定主办人"></el-option>
                            <el-option :value="3"
                                       label="任何参与人都可主办"></el-option>
                          </el-select>
                        </el-form-item>
                      </el-col>
                      <el-col :span="15">
                        <el-form-item label="主办人"
                                      v-if="item.hostMode===1"
                                      style="margin-bottom:8px">
                          <el-input size="small"
                                    :value="getUserName(item.deliverUsers,0)"
                                    readonly>
                            <el-button slot="append"
                                       @click="freeStepSelectUser(item,true,index,0)"
                                       size="small">选择
                            </el-button>
                          </el-input>
                        </el-form-item>

                        <el-form-item label="经办人">
                          <el-input size="small"
                                    :value="getUserName(item.deliverUsers,1)"
                                    readonly>
                            <el-button slot="append"
                                       @click="freeStepSelectUser(item,false,index,1)"
                                       size="small">选择
                            </el-button>
                          </el-input>
                        </el-form-item>
                      </el-col>
                    </el-row>
                  </el-card>
                </el-timeline-item>

              </el-timeline>
            </div>

          </el-card>
          <template v-for="(item, index) in deliverInfo.deliverNodes">
            <el-card shadow="never"
                     v-if="item.operation.nodeType!=='free'"
                     style="margin-bottom: 10px"
                     :body-style="{padding:'0!important'}"
                     :key="item.nodeId">
              <span class="hand-over-step-header"
                    style="margin-bottom: 15px">步骤：{{item.name}}</span>
              <p v-if="!item.operation.isSelectHost && !item.operation.isSelectCo && !item.operation.isSelectHandle && !item.operation.isSelectHandleSingle"
                 class="process-shell__users-name-box"
                 style="padding: 0 10px 10px 10px"><span style="color:#6C757D">已指定转交人员：</span>{{item.operation.promptInfo}}
              </p>
              <!--主办人-->
              <el-form-item v-if="item.operation.isSelectHost"
                            label="主办人">
                <el-input size="small"
                          readonly
                          :value="getUserName(item.deliverUsers,0)"
                          style="width: 700px">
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
                          style="width: 700px">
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
                          style="width: 700px">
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
                          style="width:700px">
                  <el-button slot="append"
                             @click="selectHandler(item.nodeId,true,index,1)"
                             size="small">选择
                  </el-button>
                </el-input>
              </el-form-item>
            </el-card>
          </template>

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
                    v-if="processShell.config.mustComment == true">&nbsp;*</span></span>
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
                         key="selectUserForNode"
                         :sourceData="currentIsAll"
                         :importData="currentImportData"
                         :isSingle="isSingle"
                         :isDataFromApi="false"
                         :disabledData="selectUserDisabledData"
                         @submit="selectResultHandler">
    </select-user-for-all>
    <select-user-for-all ref="selectUserForFreeStep"
                         :title="'选择人员'"
                         key="selectUserForFreeStep"
                         :sourceData="freeStepSelectUserInfo.sourceData"
                         :importData="freeStepSelectUserInfo.importData"
                         :isSingle="freeStepSelectUserInfo.isSingle"
                         :isDataFromApi="false"
                         :disabledData="freeStepSelectUserInfo.disabledData"
                         @submit="freeStepSelectResultHandler">
    </select-user-for-all>
    <span slot="footer"
          class="dialog-footer">
      <el-button @click="transferShowFlag=false">取消</el-button>
      <el-button type="primary"
                 @click="handOverHandler">确定</el-button>
    </span>
  </el-dialog>
  <!--   转交Dialog显示 END -->
</template>

<script>
import {
  reqDeliverWork,
  getListNextStepsByTaskId,
  getListNextStepsByNodeId,
  getFreeStepInfoByNodeId,
  updateNodeFreeSteps
} from '@/platform/api/bpm'
import { getUUID } from "@/platform/utils"
import selectUserForAll from '@/platform/common/components/select/SelectUserForAll'
export default {
  name: "HandOverDialog",
  data () {
    return {
      transferShowFlag: false,
      //转交窗口加载
      handOverLoad: false,
      currentIsAll: [],
      currentImportData: [],
      //人员选择是否是单选
      isSingle: false,
      //已选的主办人数据
      selectUserDisabledData: [],
      checkedData: [],
      checkboxGroup: [],
      //转交数据
      deliverInfo: {
        taskId: '',
        opinion: '',
        workResultOptions: [],
        operationType: 0,
        //转交节点
        deliverNodes: []
      },
      //转交步骤数据
      nextSteps: [],
      freeStepInfo: null,
      freeStepSelectUserInfo: {
        importData: [],
        sourceData: [],
        disabledData: [],
        isSingle: false,
        userType: 0,
        stepId: ""
      }
    }
  },
  props: {
  },
  watch: {

  },
  inject: [
    'processShell'
  ],
  mounted () {

  },
  created () {
  },
  components: {
    selectUserForAll
  },
  computed: {
    nodeInfo: {
      get () {
        return this.processShell.nodeInfo
      }
    }
  },
  methods: {
    updateFreeStep (callback) {
      this.handOverLoad = true;
      updateNodeFreeSteps(this.freeStepInfo).then(({ data }) => {
        if (data.code === 40000) {
          this.freeStepInfo = data.freeStepInfo;
          if (typeof callback == 'function') {
            callback(data.freeStepInfo)
          } else {
            this.$message.success(data.msg)
            this.handOverLoad = false;
          }
        } else {
          this.$message.error(data.msg)
        }
      }).catch((err) => {
        this.$message.error('保存自由流步骤失败，请重新尝试。')
      })
    },

    freeStepSelectResultHandler (data) {
      this.freeStepInfo.freeSteps.forEach((step) => {
        if (step.id === this.freeStepSelectUserInfo.stepId) {
          step.deliverUsers = step.deliverUsers.filter(user => user.userType !== this.freeStepSelectUserInfo.userType);
          data.forEach((user) => {
            step.deliverUsers.push({
              realName: user.name,
              userId: user.id,
              userType: this.freeStepSelectUserInfo.userType
            })
          })
        }
      })
    },
    freeStepSelectUser (freeStep, isSingle, index, userType) {  //自由步骤选择人员
      this.freeStepSelectUserInfo.userType = userType;
      this.freeStepSelectUserInfo.isSingle = isSingle;
      this.freeStepSelectUserInfo.stepId = freeStep.id;
      this.freeStepSelectUserInfo.importData = [];
      this.freeStepSelectUserInfo.disabledData = [];
      this.freeStepSelectUserInfo.sourceData = [];
      //拿出所有用户放到数据用户集
      this.nextSteps.forEach((step) => {
        if (step.nodeId === this.freeStepInfo.nodeId) {
          step.nextStepUsers.forEach((user) => {
            this.freeStepSelectUserInfo.sourceData.push({
              name: user.realName,
              id: user.userId
            })
          })
        }
      })
      //获取已选的数据
      freeStep.deliverUsers.forEach((user) => {
        if (user.userType !== userType) {//不是当前所选的用户类型
          this.freeStepSelectUserInfo.disabledData.push({ //放到禁用用户集
            name: user.realName,
            id: user.userId
          })
        } else {
          this.freeStepSelectUserInfo.importData.push({
            name: user.realName,
            id: user.userId
          })
        }
      })
      //取出
      this.$nextTick(() => {
        this.$refs.selectUserForFreeStep.init()
      })
      //realName:"胡翔宇"
      // userId:"fafc5551ffca4151a82f3b57cc0261e2"
      // userType:1
    },
    hostModeChange (step) {
      step.deliverUsers = [];
    },
    removeFreeStep (step) {
      this.freeStepInfo.freeSteps = this.freeStepInfo.freeSteps.filter(item => item.id !== step.id)
      this.freeStepsReorder();
    },
    //重新排序
    freeStepsReorder () {
      this.freeStepInfo.freeSteps.forEach((item, index) => {
        item.stepNo = index + 1
      })
    },
    addFreeStep () {
      let stepData = {
        id: getUUID(),
        hostMode: 0,
        deliverUsers: [],
        stepNo: 0,
      };
      this.freeStepInfo.freeSteps.push(stepData);
      this.freeStepsReorder();
    },
    init () {
      //判断是否有办理结果  并且判断是否通过办理记过验证
      let result = this.processShell.validWorkResults();
      if (result.type) {        //办理结果通过验证  继续
        //判断是否注册了beforeHandOver 事件
        if (this.processShell._events['beforeHandOver']) {   //注册了 beforeHandOver 事件
          this.processShell.$emit('beforeHandOver', this.beginHandOver, this.nodeInfo.flow.formSaveOperate);
        } else {      //未注册 beforeHandOver 事件
          this.beginHandOver(result => {})
        }
      } else {
        this.transferShowFlag = false;
        this.$message({
          message: result.message,
          type: 'error'
        });
        return
      }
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
      this.transferShowFlag = true;
      this.handOverLoad = true;

      if (callback) this.handOverCallback = callback;
      this.$nextTick(() => {
        this.$refs.handOverForm.resetFields();
      });
      this.getNextStepsByTaskId()
      // 重置表单
      this.checkboxGroup = [];
      this.checkedData = [];
      this.freeStepInfo = null;
      this.deliverInfo = {
        taskId: '',
        opinion: '',
        operationType: 0,
        deliverNodes: []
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
    isCheckedHandler (nodeId) {
      let checked = false
      this.checkboxGroup.forEach((item) => {
        if (item === nodeId) {
          checked = true
        }
      })
      return checked
    },
    //转交步骤选择结果处理
    selectStepHandler (data, val) {
      /***
       * 1. 判断操作是否是选中
       * 2. 判断定义是否是单选
       * 3. 判断所选节点是否是自由流节点
       * ***/
      let isChecked = true;             //默认操作是选择
      let isSelectManyNextStep = false; //默认是单选
      let isFreeStep = false;           //默认不是自由流步骤
      if (data.nodeType === "free") {   //判断所选节点是否是自由流节点
        isFreeStep = true;
      }
      this.checkboxGroup.forEach((item, index) => {
        //如果存在
        if (item === data.nodeId) {
          //当前操作为取消选择
          isChecked = false;
        }
      });
      if (this.nodeInfo.flowOutMode === 2 && this.nodeInfo.allowMultipleSelection === 1) {
        isSelectManyNextStep = true
      }
      //判断当前操作是选择还是取消选择
      if (isChecked) { //当前操作是选择
        if (!isSelectManyNextStep) { //非多选的情况下
          this.checkboxGroup = [];   //清空已选组
          this.checkedData = [];      //清空 checkbox 绑定数据
          this.freeStepInfo = null;         //清空自由流节点信息
          this.$set(this.deliverInfo, 'deliverNodes', []);          //清空转交节点信息
        }
        //再将数据抛入
        this.checkboxGroup.push(data.nodeId);
        this.checkedData.push(data.nodeId)
        if (isFreeStep) { //是自由流节点
          //请求自由流节点
          this.freeNodeOperationHandler(data)
        }
        let nextStepData = this.stepOperationHandler(data);  //获取选择步骤的操作
        this.deliverInfo.deliverNodes.push(nextStepData); //添加转交步骤结果
      } else {    //当前操作为取消选择
        //删除已选转交步骤
        this.checkboxGroup = this.checkboxGroup.filter(item => item !== data.nodeId);
        this.checkedData = this.checkedData.filter(item => item !== data.nodeId);
        if (data.nodeType === "free") {
          //是自由流节点
          this.freeStepInfo = null;
        } else {
          this.deliverInfo.deliverNodes.forEach((item, index) => {
            if (item.nodeId === data.nodeId) {
              this.deliverInfo.deliverNodes.splice(index, 1)
            }
          });
        }

      }
    },
    //自由流节点选择操作处理程序
    freeNodeOperationHandler (node) {
      this.handOverLoad = true
      //请求自由流节点信息
      getFreeStepInfoByNodeId(this.processShell.currentTaskId, node.nodeId).then(({ data }) => {
        if (data.code === 40000) {
          this.freeStepInfo = data.freeStepInfo;
          this.handOverLoad = false;
        } else {
          this.$message({
            message: data.msg,
            type: 'error'
          });
        }
      }).catch((err) => {
        this.$message({
          message: err,
          type: 'error'
        });
      })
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
    // 转交确定按钮点击事件
    handOverHandler () {
      let deliverWork = () => {
        let result = {
          type: true,
          message: '转交成功！'
        };
        this.handOverLoad = true;
        reqDeliverWork(this.deliverInfo).then(({ data }) => {
          this.handOverLoad = false;
          if (data.code === 40000) {
            //请求成功
            this.handOverCallback && this.handOverCallback(result);
            this.$message({
              type: 'success',
              message: result.message
            });
            this.handOverLoad = false;
            this.processShell.closePage();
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
        }).catch((err) => {
          result.type = false;
          result.message = 'HTTP请求失败';
          this.$alert(result.message, "转交任务", {
            type: 'error',
          });
          this.handOverCallback && this.handOverCallback(result);
        });
      };
      let validationResult = this.handOverValidation();
      if (this.processShell.config.mustComment == true && !this.deliverInfo.opinion) {
        this.$message({
          message: '请填写办理意见！',
          type: 'warning'
        })
        return
      }
      if (validationResult.type) {
        this.handOverLoad = true;
        this.deliverInfo.taskId = this.processShell.currentTaskId;
        this.deliverInfo.workResultOptions = this.workResultOptions;

        //判断是否有自由流节点
        if (this.freeStepInfo) {
          this.updateFreeStep(deliverWork)
        } else {
          deliverWork()
        }

      } else {
        this.$message.error(validationResult.message);
      }
    },
    getNextStepsByTaskId () {
      getListNextStepsByTaskId({
        taskId: this.nodeInfo.taskId,
        workResults: this.workResultOptions
      }).then(({ data }) => {
        if (data.code === 40000) {
          if (data.nextSteps && data.nextSteps.length > 0) {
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
    /**  获取到转交步骤后的处理程序** */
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
        this.checkedData.push(defaultStep.nodeId)
        let nextStepData = this.stepOperationHandler(defaultStep);
        this.deliverInfo.deliverNodes.push(nextStepData);
      }
      this.handOverLoad = false
    },
    //根据传入的步骤数据判断此步骤可能存在的操作交互
    stepOperationHandler (item) {
      let operation = {
        nodeType: item.nodeType,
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
    //获取已选用户的数据
    getUserName (data, userType) {
      let str = '';
      data.forEach((item, index) => {
        if (userType === item.userType) {
          str += (index+1)+':';
          str += item.realName;
          str += "、 ";
        }
      });
      return str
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

  }
}
</script>

<style lang="scss" scoped>
@import "~@/platform/assets/scss/mixi.scss";
::v-deep.free-step {
  padding: 8px;
  .el-card__body {
    padding: 8px;
  }
  .el-form-item {
    margin-bottom: 0;
  }
}
.free-steps-box {
  padding: 0 16px;
  overflow: hidden;
}
.free-step-title {
  margin-bottom: 8px;
  padding-top: 4px;
  color: #495057;
  line-height: 14px;
  font-size: 13px;
  > span {
    font-weight: bold;
    margin-left: 6px;
    font-size: 15px;
    color: $light--color--text-1;
  }
}
</style>
