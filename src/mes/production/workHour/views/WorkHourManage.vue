<template>
  <article style="padding: 16px">
    <el-row>
      <el-col :span="24">
        <div class="block">
          <span class="demonstration">选择统计方式：</span>
          <el-select v-model="way" placeholder="请选择" @change="yearChangeHandle">
            <el-option key="周" label="周" value="周"></el-option>
            <el-option key="月度" label="月度" value="月度"></el-option>
            <el-option key="季度" label="季度" value="季度"></el-option>
            <el-option key="项目" label="项目" value="项目"></el-option>
          </el-select>

          <span class="demonstration" style="margin-left: 20px">选择年份：</span>
          <el-date-picker
              v-model="year"
              type="year"
              value-format="yyyy"
              @change="getDataList"
              placeholder="选择年份">
          </el-date-picker>

          <span class="demonstration" style="margin-left: 20px">选择图表类型：</span>
          <el-select v-model="type" placeholder="请选择" @change="selectChangeHandle">
            <el-option key="bar" label="柱状图" value="bar"></el-option>
            <el-option key="line" label="折线图" value="line"></el-option>
          </el-select>
        </div>
        <el-button-group>
        </el-button-group>

      </el-col>
    </el-row>
    <el-row>
      <div>

      </div>
      <el-col :span="24" style="margin-top: 10px">
        <div id="myChart" :style="{width: '100%',height:screenHeight+'px'}">
        </div>
      </el-col>
    </el-row>
  </article>
</template>
​
<script>
import echarts from 'echarts'

export default {
  data() {
    return {
      type: 'bar',
      year: (new Date()).getFullYear().toString(),
      way: '月度',
      screenHeight: document.body.clientHeight - 147,
      xList: ['17周', '18周', '19周', '20周', '21周', '22周', '23周'],
      yList: [10, 12, 99, 18, 8, 6, 9],
    }
  },

  watch: {

  },

  mounted() {

  },

  components: {
    echarts,
  },

  created() {
    this.getDataList();
  },

  methods: {

    yearChangeHandle() {
      this.getDataList()
    },

    getDataList() {
      var url
      if (this.way == '周') {
        url = 'queryWeekWorkHourByYear'
      }
      if (this.way == '月度') {
        url = 'queryMonthWorkHourByYear'
      }
      if (this.way == '季度') {
        url = 'queryQuarterWorkHourByYear'
      }
      if (this.way == '项目') {
        url = 'queryWorkHourByErpOrder'
      }

      if (!this.year) {
        return;
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl('/workHour/' + url),
        method: 'get',
        params: this.appHttp.adornParams({
          'year': this.year,
        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          console.log(data)
          this.xList = data.xList;
          this.yList = data.yList;
          console.log(this.xList)
          console.log(this.yList)
          this.drawLine();

        } else {

        }
      });
    }
    ,

    selectChangeHandle() {
      this.drawLine()
    },


    drawLine() {
      let that = this;
      console.log(that, "--that")
      // 基于准备好的dom，初始化echarts实例
      var myChart = echarts.init(document.getElementById('myChart'));
      // 指定图表的配置项和数据
      var option = {
        title: {
          text: '工时统计'
        },
        xAxis: {
          type: 'category',
          data: that.xList
        },
        yAxis: {
          type: 'value'
        },
        series: [{
          name: '故障次数',
          data: that.yList,
          type: this.type
        }]
      };

      // 使用刚指定的配置项和数据显示图表。
      myChart.setOption(option);

    }
    ,

  }
}
</script>