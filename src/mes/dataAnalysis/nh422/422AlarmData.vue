<template>
  <!-- NH422报警信息-->
  <article>
    <!-- 弹窗，新增/修改-->
    <single-page footer>
      <div slot="header">
        <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
          <template v-slot:buttons>
            <div class="block">
              <el-date-picker v-model="value2" type="daterange" align="right" unlink-panels range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" :style="{ width: '400px' }" :picker-options="pickerOptions">
              </el-date-picker>
              <el-button type="primary" icon="el-icon-search" style="margin-left: 40px" @click="search()">搜索</el-button>
              <el-button type="primary" icon="el-icon-refresh" style="margin-left: 20px" @click="refresh()">重置</el-button>
              <el-button type="primary" icon="el-icon-check" style="margin-left: 20px" @click="handleRowList()" :disabled="dataListSelectionsId.length <= 0">批量确认</el-button>
            </div>
          </template>
        </vxe-toolbar>
      </div>

      <vxe-table slot="body" align="center" size="small" show-overflow export-config highlight-current-row highlight-current-column resizable row-key :loading="dataListLoading" :data="dataList" show-footer @checkbox-change="selectionChangeHandle" @checkbox-all="selectionChangeHandle">
        <vxe-table-column field="id" v-if="false"> </vxe-table-column>
        <vxe-table-column type="checkbox" field="checkbox" width="50" fixed="left"></vxe-table-column>
        <vxe-table-column field="devtagname" align="center" title="报警点" width="90px"></vxe-table-column>
        <vxe-table-column field="startts" align="center" title="报警开始时间" :show-overflow-tooltip="true" :formatter="formatDate" fixed="left" width="160px">
        </vxe-table-column>
        <vxe-table-column field="endts" align="center" title="报警结束时间" :show-overflow-tooltip="true" :formatter="formatDate" fixed="left" width="160px">
        </vxe-table-column>
        <!-- <vxe-table-column field="alarming" align="center" title="报警次数" width="110px"></vxe-table-column> -->
        <vxe-table-column field="alarminfo" align="center" title="报警信息" width="260px">
        </vxe-table-column>
        <vxe-table-column field="state" align="center" title="报警状态" width="110px">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.state == 1" type="danger" effect="dark">报警</el-tag>
            <el-tag v-if="scope.row.state == 0" type="primary" effect="dark">正常</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column field="qrflag" align="center" title="是否确认" width="90px">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.qrflag == 1" type="primary" effect="dark">已确认</el-tag>
            <el-tag v-if="scope.row.qrflag == 0" type="danger" effect="dark">未确认</el-tag>
          </template>
        </vxe-table-column>
        <vxe-table-column field="qrdate" align="center" title="确认时间" width="160px"></vxe-table-column>
        <vxe-table-column field="qrr" align="center" title="确认人" width="90px"></vxe-table-column>
        <vxe-table-column fixed="right" header-align="center" align="center" width="180" title="操  作">
          <template slot-scope="scope">
            <el-button size="mini" type="text" icon="el-icon-check" label="确 认" :disabled="scope.row.qrflag == 1" @click="handleTableRow(scope.row)">确 认
            </el-button>
          </template>
        </vxe-table-column>
      </vxe-table>
      <vxe-pager slot="footer" perfect size="small" :current-page="current" :page-size="size" :total="total" :layouts="[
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
  name: "basSection",
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      dataListSelectionsId: "",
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
    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.dataListSelectionsId = [];
      this.dataListSelectionsName = [];
      for (let i = 0; i < val.records.length; i++) {
        this.dataListSelectionsId.push(val.records[i].id);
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
      //console.log("this.value2:"+ this.value2[0]+"-"+ this.value2[1]);
      var startTime =
        this.value2 && this.value2[0]
          ? new Date(this.value2[0]).getTime()
          : new Date().getTime() - 31 * 24 * 3600 * 1000;
      var endTime =
        this.value2 && this.value2[1]
          ? new Date(this.value2[1]).getTime()
          : new Date().getTime();
      this.appHttp({
        url: this.appHttp.adornAppUrl("alarmShips/alarmList"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          stime: startTime,
          etime: endTime,
          shipname: "NH422",
        }),
      }).then(({ data }) => {
        console.log("data:" + JSON.stringify(data));
        if (data && data.code === 40000) {
          console.log("data:" + JSON.stringify(data));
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

    handleTableRow(row) {
      this.appHttp({
        url: this.appHttp.adornAppUrl("alarmShips"),
        method: "put",
        data: this.appHttp.adornData({
          id: row.id,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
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

    handleRowList() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("alarmShips/setList"),
        method: "put",
        data: this.appHttp.adornParams(this.dataListSelectionsId),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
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
