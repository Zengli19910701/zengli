<template>
  <article style="padding: 10px 20px;">
    <el-tabs v-model="showName">
      <el-tab-pane label="各区域人员动态" name="1">
        <div>
          <vxe-toolbar :refresh="{query:this.refresh}">
            <template v-slot:buttons>
              <el-form :inline="true" :model="formInline">
                <el-form-item label="部门：" style="margin-top:15px;margin-left:15px">
                  <el-select v-model="formInline.deptName" placeholder="请选择部门" clearable filterable style="width: 200px;">
                    <el-option
                      v-for="item in depData"
                      :key="item.deptname"
                      :label="item.deptname"
                      :value="item.deptname">
                    </el-option>
                  </el-select>
                </el-form-item>

                <el-button type="primary" @click="getDataList"  style="margin-top:15px;">查询</el-button>
              </el-form>
            </template>
            
          </vxe-toolbar>
        </div>
        <el-row>
          <el-col :span="24">
            <div id="tjAudit" :style="{width:'100%',height:screenHeight+'px'}"></div>
          </el-col>
        </el-row>
      </el-tab-pane>
      <el-tab-pane label="区域" name="2">
        <div>
          <vxe-toolbar  custom print export :refresh="{query:this.refresh}">
            <template v-slot:buttons>
              <el-form :inline="true" :model="formInline">
                <el-form-item label="区域：" style="margin-top:15px;margin-left:15px">
                  <el-select v-model="formInline.remark" placeholder="请选择区域" clearable filterable style="width: 200px;">
                    <el-option
                      v-for="item in areaData"
                      :key="item.remark"
                      :label="item.remark"
                      :value="item.remark">
                    </el-option>
                  </el-select>
                </el-form-item>
                <el-form-item label="部门：" style="margin-top:15px;margin-left:15px">
                  <el-select v-model="formInline.deptName" placeholder="请选择部门" clearable filterable style="width: 200px;">
                    <el-option
                      v-for="item in depData"
                      :key="item.deptname"
                      :label="item.deptname"
                      :value="item.deptname">
                    </el-option>
                  </el-select>
                </el-form-item>

                <el-button type="primary" @click="getDataList"  style="margin-top:15px;">查询</el-button>
              </el-form>
            </template>
            
          </vxe-toolbar>
        </div>
        <vxe-table
        ref="dataTable"
          align="center"
          size="small"
          show-overflow
          :print-config={}
          :export-config={}
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :loading="dataListLoading"
          :data="dataList"
          max-height="630px"
        >
          <vxe-table-column title="区域" field="remark" :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column title="部门" field="deptName" :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column title="姓名" field="userName" :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column title="服务工号" field="serviceProject" :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column title="所在城市" field="area" :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column title="预计完工时间" field="finishDate" :show-overflow-tooltip="true">
          </vxe-table-column>
          <vxe-table-column title="最后填报时间" field="lastRecord" :show-overflow-tooltip="true">
          </vxe-table-column>
        </vxe-table>
       
      </el-tab-pane>
    </el-tabs>
    <!-- <single-page>
      <div slot="header">
        <vxe-toolbar custom print export :refresh="{query:this.refresh}">
          <template v-slot:buttons>
            <el-form :inline="true" :model="formInline">
              <el-form-item label="部门：">
                <el-select v-model="formInline.deptName" placeholder="请选择部门" clearable filterable style="width: 200px;">
                  <el-option
                    v-for="item in depData"
                    :key="item.deptname"
                    :label="item.deptname"
                    :value="item.deptname">
                  </el-option>
                </el-select>
              </el-form-item>
              <el-form-item label="打卡时间：">
                <el-date-picker
                    size="small"
                    v-model="formInline.datelist"
                    clearable
                    style="width: 250px;"
                    type="daterange"
                    value-format="yyyy-MM-dd"
                    range-separator="-"
                    start-placeholde="开始时间"
                    end-placeholde="结束时间">
                </el-date-picker>
              </el-form-item>

              <el-button type="primary" @click="getDataList">查询</el-button>
            </el-form>
          </template>
          <template v-slot:tools>
            <el-button round type="primary" @click="exportAll()" style="margin-right: 15px;">导出所有数据</el-button>
          </template>
        </vxe-toolbar>
      </div>

      <vxe-table
          slot="body"
          align="center"
          size="small"
          show-overflow
          :print-config={}
          :export-config={}
          highlight-current-row
          highlight-current-column
          resizable
          row-key
          :loading="dataListLoading"
          :data="dataList"
      >
        <vxe-table-column title="部门" field="deptName" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="大区" field="areaName" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="姓名" field="userName" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="打卡时间" field="attendanceDate" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="打卡地点" field="address" :show-overflow-tooltip="true" min-width="80">
        </vxe-table-column>
        <vxe-table-column title="卡类型" field="attendanceType" :show-overflow-tooltip="true" min-width="80">
          <template slot-scope="scope">
            <el-tag v-if="scope.row.attendanceType === 'VALID'" type="primary" effect="dark">有效卡</el-tag>
            <el-tag v-else type="primary" effect="dark">无效卡</el-tag>
          </template>
        </vxe-table-column>
      </vxe-table>
    </single-page> -->
  </article>
</template>
​
<script>
import * as echarts from 'echarts';
// import echarts from 'echarts';

export default {
  name: 'personOfAreaStatic',
  data() {
    return {
      dataList: [],
      dataListLoading: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,

      //搜索条件
      formInline:{
        remark: '',			//大区
        deptName: '',			//部门
        datelist:'',
      },
      //大区选项
      areaData: [
        {remark:"中部"},
        {remark:"北部"},
        {remark:"南部"},
      ],
      //部门选项
      depData: [],

      screenHeight:document.body.clientHeight-147-50 -50,
      showName:'1',
      
      //地区数据
      ZBdataList: [],
      NBdataList: [],
      BBdataList: [],
    }
  },
  components: {
    echarts,
  },
  created() {
    // 获取部门选项
    this.getDepData()

    this.getDataList()
  },
  methods: {
    //刷新
    refresh() {
      (this.formInline.remark = "");
      (this.formInline.deptName = "");
      (this.formInline.datelist = "");

      this.getDataList();
    },
    //获取数据
    getDataList() {
      //查询条件
      var json = JSON.stringify(this.formInline);
      
      this.dataList = []
      this.dataListLoading = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('/afterservice/StaManage/PersonOfAreaStatic'),
        method: 'get',
        params: this.appHttp.adornParams({
          'current': this.current,
          'size': this.size,
          'search': json
        })
      }).then(({data}) => {
        console.log("区域人员情况表：",data);
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.dataList = data.page[0]
            //地区数据
            this.ZBdataList = data.page[1]
            this.BBdataList = data.page[2]
            this.NBdataList = data.page[3]
            this.total = data.page.length

            this.drawLine();
          } else {
            this.dataList = []
            //地区数据
            this.ZBdataList = []
            this.BBdataList = []
            this.NBdataList = []
            this.total = 0
          }
        } else {
          this.dataList = []
        }
        this.dataListLoading = false
      })
    },

    // 获取部门树
    getDepData () {
      this.$http({
        url: this.appHttp.adornAppUrl('/trainmanage/student/Department'),
        method: 'get',
      }).then(result => {
        if (result.data.code === 40000) {
          if (result.data.dept.length > 0) {
            this.depData = result.data.dept;
          } else {
            this.depData = [];
            this.loading = false;
          }
        } else {
          this.$message({
            type: 'danger',
            message: result.data.msg
          })
        }
      })
    },

    //获取文件名称
    getFilename(){
      var dt = new Date();
      var y = dt.getFullYear();
      var m = dt.getMonth() + 1;
      var d = dt.getDate();
      var hh = dt.getHours();
      var mm = dt.getMinutes();
      var ss = dt.getSeconds();
      if (m < 10) { m = "0" + m;}
      if (d < 10) { d = "0" + d;}
      this.filename = "区域人员情况表" + y + m + d + hh + mm + ss;
    },
    //导出所有数据
    exportAll(){
      // if(this.total > 8000){
      //   var msg = "导出数据量超过8000,请联系管理员处理!";
      //   this.$message.warning(msg);
      //   return;
      // }

      this.getFilename();
      var json = JSON.stringify(this.formInline);

      this.dataList = []
      this.dataListLoading = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('/afterservice/StaManage/PersonOfAreaStatic'),
        method: 'get',
        params: this.appHttp.adornParams({
          'search': json
        }),
      }).then(({data}) => {
        console.log("项目全部导出：",data);
        if (data && data.code === 40000) {
          if (data.page !== undefined && data.page.length > 0) {
            // this.dataList = data.page.records
            // this.total = data.page.total
            //导出到excel
            const list = data.page;
            this.$refs.dataTable.exportData({
              //默认勾选源
              filename:this.filename,
              //是否显示头部
              isHeader:true,
              //是否显示尾部
              isFooter:true,
              //原数据是否显示，有则不渲染表格，无则渲染表格
              original:false,
              type:"xml",
              data:list,
              isMerge:true,
              message:true,
            });
            this.getDataList()
          } else {
            this.dataList = []
            this.total = 0
          }
        } else {
          this.dataList = []
        }
        this.dataListLoading = false
      })

    },

    drawLine(){
      //基于准备好的dom,初始化echarts实例
      var tjAudit = echarts.init(document.getElementById('tjAudit'));
      // 指定图表的配置项和数据
      var tjoption = {
        title: { text: '各区域人员动态' },
        color: ['#3398DB'],
        tooltip: {
          trigger: 'axis',
          axisPointer: {
            type: 'shadow'
          }
        },
        xAxis: {
          type: 'category',
          data: ['中部', '北部', '南部']
        },
        yAxis: {
          type: 'value',
          name: '人数'
        },
        series: [
          {
            name: '人数',
            type: 'bar',
            barWidth: '80%',
            data: [this.ZBdataList.length, this.BBdataList.length, this.NBdataList.length],
            label:{
              show:true,
              position:'top'
            }
          }
        ]
      };

      // 使用刚指定的配置项和数据显示图表。
      tjAudit.setOption(tjoption);
    },
  }
}
</script>