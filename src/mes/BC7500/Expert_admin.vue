<template>
  <div>
    <br>
    <!-- 远程专家诊断请求信息表格 -->
    <div class="block">
      <h1 style="color: #177cb0;margin-left: 10px;">远程专家诊断请求信息</h1>
      <!-- <span style="font-size: 18px;margin-left: 10px;"><b>船舶名称</b></span>
      <el-select v-model="devname1" clearable placeholder="请选择">
        <el-option v-for="item in options" :key="item.value" :label="item.label" :value="item.value">
        </el-option>
      </el-select> -->
      <span style="font-size: 18px;margin-left: 10px;"><b>设备类型</b></span>
      <el-input placeholder="设备类型" v-model="devtype" style="width: 200px;margin-left: 10px"></el-input>
      <span class="demonstration" style="font-size: 18px;margin-right: 10px;margin-left: 10px"><b>请求创建时间</b></span>
      <el-date-picker v-model="value" type="datetimerange" :picker-options="pickerOptions" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" align="right">
      </el-date-picker>
      <el-button type="primary" icon="el-icon-search" style="margin-left: 20px" @click="search">搜索</el-button>
      <el-button type="primary" icon="el-icon-refresh-right" style="margin-left: 20px" @click="refresh">恢复默认</el-button>
      <el-badge :value="num" class="item" style="margin-left: 50px">
        <el-button type="primary" icon="el-icon-message-solid" circle size="medium"></el-button>
      </el-badge>
      <br><br>

      <el-table border :header-cell-style="{ background: '#0b8ec2 !important' ,color:'#ededed  !important'}" :data="dataList" style="width: 100%; font-size: 15px;" height="350px" align="center" highlight-current-row highlight-current-column resizable @row-click="handleRowClick">
        <el-table-column prop="ts" label="请求创建时间" :show-overflow-tooltip="true" align="center">
          <template slot-scope="{ row }">
            {{ formatDate(row.ts) }}
          </template>
        </el-table-column>
        <el-table-column label="船舶名称" align="center">7500吨散货船 </el-table-column>
        <el-table-column label="产品领域" align="center">推进装置及动力定位系统 </el-table-column>
        <el-table-column label="设备类别" align="center">舵机 </el-table-column>
        <el-table-column prop="devType" label="设备类型" align="center"></el-table-column>
        <el-table-column prop="events" label="故障现象" align="center"></el-table-column>
        <el-table-column label="请求类型" align="center">故障诊断</el-table-column>
        <el-table-column prop="modified" label="处理状态" align="center">
          <template slot-scope="{ row }">
            {{ getState(row.modified) }}
          </template>
        </el-table-column>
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

    <br>
    <!-- 分配诊断专家 -------------------------------------------------------------------------------------------------->
    <el-dialog title="远程专家诊断请求数据表" :visible.sync="dialogFormVisible" :before-close="handleDialogClose">
      <el-form :model="form" size="18">
        <el-form-item label="船舶名称" :label-width="formLabelWidth">
          <el-input v-model="form.formShipName" autocomplete="off" readonly></el-input>
        </el-form-item>
        <el-form-item label="设备类型" :label-width="formLabelWidth">
          <el-input v-model="form.formDevType" autocomplete="off" readonly></el-input>
        </el-form-item>
        <el-form-item label="请求类型" :label-width="formLabelWidth">
          <el-input v-model="form.formReqType" autocomplete="off" readonly></el-input>
        </el-form-item>
        <el-form-item label="请求创建时间" :label-width="formLabelWidth">
          <el-input v-model="form.formTime" autocomplete="off" readonly></el-input>
        </el-form-item>
        <el-form-item label="超时时间间隔" :label-width="formLabelWidth">
          <el-input v-model="form.formTimeOut" autocomplete="off" readonly></el-input>
        </el-form-item>
        <el-form-item label="故障现象" :label-width="formLabelWidth">
          <el-input v-model="form.formPheno" autocomplete="off" readonly></el-input>
        </el-form-item>
        <el-form-item label="分配诊断专家" :label-width="formLabelWidth">
          <el-select v-model="form.foemExpert" placeholder="请选择专家">
            <el-option label="专家一" value="specialist01"></el-option>
            <!-- <el-option label="专家二" value="specialist02"></el-option> -->
          </el-select>
        </el-form-item>
      </el-form>
      <div slot="footer" class="dialog-footer">
        <el-button @click="dialogFormVisible = false,isButtonDisabled = false,form.foemExpert = ''">取 消</el-button>
        <el-button type="primary" @click="commit" :disabled="isButtonDisabled">确 定</el-button>
      </div>
    </el-dialog>
    <!-- 历史数据----------------------------------------------------------------------------------------------------- -->
    <h1 style="color: #177cb0;margin-left: 10px;">历史数据搜索</h1>
    <span class="demonstration" style="font-size: 18px;margin-right: 10px;margin-left: 10px"><b>时间日期</b></span>
    <el-date-picker v-model="value2" type="datetimerange" :picker-options="pickerOptions2" range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" align="right">
    </el-date-picker>
    <el-button type="primary" icon="el-icon-search" style="margin-left: 20px" @click="search2">搜索</el-button>
    <el-button type="primary" icon="el-icon-refresh-right" style="margin-left: 20px" @click="refresh2">恢复默认</el-button>

    <el-tabs v-model="activeName" @tab-click="handleClick">
      <el-tab-pane label="P11泵历史数据" name="p11"></el-tab-pane>
      <el-tab-pane label="P12泵历史数据" name="p12"></el-tab-pane>
      <el-tab-pane label="P21泵历史数据" name="p21"></el-tab-pane>
      <el-tab-pane label="P22泵历史数据" name="p22"></el-tab-pane>
    </el-tabs>

    <el-table border :header-cell-style="{ background: '#0b8ec2 !important' ,color:'#ededed  !important'}" :data="tableData" v-if="activeName === 'p11'" style="width: 100%; font-size: 15px;" height="350px" align="center" highlight-current-row highlight-current-column resizable>
      <el-table-column prop="ts" label="采集时间" :show-overflow-tooltip="true" align="center" width="220">
        <template slot-scope="{ row }">
          {{ formatDate(row.ts) }}
        </template>
      </el-table-column>
      <el-table-column prop="zydj027" label="舵角控制失效(左)" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj068" label="舵机操舵指令(左)" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj066" label="舵机舵角显示(左)" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj067" label="舵机转舵速度(左)" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj005" label="P11泵滤器堵塞" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj006" label="P11油箱低液位" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj010" label="P11泵电机断相" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj009" label="P11泵电机过载" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj011" label="P11泵变频器综合故障" align="center" width="170"></el-table-column>
      <el-table-column prop="zydj008" label="P11泵控制电源故障" align="center" width="160"></el-table-column>
      <el-table-column prop="zydj007" label="P11泵主电源故障" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj015" label="P11泵运行" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj047" label="P11泵A口工作压力" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj048" label="P11泵B口工作压力" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj039" label="P11油箱油温" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj043" label="P11泵电机电流" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj040" label="P11泵电机U绕组温度" align="center" width="170"></el-table-column>
      <el-table-column prop="zydj041" label="P11泵电机V绕组温度" align="center" width="170"></el-table-column>
      <el-table-column prop="zydj042" label="P11泵电机W绕组温度" align="center" width="170"></el-table-column>
    </el-table>

    <el-table border :header-cell-style="{ background: '#0b8ec2 !important' ,color:'#ededed  !important'}" :data="tableData" v-if="activeName === 'p12'" style="width: 100%; font-size: 15px;" height="350px" align="center" highlight-current-row highlight-current-column resizable>
      <el-table-column prop="ts" label="采集时间" :show-overflow-tooltip="true" align="center" width="220">
        <template slot-scope="{ row }">
          {{ formatDate(row.ts) }}
        </template>
      </el-table-column>
      <el-table-column prop="zydj016" label="P12泵滤器堵塞" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj017" label="P12油箱低液位" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj021" label="P12泵电机断相" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj020" label="P12泵电机过载" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj022" label="P12泵变频器综合故障" align="center" width="170"></el-table-column>
      <el-table-column prop="zydj019" label="P12泵控制电源故障" align="center" width="160"></el-table-column>
      <el-table-column prop="zydj018" label="P12泵主电源故障" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj026" label="P12泵运行" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj059" label="P12泵A口工作压力" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj060" label="P12泵B口工作压力" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj051" label="P12油箱油温" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj055" label="P12泵电机电流" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj052" label="P12泵电机U绕组温度" align="center" width="170"></el-table-column>
      <el-table-column prop="zydj053" label="P12泵电机V绕组温度" align="center" width="170"></el-table-column>
      <el-table-column prop="zydj054" label="P12泵电机W绕组温度" align="center" width="170"></el-table-column>
    </el-table>

    <el-table border :header-cell-style="{ background: '#0b8ec2 !important' ,color:'#ededed  !important'}" :data="tableData" v-if="activeName === 'p21'" style="width: 100%; font-size: 15px;" height="350px" align="center" highlight-current-row highlight-current-column resizable>
      <el-table-column prop="ts" label="采集时间" :show-overflow-tooltip="true" align="center" width="220">
        <template slot-scope="{ row }">
          {{ formatDate(row.ts) }}
        </template>
      </el-table-column>
      <el-table-column prop="zydj027" label="舵角控制失效(右)" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj068" label="舵机操舵指令(右)" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj066" label="舵机舵角显示(右)" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj067" label="舵机转舵速度(右)" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj005" label="P21泵滤器堵塞" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj006" label="P21油箱低液位" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj010" label="P21泵电机断相" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj009" label="P21泵电机过载" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj011" label="P21泵变频器综合故障" align="center" width="170"></el-table-column>
      <el-table-column prop="zydj008" label="P21泵控制电源故障" align="center" width="160"></el-table-column>
      <el-table-column prop="zydj007" label="P21泵主电源故障" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj015" label="P21泵运行" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj047" label="P21泵A口工作压力" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj048" label="P21泵B口工作压力" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj039" label="P21油箱油温" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj043" label="P21泵电机电流" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj040" label="P21泵电机U绕组温度" align="center" width="170"></el-table-column>
      <el-table-column prop="zydj041" label="P21泵电机V绕组温度" align="center" width="170"></el-table-column>
      <el-table-column prop="zydj042" label="P21泵电机W绕组温度" align="center" width="170"></el-table-column>
    </el-table>

    <el-table border :header-cell-style="{ background: '#0b8ec2 !important' ,color:'#ededed  !important'}" :data="tableData" v-if="activeName === 'p22'" style="width: 100%; font-size: 15px;" height="350px" align="center" highlight-current-row highlight-current-column resizable>
      <el-table-column prop="ts" label="采集时间" :show-overflow-tooltip="true" align="center" width="220">
        <template slot-scope="{ row }">
          {{ formatDate(row.ts) }}
        </template>
      </el-table-column>
      <el-table-column prop="zydj016" label="P22泵滤器堵塞" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj017" label="P22油箱低液位" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj021" label="P22泵电机断相" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj020" label="P22泵电机过载" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj022" label="P22泵变频器综合故障" align="center" width="170"></el-table-column>
      <el-table-column prop="zydj019" label="P22泵控制电源故障" align="center" width="160"></el-table-column>
      <el-table-column prop="zydj018" label="P22泵主电源故障" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj026" label="P22泵运行" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj059" label="P22泵A口工作压力" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj060" label="P22泵B口工作压力" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj051" label="P22油箱油温" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj055" label="P22泵电机电流" align="center" width="150"></el-table-column>
      <el-table-column prop="zydj052" label="P22泵电机U绕组温度" align="center" width="170"></el-table-column>
      <el-table-column prop="zydj053" label="P22泵电机V绕组温度" align="center" width="170"></el-table-column>
      <el-table-column prop="zydj054" label="P22泵电机W绕组温度" align="center" width="170"></el-table-column>
    </el-table>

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
export default {
  data() {
    return {
      intervalId: null,//定时器
      //远程专家诊断请求信息表格
      dataList: [],
      devtype: '',
      value: '',
      num: -1,//未处理请求个数
      pickerOptions: {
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
      current: 1,
      size: 8,
      total: 0,
      //表单---------------------------------------------------
      form: {
        formShipName: '7500吨散货船',
        formDevType: '',//设备类型
        formReqType: '',//请求类型
        formTime: '',//请求时间
        formTimeOut: '',//超时时间间隔
        formPheno: '',//故障现象
        foemExpert: '',//选择的专家

        formReqId: '',//请求id
        formDevId: '',//设备id
        formPropId: '',//设备属性id
      },
      formLabelWidth: '120px',
      dialogFormVisible: false,
      isButtonDisabled: false, // 初始状态下按钮不禁用
      //历史数据---------------------------------------------------
      activeName: 'p11', // 默认选中的标签页
      tableData: [], // 表格数据
      value2: '',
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
      current2: 1,
      size2: 8,
      total2: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
    };
  },

  created() {
    this.getHisDataList();
    this.getExpertDataList();
    this.getNum();
    // this.dataRefresh();
  },

  methods: {
    //定时刷新
    // dataRefresh() {
    //   this.getExpertDataList();
    //   this.getNum();
    //   // 计时器正在进行中，退出函数
    //   if (this.intervalId != null) {
    //     return;
    //   }
    //   // 计时器为空，操作
    //   this.intervalId = setInterval(() => {
    //     this.getExpertDataList();
    //     this.getNum();
    //   }, 60000);//60秒刷新一次
    // },
    //点击搜索1
    search() {
      this.getExpertDataList();
    },
    //恢复默认1
    refresh() {
      this.value = "";
      this.shipname = "";
      this.devname = "";
      this.dataList = [];
    },
    //点击搜索2
    search2() {
      this.getHisDataList();
    },
    //恢复默认2
    refresh2() {
      this.value2 = "";
      this.tableData = [];
      this.activeName = 'p11';
    },
    getExpertDataList() {
      this.dataList = [];
      var startTime =
        this.value && this.value[0]
          ? new Date(this.value[0]).getTime()
          : new Date().getTime();
      var endTime =
        this.value && this.value[1]
          ? new Date(this.value[1]).getTime()
          : new Date().getTime();
      this.appHttp({
        url: this.appHttp.adornAppUrl("BC-Expert/expertDataList"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          stime: startTime,
          etime: endTime,
          devtype: this.devtype,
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
    // 每页数1
    sizeChangeHandle(val) {
      this.size = val;
      this.current = 1;
      this.getExpertDataList();
    },
    //分页改变1
    currentChangeHandle({ type, currentPage, pageSize }) {
      if (type === "current") {
        this.current = currentPage;
        this.getExpertDataList();
      } else {
        this.sizeChangeHandle(pageSize);
      }
    },
    // 每页数2
    sizeChangeHandle2(val) {
      this.size2 = val;
      this.current2 = 1;
      this.getHisDataList();
    },
    //分页改变2
    currentChangeHandle2({ type, currentPage, pageSize }) {
      if (type === "current") {
        this.current2 = currentPage;
        this.getHisDataList();
      } else {
        this.sizeChangeHandle2(pageSize);
      }
    },
    //点击选中行
    handleRowClick(row, event, column) {
      if (row.modified != 0) {
        //禁用确认按钮
        this.isButtonDisabled = true;

        // 将点击的行数据填充到表单中
        this.form.formDevType = row.devType,//设备类型
          this.form.formReqType = row.requestType,//请求类型
          this.form.formTime = this.formatDate(row.ts),//请求时间
          this.form.formTimeOut = row.timeout,//超时时间间隔
          this.form.formPheno = row.events,//故障现象
          this.form.foemExpert = "您已为本条请求指派专家!",//选择的专家
          // 打开表单框
          this.dialogFormVisible = true;
      } else {
        // 将点击的行数据填充到表单中
        this.form.formDevType = row.devType,//设备类型
          this.form.formReqType = row.requestType,//请求类型
          this.form.formTime = this.formatDate(row.ts),//请求时间
          this.form.formTimeOut = row.timeout,//超时时间间隔
          this.form.formPheno = row.events,//故障现象

          this.form.formReqId = row.requestId,//请求id
          this.form.formDevId = row.devId,//设备id
          this.form.formPropId = row.devModelId,//设备属性id
          // 打开表单框
          this.dialogFormVisible = true;
      }
    },
    //选择了专家后提交
    commit() {
      //更新数据库信息，已处理并选择专家
      this.updateState();
      //存入回复表
      this.saveToReply();

      setTimeout(() => {
        this.getNum();//刷新未处理数量
        this.getExpertDataList(); //再次请求数据
      }, 1000);

      //关闭对话框
      this.dialogFormVisible = false;
    },
    //选择了不同的标签
    handleClick(tab) {
      this.activeName = tab.name;
      this.getHisDataList();
    },
    //请求历史数据
    getHisDataList() {
      this.tableData = [];
      var startTime =
        this.value2 && this.value2[0]
          ? new Date(this.value2[0]).getTime()
          : new Date().getTime() - 31 * 24 * 3600 * 1000;
      var endTime =
        this.value2 && this.value2[1]
          ? new Date(this.value2[1]).getTime()
          : new Date().getTime();
      this.appHttp({
        url: this.appHttp.adornAppUrl("BC-Expert/historyDataList"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current2,
          size: this.size2,
          stime: startTime,
          etime: endTime,
          dev: this.activeName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.tableData = data.page.records;
            this.total2 = data.page.total;
          } else {
            this.tableData = [];
            this.total2 = 0;
          }
        } else {
          this.tableData = [];
        }
      });

    },
    //判断处理状态
    getState(state) {
      if (state === 0) {
        return '未处理';
      } else (state === 1)
      return '已处理';
    },
    //得到未处理的请求数目，更新num
    getNum() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("BC-Expert/numUndisposed"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.numUndisposed !== undefined) {
            this.num = data.numUndisposed;
          } else {
            this.num = -1;
          }
        } else {
          this.num = -1;
        }
      });
    },
    //更新请求数据表的是否处理字段
    updateState() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("BC-Expert/updateExpertReq"),
        method: "put",
        data: this.appHttp.adornParams(this.form.formReqId),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: "指派专家成功",
            type: "success",
            duration: 1500,
          });
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },
    //将请求数据写入回复表中
    saveToReply() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("BC-Expert/saveExpertReply"),
        method: "post",
        data: this.appHttp.adornParams(this.form),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: "指派专家成功",
            type: "success",
            duration: 1500,
          });
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },
    // 在关闭对话框之前执行的操作
    handleDialogClose(done) {
      this.isButtonDisabled = false; // 将 isButtonDisabled 设置为 false
      this.form.foemExpert = '';//选择专家的框清零
      done(); // 关闭对话框
    },
    destroyed() {
      clearInterval(this.intervalId); //清除计时器
      this.intervalId = null; //设置为null
    },
  }
}
</script>