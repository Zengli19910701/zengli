<template>
  <article>
      <div slot="header">
        <!-- <vxe-toolbar custom print export :refresh="{query:this.refresh}"> -->
        <vxe-toolbar>
          <template v-slot:buttons>
            <el-form :inline="true" :model="formInline" style="margin-left: 10px;margin-top: 15px;">
              <el-form-item label="大区：">
                <el-select v-model="formInline.areaName" placeholder="请选择大区" clearable filterable style="width: 120px;">
                  <el-option
                    v-for="item in areaData"
                    :key="item.areaName"
                    :label="item.areaName"
                    :value="item.areaName">
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="管理员姓名：">
                <el-input
                    placeholder="请输入姓名"
                    size="small"
                    v-model="formInline.userName"
                    clearable
                    style="width: 120px;"
                    >
                </el-input>
              </el-form-item>
              <el-form-item label="计划时间：">
                <el-date-picker
                    size="small"
                    v-model="formInline.datelist"
                    clearable
                    style="width: 250px;"
                    type="daterange"
                    value-format="yyyy-MM-dd"
                    range-separator="-"
                    start-placeholde="开始时间"
                    end-placeholde="结束时间">
                </el-date-picker>
              </el-form-item>

              <el-button type="primary" @click="getDataList">查询</el-button>
            </el-form>
          </template>
        </vxe-toolbar>
      </div>

      <vxe-table
      ref="dataTable"
          align="center"
          size="small"
          max-height="500px"
          show-overflow
          :print-config={}
          :export-config={}
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :loading="dataListLoading"
          :data="dataList"
      >
        <vxe-table-column title="计划ID" field="planId" :show-overflow-tooltip="true" min-width="80"  v-if="false">
        </vxe-table-column>
        <vxe-table-column title="序号" type="seq" width="80">
        </vxe-table-column>
        <vxe-table-column title="计划编号" field="planNum" :show-overflow-tooltip="true" min-width="200">
        </vxe-table-column>
        <vxe-table-column title="发起日期" field="createTime" :show-overflow-tooltip="true" min-width="200">
        </vxe-table-column>
        <vxe-table-column title="计划大区" field="areaName" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="计划地点" field="area" :show-overflow-tooltip="true" min-width="200">
        </vxe-table-column>
        <vxe-table-column title="原工号" field="originalProject" :show-overflow-tooltip="true" min-width="200">
        </vxe-table-column>
        <vxe-table-column title="服务工号" field="serviceProject" :show-overflow-tooltip="true" min-width="200">
        </vxe-table-column>
        <vxe-table-column title="服务类型" field="serviceTypeName" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="计划时间" field="planDate" :show-overflow-tooltip="true" min-width="200">
        </vxe-table-column>
        <vxe-table-column title="计划周期" field="planCycle" :show-overflow-tooltip="true" min-width="150">
        </vxe-table-column>
        <vxe-table-column title="需要人数" field="userCount" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="管理员" field="userName" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="执行状态" field="planStatusName" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="工作内容" field="workContent" :show-overflow-tooltip="true" min-width="200">
        </vxe-table-column>
        <vxe-table-column title="实际完成时间" field="endtime" :show-overflow-tooltip="true" min-width="200">
        </vxe-table-column>

        <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="120"
            title="操作">
          <template slot-scope="scope">
            <el-button
                size="mini"
                type="text"
                title="日志"
                @click="planLog(scope.row.planId)">日志
            </el-button>
          </template>
        </vxe-table-column>
      </vxe-table>

      <vxe-table
        v-if="this.LogList.length>0"
          align="center"
          size="small"
          max-height="500px"
          show-overflow
          :print-config={}
          :export-config={}
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :loading="dataListLoading1"
          :data="LogList"
      >
        <vxe-table-column title="ID" field="logId" :show-overflow-tooltip="true" min-width="80" v-if="false">
        </vxe-table-column>
        <vxe-table-column title="序号" type="seq" width="80">
        </vxe-table-column>
        <vxe-table-column title="大区" field="areaName" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="填报人" field="reporterName" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="工号" field="userNumber" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="部门" field="reporterDeptName" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="内容" field="logContent" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="类型" field="serviceTypeName" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="原工号" field="originalProject" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="服务工号" field="serviceProject" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="填报时间" field="reportDate" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="完成时间" field="finishDate" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="计划编号" field="planNum" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="卡类型" field="planStatus" :show-overflow-tooltip="true" min-width="80">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.planStatus === 'UNEXECUTED'" type="primary" effect="dark">未执行</el-tag>
            <el-tag v-else-if="scope.row.planStatus === 'EXECUTED'" type="primary" effect="dark">执行中</el-tag>
            <el-tag v-else-if="scope.row.planStatus === 'Completed'" type="primary" effect="dark">已完成</el-tag>
            <el-tag v-else type="primary" effect="dark">{{scope.row.planStatus}}</el-tag>
          </template>
        </vxe-table-column>

        <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="120"
            title="操作">
          <template slot-scope="scope">
            <el-button
                size="mini"
                type="text"
                title="考勤"
                @click="Attendance(scope.row.reporterName)">考勤
            </el-button>
          </template>
        </vxe-table-column>
      </vxe-table>

      <vxe-table
        v-if="this.AttendanceList.length>0"
          align="center"
          size="small"
          max-height="500px"
          show-overflow
          :print-config={}
          :export-config={}
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :loading="dataListLoading2"
          :data="AttendanceList"
      >
        <vxe-table-column title="ID" field="attendanceId" :show-overflow-tooltip="true" min-width="80" v-if="false">
        </vxe-table-column>
        <vxe-table-column title="序号" type="seq" width="80">
        </vxe-table-column>
        <vxe-table-column title="部门" field="deptName" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="大区" field="areaName" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="姓名" field="userName" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="打卡时间" field="attendanceDate" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="打卡地点" field="address" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="卡类型" field="attendanceType" :show-overflow-tooltip="true" min-width="80">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.attendanceType === 'VALID'" type="primary" effect="dark">有效卡</el-tag>
            <el-tag v-else type="primary" effect="dark">无效卡</el-tag>
          </template>
        </vxe-table-column>
      </vxe-table>
      
  </article>
</template>
​
<script>
export default {
  name: 'Plan',
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,

      //搜索条件
      formInline:{
        planId: '',
        areaName: '',			//大区
        userName: '',			//姓名
        datelist:'',
      },
      //大区选项
      areaData: [
        {areaName:"中部"},
        {areaName:"南部"},
        {areaName:"北部"},
      ],

      LogList: [],
      dataListLoading1: false,
      AttendanceList: [],
      dataListLoading2: false,
    }
  },
  components: {
  },
  created() {
    this.getDataList()
  },
  methods: {
    //刷新
    refresh() {
      (this.formInline.areaName = "");
      (this.formInline.userName = "");
      (this.formInline.datelist = "");

      this.getDataList();
    },
    //获取数据
    getDataList() {
      //查询条件
      var json = JSON.stringify(this.formInline);

      this.dataList = []
      this.dataListLoading = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('/afterservice/StaManage/Plan'),
        method: 'get',
        params: this.appHttp.adornParams({
          'current': this.current,
          'size': this.size,
          'search': json
        })
      }).then(({data}) => {
        console.log("统计计划：",data);
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.dataList = data.page
          } else {
            this.dataList = []
          }
        } else {
          this.dataList = []
        }
        this.dataListLoading = false
      })
    },

    planLog(planId){
      console.log(planId);
      //搜索条件
      var cxtj ={
        planId: planId,
        // areaName: '',			//大区
        // userName: '',			//姓名
        // datelist:'',
      }
      //查询条件
      var json = JSON.stringify(cxtj);
      
      this.dataListLoading1 = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('/afterservice/StaManage/PlanLog'),
        method: 'get',
        params: this.appHttp.adornParams({
          'current': this.current,
          'size': this.size,
          'search': json
        })
      }).then(({data}) => {
        console.log("统计日志查看：",data);
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.LogList = data.page
          } 
        } else {
          this.LogList = []
        }
        this.dataListLoading1 = false
      })
    },
    Attendance(userName){
      console.log(userName);
      //搜索条件
      var cxtj ={
        // planId: planId,
        // areaName: '',			//大区
        userName: userName,			//姓名
        // datelist:'',
      }
      //查询条件
      var json = JSON.stringify(cxtj);
      
      this.dataListLoading2 = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('/afterservice/StaManage/Attendance'),
        method: 'get',
        params: this.appHttp.adornParams({
          'current': this.current,
          'size': this.size,
          'search': json
        })
      }).then(({data}) => {
        console.log("统计考勤查看：",data);
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.AttendanceList = data.page
          }
        } else {
          this.AttendanceList = []
        }
        this.dataListLoading2 = false
      })
    }
  }
}
</script>