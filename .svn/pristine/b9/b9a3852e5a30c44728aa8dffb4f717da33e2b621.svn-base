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
            <span class="fa fa-pencil-square-o"> 待办中</span>
          </el-radio-button>
          <el-radio-button :label="2">
            <span class="fa fa-check"> 已办结</span>
          </el-radio-button>
        </el-radio-group>
      </el-col>
    </el-row>
    <el-col :span="24"
            slot="body"
            style="margin: 10px 0px"
            v-if="scope===1">
      <el-col :span="24">
        <el-card shadow="never"
                 style="padding: 10px">
          <el-col :span="8">
            <el-select @change="selectChange1"
                       v-model="flowID1"
                       placeholder="请选择流程"
                       style="width: 100%;"
                       size="small">
              <el-option v-for="item in flowData1"
                         :key="item.id"
                         :label="item.name"
                         :value="item.id">
              </el-option>
            </el-select>
          </el-col>
          <el-col :span="8">
            <el-input clearable
                      v-model="searchStr1"
                      style="width: 100%"
                      size="small">
              <el-button type="primary"
                         size="small"
                         slot="append"
                         icon="el-icon-search"
                         @click="search1Handler()">查询
              </el-button>
            </el-input>
          </el-col>
          <el-col :span="8"
                  class="text-align-right">
            <el-button-group>
              <el-button title="删除工作"
                         size="small"
                         style="margin-right: 5px"
                         type="primary"
                         icon="el-icon-close"
                         :disabled="selection1.length <= 0"
                         @click="delHandler()">删除
              </el-button>
              <!--                    <el-button title="作废工作"-->
              <!--                               size="small"-->
              <!--                               style="margin-right: 5px"-->
              <!--                               type="warning" icon="el-icon-delete"-->
              <!--                               :disabled="selection1.length <= 0"-->
              <!--                               @click="cancelHandler()">作废-->
              <!--                    </el-button>-->
              <el-button title="批量结转待办工作"
                         size="small"
                         style="margin-right: 5px"
                         type="primary"
                         icon="fa fa-stack-overflow"
                         :disabled="selection1.length <= 0"
                         @click="carryForwardHandler()"> 批量结转
              </el-button>
              <el-button title="刷新"
                         size="small"
                         style="margin-right: 5px"
                         icon="el-icon-refresh"
                         @click="refresh1Handler()">刷新
              </el-button>
            </el-button-group>
          </el-col>
        </el-card>
      </el-col>
      <el-dialog title="批量结转操作结果"
                 :visible="multiDeliverWorkVisiable"
                 width="24%"
                 :show-close="false"
                 :append-to-body="true">
        <div style="max-height: 600px;overflow-scrolling: auto;">

          <div v-for="data in multiDeliverWorkData" :key="data.id">
            <el-alert effect="dark"
                      v-if="!data.result"
                      :closable="false"
                      type="info">
              办理{{data.workNo}}-{{data.name}}
            </el-alert>
            <br>
            <el-alert effect="dark"
                      :closable="false"
                      type="success"
                      v-if="!data.result && data.success">
              办结成功
            </el-alert>
            <el-alert effect="dark"
                      :closable="false"
                      type="error"
                      v-if="!data.result && !data.success">
              办结失败,信息：{{data.errorInfo}}
            </el-alert>
            <el-divider v-if="!data.result" />
            <el-alert :closable="false"
                      v-if="data.result"
                      effect="dark"
                      type="warning">
              {{data.resultInfo}}
            </el-alert>
          </div>
        </div>
        <span slot="footer"
              class="dialog-footer">
          <el-button type="primary"
                     @click="multiDeliverWorkOver">确 定</el-button>
        </span>
      </el-dialog>
      <el-dialog title="任务删除结果"
                 :visible="deleteWorkVisiable"
                 width="24%"
                 :show-close="false"
                 :append-to-body="true">
        <div style="height: 600px;overflow-scrolling: auto;">

          <div v-for="data in deleteWorkData" :key="data.id">
            <el-alert effect="dark"
                      :closable="false"
                      type="info">删除：{{data.flowNo}}</el-alert>
            <br>
            <el-alert effect="dark"
                      :closable="false"
                      type="success"
                      v-if="data.success == 1">
              {{data.message}}
            </el-alert>
            <el-alert effect="dark"
                      :closable="false"
                      type="error"
                      v-if="data.success == 0">
              删除失败,信息：{{data.message}}
            </el-alert>
            <el-divider />
          </div>
        </div>
        <span slot="footer"
              class="dialog-footer">
          <el-button type="primary"
                     @click="deleteWorkOver">确 定</el-button>
        </span>
      </el-dialog>
    </el-col>
    <el-table ref="multipleTable1"
              v-loading="dataListLoading"
              v-if="scope===1"
              slot="body"
              :data="jobSummaryList1"
              border
              row-key="id"
              style="width: 100%;margin-top: 10px"
              :default-expand-all="true"
              @selection-change="selection1ChangeHandle"
              @row-dblclick="rowDoubleClickHandler">
      <el-table-column type="selection"
                       header-align="center"
                       align="center"
                       key="selection1"
                       width="50">
      </el-table-column>
      <el-table-column prop="id"
                       key="id1"
                       v-if="false">
      </el-table-column>
      <el-table-column prop="workNo"
                       label="工作文号"
                       header-align="left"
                       align="left"
                       key="workNo"
                       width="400">
      </el-table-column>
      <el-table-column prop="starterRealName"
                       label="发起人"
                       key="originator1"
                       header-align="left"
                       align="left">
      </el-table-column>
      <el-table-column prop="name"
                       label="当前步骤"
                       header-align="left"
                       key="nowStep1"
                       align="left"
                       show-overflow-tooltip>
      </el-table-column>
      <el-table-column prop="assigneeRealName"
                       label="办理人"
                       header-align="left"
                       key="transactor1"
                       align="left">
      </el-table-column>
      <el-table-column label="收到工作时间"
                       header-align="left"
                       key="handoverTime1"
                       align="left"
                       width="200">
        <template slot-scope="scope">
          <i class="el-icon-time"></i>
          <span style="margin-left: 10px">{{ scope.row.createTime }}</span>
        </template>
      </el-table-column>
      <!--            <el-table-column-->
      <!--                    label="操作"-->
      <!--                    header-align="left"-->
      <!--                    align="left"-->
      <!--                    fixed="right"-->
      <!--                    min-width="300px">-->
      <!--                <template slot-scope="scope">-->
      <!--                    <el-button-->
      <!--                            size="mini"-->
      <!--                            type="success"-->
      <!--                            icon="el-icon-check"-->
      <!--                            @click="completedHandler(scope.row.id)" plain>办理完毕-->
      <!--                    </el-button>-->
      <!--                    <el-button-->
      <!--                            size="mini"-->
      <!--                            type="primary"-->
      <!--                            icon="el-icon-s-custom"-->
      <!--                            @click="trustProcessHandler(scope.row.id)" plain>委托办理-->
      <!--                    </el-button>-->
      <!--                    <el-button-->
      <!--                            size="mini"-->
      <!--                            type="warning"-->
      <!--                            icon="el-icon-refresh-left"-->
      <!--                            @click="rejectHandler(scope.row.id)" plain>驳回-->
      <!--                    </el-button>-->
      <!--                </template>-->
      <!--            </el-table-column>-->
    </el-table>
    <el-pagination v-if="scope===1"
                   slot="footer"
                   :background="true"
                   @size-change="sizeChange1Handle"
                   @current-change="currentChange1Handle"
                   :current-page="pageIndex1"
                   :page-sizes="[10, 20, 50, 100]"
                   :page-size="pageSize1"
                   :total="totalPage1"
                   layout="total, sizes, prev, pager, next, jumper">
    </el-pagination>
    <el-col :span="24"
            slot="body"
            style="margin: 10px 0px"
            v-if="scope===2">
      <el-col :span="24">
        <el-card shadow="never"
                 style="padding: 10px">
          <el-col :span="8">
            <el-select @change="selectChange2"
                       v-model="flowID2"
                       placeholder="请选择流程"
                       style="width: 100%;"
                       size="small">
              <el-option v-for="item in flowData2"
                         :key="item.id"
                         :label="item.name"
                         :value="item.id">
              </el-option>
            </el-select>
          </el-col>
          <el-col :span="8">
            <el-input clearable
                      v-model="searchStr2"
                      size="small"
                      placeholder="输入工作文号检索"
                      style="width: 100%;">
              <el-button type="primary"
                         size="small"
                         slot="append"
                         icon="el-icon-search"
                         @click="search2Handler()">查询
              </el-button>
            </el-input>
          </el-col>
        </el-card>
      </el-col>
    </el-col>

    <el-table ref="multipleTable2"
              v-loading="dataListLoading"
              v-if="scope===2"
              slot="body"
              :data="jobSummaryList2"
              border
              row-key="id"
              style="width: 100%;margin-top: 10px"
              :default-expand-all="true"
              @selection-change="selection2ChangeHandle"
              @row-dblclick="rowDoubleClickHandler">
      <el-table-column type="selection"
                       header-align="center"
                       align="center"
                       key="selection2"
                       width="50">
      </el-table-column>
      <el-table-column prop="id"
                       key="id1"
                       v-if="false">
      </el-table-column>
      <el-table-column prop="workNo"
                       label="工作文号"
                       header-align="left"
                       align="left"
                       key="workNo"
                       width="400">
      </el-table-column>
      <el-table-column prop="starterRealName"
                       label="发起人"
                       key="originator1"
                       header-align="left"
                       align="left">
      </el-table-column>
      <el-table-column prop="name"
                       label="步骤名称"
                       header-align="left"
                       key="nowStep1"
                       align="left"
                       show-overflow-tooltip>
      </el-table-column>
      <el-table-column prop="assigneeRealName"
                       label="办理人"
                       header-align="left"
                       key="transactor1"
                       align="left">
      </el-table-column>
      <el-table-column label="结束时间"
                       header-align="left"
                       key="handoverTime1"
                       align="left"
                       width="200">
        <template slot-scope="scope">
          <i class="el-icon-time"></i>
          <span style="margin-left: 10px">{{ scope.row.endTime }}</span>
        </template>
      </el-table-column>
      <el-table-column label="操作"
                       header-align="left"
                       align="left"
                       width="200">
        <template slot-scope="scope">
          <el-button size="mini"
                     type="primary"
                     :key="'btn'+scope.row.id"
                     icon="el-icon-refresh-left"
                     @click="drawback(scope.row)"
                     plain>
            撤回
          </el-button>
        </template>
      </el-table-column>
      <!--            <el-table-column-->
      <!--                    label="操作"-->
      <!--                    header-align="left"-->
      <!--                    align="left"-->
      <!--                    fixed="right"-->
      <!--                    min-width="120px">-->
      <!--                <template slot-scope="scope">-->
      <!--                    <el-button-->
      <!--                            size="mini"-->
      <!--                            type="warning"-->
      <!--                            icon="el-icon-refresh-left"-->
      <!--                            @click="rejectHandler(scope.row.id)" plain>驳回-->
      <!--                    </el-button>-->
      <!--                </template>-->
      <!--            </el-table-column>-->
    </el-table>
    <el-pagination v-if="scope===2"
                   slot="footer"
                   :background="true"
                   @size-change="sizeChange2Handle"
                   @current-change="currentChange2Handle"
                   :current-page="pageIndex2"
                   :page-sizes="[10, 20, 50, 100]"
                   :page-size="pageSize2"
                   :total="totalPage2"
                   layout="total, sizes, prev, pager, next, jumper">
    </el-pagination>
  </sub-page-card-box>
</template>

<script>
import SubPageCardBox from '@/platform/common/components/SubPageCardBox'

export default {
  // 工作监控
  name: "jobMonitor",
  data () {
    return {
      deleteWorkVisiable: false,
      deleteWorkData: [],
      timer: null,
      multiDeliverWorkVisiable: false,
      multiDeliverWorkDataSuccessCount: 0,
      multiDeliverWorkDataFailedCount: 0,
      multiDeliverWorkDataCount: 0,
      multiDeliverWorkData: [],
      messageBox: '',
      scope: 1,
      appId: '',
      flowData: [],

      // 待办中
      flowData1: [],
      flowID1: null,
      searchStr1: '',
      selection1: [],
      jobSummaryList1: [],
      pageIndex1: 1,
      pageSize1: 10,
      totalPage1: 0,
      // 已办结
      flowData2: [],
      flowID2: null,
      searchStr2: '',
      selection2: [],
      jobSummaryList2: [],
      pageIndex2: 1,
      pageSize2: 10,
      totalPage2: 0,
      dataListLoading: false,
      deleteFlowinstIds: [],
      deleteWorkData: []
    }
  },
  components: {
    SubPageCardBox
  },
  created () {
    this.appId = this.$cookie.get("appName")
    this.scope = 1
    this.initFlowNature()
  },
  methods: {
    initFlowNature () {
      this.searchStr1 = ''
      this.searchStr2 = ''
      this.listFlowsWithAdminAuth()
    },
    listFlowsWithAdminAuth () {
      this.$http({
        url: this.$http.adornWorkFlowUrl("bpm/listFlowsWithAdminAuth"),
        method: "get"
      }).then(({ data }) => {
        if (data && data.code === 40000 && data.list && data.list.length > 0) {
          this.flowData1 = data.list
          this.flowData2 = data.list
          let flow = this.flowData1[0]
          this.flowID1 = flow.id
          this.flowID2 = flow.id
          this.scopeChange()
        } else {
          this.flowData1 = []
          this.flowData2 = []
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },
    scopeChange () {
      this.selection1 = []
      this.selection2 = []
      if (this.scope === 1) {
        this.jobSummaryList1 = []
        this.getJobSummary1()
      } else if (this.scope === 2) {
        this.jobSummaryList2 = []
        this.getJobSummary2()
      }
    },
    selectChange1 (val) {
      this.flowID1 = val
      this.pageIndex1 = 1
      this.getJobSummary1()
    },
    selectChange2 (val) {
      this.flowID2 = val
      this.pageIndex2 = 1
      this.getJobSummary2()
    },
    /**
     * scope===1
     */
    // 多选
    selection1ChangeHandle (val) {
      this.selection1 = val
      this.deleteFlowinstIds = []
      if (val != null && val != undefined && val.length > 0) {
        for (let i = 0; i < val.length; i++) {
          this.deleteFlowinstIds.push(val[i].flowInstanceId)
        }
      }
    },
    // 查询
    search1Handler () {
      this.pageIndex1 = 1
      this.getJobSummary1()
    },
    // 刷新
    refresh1Handler () {
      this.getJobSummary1()
    },
    // 获取工作摘要/ 文号
    getJobSummary1 () {
      this.getJobSummary(0)
    },
    multiDeliverWorkOver () {
      this.multiDeliverWorkVisiable = false
      this.getJobSummary1()
    },
    drawback (row) {
      console.log(row)
      this.$confirm(`您确定要撤回此工作：${row.workNo}?`, {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }).then(() => {
        this.$http({
          url: this.$http.adornWorkFlowUrl('bpm/recoverFlowInstance/' + row.flowInstanceId + '/' + row.id),
          method: 'get'
        }).then(({ data }) => {
          if (data && data.code == 40000) {
            this.$message({
              type: "success",
              message: data.msg
            });
            this.getJobSummary2()
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
        }).catch()
      }).catch()
    },
    multiDeliverWork () {
      if (this.multiDeliverWorkDataCount < this.selection1.length) {
        let row = this.selection1[this.multiDeliverWorkDataCount]
        this.$http({
          url: this.$http.adornWorkFlowUrl("bpm/deliverWorkByTaskId/" + row.id),
          method: "post"
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            row.success = true
            this.multiDeliverWorkDataSuccessCount++
          } else {
            row.success = false
            row.errorInfo = data.msg
            this.multiDeliverWorkDataFailedCount++
          }
          this.multiDeliverWorkDataCount++;
          this.multiDeliverWorkData.push(row);
          this.multiDeliverWork();
        }).catch(() => {
          this.multiDeliverWorkDataCount++;
        });
      } else {
        this.multiDeliverWorkData.push({
          result: true,
          resultInfo: '批量办结转交办理完成，共成功办理' + this.multiDeliverWorkDataSuccessCount + '项，处理失败' + this.multiDeliverWorkDataFailedCount + '项'
        });
      }
    },
    deleteWorkOver () {
      this.deleteWorkVisiable = false
      this.getJobSummary1()
    },
    // 删除工作
    delHandler () {
      this.$confirm("确定删除选中的工作流程", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        this.deleteWorkData = []
        this.$http({
          url: this.$http.adornWorkFlowUrl("bpm/delete"),
          method: "post",
          data: this.$http.adornData(this.deleteFlowinstIds)
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            // this.$message({
            //     type: "success",
            //     message: data.msg
            // });
            // this.getJobSummaryList(0);
            this.deleteWorkData = data.results
            this.deleteWorkVisiable = true
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
        });
      });
    },
    // 作废工作
    cancelHandler () {

    },
    // 批量结转待办工作
    carryForwardHandler () {
      this.$confirm("确定批量结转选中的工作", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning"
      }).then(() => {
        this.multiDeliverWorkVisiable = true
        this.multiDeliverWorkData = []
        this.multiDeliverWorkDataCount = 0
        this.multiDeliverWorkDataSuccessCount = 0
        this.multiDeliverWorkDataFailedCount = 0
        this.multiDeliverWork();
      });
    },
    /**
     * scope===2
     */
    selection2ChangeHandle (val) {
      this.selection2 = val
    },
    getJobSummary2 () {
      this.getJobSummary(1)
    },
    getJobSummary (type) {
      this.dataListLoading = true
      this.$http({
        url: this.$http.adornWorkFlowUrl('bpm/listTaskMonitor'),
        method: 'get',
        params: this.$http.adornParams({
          'current': type === 0 ? this.pageIndex1 : this.pageIndex2,
          'size': type === 0 ? this.pageSize1 : this.pageSize2,
          'completed': type,
          'flowId': type === 0 ? this.flowID1 : this.flowID2,
          'searchStr': type === 0 ? this.searchStr1 : this.searchStr2,
        })
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.tasks && data.tasks.length > 0) {
            if (type === 0) {
              this.jobSummaryList1 = data.tasks
              this.totalPage1 = data.total
            } else {
              this.jobSummaryList2 = data.tasks
              this.totalPage2 = data.total
            }
          } else {
            if (type === 0) {
              this.jobSummaryList1 = []
              this.totalPage1 = 0
            } else {
              this.jobSummaryList2 = []
              this.totalPage2 = 0
            }
          }
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg)
        }
        this.dataListLoading = false
      })
    },
    search2Handler () {
      this.pageIndex2 = 1
      this.getJobSummary2()
    },
    // 每页数
    sizeChange1Handle (val) {
      this.pageSize1 = val
      this.pageIndex1 = 1
      this.getJobSummary1()
    },
    // 分页空间 当前页改变 触发事件方法
    currentChange1Handle (val) {
      this.pageIndex1 = val
      this.getJobSummary1()
    },
    // 每页数
    sizeChange2Handle (val) {
      this.pageSize2 = val
      this.pageIndex2 = 2
      this.getJobSummary2()
    },
    // 分页空间 当前页改变 触发事件方法
    currentChange2Handle (val) {
      this.pageIndex2 = val
      this.getJobSummary2()
    },
    // 当表格某一行被双击时触发
    rowDoubleClickHandler (row, column, event) {
      this.$http({
        url: this.$http.adornWorkFlowUrl("bpm/updateFocusWorkReadTime"),
        method: "get",
        params: this.$http.adornParams({
          'taskId': row.id
        })
      });
      this.$router.openTaskWindow({
        taskId: row.id
      });
    }
  }
}
</script>

<style scoped>
</style>
