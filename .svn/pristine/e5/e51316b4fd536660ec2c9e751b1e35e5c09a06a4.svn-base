<template>
  <!-- <div id="building1" style="width: 1840px; height: 1080px"> -->
  <div id="building1">
    <div id="headA"></div>
    <div id="btm1">
      <img
        :src="btncsImg"
        id="btncsZ"
        title="控制参数设置"
        v-on:click="csClick"
      />
      <img
        :src="btnszImg"
        id="btnszZ"
        title="产品信息设置"
        v-on:click="szClick"
      />
      <img
        :src="btnlsImg"
        id="btnlsZ"
        title="历史数据查询"
        v-on:click="lsClick"
      />
    </div>

    <div id="head2A">
      <span
        style="color: white;font-size: 24px;position: relative; left: 3%;top: 30%;font-weight:normal"
      >
        产品类型：液压潜液泵
      </span>
      <span
        style="color: white;font-size: 24px;position: relative; left: 7%;top: 30%;font-weight:normal"
      >
        产品型号:WHP150
      </span>
      <span
        style="color: white;font-size: 24px;position: relative; left: 11%;top: 30%;font-weight:normal"
      >
        流量(清水):300m³/h
      </span>
      <span
        style="color: white;font-size: 24px;position: relative; left: 15%;top: 30%;font-weight:normal"
      >
        扬程(清水)：110m
      </span>
      <span
        style="color: white;font-size: 24px;position: relative; left: 19%;top: 30%;font-weight:normal"
      >
        转速：2620rpm
      </span>
      <span
        style="color: white;font-size: 24px;position: relative; left: 23%;top: 30%;font-weight:normal"
      >
        输入功率(清水)：119.8kW
      </span>
    </div>
    <!-- <div><h2 style="color: white;font-size: 24px;position: relative; left: 20%;top: -80%;">电机状态</h2></div> -->

    <div id="contain1">
      <h2 id="ZCStitle1">>>性能曲线</h2>
      <div
        id="myChartXNQX1"
        style="width: 85%; height: 240px;position: relative;left: 8%;top: 10%;"
      ></div>

      <h2 id="ZCXtitle1">>>电机状态</h2>
      <h2 id="h1-titleZ">>主泵电机&lt;</h2>
      <div
        id="dj1Z"
        :style="{ background: 'url(' + url1 + ')no-repeat center/contain' }"
      ></div>

      <div
        id="dj2Z"
        :style="{ background: 'url(' + url2 + ')no-repeat center/contain' }"
      ></div>

      <div
        id="dj3Z"
        :style="{ background: 'url(' + url3 + ')no-repeat center/contain' }"
      ></div>

      <div
        id="dj4Z"
        :style="{ background: 'url(' + url4 + ')no-repeat center/contain' }"
      ></div>
      <h2 id="h2-titleZ">>补油泵电机&lt;</h2>
      <div
        id="dj5Z"
        :style="{ background: 'url(' + url5 + ')no-repeat center/contain' }"
      ></div>
      <div
        id="dj6Z"
        :style="{ background: 'url(' + url6 + ')no-repeat center/contain' }"
      ></div>

      <div id="beng-bgZ"></div>
      <div id="containHQX1">
        <!-- <h2 style="color: white;font-size: 24px;position: relative; left: 66%;top: -248%;">>运行情况</h2> -->
        <!-- <h2 class="el-icon-time" style="color: white;font-size: 18px;position: relative; left: 118%;top: -210%;"> 设备累计运行时间: {{dataForm.ljyxsj}} H</h2> -->
        <h2
          class="el-icon-time"
          style="color: #58D9F9;font-size: 18px;position: relative; left: 148%;top: -142%;"
        >
          设备无故障运行时间: {{ dataForm.wgzyxsj }} h
        </h2>
        <h2
          style="color: white;font-size: 24px;position: relative; left: 169%;top: -133%;"
        >
          性 能 参 数
        </h2>
        <!-- <h2 style="color: white;font-size: 18px;position: relative; left:114%;top: -101%;">流量（m3/h）</h2> -->
        <!-- <h2 style="color: white;font-size: 18px;position: relative; left: 159%;top: -164%;">扬程(m)</h2>
        <h2 style="color: white;font-size: 18px;position: relative; left: 194%;top: -167%;">进口压力(kPa)</h2>
        <h2 style="color: white;font-size: 18px;position: relative; left: 130%;top: -150%;">出口压力(kPa)</h2>
        <h2 style="color: white;font-size: 18px;position: relative; left: 174%;top: -152.8%;">控制压力(Bar)</h2> -->
        <!-- <h2 class="ZCStitle" style="color: white;font-size: 24px;position: relative; left: 30%;top: -140%;">性能曲线</h2> -->
        <div id="beng-bgZ1"></div>
        <div
          id="myChartYXSJ1"
          style="width: 550px; height: 550px;position: relative;left: 98%;top: -280%;"
        ></div>
        <div
          id="myChartLLZ"
          style="width: 140px; height: 140px;position: relative;left: 95%;top: -305%;"
        ></div>
        <h2
          style="color: white;font-size: 18px;position: relative; left:100%;top: -308%;"
        >
          流量（m3/h）
        </h2>
        <div
          id="myChartYCZ"
          style="width: 140px; height: 140px;position: relative;left: 165%;top: -334.5%;"
        ></div>
        <h2
          style="color: white;font-size: 18px;position: relative; left: 178%;top: -337%;"
        >
          扬程(m)
        </h2>
        <div
          id="myChartSRGLZ"
          style="width: 140px; height: 140px;position: relative;left: 228%;top: -364%;"
        ></div>
        <h2
          style="color: white;font-size: 18px;position: relative; left: 230%;top: -366%;"
        >
          进口压力(kPa)
        </h2>
        <div
          id="myChartZGLZ"
          style="width: 140px; height: 140px;position: relative;left: 125%;top: -358%;"
        ></div>
        <h2
          style="color: white;font-size: 18px;position: relative; left: 130%;top: -360%;"
        >
          出口压力(kPa)
        </h2>
        <div
          id="myChartBXLZ"
          style="width: 140px; height: 140px;position: relative;left: 190%;top: -387%;"
        ></div>
        <h2
          style="color: white;font-size: 18px;position: relative; left: 195%;top: -388.7%;"
        >
          控制压力(Bar)
        </h2>
      </div>
      <!-- <div id="myChartXNQX" style="width: 65%; height: 220px;position: relative;left: 30%;top: -271%;">
        </div> -->
    </div>
    <div id="contain-titleZ"></div>

    <div id="r-contain-sp1" v-if="r_sp">
      <img :src="vedioAImg" id="vedioA1" />
      <img :src="vedioBImg" id="vedioB1" />
      <!--<img :src="vedioCImg" id="vedioC"/>-->
      <img :src="vedioDImg" id="vedioD1" />
      <img :src="vedioEImg" id="vedioE1" />
      <!-- <img :src="vedioFImg" id="vedioF"/> -->
    </div>

    <div id="r-contain-titleZ" v-if="r_sp"></div>
    <!-- 
      <div id="btm">
        <img  :src="btncsImg" id="btncs" title="控制参数设置" v-on:click = "csClick"/>
        <img  :src="btnszImg" id="btnsz" title="产品信息设置" v-on:click = "szClick"/>
        <img  :src="btnlsImg" id="btnls" title="历史数据查询" v-on:click = "lsClick"/>
      </div> -->
  </div>
</template>

<script>
import * as echarts from "echarts";
import djOn from "@/img/dj-on.png";
import djOff from "@/img/dj-off.png";
// import { backgroundColor } from 'echarts/lib/theme/dark';
// import echarts from 'echarts'

export default {
  name: "yhTBMS",
  // props:{
  //   option:{}
  // },
  data() {
    return {
      vedioAImg: require("@/img/videoA.png"),
      vedioBImg: require("@/img/videoB.png"),
      vedioCImg: require("@/img/videoC.png"),
      vedioDImg: require("@/img/videoD.png"),
      vedioEImg: require("@/img/videoE.png"),
      vedioFImg: require("@/img/videoF.png"),
      btncsImg: require("@/img/btn-cs.png"),
      btnszImg: require("@/img/btn-sz.png"),
      btnlsImg: require("@/img/btn-ls.png"),
      url1: djOff,
      url2: djOff,
      url3: djOff,
      url4: djOff,
      url5: djOff,
      url6: djOff,
      dataListLoading: false,
      current: 1,
      size: 18,
      total: 0,
      // message实例容器  用于关闭上一个message
      messageBox: null,
      search: "",
      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
      dataForm: {
        ljyxsj: 3340,
        wgzyxsj: 3222,
        ll: 63.5,
        yc: 46,
        srgl: 0,
        zgl: 0,
        bxl: 0,
        m1: false,
        m2: false,
        m3: false,
        m4: true,
        bm1: false,
        bm2: false,
      },
      intervalId: null,
      videoId: null,
      r_sp: true,
      r_sz: true,
      r_ls: true,
      yc: [0, 0, 0, 0, 0, 0, 0, 0],
      srgl: [0, 0, 80, 75, 0, 200, 0, 0],
      bxl: [0, 0, 0, 0, 0, 0, 0, 0],
      timer: 0,
    };
  },
  components: {
    // echarts
  },

  computed: {
    yxxl() {
      // console.log('this.dataForm.ljyxsj:' + this.dataForm.ljyxsj);
      // console.log('this.yxxl:' + (this.dataForm.ljyxsj / 50000).toFixed(2) * 100);
      return (this.dataForm.ljyxsj / 5000).toFixed(2) * 100;
    },
  },

  created() {
    // this.getDataList();
    this.dataRefresh();
    // this.drawYXSJ();
  },
  mounted() {
    // 初始化图表信息
    // var myChart = echarts.init(document.getElementById('myChartXNQX'))
    // this.drawYXSJ('myChartYXSJ', 'm³/h', this.dataForm.ljyxsj)
    this.drawXNCS("myChartLLZ", "m³/h", this.dataForm.ll);
    // this.drawXNCS('myChartLL', 'm³/h', this.dataForm.ll);
    this.drawXNCS("myChartYCZ", "m", this.dataForm.yc);
    this.drawXNCS("myChartSRGLZ", "kW", this.dataForm.srgl);
    this.drawXNCS("myChartZGLZ", "kW", this.dataForm.zgl);
    this.drawXNCS("myChartBXLZ", "%", this.dataForm.bxl);
    this.drawXNQX();
    // this.drawXNCS();
    this.drawYXSJ();
  },
  methods: {
    refresh() {
      this.search = "";
      this.getDataList();
    },

    dataRefresh() {
      // 计时器正在进行中，退出函数
      if (this.intervalId != null) {
        return;
      }
      // 计时器为空，操作
      this.intervalId = setInterval(() => {
        // console.log("刷新" + new Date());
        this.getDataList();
        this.getVideo();
        // this.drawLL();
      }, 2000);

      // 计时器正在进行中，退出函数
      if (this.videoId != null) {
        return;
      }
      // 计时器为空，操作
      // this.videoId = setInterval(() => {
      //   // console.log("刷新" + new Date());
      //   this.getVideoA();
      //   this.getVideoB();
      //   // this.getVideoC();
      //   this.getVideoD();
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
          // this.timer = this.timer + 1;
          this.dataForm.ll = data.ll;
          this.dataForm.yc = data.yc;
          // this.dataForm.srgl = data.srgl;
          // this.dataForm.zgl = data.zgl;
          // this.dataForm.bxl = data.bxl;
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
          // 更新图表
          this.$nextTick(() => {
            this.drawYXSJ();
            this.drawXNCS("myChartLLZ", "m³/h", this.dataForm.ll);
            this.drawXNCS("myChartYCZ", "m", this.dataForm.yc);
            this.drawXNCS("myChartSRGLZ", "kW", this.dataForm.srgl);
            this.drawXNCS("myChartZGLZ", "kW", this.dataForm.zgl);
            this.drawXNCS("myChartBXLZ", "%", this.dataForm.bxl);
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
            if (114 < this.dataForm.ll && this.dataForm.ll < 126) {
              this.yc[0] = this.dataForm.yc;
              this.srgl[0] = this.dataForm.srgl;
              this.bxl[0] = this.dataForm.bxl;
            } else if (142.5 < this.dataForm.ll && this.dataForm.ll < 157.5) {
              this.yc[1] = this.dataForm.yc;
              this.srgl[1] = this.dataForm.srgl;
              this.bxl[1] = this.dataForm.bxl;
            } else if (171 < this.dataForm.ll && this.dataForm.ll < 189) {
              this.yc[2] = this.dataForm.yc;
              this.srgl[2] = this.dataForm.srgl;
              this.bxl[2] = this.dataForm.bxl;
            } else if (199.5 < this.dataForm.ll && this.dataForm.ll < 220.5) {
              this.yc[3] = this.dataForm.yc;
              this.srgl[3] = this.dataForm.srgl;
              this.bxl[3] = this.dataForm.bxl;
            } else if (228 < this.dataForm.ll && this.dataForm.ll < 252) {
              this.yc[4] = this.dataForm.yc;
              this.srgl[4] = this.dataForm.srgl;
              this.bxl[4] = this.dataForm.bxl;
            } else if (256.5 < this.dataForm.ll && this.dataForm.ll < 283.5) {
              this.yc[5] = this.dataForm.yc;
              this.srgl[5] = this.dataForm.srgl;
              this.bxl[5] = this.dataForm.bxl;
            } else if (285 < this.dataForm.ll && this.dataForm.ll < 315) {
              this.yc[6] = this.dataForm.yc;
              this.srgl[6] = this.dataForm.srgl;
              this.bxl[6] = this.dataForm.bxl;
            } else if (313.5 < this.dataForm.ll && this.dataForm.ll < 346.5) {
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
      var chartDom = document.getElementById("myChartYXSJ1");
      var myChart = echarts.init(chartDom);
      var option;

      option = {
        series: [
          {
            type: "gauge",
            startAngle: 180,
            endAngle: 0,
            min: 0,
            max: 10000,
            splitNumber: 5,
            itemStyle: {
              color: "#58D9F9",
              show: true,
              shadowColor: "rgba(0,138,255,0.45)",
              shadowBlur: 10,
              shadowOffsetX: 2,
              shadowOffsetY: 2,
            },
            progress: {
              show: true,
              roundCap: true,
              width: 20,
            },
            pointer: {
              icon:
                "path://M2090.36389,615.30999 L2090.36389,615.30999 C2091.48372,615.30999 2092.40383,616.194028 2092.44859,617.312956 L2096.90698,728.755929 C2097.05155,732.369577 2094.2393,735.416212 2090.62566,735.56078 C2090.53845,735.564269 2090.45117,735.566014 2090.36389,735.566014 L2090.36389,735.566014 C2086.74736,735.566014 2083.81557,732.63423 2083.81557,729.017692 C2083.81557,728.930412 2083.81732,728.84314 2083.82081,728.755929 L2088.2792,617.312956 C2088.32396,616.194028 2089.24407,615.30999 2090.36389,615.30999 Z",
              length: "80%",
              show: false,
              width: 30,
              offsetCenter: [0, "5%"],
            },
            axisLine: {
              show: true,
              roundCap: true,
              lineStyle: {
                width: 20,
              },
            },
            axisTick: {
              splitNumber: 10,
              lineStyle: {
                width: 2,
                color: "#58D9F9",
              },
            },
            splitLine: {
              length: 15,
              lineStyle: {
                width: 3,
                color: "#58D9F9",
              },
            },
            axisLabel: {
              distance: 20,
              color: "#58D9F9",
              fontSize: 10,
            },
            title: {
              show: true,
              offsetCenter: [0, "-50%"],
              fontSize: 20,
              color: "#58D9F9",
            },
            detail: {
              // backgroundColor: '#fff',
              borderColor: "#58D9F9",
              borderWidth: 0,
              width: "100%",
              lineHeight: 40,
              height: 40,
              borderRadius: 8,
              offsetCenter: [0, "-10%"],
              valueAnimation: false,
              formatter: function(value) {
                return "{value|" + value.toFixed(0) + "}{unit|h}";
              },
              rich: {
                value: {
                  fontSize: 50,
                  fontWeight: "bolder",
                  color: "#58D9F9",
                },
                unit: {
                  fontSize: 40,
                  color: "#58D9F9",
                  padding: [0, 0, 0, 10],
                },
              },
            },
            data: [
              {
                value: this.dataForm.ljyxsj,
                name: "设备累计运行时间",
              },
            ],
          },
        ],
      };

      option && myChart.setOption(option);
    },

    drawXNCS(id, unit, val) {
      var myecharts = echarts.init(document.getElementById(id));
      var value1 = val;
      var options = {
        title: [
          {
            text: value1,
            x: "center",
            y: "center",
            textStyle: {
              fontSize: "20",
              color: "#FFFFFF",
              fontFamily: "DINAlternate-Bold, DINAlternate",
              foontWeight: "600",
            },
          },
        ],
        polar: {
          radius: ["42%", "55%"],
          center: ["50%", "50%"],
        },
        angleAxis: {
          max: 100,
          show: false,
        },
        radiusAxis: {
          type: "category",
          show: true,
          axisLabel: {
            show: false,
          },
          axisLine: {
            show: false,
          },
          axisTick: {
            show: false,
          },
        },

        series: [
          {
            name: "",
            type: "bar",
            roundCap: true,
            barWidth: 50,
            // showBackground: true,
            backgroundStyle: {},
            // 实时数据
            data: [
              {
                value: value1,
                title: {},
                detail: {
                  // 中心title设置
                  offsetCenter: ["0%", "0%"],
                  color: "#01F8FF",
                  formatter: "{value}%",
                },
              },
            ],
            //数据
            coordinateSystem: "polar",
            itemStyle: {
              normal: {
                color: new echarts.graphic.LinearGradient(0, 1, 0, 0, [
                  {
                    offset: 0,
                    color: "#16CEB9",
                  },
                  {
                    offset: 1,
                    color: "#6648FF",
                  },
                ]),
              },
            },
          },
          // 内圈程序
          {
            name: "",
            type: "pie",
            startAngle: 90,
            radius: ["56%"],
            hoverAnimation: false,
            center: ["50%", "50%"],
            itemStyle: {
              color: "rgba(66, 66, 66, .1)",
              borderWidth: 1,
              borderColor: "#5269EE",
            },
            data: [100],
          },
          // 外圈程序
          {
            name: "",
            type: "pie",
            startAngle: 80,
            radius: ["38%"],
            hoverAnimation: false,
            center: ["50%", "50%"],
            itemStyle: {
              color: "rgba(66, 66, 66, .1)",
              borderWidth: 1,
              borderColor: "#5269EE",
            },
            data: [100],
          },
        ],
      };
      myecharts.setOption(options);
    },

    drawXNQX() {
      var myChart = echarts.init(document.getElementById("myChartXNQX1"));
      var option = {
        title: {
          text: "",
        },
        tooltip: {
          trigger: "axis",
        },
        legend: {
          data: ["扬程", "输入功率", "泵效率"],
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
          data: ["120", "150", "180", "210", "240", "270", "300", "330"],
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
          {
            name: "输入功率",
            type: "line",
            stack: "",
            data: this.srgl,
          },
          {
            name: "泵效率",
            type: "line",
            stack: "",
            data: this.bxl,
          },
        ],
      };
      myChart.setOption(option);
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
#building1 {
  /* position: relative;
   background:url("~@/img/bg.png");
   background-position: center;
   background-size:1690px 1045px; */

  background: url("~@/img/bg.png");
  width: 100%;
  height: 100%;
  position: fixed;
  background-size: 100% 100%;
}

#headA {
  background: url("~@/img/ltyjycsypt.png");
  width: 1890px;
  height: 6%;
  position: absolute;
  background-size: 100% 100%;
}

#head2A {
  background: url("~@/img/head2.png");
  width: 1890px;
  height: 6%;
  position: relative;
  top: 7%;
  background-size: 100% 100%;
}
#ZCXtitle1 {
  padding-top: 8px;
  /* background:url("~@/img/ZCBTBJ.png"); */
  color: white;
  font-size: 24px;
  position: relative;
  top: 13%;
  left: 6%;
  /* background-size:cover;  */
  /* background-position: center; */
  background-repeat: no-repeat;
  width: 25%;
  height: 5%;
}

#ZCStitle1 {
  padding-top: 8px;
  /* background:url("~@/img/ZCBTBJ.png"); */
  color: white;
  font-size: 24px;

  position: relative;
  top: 8%;
  left: 6%;
  background-repeat: no-repeat;
  width: 25%;
  height: 5%;
}

#containHQX1 {
  width: 50%;
  height: 72%;
  position: relative;
  top: -90%;
  left: 400px;
}

#contain1 {
  background: url("~@/img/l-contain.png");
  width: 30%;
  height: 72%;
  position: relative;
  top: 10%;
  left: 18px;
  background-size: 100% 100%;
}

#contain-titleZ {
  background: url("~@/img/contain-title.png");
  width: 17%;
  height: 6%;
  position: relative;
  top: -64.4%;
  left: 7%;
  background-size: 100% 100%;
}

#r-contain-sp1 {
  background: url("~@/img/r-contain1.png");
  width: 28%;
  height: 72%;
  position: relative;
  top: -68%;
  right: -69%;
  background-size: 100% 100%;
}

#r-contain-titleZ {
  background: url("~@/img/r-contain-title-sp.png");
  width: 18%;
  height: 6%;
  position: relative;
  top: -142.5%;
  left: 75.2%;
  background-size: 100% 100%;
}

#h1-titleZ {
  color: white;
  font-size: 15px;
  position: relative;
  top: 16%;
  left: 25%;
}

#h2-titleZ {
  color: white;
  font-size: 15px;
  position: relative;
  top: -66%;
  left: 25%;
}

#dj1Z {
  width: 13%;
  height: 25%;
  position: relative;
  top: 10%;
  left: 28%;
}

#dj2Z {
  width: 13%;
  height: 25%;
  position: relative;
  top: -15%;
  left: 43.5%;
  background-size: 100% 100%;
}

#dj3Z {
  width: 13%;
  height: 25%;
  position: relative;
  top: -40%;
  left: 60%;
  background-size: 100% 100%;
}

#dj4Z {
  width: 13%;
  height: 25%;
  position: relative;
  top: -65%;
  left: 77%;
  background-size: 100% 100%;
}

#dj5Z {
  width: 13%;
  height: 25%;
  position: relative;
  top: -71%;
  left: 28%;
  background-size: 100% 100%;
}

#dj6Z {
  width: 13%;
  height: 25%;
  position: relative;
  top: -96%;
  left: 43.5%;
  background-size: 100% 100%;
}

#beng-bgZ {
  background: url("~@/img/beng-bg.png");
  width: 12%;
  height: 30%;
  position: relative;
  top: -135%;
  left: 6%;
  background-size: 100% 100%;
}
#beng-bgZ1 {
  background: url("~@/img/c-contain-down.png");
  width: 220%;
  height: 70%;
  position: relative;
  top: -135%;
  left: 78.5%;
  background-size: 100% 100%;
}

#yxsjZ {
  background: url("~@/img/beng-bg.png");
  width: 12%;
  height: 89%;
  position: relative;
  top: -53%;
  left: 15%;
  background-size: 100% 100%;
}

#vedioA1 {
  width: 42%;
  height: 35%;
  position: relative;
  top: 10%;
  left: 6%;
  background-size: 100% 100%;
}

#vedioB1 {
  width: 42%;
  height: 35%;
  position: relative;
  top: 10%;
  left: 11%;
  background-size: 100% 100%;
}

#vedioC1 {
  width: 60%;
  height: 25%;
  position: relative;
  top: 16%;
  left: 10%;
  background-size: 100% 100%;
}

#vedioD1 {
  width: 42%;
  height: 35%;
  position: relative;
  top: 18%;
  left: 5%;
  background-size: 100% 100%;
}

#vedioE1 {
  width: 42%;
  height: 35%;
  position: relative;
  top: 18%;
  left: 11%;
  background-size: 100% 100%;
}

#vedioF1 {
  width: 40%;
  height: 20%;
  position: relative;
  top: 30%;
  left: 10%;
  background-size: 100% 100%;
}

#myChartYXSJ1 {
  width: 180px;
  height: 180px;
  position: relative;
  top: -182%;
  left: 72%;
  background-size: 100% 100%;
}

#btm1 {
  /* display: flex; */
  width: 100%;
  height: 7%;
  position: absolute;
  bottom: 0.5%;
  left: 20px;
}

#btncsZ {
  width: 50px;
  height: 45px;
  position: relative;
  top: 30%;
  left: 80%;
}

#btnszZ {
  width: 50px;
  height: 45px;
  position: relative;
  top: 30%;
  left: 82%;
}

#btnlsZ {
  width: 50px;
  height: 45px;
  position: relative;
  top: 30%;
  left: 84%;
}
</style>
