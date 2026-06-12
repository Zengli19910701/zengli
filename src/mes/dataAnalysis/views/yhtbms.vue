<template>
  <div id="building">
    <div id="head"></div>

    <div id="head2">
      <h2
        style="color: white;font-size: 20px;position: relative; left: 4%;top: 30%;; font-weight:normal"
      >
        产品类型：液压潜液泵&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        产品型号:WHP100P&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        流量:115m³/h&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        扬程：222m&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        转速：3600rpm&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
        输入功率：90kW
      </h2>
    </div>

    <div id="contain">
      <h2 id="h1-title">>主泵电机&lt;</h2>
      <div
        id="dj1"
        :style="{ background: 'url(' + url1 + ')no-repeat center/contain' }"
      ></div>

      <div
        id="dj2"
        :style="{ background: 'url(' + url2 + ')no-repeat center/contain' }"
      ></div>

      <div
        id="dj3"
        :style="{ background: 'url(' + url3 + ')no-repeat center/contain' }"
      ></div>

      <div
        id="dj4"
        :style="{ background: 'url(' + url4 + ')no-repeat center/contain' }"
      ></div>
      <h2 id="h2-title">>补油泵电机&lt;</h2>
      <div
        id="dj5"
        :style="{ background: 'url(' + url5 + ')no-repeat center/contain' }"
      ></div>
      <div
        id="dj6"
        :style="{ background: 'url(' + url6 + ')no-repeat center/contain' }"
      ></div>

      <div id="beng-bg"></div>
      <h2
        style="color: white;font-size: 24px;position: relative; left: 30%;top: -140%;"
      >
        >运行情况
      </h2>
      <h2
        class="el-icon-time"
        style="color: white;font-size: 18px;position: relative; left: 31%;top: -136%;"
      >
        设备累计运行时间: {{ dataForm.ljyxsj }} H
      </h2>
      <h2
        class="el-icon-time"
        style="color: white;font-size: 18px;position: relative; left: 10.3%;top: -131%;"
      >
        设备无故障运行时间: {{ dataForm.wgzyxsj }} H
      </h2>
      <h2
        style="color: white;font-size: 24px;position: relative; left: 30%;top: -130%;"
      >
        >性能参数
      </h2>
      <h2
        style="color: white;font-size: 18px;position: relative; left: 35%;top: -110%;"
      >
        流量
      </h2>
      <h2
        style="color: white;font-size: 18px;position: relative; left: 48%;top: -113.5%;"
      >
        扬程
      </h2>
      <h2
        style="color: white;font-size: 18px;position: relative; left: 59%;top: -117%;"
      >
        进口压力
      </h2>
      <h2
        style="color: white;font-size: 18px;position: relative; left: 73%;top: -120.5%;"
      >
        出口压力
      </h2>
      <h2
        style="color: white;font-size: 18px;position: relative; left: 86%;top: -124%;"
      >
        控制压力
      </h2>
      <h2
        style="color: white;font-size: 24px;position: relative; left: 30%;top: -122%;"
      >
        >性能曲线
      </h2>

      <div id="myChartYXSJ"></div>

      <div
        id="myChartLL"
        style="width: 150px; height: 150px;position: relative;left: 30%;top: -185%;"
      ></div>
      <div
        id="myChartYC"
        style="width: 150px; height: 150px;position: relative;left: 43%;top: -209%;"
      ></div>
      <div
        id="myChartSRGL"
        style="width: 150px; height: 150px;position: relative;left: 56%;top: -233%;"
      ></div>
      <div
        id="myChartZGL"
        style="width: 150px; height: 150px;position: relative;left: 69%;top: -257%;"
      ></div>
      <div
        id="myChartBXL"
        style="width: 150px; height: 150px;position: relative;left: 82%;top: -281%;"
      ></div>
      <div
        id="myChartXNQX"
        style="width: 65%; height: 220px;position: relative;left: 30%;top: -271%;"
      ></div>
    </div>
    <div id="contain-title"></div>

    <div id="r-contain-sp" v-if="r_sp">
      <img :src="vedioAImg" id="vedioA" />
      <img :src="vedioBImg" id="vedioB" />
      <!--<img :src="vedioCImg" id="vedioC"/>-->
      <img :src="vedioDImg" id="vedioD" />
      <img :src="vedioEImg" id="vedioE" />
      <!-- <img :src="vedioFImg" id="vedioF"/> -->
    </div>

    <div id="r-contain-title" v-if="r_sp"></div>

    <div id="btm">
      <img
        :src="btncsImg"
        id="btncs"
        title="控制参数设置"
        v-on:click="csClick"
      />
      <img
        :src="btnszImg"
        id="btnsz"
        title="产品信息设置"
        v-on:click="szClick"
      />
      <img
        :src="btnlsImg"
        id="btnls"
        title="历史数据查询"
        v-on:click="lsClick"
      />
    </div>
  </div>
</template>
​
<script>
import djOn from "@/img/dj-on.png";
import djOff from "@/img/dj-off.png";

export default {
  name: "yhTBMS",
  data() {
    return {
      vedioAImg: require("../../../img/videoA.png"),
      vedioBImg: require("../../../img/videoB.png"),
      vedioCImg: require("../../../img/videoC.png"),
      vedioDImg: require("../../../img/videoD.png"),
      vedioEImg: require("../../../img/videoE.png"),
      vedioFImg: require("../../../img/videoF.png"),
      btncsImg: require("../../../img/btn-cs.png"),
      btnszImg: require("../../../img/btn-sz.png"),
      btnlsImg: require("../../../img/btn-ls.png"),
      url1: djOn,
      url2: djOff,
      url3: djOff,
      url4: djOff,
      url5: djOff,
      url6: djOff,
      dataListLoading: false,
      current: 1,
      size: 18,
      total: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      search: "",
      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
      dataForm: {
        ljyxsj: 54,
        wgzyxsj: 54,
        ll: 0,
        yc: 6,
        srgl: 0,
        zgl: 0,
        bxl: 0,
        m1: false,
        m2: false,
        m3: false,
        m4: false,
        bm1: false,
        bm2: false,
      },
      intervalId: null,
      videoId: null,
      r_sp: true,
      r_sz: true,
      r_ls: true,
      yc: [0, 0, 0, 0, 0, 0, 0, 0],
      srgl: [0, 0, 0, 0, 0, 0, 0, 0],
      bxl: [0, 0, 0, 0, 0, 0, 0, 0],
      timer: 0,
    };
  },
  components: {},

  computed: {
    yxxl() {
      //console.log('this.dataForm.ljyxsj:' + this.dataForm.ljyxsj);
      //console.log('this.yxxl:' + (this.dataForm.ljyxsj / 50000).toFixed(2) * 100);
      return (this.dataForm.ljyxsj / 5000).toFixed(2) * 100;
    },
  },

  created() {
    //this.getDataList();
    this.dataRefreh();
    //this.drawYXSJ();
  },
  mounted() {
    // 初始化图表信息
    this.drawYXSJ();
    this.drawXNCS("myChartLL", "m³/h", this.dataForm.ll);
    this.drawXNCS("myChartYC", "m", this.dataForm.yc);
    this.drawXNCS("myChartSRGL", "kW", this.dataForm.srgl);
    this.drawXNCS("myChartZGL", "kW", this.dataForm.zgl);
    this.drawXNCS("myChartBXL", "%", this.dataForm.bxl);
    this.drawXNQX();
  },
  methods: {
    refresh() {
      this.search = "";
      this.getDataList();
    },

    dataRefreh() {
      // 计时器正在进行中，退出函数
      if (this.intervalId != null) {
        return;
      }
      // 计时器为空，操作
      this.intervalId = setInterval(() => {
        //console.log("刷新" + new Date());
        this.getDataList(); //加载数据函数
        this.getVideo();
        //this.drawLL();
      }, 2000);

      // 计时器正在进行中，退出函数
      if (this.videoId != null) {
        return;
      }
      // 计时器为空，操作
      // this.videoId = setInterval(() => {
      //   //console.log("刷新" + new Date());
      //   this.getVideoA();
      //   this.getVideoB();
      //   //this.getVideoC();
      //    this.getVideoD();
      //   this.getVideoE();

      //   // this.getVideoF();
      // }, 1000);
    },

    getDataList() {
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/tbms"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log("data:" + JSON.stringify(data));
          //this.timer = this.timer + 1;
          this.dataForm.ll = data.ll;
          //this.dataForm.yc = data.yc;
          this.dataForm.yc = data.ckyl * 0.102;
          this.dataForm.srgl = data.jkyl;
          this.dataForm.zgl = data.ckyl;
          this.dataForm.bxl = data.kzyl;
          this.dataForm.m1 = data.m1;
          this.dataForm.m2 = data.m2;
          this.dataForm.m3 = data.m3;
          this.dataForm.m4 = data.m4;
          this.dataForm.bm1 = data.bm1;
          this.dataForm.bm2 = data.bm2;
          this.dataForm.ljyxsj = data.yxsj;
          this.dataForm.wgzyxsj = data.yxsj;
          //更新图表
          this.$nextTick(() => {
            this.drawXNCS("myChartLL", "m³/h", this.dataForm.ll);
            this.drawXNCS("myChartYC", "m", this.dataForm.yc);
            this.drawXNCS("myChartSRGL", "KPa", this.dataForm.srgl);
            this.drawXNCS("myChartZGL", "KPa", this.dataForm.zgl);
            this.drawXNCS("myChartBXL", "Bar", this.dataForm.bxl);
            this.drawXNQX();

            if (this.dataForm.m1 === true) {
              this.url1 = djOn;
            } else {
              this.url1 = djOff;
            }
            if (this.dataForm.m2 === true) {
              this.url2 = djOn;
            } else {
              this.url2 = djOff;
            }
            if (this.dataForm.m3 === true) {
              this.url3 = djOn;
            } else {
              this.url3 = djOff;
            }
            if (this.dataForm.m4 === true) {
              this.url4 = djOn;
            } else {
              this.url4 = djOff;
            }
            if (this.dataForm.bm1 === true) {
              this.url5 = djOn;
            } else {
              this.url5 = djOff;
            }
            if (this.dataForm.bm2 === true) {
              this.url6 = djOn;
            } else {
              this.url6 = djOff;
            }

            //console.log("this.dataForm.ll:" + this.dataForm.ll)
            //性能曲线
            //  if (114<this.dataForm.ll  && this.dataForm.ll <126)
            // {
            //   this.yc[0] = this.dataForm.yc;
            //   this.srgl[0] = this.dataForm.srgl;
            //   this.bxl[0] = this.dataForm.bxl;
            // }
            //  else
            if (19 < this.dataForm.ll && this.dataForm.ll < 21) {
              this.yc[1] = this.dataForm.yc;
              this.srgl[1] = this.dataForm.srgl;
              this.bxl[1] = this.dataForm.bxl;
            } else if (38 < this.dataForm.ll && this.dataForm.ll < 42) {
              this.yc[2] = this.dataForm.yc;
              this.srgl[2] = this.dataForm.srgl;
              this.bxl[2] = this.dataForm.bxl;
            } else if (57 < this.dataForm.ll && this.dataForm.ll < 63) {
              this.yc[3] = this.dataForm.yc;
              this.srgl[3] = this.dataForm.srgl;
              this.bxl[3] = this.dataForm.bxl;
            } else if (76 < this.dataForm.ll && this.dataForm.ll < 84) {
              this.yc[4] = this.dataForm.yc;
              this.srgl[4] = this.dataForm.srgl;
              this.bxl[4] = this.dataForm.bxl;
            } else if (95 < this.dataForm.ll && this.dataForm.ll < 105) {
              this.yc[5] = this.dataForm.yc;
              this.srgl[5] = this.dataForm.srgl;
              this.bxl[5] = this.dataForm.bxl;
            } else if (114 < this.dataForm.ll && this.dataForm.ll < 126) {
              this.yc[6] = this.dataForm.yc;
              this.srgl[6] = this.dataForm.srgl;
              this.bxl[6] = this.dataForm.bxl;
            } else if (133 < this.dataForm.ll && this.dataForm.ll < 147) {
              this.yc[7] = this.dataForm.yc;
              this.srgl[7] = this.dataForm.srgl;
              this.bxl[7] = this.dataForm.bxl;
            }

            // if (this.timer % 5 === 0)
            // {
            //   this.timer = 0;
            //   if (this.srgl.length < 14)
            //   {
            //     this.srgl.push(this.dataForm.srgl);
            //   }
            //   else
            //   {
            //     this.srgl = [];
            //   }

            //   if (this.zgl.length < 14)
            //   {
            //     this.zgl.push(this.dataForm.zgl);
            //   }
            //   else
            //   {
            //     this.zgl = [];
            //   }

            //   if (this.bxl.length < 14)
            //   {
            //     this.bxl.push(this.dataForm.bxl);
            //   }
            //   else
            //   {
            //     this.bxl = [];
            //   }
            // }
          });
        } else {
          this.dataForm = [];
        }
        this.dataListLoading = false;
      });
    },

    getVideo() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/tbms/video"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log("msgStr:"+JSON.stringify(data))
          this.vedioAImg = data.videoA;
          this.vedioBImg = data.videoB;
          this.vedioDImg = data.videoD;
          this.vedioEImg = data.videoE;
        }
      });
    },

    getVideoA() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/tbms/videoA"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log("msgStr:"+JSON.stringify(data))
          this.vedioAImg = data.videoA;
        }
      });
    },

    getVideoB() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/tbms/videoB"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log("msgStr:"+JSON.stringify(dataB))
          this.vedioBImg = data.videoB;
        }
      });
    },
    getVideoC() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/tbms/videoC"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log("videoC:"+JSON.stringify(data.videoC))
          this.vedioCImg = data.videoC;
        }
      });
    },

    getVideoD() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/tbms/videoD"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log("msgStr:"+JSON.stringify(data))
          this.vedioDImg = data.videoD;
        }
      });
    },

    getVideoE() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/tbms/videoE"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log("msgStr:"+JSON.stringify(data))
          this.vedioEImg = data.videoE;
        }
      });
    },
    getVideoF() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/tbms/videoF"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log("msgStr:"+JSON.stringify(data))
          this.vedioFImg = data.videoF;
        }
      });
    },

    drawYXSJ() {
      //let myChart = this.$echarts.init(document.getElementById('myChartYXSJ'));
      //console.log("drawYXSJ:" + myChartYXSJ);
      var chartDom = document.getElementById("myChartYXSJ");
      var myChart = this.$echarts.init(chartDom);
      var option;
      const gaugeData = [
        {
          value: this.yxxl,
          name: "5000H\nMTBF",
          title: {
            offsetCenter: ["0%", "-10%"],
          },
          detail: {
            valueAnimation: true,
            offsetCenter: ["0%", "50%"],
          },
        },
      ];
      option = {
        series: [
          {
            type: "gauge",
            startAngle: 90,
            endAngle: -270,
            pointer: {
              show: false,
            },
            progress: {
              show: true,
              overlap: false,
              roundCap: true,
              clip: false,
              itemStyle: {
                borderWidth: 1,
                borderColor: "#464646",
              },
            },
            axisLine: {
              lineStyle: { width: 5 },
            },
            splitLine: {
              show: false,
              distance: 0,
              length: 10,
            },
            axisTick: { show: false },
            axisLabel: {
              show: false,
              distance: 50,
            },
            data: gaugeData,
            title: { fontSize: 18, color: "white" },
            detail: {
              width: 50,
              height: 14,
              fontSize: 14,
              color: "white",
              borderColor: "",
              borderRadius: 20,
              borderWidth: 1,
              formatter: "{value}%",
            },
          },
        ],
      };
      // setInterval(function ()
      // {
      //   gaugeData[0].value = (50+Math.random() * 10).toFixed(2);
      //   myChart.setOption({
      //     series: [
      //       {
      //         data: gaugeData,
      //         pointer: { show: false }
      //       }
      //     ]
      //   });
      // }, 2000);

      option && myChart.setOption(option);

      // 如果页面中有多个图表，则采用此方法
      window.addEventListener("resize", () => {
        myChart.resize();
      });
    },

    drawXNCS(id, unit, val) {
      //let myChart = this.$echarts.init(document.getElementById('myChartYXSJ'));
      //console.log("drawYXSJ:" + myChartYXSJ);
      var chartDom = document.getElementById(id);
      var myChart = this.$echarts.init(chartDom);
      var option;
      const llData = [
        {
          value: val,
          name: "",
          title: {
            offsetCenter: ["0%", "0%"],
          },
          detail: {
            valueAnimation: true,
            offsetCenter: ["0%", "0%"],
          },
        },
      ];
      option = {
        series: [
          {
            type: "gauge",
            startAngle: 90,
            endAngle: -270,
            pointer: {
              show: false,
            },
            progress: {
              show: true,
              overlap: false,
              roundCap: true,
              clip: false,
              itemStyle: {
                borderWidth: 1,
                borderColor: "#464646",
              },
            },
            axisLine: {
              lineStyle: { width: 5 },
            },
            splitLine: {
              show: false,
              distance: 0,
              length: 10,
            },
            axisTick: { show: false },
            axisLabel: {
              show: false,
              distance: 50,
            },
            data: llData,
            title: { fontSize: 16, color: "white" },
            detail: {
              width: 100,
              height: 64,
              fontSize: 16,
              color: "white",
              borderColor: "",
              borderRadius: 20,
              borderWidth: 1,
              formatter: "{value}" + unit,
            },
          },
        ],
      };

      // setInterval(function ()
      // {
      //   llData[0].value = (val+Math.random() ).toFixed(1);
      //   myChart.setOption({
      //     series: [
      //       {
      //         data: llData,
      //         pointer: { show: false }
      //       }
      //     ]
      //   });
      // }, 2000);

      option && myChart.setOption(option);
      // 如果页面中有多个图表，则采用此方法
      window.addEventListener("resize", () => {
        myChart.resize();
      });
    },

    drawXNQX() {
      var chartDom = document.getElementById("myChartXNQX");
      var myChart = this.$echarts.init(chartDom);
      var option;

      option = {
        title: {
          text: "",
        },
        tooltip: {
          trigger: "axis",
        },
        legend: {
          data: ["扬程"], //,'输入功率',  '泵效率'
          textStyle: {
            fontSize: 18,
            color: "white",
          },
        },
        grid: {
          left: "3%",
          right: "4%",
          bottom: "3%",
          containLabel: true,
        },
        toolbox: {
          feature: {
            saveAsImage: {},
          },
        },
        xAxis: {
          type: "category",
          boundaryGap: false,
          data: ["0", "20", "40", "60", "80", "100", "120", "140"],
          axisLine: {
            lineStyle: {
              color: "white",
            },
          },
        },
        yAxis: {
          type: "value",
          axisLine: {
            lineStyle: { color: "white" },
          },
        },
        series: [
          {
            name: "扬程",
            type: "line",
            stack: "",
            //color:'red',
            data: this.yc,
          },
          // {
          //   name: '输入功率',
          //   type: 'line',
          //   stack: '',
          //   data: this.srgl
          // },
          // {
          //   name: '泵效率',
          //   type: 'line',
          //   stack: '',
          //   data: this.bxl
          // }
        ],
      };

      option && myChart.setOption(option);

      // 如果页面中有多个图表，则采用此方法
      window.addEventListener("resize", () => {
        myChart.resize();
      });
    },

    csClick() {
      this.r_sp = false;
    },

    szClick() {
      this.r_sp = true;
    },

    lsClick() {
      this.r_sp = false;
    },

    destroyed() {
      clearInterval(this.intervalId); //清除计时器
      this.intervalId = null; //设置为null

      clearInterval(this.videoId); //清除计时器
      this.videoId = null; //设置为null
    },
  },
};
</script>

<style scoped>
#building {
  background: url("../../../img/bg.png");
  width: 100%;
  height: 100%;
  position: fixed;
  background-size: 100% 100%;
}

#head {
  background: url("../../../img/ltyjycsypt.png");
  width: 100%;
  height: 6%;
  position: fixed;
  background-size: 100% 100%;
}

#head2 {
  background: url("../../../img/head2.png");
  width: 100%;
  height: 6%;
  position: relative;
  top: 8%;
  background-size: 100% 100%;
}

#contain {
  background: url("../../../img/l-contain.png");
  width: 55%;
  height: 65%;
  position: relative;
  top: 12%;
  left: 20px;
  background-size: 100% 100%;
}

#contain-title {
  background: url("../../../img/contain-title.png");
  width: 18%;
  height: 6%;
  position: relative;
  top: -55.5%;
  left: 22%;
  background-size: 100% 100%;
}

#r-contain-sp {
  background: url("../../../img/r-contain1.png");
  width: 40%;
  height: 65%;
  position: relative;
  top: -59%;
  left: 56%;
  background-size: 100% 100%;
}

#r-contain-title {
  background: url("../../../img/r-contain-title-sp.png");
  width: 18%;
  height: 6%;
  position: relative;
  top: -126.5%;
  left: 68%;
  background-size: 100% 100%;
}

#h1-title {
  color: white;
  font-size: 14px;
  position: relative;
  top: 10%;
  left: 5%;
}

#h2-title {
  color: white;
  font-size: 14px;
  position: relative;
  top: 26%;
  left: 5%;
}

#dj1 {
  width: 7%;
  height: 9%;
  position: relative;
  top: 12%;
  left: 5%;
}

#dj2 {
  width: 7%;
  height: 9%;
  position: relative;
  top: 16%;
  left: 5%;
  background-size: 100% 100%;
}

#dj3 {
  width: 7%;
  height: 9%;
  position: relative;
  top: 20%;
  left: 5%;
  background-size: 100% 100%;
}

#dj4 {
  width: 7%;
  height: 9%;
  position: relative;
  top: 24%;
  left: 5%;
  background-size: 100% 100%;
}

#dj5 {
  width: 7%;
  height: 9%;
  position: relative;
  top: 28%;
  left: 5%;
  background-size: 100% 100%;
}

#dj6 {
  width: 7%;
  height: 9%;
  position: relative;
  top: 32%;
  left: 5%;
  background-size: 100% 100%;
}

#beng-bg {
  background: url("../../../img/beng-bg.png");
  width: 12%;
  height: 89%;
  position: relative;
  top: -53%;
  left: 15%;
  background-size: 100% 100%;
}

#yxsj {
  background: url("../../../img/beng-bg.png");
  width: 12%;
  height: 89%;
  position: relative;
  top: -53%;
  left: 15%;
  background-size: 100% 100%;
}

#vedioA {
  width: 42%;
  height: 35%;
  position: relative;
  top: 10%;
  left: 7%;
  background-size: 100% 100%;
}

#vedioB {
  width: 42%;
  height: 35%;
  position: relative;
  top: 10%;
  left: 10%;
  background-size: 100% 100%;
}

#vedioC {
  width: 60%;
  height: 25%;
  position: relative;
  top: 16%;
  left: 18%;
  background-size: 100% 100%;
}

#vedioD {
  width: 42%;
  height: 35%;
  position: relative;
  top: 18%;
  left: 7%;
  background-size: 100% 100%;
}

#vedioE {
  width: 42%;
  height: 35%;
  position: relative;
  top: 18%;
  left: 10%;
  background-size: 100% 100%;
}

#vedioF {
  width: 40%;
  height: 20%;
  position: relative;
  top: 30%;
  left: 14%;
  background-size: 100% 100%;
}

#myChartYXSJ {
  width: 180px;
  height: 180px;
  position: relative;
  top: -182%;
  left: 72%;
  background-size: 100% 100%;
}

#btm {
  width: 100%;
  height: 7%;
  position: fixed;
  bottom: 0.5%;
  left: 20px;
}

#btncs {
  width: 50px;
  height: 45px;
  position: relative;
  top: 15%;
  left: 86%;
}

#btnsz {
  width: 50px;
  height: 45px;
  position: relative;
  top: 15%;
  left: 88%;
}

#btnls {
  width: 50px;
  height: 45px;
  position: relative;
  top: 15%;
  left: 90%;
}
</style>
