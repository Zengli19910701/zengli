<template>
  <sub-page-card-box footer>
    <el-row slot="header">
      <el-col :span="24"
              class="card-title">
        <el-radio-group v-model="scope"
                        size="medium"
                        class="header-radio-group"
                        @change="scopeChange">
          <el-radio-button :label="1">
            <span class="fa fa-pencil-square-o"> 委托给他人的规则</span>
          </el-radio-button>
          <el-radio-button :label="2">
            <span class="fa fa-search"> 他人委托给自己的规则</span>
          </el-radio-button>
        </el-radio-group>
      </el-col>
    </el-row>
    <el-col slot="body"
            :span="24"
            style="margin: 10px 0px"
            v-show="scope == 1">
      <el-col :span="24">
        <el-card shadow="never"
                 style="padding: 10px">
          <el-col :span="16"
                  class="text-align-left">
            <el-button-group>
              <el-button style="margin-right: 5px"
                         size="small"
                         type="primary"
                         icon="el-icon-plus"
                         @click="addRule">新增
              </el-button>
              <el-button style="margin-right: 5px"
                         size="small"
                         type="primary"
                         icon="el-icon-minus"
                         @click="deleteRules">删除
              </el-button>
              <el-button style="margin-right: 5px"
                         size="small"
                         type="primary"
                         icon="el-icon-video-play"
                         @click="startRule">启用
              </el-button>
              <el-button style="margin-right: 5px"
                         size="small"
                         type="primary"
                         icon="el-icon-video-pause"
                         @click="stopRule">停用
              </el-button>
              <el-button style="margin-right: 5px"
                         size="small"
                         type="primary"
                         icon="el-icon-refresh"
                         @click="refresh">刷新
              </el-button>
            </el-button-group>
          </el-col>
        </el-card>
      </el-col>
      <select-user-for-all ref="selectUserForAll"
                           :title="'选择人员'"
                           :isSingle="true"
                           :isDataFromApi="true"
                           @submit="getSelectUser">
      </select-user-for-all>
      <el-dialog title="创建委托规则"
                 :visible="addRuleVisible"
                 width="24%"
                 :show-close="false"
                 :append-to-body="true">
        <el-form label-width="100px">
          <el-form-item label="要委托的工作">
            <flow-selection-tree style="margin: 0px 10px 0px 1px"
                                 placeholder="所有流程"
                                 ref="treeInput"
                                 size="small"
                                 :treeInputWidth="400"
                                 @listenToChildEvent="selectWfd">
            </flow-selection-tree>
          </el-form-item>
          <el-form-item label="是否启用">
            <el-switch v-model="usedFlagTemp"
                       active-text="是"
                       inactive-text="否">
            </el-switch>
          </el-form-item>
          <el-form-item label="有效期起始">
            <el-col :span="24">
              <el-checkbox size="small"
                           v-model="startDateMax"
                           label="不限"
                           @change="startDateMaxChange"
                           border></el-checkbox>
              <el-date-picker size="small"
                              v-if="!startDateMax"
                              v-model="delegateRule.startDate"
                              type="date"
                              value-format="yyyy-MM-dd"
                              placeholder="选择日期">
              </el-date-picker>
            </el-col>
          </el-form-item>
          <el-form-item label="有效期截止">
            <el-col :span="24">
              <el-checkbox size="small"
                           v-model="endDateMax"
                           label="不限"
                           @change="stopDateMaxChange"
                           border></el-checkbox>
              <el-date-picker v-if="!endDateMax"
                              size="small"
                              v-model="delegateRule.endDate"
                              type="date"
                              value-format="yyyy-MM-dd"
                              placeholder="选择日期">
              </el-date-picker>
            </el-col>
          </el-form-item>
          <el-form-item label="被委托人">
            <el-input v-model="delegateRule.userRealName">
              <el-button slot="append"
                         icon="el-icon-search"
                         @click="showSelectUser"></el-button>
            </el-input>
          </el-form-item>
        </el-form>
        <span slot="footer"
              class="dialog-footer">
          <el-button @click="addRuleVisible = false">取 消</el-button>
          <el-button type="primary"
                     @click="commitAddRule">确 定</el-button>
        </span>
      </el-dialog>
    </el-col>
    <el-table v-show="scope == 1"
              key="dataTable"
              ref="dataTable"
              v-loading="dataListLoading"
              slot="body"
              :data="dataList"
              border
              row-key="id"
              style="width: 100%;margin-top: 10px"
              :default-expand-all="true"
              @selection-change="selectionChangeHandle">
      <el-table-column type="selection"
                       header-align="center"
                       align="center"
                       width="50">
      </el-table-column>
      <el-table-column prop="id"
                       v-if="false"></el-table-column>
      <el-table-column label="工作名称"
                       header-align="left"
                       align="left"
                       prop="processName"
                       show-overflow-tooltip>
      </el-table-column>
      <el-table-column label="被委托人"
                       prop="delegatedUserNames"
                       header-align="left"
                       align="left"
                       show-overflow-tooltip
                       width="200">
      </el-table-column>
      <el-table-column prop="usedFlagStr"
                       label="启用"
                       header-align="left"
                       align="left"
                       width="100">
      </el-table-column>
      <el-table-column prop="startDate"
                       label="有效期起始"
                       header-align="left"
                       align="left"
                       width="200">
      </el-table-column>
      <el-table-column label="有效期截止"
                       prop="endDate"
                       header-align="left"
                       align="left"
                       width="200">
      </el-table-column>
      <el-table-column header-align="center"
                       align="center"
                       fixed="right"
                       label="操作">
        <template slot-scope="scope">
          <el-button size="mini"
                     type="text"
                     @click="deleteRule(scope.row.id)">
            删除
          </el-button>
        </template>
      </el-table-column>
    </el-table>
    <el-pagination v-show="scope == 1"
                   slot="footer"
                   :background="true"
                   @size-change="sizeChangeHandle"
                   @current-change="currentChangeHandle"
                   :current-page="pageIndex"
                   :page-sizes="[10, 20, 50, 100]"
                   :page-size="pageSize"
                   :total="totalPage"
                   layout="total, sizes, prev, pager, next, jumper">
    </el-pagination>
    <el-col slot="body"
            :span="24"
            style="margin: 10px 0px"
            v-show="scope == 2">
      <el-col :span="24">
        <el-card shadow="never"
                 style="padding: 10px">
          <el-col :span="8"
                  class="text-align-left">
            <el-button-group>
              <el-button style="margin-right: 5px"
                         size="small"
                         type="primary"
                         icon="el-icon-refresh"
                         @click="refresh2">刷新
              </el-button>
            </el-button-group>
          </el-col>
        </el-card>
      </el-col>
      <!--            <el-dialog-->
      <!--                    title="创建委托规则"-->
      <!--                    :visible="addRuleVisible"-->
      <!--                    width="24%"-->
      <!--                    :show-close="false"-->
      <!--                    :append-to-body="true"-->
      <!--            >-->
      <!--                <el-form label-width="100px">-->
      <!--                    <el-form-item label="要委托的工作">-->
      <!--                        <flow-selection-tree style="margin: 0px 10px 0px 1px"-->
      <!--                                             placeholder="所有流程"-->
      <!--                                             ref="treeInput"-->
      <!--                                             size="small"-->
      <!--                                             :treeInputWidth="400"-->
      <!--                                             @listenToChildEvent="selectWfd">-->
      <!--                        </flow-selection-tree>-->
      <!--                    </el-form-item>-->
      <!--                    <el-form-item label="是否启用">-->
      <!--                        <el-switch-->
      <!--                                v-model="usedFlagTemp"-->
      <!--                                active-text="是"-->
      <!--                                inactive-text="否"-->
      <!--                        >-->
      <!--                        </el-switch>-->
      <!--                    </el-form-item>-->
      <!--                    <el-form-item label="有效期起始">-->
      <!--                        <el-checkbox-->
      <!--                                size="small"-->
      <!--                                v-model="startDateMax"-->
      <!--                                label="不限"-->
      <!--                                @change="startDateMaxChange"-->
      <!--                                border-->
      <!--                        ></el-checkbox-->
      <!--                        >-->
      <!--                        <el-date-picker-->
      <!--                                style="margin-left: 40px;"-->
      <!--                                size="small"-->
      <!--                                v-if="!startDateMax"-->
      <!--                                v-model="delegateRule.startDate"-->
      <!--                                type="date"-->
      <!--                                value-format="yyyy-MM-dd"-->
      <!--                                placeholder="选择日期">-->
      <!--                        </el-date-picker>-->
      <!--                    </el-form-item>-->
      <!--                    <el-form-item label="有效期截止">-->
      <!--                        <el-checkbox-->
      <!--                                size="small"-->
      <!--                                v-model="endDateMax"-->
      <!--                                label="不限"-->
      <!--                                @change="stopDateMaxChange"-->
      <!--                                border-->
      <!--                        ></el-checkbox-->
      <!--                        >-->
      <!--                        <el-date-picker-->
      <!--                                style="margin-left: 40px;"-->
      <!--                                size="small"-->
      <!--                                v-if="!endDateMax"-->
      <!--                                v-model="delegateRule.endDate"-->
      <!--                                type="date"-->
      <!--                                value-format="yyyy-MM-dd"-->
      <!--                                placeholder="选择日期">-->
      <!--                        </el-date-picker>-->
      <!--                    </el-form-item>-->
      <!--                    <el-form-item label="被委托人">-->
      <!--                        <el-input v-model="delegateRule.userRealName">-->
      <!--                            <el-button slot="append" icon="el-icon-search" @click="showSelectUser"></el-button>-->
      <!--                        </el-input>-->
      <!--                    </el-form-item>-->
      <!--                </el-form>-->
      <!--                <span slot="footer" class="dialog-footer">-->
      <!--            <el-button @click="addRuleVisible = false">取 消</el-button>-->
      <!--            <el-button type="primary" @click="commitAddRule">确 定</el-button>-->
      <!--          </span>-->
      <!--            </el-dialog>-->
    </el-col>
    <el-table v-show="scope == 2"
              key="dataTable2"
              ref="dataTable2"
              v-loading="dataListLoading"
              slot="body"
              :data="dataList2"
              border
              row-key="id"
              style="width: 100%;margin-top: 10px"
              :default-expand-all="true">
      <el-table-column type="selection"
                       header-align="center"
                       align="center"
                       width="50">
      </el-table-column>
      <el-table-column prop="id"
                       v-if="false"></el-table-column>
      <el-table-column label="工作名称"
                       header-align="left"
                       align="left"
                       prop="processName"
                       show-overflow-tooltip>
      </el-table-column>
      <el-table-column label="委托人"
                       prop="userName"
                       header-align="left"
                       align="left"
                       width="200">
      </el-table-column>
      <el-table-column prop="usedFlagStr"
                       label="启用"
                       header-align="left"
                       align="left"
                       width="100">
      </el-table-column>
      <el-table-column prop="startDate"
                       label="有效期起始"
                       header-align="left"
                       align="left"
                       width="200">
      </el-table-column>
      <el-table-column label="有效期截止"
                       prop="endDate"
                       header-align="left"
                       align="left"
                       width="200">
      </el-table-column>
    </el-table>
    <el-pagination v-show="scope == 2"
                   slot="footer"
                   :background="true"
                   @size-change="sizeChangeHandle2"
                   @current-change="currentChangeHandle2"
                   :current-page="pageIndex2"
                   :page-sizes="[10, 20, 50, 100]"
                   :page-size="pageSize2"
                   :total="totalPage2"
                   layout="total, sizes, prev, pager, next, jumper">
    </el-pagination>
  </sub-page-card-box>
</template>

<script>
import flowSelectionTree from '../../common/components/flowSelectionTree'
import SelectUserForAll from './select/SelectUserForSecretLevel'
import SubPageCardBox from "@/platform/common/components/SubPageCardBox";

export default {
  name: "DelegateRule",
  data () {
    return {
      scope: 1,
      usedFlagTemp: false,
      startDateMax: true,
      endDateMax: true,
      addRuleVisible: false,
      dataListLoading: false,
      dataList: [],
      pageIndex: 1,
      pageSize: 10,
      totalPage: 0,
      dataList2: [],
      pageIndex2: 1,
      pageSize2: 10,
      totalPage2: 0,
      selectIds: [],
      delegateRule: {
        processName: "全部菜单",
        processId: "0",
        processType: "0",
        usedFlag: 1,
        startDate: null,
        endDate: null,
        delegatedUsers: [],
        userRealName: ''
      }
    };
  },
  components: {
    flowSelectionTree,
    SelectUserForAll,
    SubPageCardBox
  },
  created () {
    this.init();
  },
  methods: {
    scopeChange () {
      if (this.scope == 1) {
        this.getDataList();
      } else {
        this.getDataList2();
      }
    },
    showSelectUser () {
      this.$nextTick(() => {
        this.$refs.selectUserForAll.init()
      })
    },
    selectWfd (data) {
      if (data != null && data != undefined) {
        this.delegateRule.processId = data.flowId
        this.delegateRule.processName = data.flowName
        if (data.flowType === 'parentNode') {
          this.delegateRule.processType = '0'
        } else if (data.flowType === 'categoryNode') {
          this.delegateRule.processType = '1'
        } else {
          this.delegateRule.processType = '2'
        }
      }
    },
    getSelectUser (data) {
      if (data != null && data != undefined && data.length > 0) {
        this.delegateRule.delegatedUsers = []
        this.delegateRule.userRealName = data[0].name
        let user = new Object()
        user.userId = data[0].id
        user.realName = data[0].name
        this.delegateRule.delegatedUsers.push(user)
      }
    },
    init () {
      this.getDataList();
      this.getDataList2();
    },
    startDateMaxChange (val) {
      if (val) {
        this.delegateRule.startDate = null
      }
    },
    stopDateMaxChange (val) {
      if (val) {
        this.delegateRule.endDate = null
      }
    },
    commitAddRule () {
      if (
        this.delegateRule.delegatedUsers.length == 0
      ) {
        this.$message({
          type: "warn",
          message: "您尚未选择被委托人"
        });
      } else {
        this.$http({
          url: this.$http.adornWorkFlowUrl("bpm/delegateRules"),
          method: "post",
          data: this.$http.adornData(this.delegateRule)
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.$message({
              type: "success",
              message: data.msg
            });
            this.getDataList();
            this.addRuleVisible = false;
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
        });
      }
    },
    getDataList2 () {
      this.dataList2 = [];
      this.dataListLoading = true;
      this.$http({
        url: this.$http.adornWorkFlowUrl("bpm/delegateRulesOfMe"),
        method: "get",
        params: this.$http.adornParams({
          current: this.pageIndex2,
          size: this.pageSize2
        })
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.records && data.records.length > 0) {
            this.dataList2 = data.records;
            this.totalPage2 = data.total;
          } else {
            this.dataList2 = [];
            this.totalPage2 = 0;
          }
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
        this.dataListLoading = false;
      });
    },
    getDataList () {
      this.dataList = [];
      this.dataListLoading = true;
      this.$http({
        url: this.$http.adornWorkFlowUrl("bpm/delegateRules"),
        method: "get",
        params: this.$http.adornParams({
          current: this.pageIndex,
          size: this.pageSize
        })
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.records.length > 0) {
            this.dataList = data.records;
            this.totalPage = data.total;
          } else {
            this.dataList = [];
            this.totalPage = 0;
          }
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
        this.dataListLoading = false;
      });
    },
    addRule () {
      this.startDateMax = true;
      this.endDateMax = true;
      this.delegateRule = {
        processName: "全部菜单",
        processId: "0",
        processType: "0",
        usedFlag: 1,
        startDate: null,
        endDate: null,
        delegatedUsers: [],
        userRealName: ''
      }
      this.$nextTick(() => {
        this.$refs.treeInput.treeSelectedData = {
          flowId: '0',
          flowName: '所有流程',
          flowType: 'parentNode'
        }
        //this.$refs.treeInput.getTreeData()
      })
      this.addRuleVisible = true;
    },
    startRule () {
      if (
        this.selectIds == null ||
        this.selectIds == undefined ||
        this.selectIds.length == 0
      ) {
        this.$message({
          type: "warn",
          message: "您尚未选择任何规则"
        });
      } else {
        this.$confirm("确定启用选中的委托规则", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        }).then(() => {
          this.$http({
            url: this.$http.adornWorkFlowUrl("bpm/startDelegateRules"),
            method: "post",
            data: this.$http.adornData(this.selectIds)
          }).then(({ data }) => {
            if (data && data.code === 40000) {
              this.$message({
                type: "success",
                message: data.msg
              });
              this.getDataList();
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg);
            }
          });
        });
      }
    },
    stopRule () {
      if (
        this.selectIds == null ||
        this.selectIds == undefined ||
        this.selectIds.length == 0
      ) {
        this.$message({
          type: "warn",
          message: "您尚未选择任何规则"
        });
      } else {
        this.$confirm("确定停用选中的委托规则", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        }).then(() => {
          this.$http({
            url: this.$http.adornWorkFlowUrl("bpm/stopDelegateRules"),
            method: "post",
            data: this.$http.adornData(this.selectIds)
          }).then(({ data }) => {
            if (data && data.code === 40000) {
              this.$message({
                type: "success",
                message: data.msg
              });
              this.getDataList();
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg);
            }
          });
        });
      }
    },
    selectionChangeHandle (val) {
      if (val == null || val == undefined || val.length === 0) {
        this.selectIds = [];
      } else {
        for (let i = 0; i < val.length; i++) {
          this.selectIds.push(val[i].id);
        }
      }
    },
    deleteRule (id) {
      let ids = [];
      ids.push(id);
      this.deleteRulesOpration(ids);
    },
    deleteRulesOpration (ids) {
      if (ids == null || ids == undefined || ids.length === 0) {
        this.$message({
          type: "warn",
          message: "您尚未选择任何规则"
        });
      } else {
        this.$confirm("确定删除选中的委托规则", "提示", {
          confirmButtonText: "确定",
          cancelButtonText: "取消",
          type: "warning"
        }).then(() => {
          this.$http({
            url: this.$http.adornWorkFlowUrl("bpm/delegateRules"),
            method: "delete",
            data: this.$http.adornData(ids)
          }).then(({ data }) => {
            if (data && data.code === 40000) {
              this.$message({
                type: "success",
                message: data.msg
              });
              this.getDataList();
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg);
            }
          });
        });
      }
    },
    deleteRules () {
      this.deleteRulesOpration(this.selectIds);
    },
    refresh () {
      this.pageIndex = 1;
      this.getDataList();
    },
    refresh2 () {
      this.pageIndex2 = 1;
      this.getDataList2();
    },
    sizeChangeHandle (val) {
      this.pageSize = val;
      this.getDataList();
    },
    currentChangeHandle (val) {
      this.pageIndex = val;
      this.getDataList();
    },
    sizeChangeHandle2 (val) {
      this.pageSize2 = val;
      this.getDataList2();
    },
    currentChangeHandle2 (val) {
      this.pageIndex2 = val;
      this.getDataList2();
    }
  }
};
</script>

<style scoped></style>
