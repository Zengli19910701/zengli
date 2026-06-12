<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>

    <single-page>
      <div slot="header">
        <!-- <vxe-toolbar custom print export :refresh="{query:this.refresh}"> -->
        <vxe-toolbar custom>
          <template v-slot:buttons>
            <el-form
              :inline="true"
              :model="formInline"
              style="margin-left: 10px;margin-top: 15px;"
            >
              <el-form-item label="搜索条件：">
                <el-input
                  placeholder="请输入部门/固定资产编码/固定资产名称进行搜索"
                  size="small"
                  v-model="formInline.deviceId"
                  clearable
                  style="width: 360px;"
                >
                </el-input>
              </el-form-item>

              <el-form-item label="故障上报日期：">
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

              <el-button type="primary" @click="getDataList">查询</el-button>
              <el-button round type="primary" @click="exportAll()"
                >导出所有数据</el-button
              >
            </el-form>

            <!-- <el-row style="width: 500px;">
              <el-col>
                <el-input
                    placeholder="请输入设备名称/故障上报人姓名/设备所属部门进行搜索"
                    size="small"
                    v-model.trim="search"
                    clearable
                    style="margin-right: 10px;width: 80%;">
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
        <!-- <vxe-table-column title="工作站名称" field="workstationName" :show-overflow-tooltip="true" min-width="100">
        </vxe-table-column> -->
        <vxe-table-column
          title="工作站编号"
          field="workstationId"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="维修结束时间"
          field="repairendtime"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="id"
          field="id"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="设备编号"
          field="deviceId"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="设备名称"
          field="deviceName"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="故障描述"
          field="faultDescription"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="故障ID"
          field="faultId"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="故障上报人"
          field="name"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="故障上报日期"
          field="reportDate"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="故障上报人工号"
          field="createdById"
          :show-overflow-tooltip="true"
          min-width="120"
        >
        </vxe-table-column>
        <vxe-table-column
          title="单据状态"
          field="formStatus"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="维修组组长姓名"
          field="maintenanceTeamLeader"
          :show-overflow-tooltip="true"
          min-width="200"
        >
        </vxe-table-column>
        <vxe-table-column
          title="维修组组长工号"
          field="maintenanceTeamLeaderId"
          :show-overflow-tooltip="true"
          min-width="200"
        >
        </vxe-table-column>
        <vxe-table-column
          title="维修组组长判断能否自主维修"
          field="selfMaintenance"
          :show-overflow-tooltip="true"
          min-width="200"
        >
        </vxe-table-column>
        <vxe-table-column
          title="评价"
          field="comments"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="维修记录"
          field="maintenanceRecord"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="规划部判断能否自主维修"
          field="selfMaintenance2"
          :show-overflow-tooltip="true"
          min-width="200"
        >
        </vxe-table-column>
        <vxe-table-column
          title="故障是否消除"
          field="faultDisappearYesOrNo"
          :show-overflow-tooltip="true"
          min-width="120"
        >
        </vxe-table-column>
        <vxe-table-column
          title="故障紧急程度（AAA）"
          field="faultUrgency"
          :show-overflow-tooltip="true"
          min-width="200"
        >
        </vxe-table-column>
        <vxe-table-column
          title="任务暂停/进行中"
          field="taskSuspendedOrOngoing"
          :show-overflow-tooltip="true"
          min-width="200"
        >
        </vxe-table-column>
        <vxe-table-column
          title="维修是否结束"
          field="maintenanceTaskFinish"
          :show-overflow-tooltip="true"
          min-width="120"
        >
        </vxe-table-column>
        <vxe-table-column
          title="设备别名"
          field="deviceOtherName"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="维修人员队列"
          field="repairPeopleQueue"
          :show-overflow-tooltip="true"
          min-width="120"
        >
        </vxe-table-column>
        <vxe-table-column
          title="设备类别"
          field="deviceCategory"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="临时标志"
          field="provisionalFlag"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="设备位置"
          field="deviceLocation"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="设备所属部门"
          field="deviceDepartment"
          :show-overflow-tooltip="true"
          min-width="120"
        >
        </vxe-table-column>
        <vxe-table-column
          title="报告者评级"
          field="reporterRate"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="设备型号"
          field="deviceModelNumber"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="技术员"
          field="technician"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="技术员行为"
          field="technicianAction"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="故障消除时间"
          field="faultDisappearDatetime"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="关机状态"
          field="shutdownStatus"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="关机状态开始时间"
          field="shutdownStatusDatetime"
          :show-overflow-tooltip="true"
          min-width="200"
        >
        </vxe-table-column>
        <vxe-table-column
          title="关机状态持续时间"
          field="shutdownStatusDuration"
          :show-overflow-tooltip="true"
          min-width="200"
        >
        </vxe-table-column>
        <vxe-table-column
          title="上报者所属部门"
          field="reporterDepartment"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>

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
  name: "fault",
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 10,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,

      search: "",
      formInline: {
        deviceId: "",
        datelist: "",
      },

      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
    };
  },
  components: {
    addOrUpdate,
    singleSelectionTree,
  },
  created() {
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
      this.formInline.deviceId = "";
      this.formInline.datelist = "";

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
        url: this.appHttp.adornAppUrl("/equipmentmanage/fault"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          // 'search': this.search
          search: json,
        }),
      }).then(({ data }) => {
        // console.log("故障信息：",data);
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
            url: this.appHttp.adornAppUrl("/safeproduction/yhd"),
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
      this.filename = "导出数据" + y + m + d + hh + mm + ss;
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
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/equipmentmanage/fault/getAlltoExcel"),
        method: "get",
        params: this.appHttp.adornParams({
          search: json,
        }),
      }).then(({ data }) => {
        // console.log("全部导出：",data);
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
