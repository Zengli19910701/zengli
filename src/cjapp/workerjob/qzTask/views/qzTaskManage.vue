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
                    placeholder="请输入发起人/接收人进行搜索"
                    size="small"
                    v-model="formInline.user"
                    clearable
                    style="width: 200px;">
                </el-input>
              </el-form-item> -->
              <el-form-item label="部门：">
                <el-input
                  placeholder="请输入部门进行搜索"
                  size="small"
                  v-model="formInline.dept"
                  clearable
                  style="width: 180px;"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="发起人：">
                <el-input
                  placeholder="请输入发起人进行搜索"
                  size="small"
                  v-model="formInline.user"
                  clearable
                  style="width: 180px;"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="接收人：">
                <el-input
                  placeholder="请输入接收人进行搜索"
                  size="small"
                  v-model="formInline.jsr"
                  clearable
                  style="width: 180px;"
                >
                </el-input>
              </el-form-item>
              <br />
              <el-form-item label="呼叫时间：">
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
          title="任务号"
          field="taskId"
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
          title="部门"
          field="dept"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="接收人"
          field="jsr"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="班次"
          field="shiftId"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="协同人员"
          field="teamPerson"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="响应时长"
          field="responseDuration"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="起重时长"
          field="craneDuration"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="起重工接单时间"
          field="orderTime"
          :show-overflow-tooltip="true"
          min-width="200"
        >
        </vxe-table-column>
        <vxe-table-column
          title="起重工完工时间"
          field="craneFinishedTime"
          :show-overflow-tooltip="true"
          min-width="200"
        >
        </vxe-table-column>
        <vxe-table-column
          title="任务号"
          field="taskId"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="发起人完工时间"
          field="callFinishedTime"
          :show-overflow-tooltip="true"
          min-width="200"
        >
        </vxe-table-column>
        <vxe-table-column
          title="呼叫时间"
          field="callTime"
          :show-overflow-tooltip="true"
          min-width="200"
        >
        </vxe-table-column>
        <vxe-table-column
          title="任务评价"
          field="taskRating"
          :show-overflow-tooltip="true"
          min-width="100"
        >
        </vxe-table-column>
        <vxe-table-column
          title="任务说明"
          field="taskDescription"
          :show-overflow-tooltip="true"
          min-width="150"
        >
        </vxe-table-column>
        <!-- <vxe-table-column title="任务状态" field="taskStatus" :show-overflow-tooltip="true" min-width="150">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.taskStatus === 'LANUCHFINISHED'" type="primary" effect="dark">起重已完工</el-tag>
            <el-tag v-if="scope.row.taskStatus === 'CRANEFINISHED'" type="primary" effect="dark">发起已完工</el-tag>
            <el-tag v-if="scope.row.taskStatus === 'ALLFINISHED'" type="primary" effect="dark">全部完工</el-tag>
          </template>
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
  name: "qzTask",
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

      search: "",
      formInline: {
        dept: "",
        user: "",
        jsr: "",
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
      this.formInline.dept = "";
      this.formInline.user = "";
      this.formInline.jsr = "";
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
        url: this.appHttp.adornAppUrl("/workerjob/qzTask"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          // 'search': this.search
          search: json,
        }),
      }).then(({ data }) => {
        console.log("起重：", data);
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
            url: this.appHttp.adornAppUrl("/workerjob/qzTask"),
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
        url: this.appHttp.adornAppUrl("/workerjob/qzTask/getAlltoExcel"),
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
