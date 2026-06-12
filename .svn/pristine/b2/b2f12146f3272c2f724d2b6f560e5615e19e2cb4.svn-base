<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>
    <single-page>
      <div slot="header" style="height: 200px;">
        <!-- <vxe-toolbar custom print export :refresh="{query:this.refresh}"> -->
        <vxe-toolbar custom>
          <template v-slot:buttons>
            <el-form
              :inline="true"
              :model="formInline"
              style="margin-left: 10px;margin-top: 160px;"
            >
              <!-- <el-form-item label="搜索条件：">
                <el-input
                    placeholder="请输入发起人/接收人进行搜索"
                    size="small"
                    v-model="formInline.user"
                    clearable
                    style="width: 240px;">
                </el-input>
              </el-form-item> -->
              <el-form-item label="是否异常：">
                <el-radio v-model="formInline.IsTreate" label="fyc">否</el-radio>
                <el-radio v-model="formInline.IsTreate" label="yc">是</el-radio>
              </el-form-item>
              <el-form-item label="发起部门：">
                <el-input
                  placeholder="请输入发起部门进行搜索"
                  size="small"
                  v-model="formInline.dept"
                  clearable
                >
                </el-input>
              </el-form-item>
              <el-form-item label="发起人：">
                <el-input
                  placeholder="请输入发起人进行搜索"
                  size="small"
                  v-model="formInline.user"
                  clearable
                >
                </el-input>
              </el-form-item>
              <el-form-item label="报检地点：">
                <el-input
                  placeholder="请输入报检地点进行搜索"
                  size="small"
                  v-model="formInline.regionName"
                  clearable
                >
                </el-input>
              </el-form-item>
              <el-form-item label="接单人：">
                <el-input
                  placeholder="请输入接单人进行搜索"
                  size="small"
                  v-model="formInline.jsr"
                  clearable
                >
                </el-input>
              </el-form-item>
              <el-form-item label="检验组：">
                <el-input
                  placeholder="请输入检验组进行搜索"
                  size="small"
                  v-model="formInline.checkGroupName"
                  clearable
                >
                </el-input>
              </el-form-item>
              <el-form-item label="零件数量：">
                <el-input
                  placeholder="请输入零件数量进行搜索"
                  size="small"
                  v-model="formInline.partAmount"
                  clearable
                >
                </el-input>
              </el-form-item>
              <el-form-item label="工程编号：">
                <el-input
                  placeholder="请输入工程编号进行搜索"
                  size="small"
                  v-model="formInline.projectName"
                  clearable
                >
                </el-input>
              </el-form-item>
              <el-form-item label="零件名称：">
                <el-input
                  placeholder="请输入零件名称进行搜索"
                  size="small"
                  v-model="formInline.partName"
                  clearable
                >
                </el-input>
              </el-form-item>
              <el-form-item label="工序：">
                <el-input
                  placeholder="请输入工序进行搜索"
                  size="small"
                  v-model="formInline.operation"
                  clearable
                >
                </el-input>
              </el-form-item>
              <el-form-item label="备注：">
                <el-input
                  placeholder="请输入备注进行搜索"
                  size="small"
                  v-model="formInline.taskDescription"
                  clearable
                >
                </el-input>
              </el-form-item>

              <el-form-item label="发单时间：">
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
              <el-form-item label="接单时间：">
                <el-date-picker
                  size="small"
                  v-model="formInline.orderTimelist"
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
              <el-form-item
                label="完成时间："
                v-if="formInline.IsTreate == 'fyc'"
              >
                <el-date-picker
                  size="small"
                  v-model="formInline.FinishTimelist"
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
              <el-form-item
                label="任务状态："
                v-if="formInline.IsTreate == 'fyc'"
              >
                <el-select
                  v-model="formInline.receiveStatus"
                  placeholder="请选择任务状态"
                  clearable
                  filterable
                  multiple
                  collapse-tags
                  style="width: 190px;"
                >
                  <el-option
                    v-for="item in statusData"
                    :key="item.statusType"
                    :label="item.statusName"
                    :value="item.statusType"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item
                label="异常处理时间："
                v-if="formInline.IsTreate == 'yc'"
              >
                <el-date-picker
                  size="small"
                  v-model="formInline.treateTimelist"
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
                    placeholder="请输入呼叫时间/呼叫完成时间进行搜索"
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
          title="发起部门"
          field="dept"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="发起人"
          field="user"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="报检地点"
          field="regionName"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="接单人"
          field="jsr"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="检验组"
          field="checkGroupName"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="发单时间"
          field="callTime"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件数量"
          field="partAmount"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="接单时间"
          field="orderTime"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="响应时间"
          field="xysj"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="暂停时间"
          field="ztsj"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="总检验时间(含暂停)"
          field="zjysj"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="检验时间"
          field="jysj"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="完成时间"
          field="craneFinishedTime"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="任务状态"
          field="receiveStatus"
          :show-overflow-tooltip="true"
          min-width="150"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.receiveStatus === 'RECEIVED'"
              type="primary"
              effect="dark"
              >待接收(接单)</el-tag
            >
            <el-tag
              v-if="scope.row.receiveStatus === 'ORDERED'"
              type="primary"
              effect="dark"
              >已接单(接单)</el-tag
            >
            <el-tag
              v-if="scope.row.receiveStatus === 'CANCELED'"
              type="primary"
              effect="dark"
              >已取消</el-tag
            >
            <el-tag
              v-if="scope.row.receiveStatus === 'UNORDERED'"
              type="primary"
              effect="dark"
              >未接单</el-tag
            >
            <el-tag
              v-if="scope.row.receiveStatus === 'CRANEFINISHED'"
              type="primary"
              effect="dark"
              >已完工</el-tag
            >
            <el-tag
              v-if="scope.row.receiveStatus === 'CLOSED'"
              type="primary"
              effect="dark"
              >已关闭</el-tag
            >
            <el-tag
              v-if="scope.row.receiveStatus === 'ABNORMALCLOSED'"
              type="primary"
              effect="dark"
              >异常关闭</el-tag
            >
            <el-tag
              v-if="scope.row.receiveStatus === 'SUSPENDED'"
              type="primary"
              effect="dark"
              >暂停(接单)</el-tag
            >
            <el-tag
              v-if="scope.row.receiveStatus === 'RETURN'"
              type="primary"
              effect="dark"
              >返回</el-tag
            >
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="工程编号"
          field="projectName"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="零件名称"
          field="partName"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="工序"
          field="operation"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="异常原因"
          field="treatReason"
          :show-overflow-tooltip="true"
          min-width="200"
        >
        </vxe-table-column>
        <vxe-table-column
          title="异常处理时间"
          field="treateTime"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <vxe-table-column
          title="备注"
          field="taskDescription"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <!-- <vxe-table-column title="班次" field="" :show-overflow-tooltip="true" min-width="100">
        </vxe-table-column> -->
        <!-- <vxe-table-column title="协同人员" field="teamPerson" :show-overflow-tooltip="true" min-width="100">
        </vxe-table-column> -->
        <!-- <vxe-table-column title="起重时长" field="craneDuration" :show-overflow-tooltip="true" min-width="100">
        </vxe-table-column> -->
        <!-- <vxe-table-column title="起重工接单时间" field="orderTime" :show-overflow-tooltip="true" min-width="200">
        </vxe-table-column> -->
        <!-- <vxe-table-column title="起重工完工时间" field="craneFinishedTime" :show-overflow-tooltip="true" min-width="200">
        </vxe-table-column> -->
        <!-- <vxe-table-column title="任务号" field="taskId" :show-overflow-tooltip="true" min-width="100">
        </vxe-table-column> -->
        <!-- <vxe-table-column title="任务评价" field="taskRating" :show-overflow-tooltip="true" min-width="100">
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
import { now } from "xe-utils";

export default {
  name: "bjTask",
  data() {
    return {
      // 表格最大高度
      dataHight: document.documentElement.clientHeight - 340,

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
        IsTreate: "fyc",
        dept: "",
        user: "",
        regionName: "",
        jsr: "",
        checkGroupName: "",
        partAmount: "",
        projectName: "",
        partName: "",
        operation: "",
        taskDescription: "",
        datelist: "",
        orderTimelist: "",
        FinishTimelist: "",
        receiveStatus: ["RECEIVED","CRANEFINISHED"],
        treateTimelist: "",
      },

      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",

      //任务状态
      statusData:[
        { statusType: "RECEIVED", statusName: "待接收(接单)" },
        { statusType: "ORDERED", statusName: "已接单(接单)" },
        { statusType: "CANCELED", statusName: "已取消" },
        { statusType: "UNORDERED", statusName: "未接单" },
        { statusType: "CRANEFINISHED", statusName: "已完工" },
        { statusType: "CLOSED", statusName: "已关闭" },
        { statusType: "ABNORMALCLOSED", statusName: "异常关闭" },
        { statusType: "SUSPENDED", statusName: "暂停(接单)" },
        { statusType: "RETURN", statusName: "返回" }
      ]
    };
  },
  components: {
    addOrUpdate,
    singleSelectionTree,
  },
  created() {
    const today = new Date(); // 获取当前日期
    const year = today.getFullYear();
    const month = today.getMonth();

    const firstDayOfMonth = new Date(year, month - 1, 1); // 上个月的第一天
    const lastDayOfPrevMonth = new Date(year, month, 0); // 上个月的最后一天

    const year1 = firstDayOfMonth.getFullYear();
    const month1 = (firstDayOfMonth.getMonth() + 1).toString().padStart(2, "0");
    const day1 = firstDayOfMonth
      .getDate()
      .toString()
      .padStart(2, "0");
    const firstDay = `${year1}-${month1}-${day1}`;

    const year2 = lastDayOfPrevMonth.getFullYear();
    const month2 = (lastDayOfPrevMonth.getMonth() + 1)
      .toString()
      .padStart(2, "0");
    const day2 = lastDayOfPrevMonth
      .getDate()
      .toString()
      .padStart(2, "0");
    const lastDay = `${year2}-${month2}-${day2}`;

    this.formInline.datelist = [firstDay, lastDay];
    // console.log(this.formInline);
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
      this.formInline.IsTreate = "fyc";
      this.formInline.dept = "";
      this.formInline.user = "";
      this.formInline.regionName = "";
      this.formInline.jsr = "";
      this.formInline.checkGroupName = "";
      this.formInline.partAmount = "";
      this.formInline.projectName = "";
      this.formInline.partName = "";
      this.formInline.operation = "";
      this.formInline.taskDescription = "";
      this.formInline.datelist = "";
      this.formInline.orderTimelist = "";
      this.formInline.FinishTimelist = "";
      this.formInline.receiveStatus = ["RECEIVED","CRANEFINISHED"];
      this.formInline.treateTimelist = "";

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
        url: this.appHttp.adornAppUrl("/inspectorjob/bjTask"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          // 'search': this.search
          search: json,
        }),
      }).then(({ data }) => {
        console.log("报检：", data);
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
            url: this.appHttp.adornAppUrl("/inspectorjob/bjTask"),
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
        url: this.appHttp.adornAppUrl("/inspectorjob/bjTask/getAlltoExcel"),
        method: "get",
        params: this.appHttp.adornParams({
          search: json,
        }),
      }).then(({ data }) => {
        // console.log("全部导出：",data);
        if (data && data.code === 40000) {
          window.open(data.page, "_blank");
          this.getDataList();
        } else {
          this.dataList = [];
        }
        this.dataListLoading = false;
      });
    },
  },
};
</script>
