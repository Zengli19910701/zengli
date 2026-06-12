<template>
  <div>
    <div class="flex-container">
      <div class="flex-item">
        <span style="width: 80px; height: 80px; overflow: hidden; margin-top: 20px;margin-bottom: 20px;">
          <img src="~@/img/Lpg3300_ship.png" style="width: 100%; height: 100%; object-fit: cover;">
        </span>
        <span>
          <h1>1</h1>
          <h2>接入船舶数量</h2>
        </span>
      </div>
      <div class="flex-item">
        <span style="width: 80px; height: 80px;  overflow: hidden; margin-top: 20px;">
          <img src="~@/img/Lpg3300_dev.png" style="width: 100%; height: 100%; object-fit: cover;">
        </span>
        <span>
          <h1>5</h1>
          <h2>接入设备数量</h2>
        </span>
      </div>
      <div class="flex-item">
        <span style="width: 80px; height: 80px; overflow: hidden; margin-top: 20px;">
          <img src="~@/img/Lpg3300_online.png" style="width: 100%; height: 100%; object-fit: cover;">
        </span>
        <span>
          <h1>{{this.onlineNum}}</h1>
          <h2>在线设备数量</h2>
        </span>
      </div>
    </div>
    <!-- 图表 -->
    <div class="flex-container">
      <div id="myChart1" style="width: 100%;height:300px;flex: 1;border-color: #177cb0;border-radius: 20px;border-style: solid;"></div>
      <div id="myChart2" style="width: 100%;height:300px;flex: 1;border-color: #177cb0;border-radius: 20px;border-style: solid;border-left: none;"></div>
    </div>
    <!-- 地图 -->
    <div style="margin: 15px;height: 550px;">
      <h1 style="padding: 10px 10px; color: #FFF;width: 200px;background-color: #177cb0;border-radius: 15px;">船舶所在位置</h1>
      <baidu-map class="map" :center="center" :zoom="zoom" @ready="handler" :scroll-wheel-zoom="true">
        <!-- 比例尺 -->
        <bm-scale anchor="BMAP_ANCHOR_TOP_RIGHT"></bm-scale>
        <!-- 缩放 -->
        <bm-navigation anchor="BMAP_ANCHOR_TOP_RIGHT"></bm-navigation>
        <!-- 地图类型 -->
        <bm-map-type :map-types="['BMAP_NORMAL_MAP', 'BMAP_HYBRID_MAP']" anchor="BMAP_ANCHOR_TOP_LEFT"></bm-map-type>
        <!-- 定位 -->
        <bm-geolocation anchor="BMAP_ANCHOR_BOTTOM_RIGHT" :showAddressBar="true" :autoLocation="true"></bm-geolocation>
        <!-- 定位点 -->
        <bm-marker :position="{lng: 122.5, lat: 29.55}" :dragging="true">
          <bm-label content="LPG3300m3" :labelStyle="{color: 'blue', fontSize : '20px',border:'0px',backgroundColor: 'transparent'}" :offset="{width: -35, height: 30}" />
        </bm-marker>
      </baidu-map>
    </div>

  </div>
</template>
​
<script>
import * as echarts from 'echarts';

export default {
  data() {
    return {
      NumSingleAlarm: 0,
      NumMultiAlarm: 0,
      NumRequest: 0,
      onlineNum: 0,
      //地图
      center: { lng: 0, lat: 0 },
      zoom: 0
    };
  },

  created() {
    this.getState(),
      this.getNumAlarm(),
      this.getNumReq()
  },

  mounted() {
    this.drawChart1();
    this.drawChart2();
  },

  methods: {
    //判断是否离线
    getState() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("LPG/realData"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //20小时内算在线
          var dt = Math.round(new Date()) - 20 * 60 * 60 * 1000;
          // console.log("data:" + JSON.stringify(data));
          //根据时间戳 判断是否在线
          if (
            data.realdataDJZT01.ts == undefined || dt - data.realdataDJZT01.ts > 0
          ) {
            this.onlineNum = 0;
          } else {
            this.onlineNum = 5;//5个设备在线
          }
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
          if (data.numAlarm01 !== undefined && data.numAlarm02 !== undefined && data.numMultiAlarm !== undefined) {
            this.NumSingleAlarm = data.numAlarm01 + data.numAlarm02;
            this.NumMultiAlarm = data.numMultiAlarm;
          } else {
            this.NumSingleAlarm = 0;
            this.NumMultiAlarm = 0;
          }
        } else {
          this.NumSingleAlarm = 0;
          this.NumMultiAlarm = 0;
        }

        //画图，异步得到数据之后再画图
        this.drawChart1();
      });
    },
    //请求总数量查询
    getNumReq() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("LPGExpert/numAll"),
        method: "get",
        params: this.appHttp.adornParams({
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.numAll !== undefined) {
            this.NumRequest = data.numAll;
          } else {
            this.NumRequest = 0;
          }
        } else {
          this.NumRequest = 0;
        }
        //画图，异步得到数据之后再画图
        this.drawChart2();
      });
    },
    //绘制图表
    drawChart1() {
      if (document.getElementById("myChart1") == null) return;
      let myChart = echarts.getInstanceByDom(document.getElementById("myChart1"));
      if (myChart == null) {
        myChart = echarts.init(document.getElementById("myChart1"));
      }
      var option = {
        xAxis: {
          data: ['单点报警数量', '综合报警数量'],
          axisLabel: {
            fontSize: 18 // 设置 x 轴标签字体大小
          }
        },
        yAxis: {
          axisLabel: {
            fontSize: 18 // 设置 y 轴标签字体大小
          }
        },
        series: [
          {
            type: 'bar',
            data: [
              {
                value: this.NumSingleAlarm,
                // 设置单个柱子的样式
                itemStyle: {
                  color: '#E6A23C',
                }
              },
              {
                value: this.NumMultiAlarm,
                // 设置单个柱子的样式
                itemStyle: {
                  color: '#F56C6C',
                }
              },
            ],
            barWidth: '30%',
          },
        ]
      };
      option && myChart.setOption(option);
      window.addEventListener("resize", () => {
        myChart.resize();
      });
    },
    drawChart2() {
      if (document.getElementById("myChart2") == null) return;
      let myChart = echarts.getInstanceByDom(document.getElementById("myChart2"));
      if (myChart == null) {
        myChart = echarts.init(document.getElementById("myChart2"));
      }
      var option = {
        textStyle: {
          fontSize: 18, // 设置图例字体大小为 14px
        },
        title: {
          text: this.NumRequest + '\n\n' + '请求次数',
          left: 'center',
          top: 'center'
        },
        series: [
          {
            type: 'pie',
            data: [
              {
                value: this.NumRequest,
                name: '专家诊断',
                itemStyle: {
                  color: '#409EFF',
                }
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
    //设置地图参数
    handler({ BMap, map }) {
      console.log(BMap, map)
      this.center.lng = 121.487899486
      this.center.lat = 31.24916171
      this.zoom = 5
    },
  },
};
</script>

<style scoped>
.flex-container {
  margin: 15px;
  display: flex;
  background: white;
}
.flex-item {
  margin: 15px;
  height: 120px;
  width: 30%;
  flex: 1;
  background-color: #0f5c92;
  border-radius: 10px;

  display: flex;
  flex-direction: row;
}
.flex-item > span:first-child {
  flex: 1; /* 第一个span元素占据剩余空间 */
}
.flex-item > span:last-child {
  flex: 6; /* 第二个span元素占据剩余空间 */
  text-align: center;
  padding-top: 30px;
  color: white;
}
.map {
  width: 100%;
  height: 500px;
}
</style>
