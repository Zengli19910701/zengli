<template>
  <div>
    <div class="flex-container">
      <div id="myChartSingleAlarm" class="flex-item" style="width: 100%;height:280px;font-size: 20px;"></div>
      <div id="myChartMultiAlarm" class="flex-item" style="width: 100%;height:280px;"></div>
    </div>
    <hr>
    <!-- 单点报警 -->
    <div class="block">
      <h1 style="color: #177cb0;margin-left: 10px;">单点报警记录查询</h1>
      <span style="font-size: 18px;margin-left: 10px;"><b>设备名称</b></span>
      <el-select v-model="devname1" clearable placeholder="请选择">
        <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select>
      <span class="demonstration" style="font-size: 18px;margin-right: 10px;margin-left: 10px"><b>报警发生时间</b></span>
      <el-date-picker v-model="value1" type="datetimerange" :picker-options="pickerOptions1" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" align="right">
      </el-date-picker>
      <el-button type="primary" icon="el-icon-search" style="margin-left: 20px" @click="search1">搜索</el-button>
      <el-button type="primary" icon="el-icon-refresh-right" style="margin-left: 20px" @click="refresh1">恢复默认</el-button>
      <br><br>
      <el-table border :header-cell-style="{ background: '#0b8ec2 !important' ,color:'#ededed  !important'}" :data="dataListSingle" style="width: 100%; font-size: 15px;" height="250px" align="center" highlight-current-row highlight-current-column resizable>
        <el-table-column prop="startedTs" label="报警时间" :show-overflow-tooltip="true" align="center">
          <template slot-scope="{ row }">
            {{ formatDate(row.startedTs) }}
          </template>
        </el-table-column>
        <el-table-column prop="alarmModelId" label="报警名称" align="center"></el-table-column>
        <el-table-column label="船舶名称" align="center">3300m3LPG船 </el-table-column>
        <el-table-column prop="devId" label="设备名称" align="center">
          <template slot-scope="{ row }">
            {{ getDeviceName(row.devId) }}
          </template>
        </el-table-column>
        <el-table-column label="设备类型" align="center">电动舵机</el-table-column>
        <el-table-column label="设备厂家" align="center">武汉船用机械</el-table-column>
      </el-table>
    </div>
    <vxe-pager slot="footer" perfect size="small" :current-page="current1" :page-size="size1" :total="total1" :layouts="[
          'PrevPage',
          'JumpNumber',
          'NextPage',
          'FullJump',
          'Sizes',
          'Total',
        ]" @page-change="currentChangeHandle1"></vxe-pager>

    <hr>
    <!-- 综合报警 -->
    <div class="block">
      <h1 style="color: #177cb0;margin-left: 10px;">综合报警记录查询</h1>
      <!-- <span style="font-size: 18px;margin-left: 10px;"><b>设备名称</b></span> -->
      <!-- <el-input placeholder="设备名称" v-model="devname2" style="width: 200px;margin-left: 10px"></el-input> -->
      <span class="demonstration" style="font-size: 18px;margin-right: 10px;margin-left: 10px"><b>报警发生时间</b></span>
      <el-date-picker v-model="value2" type="datetimerange" :picker-options="pickerOptions2" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" align="right">
      </el-date-picker>
      <el-button type="primary" icon="el-icon-search" style="margin-left: 20px" @click="search2">搜索</el-button>
      <el-button type="primary" icon="el-icon-refresh-right" style="margin-left: 20px" @click="refresh2">恢复默认</el-button>
      <br><br>
      <el-table border :header-cell-style="{ background: '#0b8ec2 !important' ,color:'#ededed  !important'}" :data="dataListMulti" style="width: 100%; font-size: 15px" height="250px" align="center" highlight-current-row highlight-current-column resizable>
        <el-table-column prop="startedTs" label="报警时间" :show-overflow-tooltip="true" align="center">
          <template slot-scope="{ row }">
            {{ formatDate(row.startedTs) }}
          </template>
        </el-table-column>
        <el-table-column prop="alarmModelId" label="报警名称" align="center"></el-table-column>
        <el-table-column label="船舶名称" align="center">3300m3LPG船 </el-table-column>
        <el-table-column label="设备类型" align="center">电动舵机</el-table-column>
        <el-table-column label="设备厂家" align="center">武汉船用机械</el-table-column>
      </el-table>
    </div>
    <vxe-pager slot="footer" perfect size="small" :current-page="current2" :page-size="size2" :total="total2" :layouts="[
          'PrevPage',
          'JumpNumber',
          'NextPage',
          'FullJump',
          'Sizes',
          'Total',
        ]" @page-change="currentChangeHandle2"></vxe-pager>
  </div>
</template>

<script>
import * as echarts from 'echarts';

export default {
  data() {
    return {
      dataListSingle: [],
      dataListMulti: [],
      NumSingleAlarm: 0,
      Dj01SingleAlarm: 0,
      Dj02SingleAlarm: 0,
      NumMultiAlarm: 0,
      devname1: '',
      devname2: '',
      value1: '',
      value2: '',
      pickerOptions1: {
        shortcuts: [{
          text: '最近一周',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近一个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近三个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
            picker.$emit('pick', [start, end]);
          }
        }]
      },
      pickerOptions2: {
        shortcuts: [{
          text: '最近一周',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 7);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近一个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 30);
            picker.$emit('pick', [start, end]);
          }
        }, {
          text: '最近三个月',
          onClick(picker) {
            const end = new Date();
            const start = new Date();
            start.setTime(start.getTime() - 3600 * 1000 * 24 * 90);
            picker.$emit('pick', [start, end]);
          }
        }]
      },
      current1: 1,
      size1: 8,
      total1: 0,
      current2: 1,
      size2: 8,
      total2: 0,
      options: [{
        value: '3300m3LPGDJZT01',
        label: '3300m3LPG船舵机状态01'
      }, {
        value: '3300m3LPGDJZT02',
        label: '3300m3LPG船舵机状态02'
      }, {
        value: '3300m3LPGCJDR01',
        label: '3300m3LPG船超级电容01'
      }],

    };
  },

  created() {
    this.getDataListSingle();
    this.getDataListMulti();
    this.getNumAlarm();
  },

  mounted() {
    this.drawSingleChart();
    this.drawMultiChart();
  },

  methods: {
    drawSingleChart() {
      if (document.getElementById("myChartSingleAlarm") == null) return;
      let myChart = echarts.getInstanceByDom(document.getElementById("myChartSingleAlarm"));
      if (myChart == null) {
        myChart = echarts.init(document.getElementById("myChartSingleAlarm"));
      }
      var option = {
        // legend: {
        //   orient: 'vertical',
        //   right: 10,
        //   top: 'center'
        // },
        textStyle: {
          fontSize: 18, // 设置图例字体大小为 14px
        },
        title: {
          text: this.NumSingleAlarm + '\n\n' + '单点报警数量',
          left: 'center',
          top: 'center'
        },
        series: [
          {
            type: 'pie',
            data: [
              {
                value: this.Dj01SingleAlarm,
                name: '3300m3LPG船舵机状态01报警数:' + this.Dj01SingleAlarm + '\n'
                  + '比例：' + Math.round((this.Dj01SingleAlarm / this.NumSingleAlarm).toFixed(2) * 100) + '%',
              },
              {
                value: this.Dj02SingleAlarm,
                name: '3300m3LPG船舵机状态02报警数:' + this.Dj02SingleAlarm + '\n'
                  + '比例：' + (100 - Math.round((this.Dj01SingleAlarm / this.NumSingleAlarm).toFixed(2) * 100)) + '%',
              },
            ],
            radius: ['50%', '70%'],
          }
        ]
      };
      option && myChart.setOption(option);
      window.addEventListener("resize", () => {
        myChart.resize();
      });
    },
    drawMultiChart() {
      if (document.getElementById("myChartMultiAlarm") == null) return;
      let myChart = echarts.getInstanceByDom(document.getElementById("myChartMultiAlarm"));
      if (myChart == null) {
        myChart = echarts.init(document.getElementById("myChartMultiAlarm"));
      }
      var option = {
        textStyle: {
          fontSize: 18, // 设置图例字体大小为 14px
        },
        title: {
          text: this.NumMultiAlarm + '\n\n' + '综合报警数量',
          left: 'center',
          top: 'center'
        },
        series: [
          {
            type: 'pie',
            data: [
              {
                value: this.NumMultiAlarm,
                name: '100%'
              }
            ],
            radius: ['50%', '70%']
          }
        ]
      };
      option && myChart.setOption(option);
      window.addEventListener("resize", () => {
        myChart.resize();
      });
    },
    getDataListSingle() {
      this.dataListSingle = [];
      //console.log("this.value1:" + this.value1[0] + "-" + this.value1[1] + "-" + this.value1);
      //console.log("this.value2:"+ this.value2[0]+"-"+ this.value2[1]);
      var startTime =
        this.value1 && this.value1[0]
          ? new Date(this.value1[0]).getTime()
          : new Date().getTime() - 31 * 24 * 3600 * 1000;
      var endTime =
        this.value1 && this.value1[1]
          ? new Date(this.value1[1]).getTime()
          : new Date().getTime();
      this.appHttp({
        url: this.appHttp.adornAppUrl("LPG/singleAlarmList"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current1,
          size: this.size1,
          stime: startTime,
          etime: endTime,
          devname: this.devname1,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log("data:" + JSON.stringify(data));
          if (data.page !== undefined) {
            this.dataListSingle = data.page.records;
            this.total1 = data.page.total;
          } else {
            this.dataListSingle = [];
            this.total1 = 0;
          }
        } else {
          this.dataListSingle = [];
        }
      });
    },
    getDataListMulti() {
      this.dataListMulti = [];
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
        url: this.appHttp.adornAppUrl("LPG/multiAlarmList"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current2,
          size: this.size2,
          stime: startTime,
          etime: endTime,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log("data:" + JSON.stringify(data));
          if (data.page !== undefined) {
            this.dataListMulti = data.page.records;
            this.total2 = data.page.total;
          } else {
            this.dataListMulti = [];
            this.total2 = 0;
          }
        } else {
          this.dataListMulti = [];
        }
      });
    },
    //单点、综合报警数量查询
    getNumAlarm() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("LPG/numAlarm"),
        method: "get",
        params: this.appHttp.adornParams({
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.numAlarm01 !== undefined && data.numAlarm02 !== undefined) {
            this.Dj01SingleAlarm = data.numAlarm01;
            this.Dj02SingleAlarm = data.numAlarm02;
            this.NumMultiAlarm = data.numMultiAlarm;
          } else {
            this.Dj01SingleAlarm = 0;
            this.Dj02SingleAlarm = 0;
            this.NumMultiAlarm = 0;
          }
        } else {
          this.Dj01SingleAlarm = 0;
          this.Dj02SingleAlarm = 0;
          this.NumMultiAlarm = 0;
        }

        //画图，异步得到数据之后再画图
        this.NumSingleAlarm = this.Dj01SingleAlarm + this.Dj02SingleAlarm
        this.drawSingleChart();
        this.drawMultiChart();
      });
    },
    //点击 搜索
    search1() {
      this.getDataListSingle();
    },
    search2() {
      this.getDataListMulti();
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
    // 每页数-舵机1
    sizeChangeHandle1(val) {
      this.size1 = val;
      this.current1 = 1;
      this.getDataListSingle();
    },
    //分页改变-舵机1
    currentChangeHandle1({ type, currentPage, pageSize }) {
      if (type === "current") {
        this.current1 = currentPage;
        this.getDataListSingle();
      } else {
        this.sizeChangeHandle1(pageSize);
      }
    },
    // 每页数-舵机2
    sizeChangeHandle2(val) {
      this.size2 = val;
      this.current2 = 1;
      this.getDataListMulti();
    },
    //分页改变-舵机2
    currentChangeHandle2({ type, currentPage, pageSize }) {
      if (type === "current") {
        this.current2 = currentPage;
        this.getDataListMulti();
      } else {
        this.sizeChangeHandle2(pageSize);
      }
    },
    //恢复默认-舵机1
    refresh1() {
      this.value1 = "";
      this.dataListSingle = [];
      this.devname1 = "";
    },
    //恢复默认-舵机2
    refresh2() {
      this.value2 = "";
      this.dataListMulti = [];
    },
    getDeviceName(devId) {
      if (devId === '3300m3LPGDJZT01') {
        return '3300m3LPG船舵机状态01';
      } else (devId === '3300m3LPGDJZT02')
      return '3300m3LPG船舵机状态02';
    },
  }

}
</script>

<style scoped>
.flex-container {
  display: flex;
}

.flex-item {
  flex: 1;
}
</style>