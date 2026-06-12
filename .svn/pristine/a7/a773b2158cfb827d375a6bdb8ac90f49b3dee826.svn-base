<template>
  <article>
    <!-- 弹窗-->
    <pgInfos ref="pgInfos" @refresh="refresh"></pgInfos>
    <single-page>
      <div slot="header">
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          <template v-slot:buttons>
            <el-row>
              <el-col :span="12">
                <el-input
                  placeholder="请输入申请单号/申请人进行搜索"
                  size="small"
                  v-model.trim="search"
                  clearable
                  style="margin-right: 10px; width: 80%"
                >
                  <el-button
                    slot="append"
                    icon="el-icon-search"
                    @click="getDataList"
                  ></el-button>
                </el-input>
                <el-button-group>
                  <el-tooltip
                    class="item"
                    content="重置刷新"
                    placement="top-start"
                    effect="light"
                  >
                    <el-button
                      class="reset-btn"
                      type="media"
                      size="small"
                      icon="el-icon-refresh"
                      @click="refresh()"
                    >
                    </el-button>
                  </el-tooltip>
                </el-button-group>
              </el-col>
            </el-row>
          </template>
          <template v-slot:tools>
            <el-button round plain type="primary" @click="setBackList()"
              >回 退</el-button
            >
            <el-button
              round
              plain
              type="primary"
              @click="auditList()"
              style="margin-right: 12px"
              >审 核</el-button
            >
          </template>
        </vxe-toolbar>
      </div>
      <vxe-table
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
        :data="dataList"
        @checkbox-change="selectionChangeHandle"
        @checkbox-all="selectionChangeHandle"
        @cell-dblclick="dbhandle"
      >
        <vxe-table-column
          type="checkbox"
          field="checkbox"
          width="50"
          fixed="left"
        ></vxe-table-column>
        <vxe-table-column
          title="单据状态"
          field="status"
          align="center"
          min-width="6%"
        >
          <template slot-scope="scope">
            <el-tag v-if="scope.row.status === '1'">保存</el-tag>
            <el-tag v-if="scope.row.status === '2'">提交</el-tag>
            <el-tag v-if="scope.row.status === '3'">审核</el-tag>
            <el-tag v-if="scope.row.status === '4'">关闭</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column
          title="派工单号"
          field="pgnum"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
        />
        <vxe-table-column
          title="部门"
          field="deptname"
          align="center"
          :show-overflow-tooltip="true"
          min-width="8%"
        />
        <vxe-table-column
          title="申请人"
          field="creatername"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="申请时间"
          field="createdate"
          align="center"
          :show-overflow-tooltip="true"
          min-width="9%"
          :formatter="FormData"
        />
        <vxe-table-column
          title="审核人"
          field="auditername"
          align="center"
          :show-overflow-tooltip="true"
          min-width="6%"
        />
        <vxe-table-column
          title="审核时间"
          field="auditdate"
          align="center"
          :show-overflow-tooltip="true"
          min-width="9%"
          :formatter="FormData"
        />
        <vxe-table-column
          fixed="right"
          header-align="center"
          align="center"
          width="200"
          title="操  作"
        >
          <template slot-scope="scope">
            <el-button
              size="mini"
              type="text"
              icon="el-icon-circle-check"
              label="回退"
              @click="setBackOne(scope.row)"
              :disabled="scope.row.status === '3' || scope.row.status === '4'"
              >回 退
            </el-button>
            <el-button
              size="mini"
              type="text"
              icon="el-icon-circle-check"
              label="审 核"
              @click="auditOne(scope.row)"
              :disabled="scope.row.status === '3' || scope.row.status === '4'"
              >审 核
            </el-button>
            <el-button
              size="mini"
              type="text"
              icon="el-icon-view"
              label="查 看"
              @click="handleTableRow(scope.row)"
              >查 看
            </el-button>
          </template>
        </vxe-table-column>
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

<script>
import pgInfos from "../components/PgInfos";

export default {
  name: "PGList",
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 18,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      search: "",
      dataListSelectionsId: "",
      dataListSelectionsName: "",
    };
  },
  components: {
    pgInfos,
  },

  created() {
    //console.log("created");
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
        this.dataListSelectionsId.push(val.records[i].id);
        this.dataListSelectionsName.push(val.records[i].gxseq);
      }
    },
    refresh() {
      this.search = "";
      this.getDataList();
    },

    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      this.dataListSelectionsId = [];
      //获取任务信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("/manuPG"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          search: this.search,
          typ: "2",
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log(JSON.stringify(data.page.records));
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
    //table显示时，格式化时间类型
    FormData({ cellValue }) {
      if (cellValue != null && cellValue != "") {
        var dt = new Date(cellValue);
        var y = dt.getFullYear();
        var m = dt.getMonth() + 1;
        var d = dt.getDate();
        if (m < 10) m = "0" + m;
        if (d < 10) d = "0" + d;
        return y + "-" + m + "-" + d;
      }
    },
    //JS代码格式化时间类型
    formatData(value) {
      if (value != null && value != "") {
        var dt = new Date(value);
        var y = dt.getFullYear();
        var m = dt.getMonth() + 1;
        var d = dt.getDate();
        if (m < 10) m = "0" + m;
        if (d < 10) d = "0" + d;
        return y + "-" + m + "-" + d;
      }
    },
    //按钮查看
    handleTableRow(row) {
      this.openInfo(row);
    },
    // 双击查看
    dbhandle({ row }) {
      this.openInfo(row);
    },

    openInfo(row) {
      this.$nextTick(() => {
        this.$refs.pgInfos.init(row);
      });
    },

    //批量审核
    auditList() {
      if (this.dataListSelectionsId.length < 1) {
        var msg = "请至少选择一条任务进行审核!";
        this.$message.error(msg);
        return;
      }
      this.$confirm("操作后不可恢复，是否确认审核？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl("/manuPG/setAuditList"),
          method: "put",
          data: this.appHttp.adornParams({
            idList: this.dataListSelectionsId,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.getDataList();
            this.$message({
              message: "已审核！",
              type: "success",
            });
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
        });
      });
    },

    //单个审核
    auditOne(row) {
      var ids = '["' + row.id + '"]';
      this.$confirm("操作后不可恢复，是否确认审核？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl("/manuPG/setAuditList"),
          method: "put",
          data: this.appHttp.adornParams({
            idList: ids,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.getDataList();
            this.$message({
              message: "已审核！",
              type: "success",
            });
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
        });
      });
    },

    //批量回退
    setBackList() {
      if (this.dataListSelectionsId.length < 1) {
        var msg = "请至少选择一条任务进行回退!";
        this.$message.error(msg);
        return;
      }
      this.$confirm("操作后不可恢复，是否确认回退？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl("/manuPG/setBackList"),
          method: "put",
          data: this.appHttp.adornParams({
            idList: this.dataListSelectionsId,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.getDataList();
            this.$message({
              message: "已回退！",
              type: "success",
            });
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
        });
      });
    },

    //单个回退
    setBackOne(row) {
      var ids = '["' + row.id + '"]';
      this.$confirm("操作后不可恢复，是否确认回退？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl("/manuPG/setBackList"),
          method: "put",
          data: this.appHttp.adornParams({
            idList: ids,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.getDataList();
            this.$message({
              message: "已回退！",
              type: "success",
            });
          } else {
            this.messageBox && this.messageBox.close();
            this.messageBox = this.$message.error(data.msg);
          }
        });
      });
    },
  },
};
</script>
