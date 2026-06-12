<template>
  <article>
    <!-- 弹窗，新增/修改-->
    <add-or-update
      ref="addOrUpdate"
      @refreshDataList="getDataList"
    ></add-or-update>

    <single-page>
      <div slot="header" style="height: 150px;">
        <vxe-toolbar custom print export :refresh="{ query: this.refresh }">
          <template v-slot:buttons>
            <el-form
              :inline="true"
              :model="formInline"
              style="margin-top: 110px;"
            >
              <el-form-item label="大区：">
                <el-select
                  v-model="formInline.areaName"
                  placeholder="请选择大区"
                  clearable
                  filterable
                  style="width: 120px;"
                >
                  <el-option
                    v-for="item in areaData"
                    :key="item.areaName"
                    :label="item.areaName"
                    :value="item.areaName"
                  >
                  </el-option>
                </el-select>
                <!-- <el-input placeholder="请输入大区" size="small" v-model="formInline.areaName" clearable style="width: 120px;">
                </el-input> -->
              </el-form-item>
              <el-form-item label="服务类型：">
                <el-select
                  v-model="formInline.serviceTypeName"
                  placeholder="请选择服务类型"
                  clearable
                  filterable
                  style="width: 150px;"
                >
                  <el-option
                    v-for="item in serviceTypeList"
                    :key="item.serviceTypeName"
                    :label="item.serviceTypeName"
                    :value="item.serviceTypeName"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="原工号：">
                <el-input
                  placeholder="请输入原工号"
                  size="small"
                  v-model="formInline.originalProject"
                  clearable
                  style="width: 120px;"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="服务工号：">
                <el-input
                  placeholder="请输入服务工号"
                  size="small"
                  v-model="formInline.serviceProject"
                  clearable
                  style="width: 150px;"
                >
                </el-input>
              </el-form-item>
              <el-form-item label="部门：">
                <el-select
                  v-model="formInline.reporterDeptName"
                  placeholder="请选择部门"
                  clearable
                  filterable
                  style="width: 180px;"
                >
                  <el-option
                    v-for="item in depData"
                    :key="item.deptname"
                    :label="item.deptname"
                    :value="item.deptname"
                  >
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="填报人：">
                <el-input
                  placeholder="请输入姓名"
                  size="small"
                  v-model="formInline.reporterName"
                  clearable
                  style="width: 120px;"
                >
                </el-input>
              </el-form-item>

              <el-form-item label="填报时间：">
                <el-date-picker
                  size="small"
                  v-model="formInline.datelist1"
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
              <el-form-item label="预计完工时间：">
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

              <el-button type="primary" @click="queryData">查询</el-button>
              <el-button
                round
                type="primary"
                @click="exportAll()"
                style="margin-right: 15px;"
                >导出所有数据</el-button
              >
            </el-form>
          </template>
          <template v-slot:tools>
            
            <!-- <vxe-button title="新增" type="submit" :circle="true" @click="addOrUpdateHandle()" style="margin-right: 12px"
                        icon="vxe-icon--plus"></vxe-button> -->
            <!-- <vxe-button title="批量删除" type="submit" :circle="true" icon="el-icon-delete" @click="deleteHandle(false,'','')"
                        :disabled="dataListSelectionsId.length <= 0" style="margin-right: 12px"></vxe-button> -->
          </template>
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
        <vxe-table-column
          title="ID"
          field="logId"
          :show-overflow-tooltip="true"
          min-width="80"
          v-if="false"
        >
        </vxe-table-column>
        <vxe-table-column
          title="大区"
          field="areaName"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="填报人"
          field="reporterName"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="工号"
          field="userNumber"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="部门"
          field="reporterDeptName"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="内容"
          field="logContent"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="类型"
          field="serviceTypeName"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="原工号"
          field="originalProject"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="服务工号"
          field="serviceProject"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="填报时间"
          field="reportDate"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="完成时间"
          field="finishDate"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="计划编号"
          field="planNum"
          :show-overflow-tooltip="true"
          min-width="80"
        >
        </vxe-table-column>
        <vxe-table-column
          title="卡类型"
          field="planStatus"
          :show-overflow-tooltip="true"
          min-width="80"
        >
          <template slot-scope="scope">
            <el-tag
              v-if="scope.row.planStatus === 'UNEXECUTED'"
              type="primary"
              effect="dark"
              >未执行</el-tag
            >
            <el-tag
              v-else-if="scope.row.planStatus === 'EXECUTED'"
              type="primary"
              effect="dark"
              >执行中</el-tag
            >
            <el-tag
              v-else-if="scope.row.planStatus === 'Completed'"
              type="primary"
              effect="dark"
              >已完成</el-tag
            >
            <el-tag v-else type="primary" effect="dark">{{
              scope.row.planStatus
            }}</el-tag>
          </template>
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
                @click="addOrUpdateHandle(scope.row.attendanceId)">修改
            </el-button>
            <el-button
                size="mini"
                type="text"
                title="删除"
                @click="deleteHandle(true,scope.row.attendanceId,scope.row.attendanceId)">删除
            </el-button>
          </template>
        </vxe-table-column>  -->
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
import addOrUpdate from "../components/AddPlanlog.vue";
import singleSelectionTree from "@/platform/common/components/SingleSelectionTree";

export default {
  name: "Planlog",
  data() {
    return {
      // 表格最大高度
      dataHight:(document.documentElement.clientHeight - 290),
       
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

      //搜索条件
      formInline: {
        areaName: "", //大区
        serviceTypeName: "", //服务类型
        originalProject: "", //原工号
        serviceProject: "", //服务工号
        reporterDeptName: "", //部门
        reporterName: "", //姓名
        datelist: "",
        datelist1: "",
      },
      //大区选项
      areaData: [
        { areaName: "中部" },
        { areaName: "南部" },
        { areaName: "北部" },
      ],
      //部门选项
      depData: [],
      serviceTypeList: [],
    };
  },
  components: {
    addOrUpdate,
    singleSelectionTree,
  },
  created() {
    // 获取部门选项
    this.getDepData();

    this.getserviceTypeList();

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
    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].attendanceId);
        this.dataListSelectionsName.push(val.records[i].attendanceId);
      }
    },

    //刷新
    refresh() {
      this.formInline.areaName = "";
      this.formInline.serviceTypeName = "";
      this.formInline.originalProject = "";
      this.formInline.serviceProject = "";
      this.formInline.reporterDeptName = "";
      this.formInline.reporterName = "";
      this.formInline.datelist = "";
      this.formInline.datelist1 = "";

      this.getDataList();
    },
    //搜索查询
    queryData() {
      this.current = 1;
      this.getDataList();
    },
    //获取数据
    getDataList() {
      //查询条件
      var json = JSON.stringify(this.formInline);

      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/afterservice/PlanLog"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: json,
        }),
      }).then(({ data }) => {
        console.log("考勤查看：", data);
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
                        您确定要对课程名称为&nbsp ${names.join(
                          ", "
                        )} &nbsp的课程进行删除操作?
                        </p>
                    `,
        dangerouslyUseHTMLString: true,
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      })
        .then(() => {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/afterservice/PlanLog"),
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

    // 获取部门树
    getDepData() {
      this.$http({
        url: this.appHttp.adornAppUrl("/trainmanage/student/Department"),
        method: "get",
      }).then((result) => {
        if (result.data.code === 40000) {
          if (result.data.dept.length > 0) {
            this.depData = result.data.dept;
          } else {
            this.depData = [];
            this.loading = false;
          }
        } else {
          this.$message({
            type: "danger",
            message: result.data.msg,
          });
        }
      });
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
      this.filename = "计划日志清单" + y + m + d + hh + mm + ss;
    },
    //导出所有数据
    exportAll() {
      // if (this.total > 8000) {
      //   var msg = "导出数据量超过8000,请联系管理员处理!";
      //   this.$message.warning(msg);
      //   return;
      // }

      this.getFilename();
      var json = JSON.stringify(this.formInline);

      this.dataList = [];
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/afterservice/PlanLog/getAlltoExcel"),
        method: "get",
        params: this.appHttp.adornParams({
          search: json,
        }),
      }).then(({ data }) => {
        console.log("项目全部导出：", data);
        if (data && data.code === 40000) {
          if (data.page !== undefined && data.page.length > 0) {
            // this.dataList = data.page.records
            // this.total = data.page.total
            //导出到excel
            const list = data.page;
            this.$refs.dataTable.exportData({
              //默认勾选源
              filename: this.filename,
              //是否显示头部
              isHeader: true,
              //是否显示尾部
              isFooter: true,
              //原数据是否显示，有则不渲染表格，无则渲染表格
              original: false,
              type: "xml",
              data: list,
              isMerge: true,
              message: true,
            });
            this.getDataList();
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
    getserviceTypeList() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/afterservice/Plan/getserviceTypeList"),
        method: "get",
      }).then(({ data }) => {
        console.log("获取服务类型", data);
        if (data && data.code === 40000) {
          this.serviceTypeList = data.page;
        } else {
          this.serviceTypeList = [];
        }
      });
    },
  },
};
</script>
<style scoped>
.el-input__inner::placeholder {
  white-space: normal !important;
}
</style>
