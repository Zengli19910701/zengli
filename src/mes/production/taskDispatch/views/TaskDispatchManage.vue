<template>
  <article class="split-pane">

    <split-pane :default-percent='75' :min-percent="25" split="vertical">
      <template slot="paneL">
          <vxe-toolbar custom print export :refresh="{query:this.getDataList}" style="padding: 4px 12px 0 12px;background-color: transparent">
            <template v-slot:buttons>
              <el-row :gutter="24">
                <el-col :span="8">
                  <el-select v-model="dispatchFlag" placeholder="请选择任务状态"
                             @change="dispatcherChange">
                    <el-option value="" label="任务状态">任务状态</el-option>
                    <el-option value="1" label="已派工">已派工</el-option>
                    <el-option value="0" label="未派工">未派工</el-option>
                  </el-select>
                </el-col>
                <el-col :span="10">
                  <el-input
                      style="width: 90%;"
                      placeholder="请输入任务单号/工序编号/工序名称进行搜索"
                      size="small"
                      v-model.trim="search"
                      clearable>
                    <el-button slot="append"
                               icon="el-icon-search" @click="getDataList">
                    </el-button>
                  </el-input>
                </el-col>
              </el-row>
            </template>
            <!--            <template v-slot:tools>-->
            <!--                <vxe-button title="新增" type="submit" :circle="true" @click="addOrUpdateHandle()"-->
            <!--                            icon="vxe-icon&#45;&#45;plus"></vxe-button>-->
            <!--                <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete"-->
            <!--                            @click="deleteHandle(false,'','')"-->
            <!--                            :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button>-->
            <!--            </template>-->
          </vxe-toolbar>

          <vxe-table
              style="padding: 0 12px"
              align="left"
              size="small"
              show-overflow
              show-header-overflow
              export-config
              highlight-current-row
              resizable
              :max-height="maxHeight"
              row-key
              :loading="dataListLoading"
              @current-change="handleCurrentChange"
              @checkbox-change="selectionChangeHandle"
              @checkbox-all="selectionChangeHandle"
              :checkbox-config="{checkField: 'checked', trigger: 'row'}"
              :data="dataList"
          >
            <!--                        <vxe-table-column-->
            <!--                                type="checkbox"-->
            <!--                                field="checkbox"-->
            <!--                                width="50"-->
            <!--                                fixed="left"-->
            <!--                        ></vxe-table-column>-->
            <vxe-table-column
                type="seq"
                align="center"
                width="60">
            </vxe-table-column>
            <vxe-table-column title="任务单号" field="taskNo">
            </vxe-table-column>
            <vxe-table-column title="班组" field="groupName">
            </vxe-table-column>
            <vxe-table-column
                title="人员"
                :show-overflow="false">
              <template slot-scope="scope">
                <p v-for="item in scope.row.userNameList" v-bind:key="item">{{item}}</p>
              </template>
            </vxe-table-column>
            <vxe-table-column title="产品名称" field="productName">
            </vxe-table-column>
            <vxe-table-column title="工序编号" field="processNo">
            </vxe-table-column>
            <vxe-table-column title="工序名称" field="processName">
            </vxe-table-column>
            <vxe-table-column title="计划开始时间" field="planStartTime">
            </vxe-table-column>
            <vxe-table-column title="计划结束时间" field="planEndTime">
            </vxe-table-column>
            <vxe-table-column
                field="productionMode"
                align="center"
                title="生产方式">
              <template slot-scope="scope">
                <el-tag v-if="scope.row.productionMode === 1" type="danger" effect="dark">自制</el-tag>
                <el-tag v-if="scope.row.productionMode === 0" type="primary" effect="dark">外协</el-tag>
              </template>
            </vxe-table-column>
            <vxe-table-column title="当前状态" field="state">
            </vxe-table-column>
            <vxe-table-column title="是否派工">
              <template slot-scope="scope">
                <p v-if="scope.row.dispatchFlag ===0" style="color: red">✘</p>
                <p v-else-if="scope.row.dispatchFlag === 1" style="color: blue">✔</p>
              </template>
            </vxe-table-column>
            <vxe-table-column title="工序内容" field="processContent">
            </vxe-table-column>
            <!--                    <vxe-table-column title="关键工序">-->
            <!--                        <template slot-scope="scope">-->
            <!--                            <p v-if="scope.row.keyFlag === 0" style="color: red">✘</p>-->
            <!--                            <p v-else-if="scope.row.keyFlag === 1" style="color: red">✔</p>-->
            <!--                        </template>-->
            <!--                    </vxe-table-column>-->
           <vxe-table-column align="center" title="额定工时" field="ratedHourA">
           </vxe-table-column>
          </vxe-table>

          <vxe-pager
              class="page"
              perfect
              size="small"
              :current-page="current"
              :page-size="size"
              :total="total"
              :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
              @page-change="currentChangeHandle"
          ></vxe-pager>
      </template>
      <template slot="paneR">
        <el-container class="select-result-box" direction="vertical" style="padding: 16px">
          <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
                   @keyup.enter.native="dataFormSubmit()" label-width="80px">
            <el-col :span="24">
              <el-form-item label="任务单号">
                <el-input v-model="dataForm.taskNo" size="mini" readonly
                          disabled></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="工序编号">
                <el-input v-model="dataForm.processNo" size="mini"
                          disabled></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="工序名称">
                <el-input v-model="dataForm.processName" size="mini"
                          disabled></el-input>
              </el-form-item>
            </el-col>
           <el-col :span="24">
             <el-form-item label="定额工时">
               <el-input v-model="dataForm.ratedHour" size="mini"
                         disabled></el-input>
             </el-form-item>
           </el-col>
            <el-col :span="24">
              <el-form-item label="工序内容">
                <el-input type="textarea" v-model="dataForm.processContent" disabled
                          :autosize="{ minRows: 4, maxRows: 8 }"
                          size="mini"></el-input>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="开始时间">
                <el-date-picker v-model="dataForm.planStartTime" size="mini"
                                disabled
                                format="yyyy-MM-dd"
                                value-format="yyyy-MM-dd">>
                </el-date-picker>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="结束时间">
                <el-date-picker v-model="dataForm.planEndTime" size="mini"
                                disabled
                                format="yyyy-MM-dd"
                                value-format="yyyy-MM-dd">>
                </el-date-picker>
              </el-form-item>
            </el-col>
            <el-col :span="24">
              <el-form-item label="选择人员" prop="inspectionRequirement">
                <el-select v-model="dataForm.userId" multiple placeholder="请选择" style="margin-right: 10px">
                  <el-option v-for="item in UserList" :key="item.id" :value="item.id"
                             :label="item.realName"></el-option>
                </el-select>
              </el-form-item>
            </el-col>
          </el-form>
          <div style="position: absolute;bottom: 5px;width: 100%">
            <el-col :span="12">
              <el-button size="medium" @click="cancelHandle()" style="width: 90%"
                         :disabled="dataForm.dispatchFlag===0">撤销
              </el-button>
            </el-col>
            <el-col :span="12">
              <el-button type="success" size="medium"
                         @click="dispatchHandle()" style="width: 90%"
                         :disabled="this.dataForm.id == '' || dataForm.dispatchFlag ===1 || !dataForm.userId.length>0">
                分派
              </el-button>
            </el-col>
          </div>
        </el-container>
      </template>
    </split-pane>
  </article>
</template>
​
<script>

import splitPane from 'vue-splitpane';

export default {
  data() {
    return {
      maxHeight: document.documentElement.clientHeight - 186,
      dispatchFlag: '',
      startDate: '',
      endDate: '',
      selectValue: '',
      timeValue: [],
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      currentRow: [],
      current: 1,
      size: 10,
      total: 0,
      dataList: [],
      UserList: [],
      dataForm: {
        id: '',
        taskNo: '',
        processNo: '',
        processName: '',
        ratedHour: '',
        processContent: '',
        inspectionRequirement: '',
        taskQty: '',
        planStartTime: '',
        planEndTime: '',
        userId: [],
        dispatchFlag: '',
        state: '',
        groupId: ''
      },
      firstDataId: '',
      search: '',
      inventoryId: '',
      dataRule: {}
    }
  },

  created() {
    this.getDataList();
    this.appHttp({
      url: this.appHttp.adornAppUrl('/wipTask/queryDepUserList'),
      params: this.appHttp.adornParams({
      }),
      method: 'get',
    }).then(({data}) => {
      if (data && data.code === 40000) {
        this.UserList = data.list
      } else {
        this.UserList = []
      }
    })
  },

  components: {
    splitPane
  },

  methods: {
    // 每页数
    sizeChangeHandle(val) {
      this.size = val
      this.current = 1
      this.getDataList()
    },
    //分页改变
    currentChangeHandle({type, currentPage, pageSize}) {
      if (type === "current") {
        this.current = currentPage;
        this.getDataList();
      } else {
        this.sizeChangeHandle(pageSize);
      }
    },

    clickHandler(row, column, event) {

    },

    userSelectChange(item) {
      console.log(item)
    },

    searchHandler() {
      this.getDataList()
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = []
      this.dataListSelectionsName = []
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].id)
        this.dataListSelectionsName.push(val.records[i].processName)
      }
    },

    clearResultHandler() {
      this.inventoryId = '';
      this.dataForm.taskNo = '';
      this.dataForm.processNo = '';
      this.dataForm.processName = '';
      this.dataForm.ratedHour = '';
      this.dataForm.processContent = '';
      this.dataForm.taskQty = '';
      this.dataForm.inspectionRequirement = '';
      this.dataForm.planStartTime = '';
      this.dataForm.planEndTime = '';
      this.dataForm.dispatchFlag = 1;
      this.dataForm.state = '';
    },

    handleCurrentChange(val) {
      this.clearResultHandler();
      this.dataForm.id = val.row.id
      this.dataForm.taskNo = val.row.taskNo
      this.dataForm.processNo = val.row.processNo
      this.dataForm.processName = val.row.processName
      this.dataForm.ratedHour = val.row.ratedHour
      this.dataForm.processContent = val.row.processContent
      this.dataForm.inspectionRequirement = val.row.inspectionRequirement
      this.dataForm.taskQty = val.row.taskQty
      this.dataForm.planStartTime = val.row.planStartTime
      this.dataForm.planEndTime = val.row.planEndTime
      this.dataForm.dispatchFlag = val.row.dispatchFlag;
      this.dataForm.state = val.row.startTime
    },

    dispatcherChange() {
      this.current = 1;
      this.size = 10;
      this.getDataList()
    },

    //班组列表
    getUserList() {
      this.UserList = [];
      if (this.dataForm.dispatchFlag == 1) {
        return;
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl('/wipTask/queryDepUserList'),
        params: this.appHttp.adornParams({
          'sectionId': this.dataForm.sectionId,
        }),
        method: 'get',
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.UserList = data.list
        } else {
          this.UserList = []
        }
      })
    },


    getDataList() {
      this.dataList = []
      this.dataListLoading = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('/wipTask/teamTask'),
        method: 'get',
        params: this.appHttp.adornParams({
          'current': this.current,
          'size': this.size,
          // 'sectionId': this.sectionId,
          'dispatchFlag': this.dispatchFlag,
          'firstDataId': this.firstDataId,
          'search': this.search,
          'startDate': this.timeValue != null ? this.timeValue[0] : "",
          'endDate': this.timeValue != null ? this.timeValue[1] : "",
        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.dataList = data.page.records
            this.total = data.page.total
          } else {
            this.dataList = []
            this.total = 0
          }
        } else {
          this.dataList = []
        }
        this.dataListLoading = false
      })
    },


    dispatchHandle() {
      this.isSubmitDisable = true;
      console.log(this.dataForm.userId)
      let userIds = ""
      this.dataForm.userId.forEach((item)=>{
        userIds += item + ",";
      })
      this.appHttp({
        url: this.appHttp.adornAppUrl('/wipTask/dispatch'),
        method: 'put',
        params: this.appHttp.adornParams({
          'id': this.dataForm.id,
          'userIds': userIds,
        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
            type: 'success',
            duration: 1500
          });
          this.getDataList();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg)
        }
      })
    },

    cancelHandle() {
      this.isSubmitDisable = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl('/wipTask/cancel'),
        method: 'put',
        data: this.appHttp.adornParams({
          'id': this.dataForm.id,

        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
            type: 'success',
            duration: 1500
          });
          this.getDataList();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg)
        }
      })
    },
  }
}
</script>
<style>
.page {
  position: absolute;
  bottom: 0;
  left: 16px;
  width: calc(100% - 32px);
}
</style>