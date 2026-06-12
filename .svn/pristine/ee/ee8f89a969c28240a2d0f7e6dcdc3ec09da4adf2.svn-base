<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>

    <single-page>
      <div slot="header" style="height: 100px;">
        <!-- <vxe-toolbar custom print export :refresh="{query:this.refresh}"> -->
        <vxe-toolbar custom>
          <template v-slot:buttons>
            <el-form
              :inline="true"
              :model="formInline"
              style="margin-left: 10px;margin-top: 55px;"
            >
              <!-- <el-form-item label="搜索条件：">
                <el-input
                    placeholder="请输入编号/任务当前流程/发起人进行搜索"
                    size="small"
                    v-model="formInline.search"
                    clearable
                    style="width: 290px;">
                </el-input>
              </el-form-item> -->
              <el-form-item label="任务类型：">
                <el-select
                  v-model="formInline.taskType"
                  placeholder="请选择任务类型"
                  clearable
                  filterable
                  style="width: 150px;"
                >
                  <el-option
                    v-for="item in taskTypeData"
                    :key="item.taskType"
                    :label="item.taskTypeName"
                    :value="item.taskType"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="任务当前流程：">
                <el-input
                  placeholder="请输入任务当前流程进行搜索"
                  size="small"
                  v-model="formInline.taskDesc"
                  clearable
                  style="width: 200px;"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="发起人：">
                <el-input
                  placeholder="请输入发起人进行搜索"
                  size="small"
                  v-model="formInline.sponsor"
                  clearable
                  style="width: 200px;"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="发起时间：">
                <el-date-picker
                  size="small"
                  v-model="formInline.datelist"
                  clearable
                  style="width: 250px;"
                  type="daterange"
                  value-format="yyyy-MM-dd"
                  range-separator="-"
                  start-placeholde="开始时间"
                  end-placeholde="结束时间"
                >
                </el-date-picker>
              </el-form-item>
              <el-form-item label="发起部门：">
                <el-input
                  placeholder="请输入部门进行搜索"
                  size="small"
                  v-model="formInline.deptName"
                  clearable
                  style="width: 200px;"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="车型：">
                <el-input
                  placeholder="请输入车型进行搜索"
                  size="small"
                  v-model="formInline.vehicleType"
                  clearable
                  style="width: 200px;"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="司机（转运员）：">
                <el-input
                  placeholder="请输入司机（转运员）进行搜索"
                  size="small"
                  v-model="formInline.driver"
                  clearable
                  style="width: 200px;"
                >
                </el-input>
              </el-form-item>

              <el-button type="primary" @click="getDataList">查询</el-button>
              <el-button round type="primary" @click="exportAll()"
                >导出所有数据</el-button
              >
            </el-form>
            <!-- <el-row>
              <el-col>
                <el-input
                    placeholder="请输入编号/类别/发起人/任务当前流程进行搜索"
                    size="small"
                    v-model.trim="search"
                    clearable
                    style="margin-right: 10px;width: 400px;">
                  <el-button slot="append"
                             icon="el-icon-search" @click="getDataList"></el-button>
                </el-input>
                <el-button-group>
                  <el-tooltip class="item" content="重置刷新" placement="top-start" effect="light">
                    <el-button class="reset-btn"
                               type="media"
                               size="small"
                               icon="el-icon-refresh"
                               @click="refresh()">
                    </el-button>
                  </el-tooltip>
                </el-button-group>
              </el-col>
            </el-row> -->
          </template>
          <!-- <template v-slot:tools>
            <el-button round type="primary" @click="exportAll()" style="margin-right: 15px;">导出所有数据</el-button>

            <vxe-button title="新增" type="submit" :circle="true" @click="addOrUpdateHandle()"
                        icon="vxe-icon--plus"></vxe-button>
            <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete" @click="deleteHandle(false,'','')"
                        :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button>
          </template> -->
        </vxe-toolbar>
      </div>

      <vxe-table
        ref="dataTable"
        slot="body"
        :max-height="dataHight"
        align="center"
        size="small"
        show-overflow
        :print-config="{}"
        :export-config="{}"
        highlight-current-row
        highlight-current-column
        resizable
        row-key
        :loading="dataListLoading"
        @checkbox-change="selectionChangeHandle"
        @checkbox-all="selectionChangeHandle"
        :data="dataList"
      >
        <!-- <vxe-table-column
            type="checkbox"
            field="checkbox"
            width="50"
            fixed="left"
        ></vxe-table-column> -->
        <!-- <vxe-table-column
            type="seq"
            width="50"
            fixed="left"
        ></vxe-table-column> -->
        <vxe-table-column
          title="任务ID"
          field="taskId"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="发起人ID"
          field="userId"
          :show-overflow-tooltip="true"
          min-width="80"
          v-if="false"
        >
        </vxe-table-column>
        <vxe-table-column
          title="任务编号"
          field="taskNumber"
          :show-overflow-tooltip="true"
          min-width="200"
        >
        </vxe-table-column>
        <vxe-table-column
          title="任务类型"
          field="taskType"
          :show-overflow-tooltip="true"
          min-width="120"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.taskType === '1'"
              type="primary"
              effect="dark"
              >平板车/吊车</el-tag
            >
            <el-tag
              v-else-if="scope.row.taskType === '2'"
              type="primary"
              effect="dark"
              >值班车</el-tag
            >
            <el-tag
              v-else-if="scope.row.taskType === '3'"
              type="primary"
              effect="dark"
              >叉车/电瓶车</el-tag
            >
            <el-tag
              v-else-if="scope.row.taskType === '4'"
              type="primary"
              effect="dark"
              >厂外车</el-tag
            >
            <el-tag v-else type="warning" effect="dark">{{
              scope.row.taskType
            }}</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="任务状态"
          field="taskStatus"
          :show-overflow-tooltip="true"
          min-width="120"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.taskStatus === 'LANUCHED'"
              type="primary"
              effect="dark"
              >流程中</el-tag
            >
            <el-tag
              v-else-if="scope.row.taskStatus === 'OVERTIME'"
              type="primary"
              effect="dark"
              >流程中</el-tag
            >
            <el-tag
              v-else-if="scope.row.taskStatus === 'ALLFINISHED'"
              type="success"
              effect="dark"
              >完结</el-tag
            >
            <el-tag
              v-else-if="scope.row.taskStatus === 'CANCELED'"
              type="info"
              effect="dark"
              >取消</el-tag
            >
            <el-tag v-else type="warning" effect="dark">{{
              scope.row.taskStatus
            }}</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="任务当前流程"
          field="taskDesc"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="发起人"
          field="sponsor"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="发起时间"
          field="calltime"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="发起部门ID"
          field="deptmentId"
          :show-overflow-tooltip="true"
          min-width="100"
          v-if="false"
        >
        </vxe-table-column>
        <vxe-table-column
          title="发起部门"
          field="deptName"
          :show-overflow-tooltip="true"
          min-width="120"
        >
        </vxe-table-column>
        <!-- <vxe-table-column title="项目组ID" field="teamstationId" :show-overflow-tooltip="true" min-width="80">
           v-if="deptmentId == '40'"
        </vxe-table-column> -->
        <vxe-table-column
          title="项目组名"
          field="teamstationName"
          :show-overflow-tooltip="true"
          min-width="120"
        >
        </vxe-table-column>
        <vxe-table-column
          title="项目号"
          field="projectNumber"
          :show-overflow-tooltip="true"
          min-width="120"
        >
        </vxe-table-column>
        <vxe-table-column
          title="装运货物名称"
          field="productName"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="货物长度"
          field="productLength"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="货物宽度"
          field="productWidth"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="货物高度"
          field="productHight"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="货物重量"
          field="productWeight"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="车型"
          field="vehicleType"
          :show-overflow-tooltip="true"
          min-width="120"
        >
        </vxe-table-column>
        <vxe-table-column
          title="起运点"
          field="startPos"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="卸货点"
          field="endPos"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="备注"
          field="distance"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="部门审核人"
          field="auditor"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="部门审核人ID"
          field="auditorId"
          :show-overflow-tooltip="true"
          min-width="100"
          v-if="false"
        >
        </vxe-table-column>
        <vxe-table-column
          title="审核通过时间"
          field="auditTime"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="审核不通过时间"
          field="unauditTime"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="流程外原因"
          field="reasonSub"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="流程外原因提交时间"
          field="reasubTime"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="例外审核人"
          field="approver"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="例外审核人ID"
          field="approverID"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="例外审核时间"
          field="approvalTime"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="过桥费"
          field="roadroll"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="起重工"
          field="craneman"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="司机（转运员）"
          field="driver"
          :show-overflow-tooltip="true"
          min-width="120"
        >
        </vxe-table-column>
        <vxe-table-column
          title="司机（转运员）ID"
          field="driverId"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="司机接单时间"
          field="driverRecTime"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="司机到达起运点"
          field="loadBegTime"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="发起人确认装货完成"
          field="loadEndTime"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="司机到达卸货点"
          field="unloadBegTime"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="发起人确认卸货完成"
          field="unloadEndTime"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="响应评价"
          field="logisticsRating"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="任务评价"
          field="taskRating"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="评价内容"
          field="ratingDescription"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="佳安总调接单"
          field="receiveTime"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="佳安总调接单人"
          field="receiver"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="佳安总调接单人ID"
          field="receiverId"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="佳安总调指派"
          field="selectTime"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="任务车辆"
          field="vehicleId"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="车辆型号"
          field="model"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="跨区"
          field="regionRegionId"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="回退人ID"
          field="backoffId"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="回退原因"
          field="backoffRea"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="回退时间"
          field="backoffTime"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="任务取消原因"
          field="cancelRea"
          :show-overflow-tooltip="true"
          min-width="120"
        >
        </vxe-table-column>
        <vxe-table-column
          title="任务取消时间"
          field="cancelReaTime"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="发起人电话"
          field="phonenumber"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="预计起运时间"
          field="starttime"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>

        <!-- <vxe-table-column title="图号" field="drawingNo" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="数量" field="qty" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="类型" field="tranType" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="预计起运时间" field="starttime" :show-overflow-tooltip="true" min-width="150">
        </vxe-table-column>
        <vxe-table-column title="接收部门" field="recDept" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="接收计划员" field="recPlanner" :show-overflow-tooltip="true" min-width="150">
        </vxe-table-column>
        <vxe-table-column title="起运库位" field="beginLocation" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="起运是否需要行车" field="isNeedHangChe" :show-overflow-tooltip="true" min-width="150">
        </vxe-table-column>
        <vxe-table-column title="卸货库位" field="endLocation" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="卸货是否需要行车" field="isNeedHangCheXh" :show-overflow-tooltip="true" min-width="150">
        </vxe-table-column>
        <vxe-table-column title="佳安总调接单时间" field="selectTime" :show-overflow-tooltip="true" min-width="150">
        </vxe-table-column>
        <vxe-table-column title="佳安总调接单人" field="selectId" :show-overflow-tooltip="true" min-width="150">
        </vxe-table-column> -->

        <!-- <vxe-table-column title="任务车辆" field="" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column> -->
        <!-- <vxe-table-column title="车辆类型" field="vehicleType" :show-overflow-tooltip="true" min-width="150">
        </vxe-table-column> -->

        <!-- <vxe-table-column
            fixed="right"
            header-align="center"
            align="center"
            width="150"
            title="操作">
          <template slot-scope="scope">
            <el-button
                size="mini"
                type="text"
                title="修改"
                @click="addOrUpdateHandle(scope.row.taskId)">修改
            </el-button>
            <el-button
                size="mini"
                type="text"
                title="删除"
                @click="deleteHandle(true,scope.row.taskId,scope.row.taskNumber)">删除
            </el-button>
          </template>
        </vxe-table-column> -->
      </vxe-table>
      <vxe-pager
        slot="footer"
        perfect
        size="small"
        :current-page="current"
        :page-size="size"
        :total="total"
        :layouts="[
          'PrevPage',
          'JumpNumber',
          'NextPage',
          'FullJump',
          'Sizes',
          'Total',
        ]"
        @page-change="currentChangeHandle"
      ></vxe-pager>
    </single-page>
  </article>
</template>
​
<script>
import addOrUpdate from "../components/AddTask.vue";
import singleSelectionTree from "@/platform/common/components/SingleSelectionTree";

export default {
  name: "Task",
  data() {
    return {
      // 表格最大高度
      dataHight: document.documentElement.clientHeight - 240,

      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 10,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",

      search: "",
      formInline: {
        // search: '',
        taskType: "",
        taskDesc: "",
        sponsor: "",
        datelist: "",
        deptName: "",
        vehicleType: "",
        driver: "",
      },
      //大区选项
      taskTypeData: [
        { taskType: "1", taskTypeName: "平板车/吊车" },
        { taskType: "2", taskTypeName: "值班车" },
        { taskType: "3", taskTypeName: "叉车/电瓶车" },
        { taskType: "4", taskTypeName: "厂外车" },
      ],
    };
  },
  components: {
    addOrUpdate,
    singleSelectionTree,
  },
  created() {
    // const today = new Date(); // 获取当前日期
    // const year = today.getFullYear();
    // const month = today.getMonth();

    // const firstDayOfMonth = new Date(year, month - 1, 1); // 上个月的第一天
    // const lastDayOfPrevMonth = new Date(year, month, 0); // 上个月的最后一天

    // const year1 = firstDayOfMonth.getFullYear();
    // const month1 = (firstDayOfMonth.getMonth() + 1).toString().padStart(2, '0');
    // const day1 = firstDayOfMonth.getDate().toString().padStart(2, '0');
    // const firstDay = `${year1}-${month1}-${day1}`;

    // const year2 = lastDayOfPrevMonth.getFullYear();
    // const month2 = (lastDayOfPrevMonth.getMonth() + 1).toString().padStart(2, '0');
    // const day2 = lastDayOfPrevMonth.getDate().toString().padStart(2, '0');
    // const lastDay = `${year2}-${month2}-${day2}`;

    // this.formInline.datelist  = [firstDay,lastDay]
    this.getDataList();
  },
  methods: {
    // 每页数
    sizeChangeHandle(val) {
      this.size = val;
      this.current = 1;
      this.getDataList();
    },
    //分页改变
    currentChangeHandle({ type, currentPage, pageSize }) {
      if (type === "current") {
        this.current = currentPage;
        this.getDataList();
      } else {
        this.sizeChangeHandle(pageSize);
      }
    },

    refresh() {
      this.search = "";
      // (this.formInline.search = "");
      this.formInline.taskType = "";
      this.formInline.taskDesc = "";
      this.formInline.sponsor = "";
      this.formInline.datelist = "";
      this.formInline.deptName = "";
      this.formInline.vehicleType = "";
      this.formInline.search = "";
      this.getDataList();
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].taskId);
        this.dataListSelectionsName.push(val.records[i].taskNumber);
      }
    },
    getDataList() {
      //查询条件
      var json = JSON.stringify(this.formInline);

      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/logistics/Task"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          // 'search': this.search
          search: json,
        }),
      }).then(({ data }) => {
        console.log("转运任务：", data);
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.dataList = data.page.records;
            this.total = data.page.total;
          } else {
            this.dataList = [];
            this.total = 0;
          }
        } else {
          this.dataList = [];
        }
        this.dataListLoading = false;
      });
    },
    // 新增 / 修改
    addOrUpdateHandle(id) {
      this.$nextTick(() => {
        this.$refs.addOrUpdate.init(id);
      });
    },

    /**
     * 删除方法
     * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
     * @param {String} id isAloneDelete为true的情况下使用
     * @param {Boolean} userName isAloneDelete为true的情况下使用
     * */
    deleteHandle(isAloneDelete, id, name) {
      let ids = isAloneDelete ? [id] : this.dataListSelectionsId;
      let names = isAloneDelete ? [name] : this.dataListSelectionsName;
      this.$confirm("p", "提示", {
        message: `
                        <p style="word-wrap:break-word">
                        您确定要对任务编号为&nbsp ${names.join(
                          ", "
                        )} &nbsp的任务进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/logistics/Task"),
            method: "delete",
            data: this.appHttp.adornParams(ids),
          }).then((result) => {
            let data = result.data;
            if (data && data.code === 40000) {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message({
                message: "操作成功",
                type: "success",
                //duration: 1500,
                onClose: () => {},
              });
              this.getDataList();
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg);
            }
          });
        })
        .catch(() => {});
    },

    //获取文件名称
    getFilename() {
      var dt = new Date();
      var y = dt.getFullYear();
      var m = dt.getMonth() + 1;
      var d = dt.getDate();
      var hh = dt.getHours();
      var mm = dt.getMinutes();
      var ss = dt.getSeconds();
      if (m < 10) {
        m = "0" + m;
      }
      if (d < 10) {
        d = "0" + d;
      }
      this.filename = "转运任务清单" + y + m + d + hh + mm + ss;
    },
    //导出所有数据
    exportAll() {
      // if(this.total > 8000){
      //   var msg = "导出数据量超过8000,请联系管理员处理!";
      //   this.$message.warning(msg);
      //   return;
      // }

      this.getFilename();
      this.dataListLoading = true;
      //查询条件
      var json = JSON.stringify(this.formInline);
      this.dataList = [];
      this.appHttp({
        url: this.appHttp.adornAppUrl("/logistics/Task/getAlltoExcel"),
        method: "get",
        params: this.appHttp.adornParams({
          search: json,
        }),
      }).then(({ data }) => {
        // console.log("项目全部导出：",data);
        if (data && data.code === 40000) {
          window.open(data.page, "_blank");
          this.getDataList();
          // if (data.page !== undefined && data.page.length > 0) {
          //   //导出到excel
          //   const list = data.page;
          //   this.$refs.dataTable.exportData({
          //     //默认勾选源
          //     filename:this.filename,
          //     //是否显示头部
          //     isHeader:true,
          //     //是否显示尾部
          //     isFooter:true,
          //     //原数据是否显示，有则不渲染表格，无则渲染表格
          //     original:false,
          //     type:"xml",
          //     data:list,
          //     isMerge:true,
          //     message:true,
          //   });
          //   this.getDataList()
          // } else {
          //   this.dataList = []
          //   this.total = 0
          // }
        } else {
          this.dataList = [];
        }
        this.dataListLoading = false;
      });
    },
  },
};
</script>
