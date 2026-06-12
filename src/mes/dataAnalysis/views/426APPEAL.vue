<template>
  <article>
    <single-page footer>
      <div slot="header">
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          <template v-slot:buttons>
            <div class="block">
              <el-date-picker v-model="value2" type="daterange" align="right" unlink-panels range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" :style="{ width: '400px' }" :picker-options="pickerOptions">
              </el-date-picker>
              <el-button type="primary" icon="el-icon-search" style="margin-left: 40px" @click="search()">搜索</el-button>
              <el-button type="primary" icon="el-icon-refresh" style="margin-left: 20px" @click="refresh()">重置</el-button>
            </div>
          </template>
        </vxe-toolbar>
      </div>

      <vxe-table slot="body" align="center" size="medium" show-overflow export-config highlight-current-row highlight-current-column resizable row-key :loading="dataListLoading" :data="dataList" show-footer>
        <vxe-table-column field="alarmid" align="center" title="报警ID" width="200px"></vxe-table-column>
        <vxe-table-column field="startedts" align="center" title="报警时间" :show-overflow-tooltip="true" :formatter="formatDate" fixed="left" width="200px"></vxe-table-column>
        <vxe-table-column field="alarminfo" align="center" title="报警信息" width="200px"></vxe-table-column>
        <vxe-table-column field="alarmtype" align="center" title="报警类型" width="160px"></vxe-table-column>
        <vxe-table-column field="alarmzrr" align="center" title="责任人" width="160px"></vxe-table-column>
        <vxe-table-column field="alarmlev" align="center" title="报警等级" width="160px"></vxe-table-column>
        <vxe-table-column fixed="right" header-align="center" align="center" width="180px" title="申诉处理">
          <template slot-scope="scope">
            <el-button size="" type="text" v-if="scope.row.isagree != 2" :disabled="scope.row.isagree != 0" @click="handleAgree(scope.row)">同 意
            </el-button>
            <el-button size="" type="text" v-if="scope.row.isagree != 1" :disabled="scope.row.isagree != 0" @click="handleReject(scope.row)">驳 回
            </el-button>
          </template>
        </vxe-table-column>
      </vxe-table>

      <vxe-pager slot="footer" perfect size="medium" :current-page="current" :page-size="size" :total="total" :layouts="[
          'PrevPage',
          'JumpNumber',
          'NextPage',
          'FullJump',
          'Sizes',
          'Total',
        ]" @page-change="currentChangeHandle"></vxe-pager>
    </single-page>
  </article>
</template>
​
<script>
export default {
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      current: 1,
      size: 18,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      //日期选择器
      pickerOptions: {
        shortcuts: [
          {
            text: "最近一周",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
              picker.$emit("pick", [start, end]);
            },
          },
          {
            text: "最近一个月",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
              picker.$emit("pick", [start, end]);
            },
          },
          {
            text: "最近三个月",
            onClick(picker) {
              const end = new Date();
              const start = new Date();
              start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
              picker.$emit("pick", [start, end]);
            },
          },
        ],
      },
      value2: "",
    };
  },
  components: {},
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
    //重置 刷新
    refresh() {
      this.value2 = "";
      this.getDataList();
    },
    //请求后台数据
    getDataList() {
      this.dataList = [];
      this.dataListLoading = true;
      var startTime =
        this.value2 && this.value2[0]
          ? new Date(this.value2[0]).getTime()
          : new Date().getTime();
      var endTime =
        this.value2 && this.value2[1]
          ? new Date(this.value2[1]).getTime()
          : new Date().getTime();
      this.appHttp({
        url: this.appHttp.adornAppUrl("NH426/appealList"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          stime: startTime,
          etime: endTime,
        }),
      }).then(({ data }) => {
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
    //点击 搜索
    search() {
      this.getDataList();
    },
    //时间戳格式化
    formatDate({ cellValue }) {
      if (cellValue != null && cellValue != "") {
        var date = new Date(parseInt(cellValue));
        let Y = date.getFullYear() + "-";
        let M =
          date.getMonth() + 1 < 10
            ? "0" + (date.getMonth() + 1) + "-"
            : date.getMonth() + 1 + "-";
        let D =
          date.getDate() < 10
            ? "0" + date.getDate() + " "
            : date.getDate() + " ";
        let h =
          date.getHours() < 10
            ? "0" + date.getHours() + ":"
            : date.getHours() + ":";
        let m =
          date.getMinutes() < 10
            ? "0" + date.getMinutes() + ":"
            : date.getMinutes() + ":";
        let s =
          date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
        return Y + M + D + h + m + s;
      } else return cellValue;
    },
    //点击同意
    handleAgree(row) {
      this.appHttp({
        url: this.appHttp.adornAppUrl("NH426/Appeal-agree"),
        method: "put",
        data: this.appHttp.adornParams(row.alarmid),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: "回复成功",
            type: "success",
            duration: 1500,
          });
          this.getDataList();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },
    //点击驳回
    handleReject(row) {
      this.appHttp({
        url: this.appHttp.adornAppUrl("NH426/Appeal-reject"),
        method: "put",
        data: this.appHttp.adornParams(row.alarmid),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: "回复成功",
            type: "success",
            duration: 1500,
          });
          this.getDataList();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },
  },
};
</script>
