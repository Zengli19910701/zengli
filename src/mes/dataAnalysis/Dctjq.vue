<template>
  <article>
    <!-- 弹窗，查询历史报警数据-->
    <his-alarm-datas ref="hisAlarmDatas" @refresh="getDataList"></his-alarm-datas>
    <div id="building426Home">
      <!-- 界面最顶部名称显示  -->
      <div id="head426HOME">
        <div>
          <span style="color: white;font-size: 24px;position: relative; left: 150px;top:20px;font-weight:normal">{{ nowdate }}
          </span>
        </div>
      </div>
      <div id="head424b">
        <span style="color: white;font-size: 24px;position: relative; left: 6%;top: 20%;font-weight:normal">
          船舶名称：xxx
        </span>
        <span style="color: white;font-size: 24px;position: relative; left: 12%;top: 20%;font-weight:normal">
          MMSI：xxx
        </span>
        <span style="color: white;font-size: 24px;position: relative; left: 18%;top: 20%;font-weight:normal">
          船 长：xx m
        </span>
        <span style="color: white;font-size: 24px;position: relative; left: 24%;top: 20%;font-weight:normal">
          船 宽：xx m
        </span>
        <span style="color: white;font-size: 24px;position: relative; left: 30%;top: 20%;font-weight:normal">状态：离线
        </span>
        <span style="color: white;font-size: 24px;position: relative; left: 36%;top: 20%;font-weight:normal">
          转速：xx RPM
        </span>
      </div>

      <!-- 吊舱推进器  -->
      <div id="DCTJQ"></div>

      <!-- 主界面左侧报警状态实时显示  -->
      <div id="ZCAQBJ">
        <!--人员安全报警状态 -->
        <div id="RYAQPic" :style="{ background: 'url(' + url1 + ')no-repeat center/contain' }"></div>
        <div id="RYAQWord" :style="{ background: 'url(' + url11 + ')no-repeat center/contain' }"></div>
        <!--货物安全报警状态 -->
        <div id="HWAQPic" :style="{ background: 'url(' + url2 + ')no-repeat center/contain' }"></div>
        <div id="HWAQWord" :style="{ background: 'url(' + url22 + ')no-repeat center/contain' }"></div>
        <!--设备安全报警状态 -->
        <div id="SBAQPic" :style="{ background: 'url(' + url3 + ')no-repeat center/contain' }"></div>
        <div id="SBAQWord" :style="{ background: 'url(' + url33 + ')no-repeat center/contain' }"></div>
        <!--船舶姿态报警状态 -->
        <div id="CBZTPic" :style="{ background: 'url(' + url4 + ')no-repeat center/contain' }"></div>
        <div id="CBZTWord" :style="{ background: 'url(' + url44 + ')no-repeat center/contain' }"></div>
        <!--集管区安全报警状态 -->
        <div id="JGQAQPic" :style="{ background: 'url(' + url5 + ')no-repeat center/contain' }"></div>
        <div id="JGQAQWord" :style="{ background: 'url(' + url55 + ')no-repeat center/contain' }"></div>
        <!--可燃气体安全报警状态 -->
        <div id="KRQTAQPic" :style="{ background: 'url(' + url6 + ')no-repeat center/contain' }"></div>
        <div id="KRQTAQWord" :style="{ background: 'url(' + url66 + ')no-repeat center/contain' }"></div>
      </div>
      <!-- 中间图形显示位置 -->
      <div id="NH426Pic"></div>
      <!-- 中部报警信息统计显示 -->
      <div id="NH426BJTJ"></div>
      <!-- 右侧报警信息记录 -->
      <div id="YCBJInfo">
        <div slot="header">
          <vxe-toolbar custom print export :refresh="{ query: this.getDataList }">
            <template v-slot:tools>
              <vxe-button title="消 音" :circle="true" @click="stopALarm()" icon="el-icon-close-notification"></vxe-button>
              <vxe-button title="历史数据查询" :circle="true" @click="showHisdata()" icon="el-icon-s-data" style="margin-right: 12px"></vxe-button>
            </template>
          </vxe-toolbar>
        </div>

        <vxe-table style="width: 580px; height: 600px ;" slot="body" align="center" size="small" show-overflow :print-config="{}" :export-config="{}" highlight-current-row highlight-current-column resizable row-key :loading="dataListLoading" :data="dataList">
          <vxe-table-column title="报警信息" field="alarminfo" :show-overflow-tooltip="true" min-width="25%">
          </vxe-table-column>
          <vxe-table-column title="报警时间" field="startedts" :show-overflow-tooltip="true" :formatter="formatDate" min-width="8%">
          </vxe-table-column>
          <vxe-table-column title="报警类型" field="alarmtype" :show-overflow-tooltip="true" min-width="6%">
          </vxe-table-column>
          <vxe-table-column title="报警等级" field="alarmlev" :show-overflow-tooltip="true" min-width="4%">
          </vxe-table-column>
        </vxe-table>

        <vxe-pager slot="footer" perfect size="small" :current-page="1" :page-size="size" :total="2" :layouts="[
            'PrevPage',
            'JumpNumber',
            'NextPage',
            'FullJump',
            'Sizes',
            'Total',
          ]" @page-change="currentChangeHandle"></vxe-pager>
      </div>
    </div>
  </article>
</template>

<script>
import * as echarts from "echarts";

import RYAQPicAlarm from "@/img/PersonAQPicRed-426.png";
import RYAQWordAlarm from "@/img/PersonAQWordRed-426.png";
import RYAQPicUnAlarm from "@/img/PersonAQPicGreen-426.png";
import RYAQWordUnAlarm from "@/img/PersonAQWordGreen-426.png";

import HWAQPicAlarm from "@/img/HWAQPicRed-426.png";
import HWAQWordAlarm from "@/img/HWAQWordRed-426.png";
import HWAQPicUnAlarm from "@/img/HWAQPicGreen-426.png";
import HWAQWordUnAlarm from "@/img/HWAQWordGreen-426.png";

import SBAQPicAlarm from "@/img/EquipmentAQPicRed-426.png";
import SBAQWordAlarm from "@/img/EquipmentAQWordRed-426.png";
import SBAQPicUnAlarm from "@/img/EquipmentAQPicGreen-426.png";
import SBAQWordUnAlarm from "@/img/EquipmentAQWordGreen-426.png";

import CBZTPicAlarm from "@/img/CBZTPicRed-426.png";
import CBZTWordAlarm from "@/img/CBZTWordRed-426.png";
import CBZTPicUnAlarm from "@/img/CBZTPicGreen-426.png";
import CBZTWordUnAlarm from "@/img/CBZTWordGreen-426.png";

import JGQPicAlarm from "@/img/JGQAQPicRed-426.png";
import JGQWordAlarm from "@/img/JGQAQWordRed-426.png";
import JGQPicUnAlarm from "@/img/JGQAQPicGreen-426.png";
import JGQWordUnAlarm from "@/img/JGQAQWordGreen-426.png";

import KRQTPicAlarm from "@/img/KRQTAQPicRed-426.png";
import KRQTWordAlarm from "@/img/KRQTAQWordRed-426.png";
import KRQTPicUnAlarm from "@/img/KRQTAQPicGreen-426.png";
import KRQTWordUnAlarm from "@/img/KRQTAQWordGreen-426.png";
import hisAlarmDatas from "./components/426HisAlarmDatas";
import dateformat from "../../../public/js/dateformat";

export default {
  name: "NH426Home",
  // props:{

  //   todos: Array,
  // },
  data() {
    return {
      //url1: this.url1 == false ? RYAQPicAlarm : RYAQPicUnAlarm,
      url1: this.url1 == true ? RYAQPicAlarm : RYAQPicUnAlarm,
      url11: this.url11 == true ? RYAQWordAlarm : RYAQWordUnAlarm,

      url2: this.url2 == true ? HWAQPicAlarm : HWAQPicUnAlarm,
      url22: this.url22 == true ? HWAQWordAlarm : HWAQWordUnAlarm,

      url3: this.url3 == true ? SBAQPicAlarm : SBAQPicUnAlarm,
      url33: this.url33 == true ? SBAQWordAlarm : SBAQWordUnAlarm,

      url4: this.url4 == true ? CBZTPicAlarm : CBZTPicUnAlarm,
      url44: this.url44 == true ? CBZTWordAlarm : CBZTWordUnAlarm,

      url5: this.url5 == true ? JGQPicAlarm : JGQPicUnAlarm,
      url55: this.url55 == true ? JGQWordAlarm : JGQWordUnAlarm,

      url6: this.url6 == true ? KRQTPicAlarm : KRQTPicUnAlarm,
      url66: this.url66 == true ? KRQTWordAlarm : KRQTWordUnAlarm,

      AlarmInfoCheckImg: require("../../img/AlarmInfoCheck.png"),
      HistoryDataCheckImg: require("../../img/HistoryDataCheck.png"),
      dataList: [],
      dataListLoading: false,
      currentOrgGroupId: "",
      current: 1,
      size: 15,
      total: 0,
      // message实例容器  用于关闭上一个message
      messageBox: null,
      search: "",
      isAloneDelete: "",
      dataForm: {
        m1: false,
        m2: false,
        m3: false,
        m4: false,
        m5: false,
        m6: false,
      },
      chartdata: {
        num1: 0,
        num2: 0,
        num3: 0,
        num4: 0,
        num5: 0,
        num6: 0,
      },
      intervalId: null,
      timer: 0,
      online: "离线",
      zs: "-",
      nowdate: "",
    };
  },
  components: { hisAlarmDatas },
  created() {
    // this.dataRefresh();
    this.getDataList();
    // this.findList();
  },
  mounted() {
    this.drawBJTJ();
    this.nowTimes();
  },
  methods: {
    handle() {
      this.$router.push({
        path: "/mes/dataAnalysis/components/NH424HistoryDataCheckRouter",
      });
    },
    handle1() {
      this.$router.push({
        path: "/mes/dataAnalysis/components/NH424AlarmDataCheckRouter",
      });
    },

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
    //时间戳格式化
    formatDate({ cellValue }) {
      //console.log("cellValue：" + cellValue);
      if (cellValue != null && cellValue != "" && cellValue.length > 9) {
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

    refresh() {
      this.search = "";
      this.getDataList();
    },

    getDataList() {
      this.dataList = [
        { alarminfo: '回转电机过载', startedts: '1699754524000', alarmtype: '二级', alarmlev: '二级' },
        { alarminfo: '密封油箱液位低', startedts: '1700036543000', alarmtype: '二级', alarmlev: '三级' }
      ];
      this.dataListLoading = true;
      var endTime = new Date();
      var startTime = new Date();
      startTime.setMonth(startTime.getMonth() - 1);
      startTime = new Date(startTime);

      this.appHttp({
        url: this.appHttp.adornAppUrl("alarm426/alarmList"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
          stime: startTime.getTime(),
          etime: endTime.getTime(),
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            console.log("426data:" + JSON.stringify(data));
            //this.dataList = data.page.records;
            this.zs = data.zj.mainspeed;

            //解析chart图表数据
            if (data.chartData.length > 0) {
              console.log(
                "data.chartData.length:" + JSON.stringify(data.chartData.length)
              );
              for (var i = 0; i < data.chartData.length; i++) {
                console.log(
                  "data.chartData[i]:" + JSON.stringify(data.chartData[i])
                );
                if (data.chartData[i].ALARMTYPE.includes("人员")) {
                  this.chartdata.num1 = data.chartData[i].NUM;
                  if (this.chartdata.num1 > 0) {
                    this.dataForm.m1 = true;
                  } else {
                    this.dataForm.m1 = false;
                  }
                } else if (data.chartData[i].ALARMTYPE.includes("货舱")) {
                  this.chartdata.num2 = data.chartData[i].NUM;
                  if (this.chartdata.num2 > 0) {
                    this.dataForm.m2 = true;
                  } else {
                    this.dataForm.m2 = false;
                  }
                } else if (data.chartData[i].ALARMTYPE.includes("设备")) {
                  this.chartdata.num3 = data.chartData[i].NUM;
                  if (this.chartdata.num3 > 0) {
                    this.dataForm.m3 = true;
                  } else {
                    this.dataForm.m3 = false;
                  }
                } else if (data.chartData[i].ALARMTYPE.includes("船舶")) {
                  this.chartdata.num4 = data.chartData[i].NUM;
                  if (this.chartdata.num4 > 0) {
                    this.dataForm.m4 = true;
                  } else {
                    this.dataForm.m4 = false;
                  }
                } else if (data.chartData[i].ALARMTYPE.includes("集")) {
                  this.chartdata.num5 = data.chartData[i].NUM;
                  if (this.chartdata.num5 > 0) {
                    this.dataForm.m5 = true;
                  } else {
                    this.dataForm.m5 = false;
                  }
                } else if (data.chartData[i].ALARMTYPE.includes("可燃")) {
                  this.chartdata.num6 = data.chartData[i].NUM;
                  if (this.chartdata.num6 > 0) {
                    this.dataForm.m6 = true;
                  } else {
                    this.dataForm.m6 = false;
                  }
                }
              }
              this.drawBJTJ();
            }
            this.total = data.page.total;

            var sta = data.sta;
            if (sta == "true") {
              this.online = "在线";
            }
          } else {
            this.dataList = [];
            this.total = 0;
            this.online = "离线";
          }
        } else {
          this.dataList = [];
        }

        // 更新图表
        this.$nextTick(() => {
          //人员安全逻辑判断
          if (this.dataForm.m1 === true) {
            this.url1 = RYAQPicAlarm;
            this.url11 = RYAQWordAlarm;
          } else {
            this.url1 = RYAQPicUnAlarm;
            this.url11 = RYAQWordUnAlarm;
          }

          //货物安全逻辑判断
          if (this.dataForm.m2 === true) {
            this.url2 = HWAQPicAlarm;
            this.url22 = HWAQWordAlarm;
          } else {
            this.url2 = HWAQPicUnAlarm;
            this.url22 = HWAQWordUnAlarm;
          }
          //设备安全逻辑判断
          if (this.dataForm.m3 === true) {
            this.url3 = SBAQPicAlarm;
            this.url33 = SBAQWordAlarm;
          } else {
            this.url3 = SBAQPicUnAlarm;
            this.url33 = SBAQWordUnAlarm;
          }
          //船舶姿态逻辑判断
          if (this.dataForm.m4 === true) {
            this.url4 = CBZTPicAlarm;
            this.url44 = CBZTWordAlarm;
          } else {
            this.url4 = CBZTPicUnAlarm;
            this.url44 = CBZTWordUnAlarm;
          }
          //集管区安全逻辑判断
          if (this.dataForm.m5 === true) {
            this.url5 = JGQPicAlarm;
            this.url55 = JGQWordAlarm;
          } else {
            this.url5 = JGQPicUnAlarm;
            this.url55 = JGQWordUnAlarm;
          }
          //可燃气体安全逻辑判断
          if (this.dataForm.m6 === true) {
            this.url6 = KRQTPicAlarm;
            this.url66 = KRQTWordAlarm;
          } else {
            this.url6 = KRQTPicUnAlarm;
            this.url66 = KRQTWordUnAlarm;
          }
        });
        this.dataListLoading = false;
      });
    },

    drawBJTJ() {
      var chartDom = document.getElementById("NH426BJTJ");
      var myChart = echarts.init(chartDom);
      var option;
      option = {
        backgroundColor: "transparent",
        color: [
          "#3060ff",
          "#44c6fe",
          "#ffc455",
          "#25dd96",
          "#25cedd",
          "#4AEAB0",
        ],
        tooltip: {
          trigger: "item",
          formatter: function (params) {
            const color = params.color;
            const dotHtml =
              '<span style="display:inline-block;margin-right:5px;border-radius:10px;width:10px;height:10px;background-color:' +
              color +
              '"></span>';

            return dotHtml + params.name + ":" + params.value;
          },
        },
        title: [
          {
            // text: '{val|0}\n{name|安全报警统计}',
            text: "{name|安全报警统计}",
            top: "center",
            left: "center",
            textStyle: {
              rich: {
                //自定义样式
                name: {
                  fontSize: 30,
                  fontWeight: "normal",
                  color: "white",
                },
                val: {
                  fontSize: 38,
                  fontWeight: "bold",
                  color: "blue",
                },
              },
            },
          },
        ],
        series: [
          {
            //主体圆环，带颜色部分
            type: "pie",
            radius: ["37%", "52%"],
            center: ["50%", "50%"],
            data: [
              {
                name: "人员安全",
                value: this.chartdata.num1,
              },
              {
                name: "货物安全",
                value: this.chartdata.num2,
              },
              {
                name: "设备安全",
                value: this.chartdata.num3,
              },
              {
                name: "船舶姿态",
                value: this.chartdata.num4,
              },
              {
                name: "集管区安全",
                value: this.chartdata.num5,
              },
              {
                name: "可燃气体安全",
                value: this.chartdata.num6,
              },
            ],
            z: 666,
            hoverAnimation: true,
            itemStyle: {
              //圆环部分的样式
              normal: {
                borderColor: "#242e43",
                borderWidth: 1,
              },
            },
            labelLine: {
              // 每段环延伸出去的线条
              length: 15, //第一段折线的长度
              length2: 30, //第二段折线的长度
              lineStyle: {
                type: "dashed",
                cap: "round",
              },
            },
            label: {
              // 每段圆环延伸出去的文字说明
              normal: {
                formatter: function (params) {
                  if (params.name !== "") {
                    return (
                      "{name|" +
                      params.name +
                      "}" +
                      "\n" +
                      "{value|" +
                      params.percent +
                      "%}"
                    );
                  } else {
                    return "";
                  }
                },
                rich: {
                  name: {
                    fontSize: 18,
                    color: "white",
                    lineHeight: 20,
                  },
                  value: {
                    fontSize: 16,
                    color: "white",
                  },
                },
              },
            },
          },
        ],
      };
      option && myChart.setOption(option);
      window.addEventListener("resize", () => {
        myChart.resize();
      });
    },

    destroyed() {
      clearInterval(this.intervalId); //清除计时器
      this.intervalId = null; //设置为null
    },

    //消音
    stopALarm() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("alarm426/setAlarmDone"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.$message.success("消音成功。");
        } else {
          this.$message.error("消音失败。");
        }
        this.dataListLoading = false;
      });
    },

    //显示 历史数据查询
    showHisdata() {
      this.$nextTick(() => {
        this.$refs.hisAlarmDatas.search();
      });
    },

    //实时刷新
    nowTimes() {
      this.nowdate = dateformat.timeNow();
      setInterval(this.nowTimes, 1000);
      this.clear();
    },

    //清除定时器
    clear() {
      clearInterval(this.nowTimes);
      this.nowTimes = null;
    },

    beforeDestroy() {
      this.clear();
    },
  },
};
</script>

<style lang="scss" scoped>
#building426Home {
  background: url('~@/img/bg.png');
  width: 100%;
  height: 100%;
  position: fixed;
  background-size: 100% 100%;
}

/* 界面最顶部名称显示 */
#head426HOME {
  background: url('~@/img/DctjqTitleHome.png');
  width: 1890px;
  height: 50px;
  position: absolute;
  background-size: 100% 100%;
}

/* 界面第二行船舶信息显示 */
#head424b {
  background: url('~@/img/head2.png');
  width: 1890px;
  height: 50px;
  position: relative;
  top: 7%;
  background-size: 100% 100%;
}
// 吊舱推进器
#DCTJQ {
  background: url('~@/img/Dctjq.png');
  width: 1100px;
  height: 750px;
  position: absolute;
  top: 15%;
  left: 30px;
  background-size: 100% 100%;
  z-index: 9999;
}

/* 界面中货舱点位名称信息显示（图片） */
#ZCAQBJ {
  /* background: url("~@/img/ZCKuang.png");*/
  width: 650px;
  height: 850px;
  position: relative;
  top: 1%;
  left: 30px;
  background-size: 100% 100%;
}

#RYAQPic {
  width: 100px;
  height: 100px;
  position: relative;
  top: 100px;
  left: 100px;
}
#RYAQWord {
  width: 350px;
  height: 200px;
  position: relative;
  top: -50px;
  left: 200px;
}

#HWAQPic {
  width: 100px;
  height: 100px;
  position: relative;
  top: -80px;
  left: 100px;
}
#HWAQWord {
  width: 350px;
  height: 200px;
  position: relative;
  top: -230px;
  left: 200px;
}

#SBAQPic {
  width: 100px;
  height: 100px;
  position: relative;
  top: -260px;
  left: 100px;
}
#SBAQWord {
  width: 350px;
  height: 200px;
  position: relative;
  top: -410px;
  left: 200px;
}

#CBZTPic {
  width: 100px;
  height: 100px;
  position: relative;
  top: -440px;
  left: 100px;
}
#CBZTWord {
  width: 350px;
  height: 200px;
  position: relative;
  top: -590px;
  left: 200px;
}

#JGQAQPic {
  width: 100px;
  height: 100px;
  position: relative;
  top: -620px;
  left: 100px;
}
#JGQAQWord {
  width: 350px;
  height: 200px;
  position: relative;
  top: -770px;
  left: 200px;
}

#KRQTAQPic {
  width: 100px;
  height: 100px;
  position: relative;
  top: -800px;
  left: 100px;
}
#KRQTAQWord {
  width: 350px;
  height: 200px;
  position: relative;
  top: -950px;
  left: 200px;
}

#NH426Pic {
  /* background:url("~@/img/NH426Pic.png");
  width:100%;
  height:100%;
  position:relative;
  background-size:100% 100%; */

  background: url('~@/img/NH426Pic.jpg');
  width: 500px;
  height: 300px;
  position: relative;
  top: -720px;
  left: 600px;
  background-size: 100% 100%;
}

#NH426BJTJ {
  width: 550px;
  height: 550px;
  position: relative;
  top: -750px;
  left: 580px;
  background-size: 100% 100%;
}

#YCBJInfo {
  /* background: url("~@/img/YCKuang.png"); */
  width: 580px;
  height: 600px;
  position: relative;
  top: -1570px;
  left: 1180px;
}

#btm424 {
  width: 1890px;
  height: 100px;
  position: relative;
  bottom: 2%;
  left: 20px;
}

#btm424-1 {
  width: 450px;
  height: 40px;
  position: relative;
  /* bottom: 2%; */
  margin: 10px 10px;
  top: -770px;
  left: 70%;
}
#btnBJCX424 {
  width: 100px;
  height: 35px;
  position: relative;
  top: -770px;
  left: 50%;
}

#btnLSCX424 {
  width: 100px;
  height: 35px;
  position: relative;
  top: -765px;
  left: 78%;
}

.vxe-table {
  background-color: white;
}

/*修改表头背景色*/
/* .vxe-table--header-wrapper,.vxe-header--row,.vxe-table--header{
    background-color: #babfc4;
} */

/*调整表格文字及位置*/
/* .vxe-table .vxe-body--column, .vxe-table .vxe-footer--column, .vxe-table .vxe-header--column {
    position: relative;
    line-height: 24px;
    text-align: center;
    color: #080808;
} */

/* #btnlsZ{
  width:50px;
  height:45px;
  position:relative;
  top: -770px;
  left: 80%;
} */
</style>
