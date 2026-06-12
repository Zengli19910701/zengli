<template>
  <div>
    <br>
    <div class="block">
      <h1 style="color: #177cb0;margin-left: 10px;">运维计划管理</h1><br>
      <span class="demonstration" style="font-size: 18px;margin-right: 10px;margin-left: 10px"><b>计划创建时间</b></span>
      <el-date-picker v-model="value" type="datetimerange" :picker-options="pickerOptions" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" align="right">
      </el-date-picker>
      <el-button type="primary" icon="el-icon-search" style="margin-left: 20px" @click="search">搜索</el-button>
      <el-button type="primary" icon="el-icon-refresh-right" style="margin-left: 20px" @click="refresh">恢复默认</el-button>
      <br><br>

      <el-table border :header-cell-style="{ background: '#0b8ec2' ,color:'#ededed'}" :data="dataList" style="width: 100%; font-size: 15px;" height="500px" align="center" highlight-current-row highlight-current-column resizable>
        <el-table-column prop="repairId" label="维护单号" align="center"></el-table-column>
        <el-table-column prop="ts" label="计划创建时间" :show-overflow-tooltip="true" align="center">
          <template slot-scope="{ row }">
            {{ formatDate(row.ts) }}
          </template>
        </el-table-column>
        <el-table-column label="船舶名称" align="center">7500吨散货船 </el-table-column>
        <el-table-column label="设备类型" align="center">电动舵机 </el-table-column>
        <el-table-column prop="jobContents" label="运维内容" align="center"></el-table-column>
        <el-table-column prop="startingTs" label="计划开始时间" :show-overflow-tooltip="true" align="center">
          <template slot-scope="{ row }">
            {{ formatDate(row.startingTs) }}
          </template>
        </el-table-column>
        <el-table-column prop="endingTs" label="计划完成时间" :show-overflow-tooltip="true" align="center">
          <template slot-scope="{ row }">
            {{ formatDate(row.endingTs) }}
          </template>
        </el-table-column>
        <el-table-column label="设备厂家" align="center">武汉船用机械</el-table-column>
      </el-table>
    </div>
    <vxe-pager slot="footer" perfect size="small" :current-page="current" :page-size="size" :total="total" :layouts="[
          'PrevPage',
          'JumpNumber',
          'NextPage',
          'FullJump',
          'Sizes',
          'Total',
        ]" @page-change="currentChangeHandle"></vxe-pager>
  </div>
</template>
​
<script>

export default {
  data() {
    return {
      dataList: [],
      current: 1,
      size: 18,
      total: 0,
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
      value: "",
    };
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
    //重置 刷新
    refresh() {
      this.value = "";
      this.getDataList();
    },
    //请求后台数据
    getDataList() {
      this.dataList = [];
      var startTime =
        this.value2 && this.value2[0]
          ? new Date(this.value2[0]).getTime()
          : new Date().getTime();
      var endTime =
        this.value2 && this.value2[1]
          ? new Date(this.value2[1]).getTime()
          : new Date().getTime();
      this.appHttp({
        url: this.appHttp.adornAppUrl("BC-maintenance/dataList"),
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
      });
    },
    //点击 搜索
    search() {
      this.getDataList();
    },
    //时间戳格式化
    formatDate(cellValue) {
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
  },
};
</script>