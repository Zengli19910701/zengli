<template>
  <!--   转交Dialog显示 -->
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
</template>

<script>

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
      //转交数据
      deliverInfo: {
        taskId: '',
        opinion: '',
        workResultOptions: [],
        operationType: 0,
        //转交节点
        deliverNodes: []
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
  computed: {

  },
  methods: {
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
  }
}
</script>

<style lang="scss">
</style>
