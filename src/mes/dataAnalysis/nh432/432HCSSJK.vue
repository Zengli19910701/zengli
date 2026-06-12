<template>
  <!-- <div id="building1" style="width: 1840px; height: 1080px"> -->
  <div id="building432">
    <!-- 界面最顶部名称显示  -->
    <div id="head432a">
      <div>
        <span
          style="color: white;font-size: 24px;position: relative; left: 150px;top:20px;font-weight:normal"
          >{{ nowdate }}
        </span>
      </div>
    </div>

    <!-- 界面第二层船舶信息显示  -->
    <div id="head432b">
      <span
        style="color: white;font-size: 24px;position: relative; left: 12%;top: 20%;font-weight:normal"
      >
        船舶名称：宁化432
      </span>
      <span
        style="color: white;font-size: 24px;position: relative; left: 20%;top: 20%;font-weight:normal"
      >
        MMSI：413343290
      </span>
      <span
        style="color: white;font-size: 24px;position: relative; left: 28%;top: 20%;font-weight:normal"
      >
        船 长：119m
      </span>
      <span
        style="color: white;font-size: 24px;position: relative; left: 36%;top: 20%;font-weight:normal"
      >
        船 宽：22m
      </span>
      <span
        style="color: white;font-size: 24px;position: relative; left: 40%;top: 20%;font-weight:normal"
        >状态：{{ online }}
      </span>
    </div>

    <!-- 界面货舱状态点位名称及点位实时数据显示  -->
    <div id="containHCKJ432">
      <el-form class="change postion">
        <el-form-item>
          <h1 class="title">SLOPP舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">空舱高度</span>
          </span>
          <div class="test">
            {{ (dataForm.ullagedataslopp * 0.001) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度</span>
          </span>
          <div class="test">
            {{ (dataForm.avgtempdataslopp * 0.1) | numFilter }}&nbsp;℃
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">
            {{ (dataForm.pressureddataslopp * 0.1) | numFilter }}&nbsp;KPa
          </div>
        </el-form-item>
      </el-form>

      <el-form class="change positionsix">
        <el-form-item>
          <h1 class="title">COT6P舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">空舱高度</span>
          </span>
          <div class="test">
            {{ (dataForm.ullagedatacot6p * 0.001) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度</span>
          </span>
          <div class="test">
            {{ (dataForm.avgtempdatacot6p * 0.1) | numFilter }}&nbsp;℃
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">
            {{ (dataForm.pressureddatacot6p * 0.1) | numFilter }}&nbsp;KPa
          </div>
        </el-form-item>
      </el-form>

      <el-form class="change positionfive">
        <el-form-item>
          <h1 class="title">COT5P舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">空舱高度</span>
          </span>
          <div class="test">
            {{ (dataForm.ullagedatacot5p * 0.001) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度</span>
          </span>
          <div class="test">
            {{ (dataForm.avgtempdatacot5p * 0.1) | numFilter }}&nbsp;℃
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">
            {{ (dataForm.pressureddatacot5p * 0.1) | numFilter }}&nbsp;KPa
          </div>
        </el-form-item>
      </el-form>

      <el-form class="change positionfour">
        <el-form-item>
          <h1 class="title">COT4P舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">空舱高度</span>
          </span>
          <div class="test">
            {{ (dataForm.ullagedatacot4p * 0.001) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度</span>
          </span>
          <div class="test">
            {{ (dataForm.avgtempdatacot4p * 0.1) | numFilter }}&nbsp;℃
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">
            {{ (dataForm.pressureddatacot4p * 0.1) | numFilter }}&nbsp;KPa
          </div>
        </el-form-item>
      </el-form>

      <el-form class="change postionthree">
        <el-form-item>
          <h1 class="title">COT3P舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">空舱高度</span>
          </span>
          <div class="test">
            {{ (dataForm.ullagedatacot3p * 0.001) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度</span>
          </span>
          <div class="test">
            {{ (dataForm.avgtempdatacot3p * 0.1) | numFilter }}&nbsp;℃
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">
            {{ (dataForm.pressureddatacot3p * 0.1) | numFilter }}&nbsp;KPa
          </div>
        </el-form-item>
      </el-form>

      <el-form class="change postiontwo">
        <el-form-item>
          <h1 class="title">COT2P舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">空舱高度</span>
          </span>
          <div class="test">
            {{ (dataForm.ullagedatacot2p * 0.001) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度</span>
          </span>
          <div class="test">
            {{ (dataForm.avgtempdatacot2p * 0.1) | numFilter }}&nbsp;℃
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">
            {{ (dataForm.pressureddatacot2p * 0.1) | numFilter }}&nbsp;KPa
          </div>
        </el-form-item>
      </el-form>

      <el-form class="change postionone">
        <el-form-item>
          <h1 class="title">COT1P舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">空舱高度</span>
          </span>
          <div class="test">
            {{ (dataForm.ullagedatacot1p * 0.001) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度</span>
          </span>
          <div class="test">
            {{ (dataForm.avgtempdatacot1p * 0.1) | numFilter }}&nbsp;℃
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">
            {{ (dataForm.pressureddatacot1p * 0.1) | numFilter }}&nbsp;KPa
          </div>
        </el-form-item>
      </el-form>

      <el-form class="change postionbottom">
        <el-form-item>
          <h1 class="title">SLOPS舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">空舱高度</span>
          </span>
          <div class="test">
            {{ (dataForm.ullagedataslops * 0.001) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度</span>
          </span>
          <div class="test">
            {{ (dataForm.avgtempdataslops * 0.1) | numFilter }}&nbsp;℃
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">
            {{ (dataForm.pressureddataslops * 0.1) | numFilter }}&nbsp;KPa
          </div>
        </el-form-item>
      </el-form>

      <el-form class="change postionbottomsix">
        <el-form-item>
          <h1 class="title">COT6S舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">空舱高度</span>
          </span>
          <div class="test">
            {{ (dataForm.ullagedatacot6s * 0.001) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度</span>
          </span>
          <div class="test">
            {{ (dataForm.avgtempdatacot6s * 0.1) | numFilter }}&nbsp;℃
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">
            {{ (dataForm.pressureddatacot6s * 0.1) | numFilter }}&nbsp;KPa
          </div>
        </el-form-item>
      </el-form>

      <el-form class="change postionbottomfive">
        <el-form-item>
          <h1 class="title">COT5S舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">空舱高度</span>
          </span>
          <div class="test">
            {{ (dataForm.ullagedatacot5s * 0.001) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度</span>
          </span>
          <div class="test">
            {{ (dataForm.avgtempdatacot5s * 0.1) | numFilter }}&nbsp;℃
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">
            {{ (dataForm.pressureddatacot5s * 0.1) | numFilter }}&nbsp;KPa
          </div>
        </el-form-item>
      </el-form>

      <el-form class="change postionbottomfour">
        <el-form-item>
          <h1 class="title">COT4S舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">空舱高度</span>
          </span>
          <div class="test">
            {{ (dataForm.ullagedatacot4s * 0.001) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度</span>
          </span>
          <div class="test">
            {{ (dataForm.avgtempdatacot4s * 0.1) | numFilter }}&nbsp;℃
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">
            {{ (dataForm.pressureddatacot4s * 0.1) | numFilter }}&nbsp;KPa
          </div>
        </el-form-item>
      </el-form>

      <el-form class="change postionbottomthree">
        <el-form-item>
          <h1 class="title">COT3S舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">空舱高度</span>
          </span>
          <div class="test">
            {{ (dataForm.ullagedatacot3s * 0.001) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度</span>
          </span>
          <div class="test">
            {{ (dataForm.avgtempdatacot3s * 0.1) | numFilter }}&nbsp;℃
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">
            {{ (dataForm.pressureddatacot3s * 0.1) | numFilter }}&nbsp;KPa
          </div>
        </el-form-item>
      </el-form>

      <el-form class="change postionbottomtwo">
        <el-form-item>
          <h1 class="title">COT2S舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">空舱高度</span>
          </span>
          <div class="test">
            {{ (dataForm.ullagedatacot2s * 0.001) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度</span>
          </span>
          <div class="test">
            {{ (dataForm.avgtempdatacot2s * 0.1) | numFilter }}&nbsp;℃
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">
            {{ (dataForm.pressureddatacot2s * 0.1) | numFilter }}&nbsp;KPa
          </div>
        </el-form-item>
      </el-form>

      <el-form class="change postionbottomone">
        <el-form-item>
          <h1 class="title">COT1S舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">空舱高度</span>
          </span>
          <div class="test">
            {{ (dataForm.ullagedatacot1s * 0.001) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度</span>
          </span>
          <div class="test">
            {{ (dataForm.avgtempdatacot1s * 0.1) | numFilter }}&nbsp;℃
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">
            {{ (dataForm.pressureddatacot1s * 0.1) | numFilter }}&nbsp;KPa
          </div>
        </el-form-item>
      </el-form>
      <!-- 货舱液位柱状图 -->
      <div
        id="myChart6p432"
        style="position: relative; left: 17.4%;top: 28%;width:30px;height:240px;"
      ></div>
      <div
        id="myChart5p432"
        style="position: relative; left: 30.6%;top: 4%;width:30px;height:240px;"
      ></div>
      <div
        id="myChart4p432"
        style="position: relative; left: 43.7%;top: -20%;width:30px;height:240px;"
      ></div>
      <div
        id="myChart3p432"
        style="position: relative; left: 56.8%;top: -44%;width:30px;height:240px;"
      ></div>
      <div
        id="myChart2p432"
        style="position: relative; left: 69.8%;top: -68%;width:30px;height:240px;"
      ></div>
      <div
        id="myChart1p432"
        style="position: relative; left: 82.9%;top: -92%;width:30px;height:240px;"
      ></div>
      <div
        id="myChartslopp432"
        style="position: relative; left: 4.4%;top: -117%;width:30px;height: 240px;"
      ></div>
      <div
        id="myChart6s432"
        style="position: relative; left: 17.4%;top: -101%;width:30px;height:240px;"
      ></div>
      <div
        id="myChart5s432"
        style="position: relative; left: 30.4%;top: -125%;width:30px;height:240px;"
      ></div>
      <div
        id="myChart4s432"
        style="position: relative; left: 43.5%;top: -149%;width:30px;height:240px;"
      ></div>
      <div
        id="myChart3s432"
        style="position: relative; left: 56.7%;top: -173%;width:30px;height:240px;"
      ></div>
      <div
        id="myChart2s432"
        style="position: relative; left: 69.8%;top: -197%;width:30px;height:240px;"
      ></div>
      <div
        id="myChart1s432"
        style="position: relative; left: 82.9%;top: -221%;width:30px;height:240px;"
      ></div>
      <div
        id="myChartslops432"
        style="position: relative; left: 4.4%;top: -245%;width:30px;height: 240px;"
      ></div>
    </div>
    <div id="btm432">
      <!-- <img  :src="AlarmInfoCheckImg" id="btnBJCX432" title="报警信息查询" v-on:click ="BJCXClick" />
        <img  :src="HistoryDataCheckImg" id="btnLSCX432" title="历史数据查询" v-on:click = "LSCXClick"/> -->
      <div id="btm432-1">
        <!-- <el-button  style="color: black;font-size: 16px;width: 130px;height: 35px;background-color: lightskyblue;" round @click="handle()">历史数据查询</el-button>
        <el-button  style="color: black;font-size: 16px;width: 130px;height: 35px;background-color: lightskyblue;" round @click="handle1()">报警信息查询</el-button> -->
      </div>
    </div>
  </div>
</template>

<script>
import HUnAlarm from "@/img/GreenLight.png";
import HAlarm from "@/img/RedLight.png";
import dateformat from "../../../../public/js/dateformat";
import * as echarts from "echarts";
import "echarts-liquidfill";

export default {
  name: "yhTBMS432",
  // props:{

  //   todos: Array,
  // },
  data() {
    return {
      url: "",
      url1PH: this.h1p == true ? HAlarm : HUnAlarm, //COT1P高位报警
      // url1PH: this.h1p,
      url1PHH: HUnAlarm, //COT1P高位报警
      url2PH: HUnAlarm, //COT2P高位报警
      url2PHH: HUnAlarm, //COT2P高位报警
      url3PH: HUnAlarm, //COT3P高位报警
      url3PHH: HUnAlarm, //COT3P高位报警
      url4PH: HUnAlarm, //COT4P高位报警
      url4PHH: HUnAlarm, //COT4P高位报警
      url5PH: HUnAlarm, //COT5P高位报警
      url5PHH: HUnAlarm, //COT5P高位报警
      urlSLOPPH: HUnAlarm, //SLOPP高位报警
      urlSLOPPHH: this.hhslopp == true ? HAlarm : HUnAlarm, //SLOPP高位报警
      // url1PH: this.h1p==true?HAlarm:HUnAlarm,
      url1SH: HUnAlarm, //COT1S高位报警
      url1SHH: HUnAlarm, //COT1S高位报警
      url2SH: HUnAlarm, //COT2S高位报警
      url2SHH: HUnAlarm, //COT2S高位报警
      url3SH: HUnAlarm, //COT3S高位报警
      url3SHH: HUnAlarm, //COT3S高位报警
      url4SH: HUnAlarm, //COT4S高位报警
      url4SHH: HUnAlarm, //COT4S高位报警
      url5SH: HUnAlarm, //COT5S高位报警
      url5SHH: HUnAlarm, //COT5S高位报警
      urlSLOPSH: HUnAlarm, //SLOPS高位报警
      urlSLOPSHH: HUnAlarm, //SLOPS高位报警
      AlarmInfoCheckImg: require("../../../img/AlarmInfoCheck.png"),
      HistoryDataCheckImg: require("../../../img/HistoryDataCheck.png"),
      dataListLoading: true,
      // message实例容器  用于关闭上一个message
      messageBox: null,
      search: "",
      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
      dataForm: {},
      intervalId: null,
      online: "离线",
      nowdate: "",
      H1P: 11.8,
      H2P: 11.8,
      H3P: 11.8,
      H4P: 11.8,
      H5P: 11.8,
      H6P: 11.8,
      HSLOPP: 11.8,
      H1S: 11.8,
      H2S: 11.8,
      H3S: 11.8,
      H4S: 11.8,
      H5S: 11.8,
      H6S: 11.8,
      HSLOPS: 11.8,
    };
  },
  components: {
    // echarts
  },

  filters: {
    numFilter(value) {
      const realVal = parseFloat(value).toFixed(2);
      return realVal;
    },
  },

  created() {
    this.dataRefresh();
  },
  mounted() {
    this.nowTimes();
    this.yw6p();
    this.yw5p();
    this.yw4p();
    this.yw3p();
    this.yw2p();
    this.yw1p();
    this.ywslopp();

    this.yw6s();
    this.yw5s();
    this.yw4s();
    this.yw3s();
    this.yw2s();
    this.yw1s();
    this.ywslops();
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
        //console.log("刷新" + new Date());
        this.getDataList();
      }, 8000);
    },

    getDataList() {
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("NH432/rtdata"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log("data.nh432:" + JSON.stringify(data.realdata));
          this.dataForm = data.realdata;
          this.yw6p();
          this.yw5p();
          this.yw4p();
          this.yw3p();
          this.yw2p();
          this.yw1p();
          this.ywslopp();
          this.yw6s();
          this.yw5s();
          this.yw4s();
          this.yw3s();
          this.yw2s();
          this.yw1s();
          this.ywslops();

          //判断在线状态
          if (
            this.dataForm.avgtempdataslopp == 0 &&
            this.dataForm.pressureddataslopp == 0
          ) {
            this.online = "离线";
          } else {
            this.online = "在线";
          }
          //COT1P高位/高高位报警判断
          if (this.dataForm.cot1phalarm === 1) {
            this.url1PH = HAlarm;
          } else {
            this.url1PH = HUnAlarm;
          }

          if (this.dataForm.cot1phhalarm === 1) {
            this.url1PHH = HAlarm;
          } else {
            this.url1PHH = HUnAlarm;
          }
          //COT2P高位/高高位报警判断
          if (this.dataForm.cot2phalarm === 1) {
            this.url2PH = HAlarm;
          } else {
            this.url2PH = HUnAlarm;
          }

          if (this.dataForm.cot2phhalarm === 1) {
            this.url2PHH = HAlarm;
          } else {
            this.url2PHH = HUnAlarm;
          }
          //COT3P高位/高高报警判断
          if (this.dataForm.cot3phalarm === 1) {
            this.url3PH = HAlarm;
          } else {
            this.url3PH = HUnAlarm;
          }

          if (this.dataForm.cot3phhalarm === 1) {
            this.url3PHH = HAlarm;
          } else {
            this.url3PHH = HUnAlarm;
          }
          //COT4P高位高高位逻辑判断
          if (this.dataForm.cot4phalarm === 1) {
            this.url4PH = HAlarm;
          } else {
            this.url4PH = HUnAlarm;
          }

          if (this.dataForm.cot4phhalarm === 1) {
            this.url4PHH = HAlarm;
          } else {
            this.url4PHH = HUnAlarm;
          }
          //COT5P高位高高位逻辑判断
          if (this.dataForm.cot5phalarm === true) {
            this.url5PH = HAlarm;
          } else {
            this.url5PH = HUnAlarm;
          }

          if (this.dataForm.cot5phhalarm === 1) {
            this.url5PHH = HAlarm;
          } else {
            this.url5PHH = HUnAlarm;
          }
          //SLOPP高位高高位逻辑判断
          if (this.dataForm.cot6phalarm === 1) {
            this.urlSLOPPH = HAlarm;
          } else {
            this.urlSLOPPH = HUnAlarm;
          }

          if (this.dataForm.cot6phhalarm === 1) {
            this.urlSLOPPHH = HAlarm;
          } else {
            this.urlSLOPPHH = HUnAlarm;
          }
          //COT1S高位高高位逻辑判断
          if (this.dataForm.cot1shalarm === 1) {
            this.url1SH = HAlarm;
          } else {
            this.url1SH = HUnAlarm;
          }

          if (this.dataForm.cot1shhalarm === 1) {
            this.url1SHH = HAlarm;
          } else {
            this.url1SHH = HUnAlarm;
          }
          //COT2S高位高高位逻辑判断
          if (this.dataForm.cot2shalarm === 1) {
            this.url2SH = HAlarm;
          } else {
            this.url2SH = HUnAlarm;
          }

          if (this.dataForm.cot2shhalarm === 1) {
            this.url2SHH = HAlarm;
          } else {
            this.url2SHH = HUnAlarm;
          }
          //COT3S高位高高位逻辑判断
          if (this.dataForm.cot3shalarm === 1) {
            this.url3SH = HAlarm;
          } else {
            this.url3SH = HUnAlarm;
          }

          if (this.dataForm.cot3shhalarm === 1) {
            this.url3SHH = HAlarm;
          } else {
            this.url3SHH = HUnAlarm;
          }
          //COT4S高位高高位逻辑判断
          if (this.dataForm.cot4shalarm === 1) {
            this.url4SH = HAlarm;
          } else {
            this.url4SH = HUnAlarm;
          }

          if (this.dataForm.cot4shhalarm === 1) {
            this.url4SHH = HAlarm;
          } else {
            this.url4SHH = HUnAlarm;
          }
          //COT5S高位高高位逻辑判断
          if (this.dataForm.cot5shalarm === 1) {
            this.url5SH = HAlarm;
          } else {
            this.url5SH = HUnAlarm;
          }

          if (this.dataForm.cot5shhalarm === 1) {
            this.url5SHH = HAlarm;
          } else {
            this.url5SHH = HUnAlarm;
          }
          //SLOPS高位高高位逻辑判断
          if (this.dataForm.cot6shalarm === 1) {
            this.urlSLOPSH = HAlarm;
          } else {
            this.urlSLOPSH = HUnAlarm;
          }

          if (this.dataForm.cot6phhalarm === 1) {
            this.urlSLOPSHH = HAlarm;
          } else {
            this.urlSLOPSHH = HUnAlarm;
          }
        } else {
          this.dataForm = [];
        }
        this.dataListLoading = false;
      });
    },

    destroyed() {
      //console.log("关闭了！！！！");
      clearInterval(this.intervalId); //清除计时器
      this.intervalId = null; //设置为null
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

    //获取页面图组件
    yw6p() {
      var dt = (this.H6P - this.dataForm.ullagedatacot6p * 0.001) / this.H6P;
      this.drawYW("myChart6p432", dt);
    },

    //获取页面图组件
    yw5p() {
      var dt = (this.H5P - this.dataForm.ullagedatacot5p * 0.001) / this.H5P;
      this.drawYW("myChart5p432", dt);
    },

    //获取页面图组件
    yw4p() {
      var dt = (this.H4P - this.dataForm.ullagedatacot4p * 0.001) / this.H4P;
      this.drawYW("myChart4p432", dt);
    },
    //获取页面图组件
    yw3p() {
      var dt = (this.H3P - this.dataForm.ullagedatacot3p * 0.001) / this.H3P;
      this.drawYW("myChart3p432", dt);
    },

    //获取页面图组件
    yw2p() {
      var dt = (this.H2P - this.dataForm.ullagedatacot2p * 0.001) / this.H2P;
      this.drawYW("myChart2p432", dt);
    },

    //获取页面图组件
    yw1p() {
      var dt = (this.H1P - this.dataForm.ullagedatacot1p * 0.001) / this.H1P;
      this.drawYW("myChart1p432", dt);
    },

    //获取页面图组件
    ywslopp() {
      var dt =
        (this.HSLOPP - this.dataForm.ullagedataslopp * 0.001) / this.HSLOPP;
      this.drawYW("myChartslopp432", dt);
    },

    //获取页面图组件
    yw6s() {
      var dt = (this.H6S - this.dataForm.ullagedatacot6s * 0.001) / this.H6S;
      this.drawYW("myChart6s432", dt);
    },
    //获取页面图组件
    yw5s() {
      var dt = (this.H5S - this.dataForm.ullagedatacot5s * 0.001) / this.H5S;
      this.drawYW("myChart5s432", dt);
    },

    //获取页面图组件
    yw4s() {
      var dt = (this.H4S - this.dataForm.ullagedatacot4s * 0.001) / this.H4S;
      this.drawYW("myChart4s432", dt);
    },
    //获取页面图组件
    yw3s() {
      var dt = (this.H3S - this.dataForm.ullagedatacot3s * 0.001) / this.H3S;
      this.drawYW("myChart3s432", dt);
    },

    //获取页面图组件
    yw2s() {
      var dt = (this.H2S - this.dataForm.ullagedatacot2s * 0.001) / this.H2S;
      this.drawYW("myChart2s432", dt);
    },

    //获取页面图组件
    yw1s() {
      var dt = (this.H1S - this.dataForm.ullagedatacot1s * 0.001) / this.H1S;
      this.drawYW("myChart1s432", dt);
    },

    //获取页面图组件
    ywslops() {
      var dt =
        (this.HSLOPS - this.dataForm.ullagedataslops * 0.001) / this.HSLOPS;
      this.drawYW("myChartslops432", dt);
    },

    //配置画图插件
    drawYW(id, dt) {
      if (dt === "NaN" || dt === "" || this.online === "离线") {
        dt = 0;
      }
      if (document.getElementById(id) == null) return;

      // 有的话就获取已有echarts实例的DOM节点
      let myChart = echarts.getInstanceByDom(document.getElementById(id));
      // 如果不存在，就进行初始化
      if (myChart == null) {
        myChart = echarts.init(document.getElementById(id));
      }
      // var myChart = echarts.init(document.getElementById("myChart"));
      // var dt = (this.dataForm.cargolevel5p * 0.01) / 7;
      //配置项
      var option = {
        series: [
          {
            name: "",
            type: "liquidFill",
            data: [dt], //水位高度（百分比）
            color: ["#5F9EA0"],
            shape: "container",
            //设置静态波
            amplitude: 0,
            waveAnimation: false, //考虑性能，建议将该值设置false
            outline: {
              show: false,
            },
            label: {
              fontSize: 12,
              color: "black",
            },
            emphasis: { itemStyle: { opacity: 1 } }, //设置选中时不变透明度
          },
        ],
      };
      option && myChart.setOption(option);
      window.addEventListener("resize", () => {
        myChart.resize();
      });
    },
  },
};
</script>

<style lang="scss" scoped>
#building432 {
  background: url("~@/img/bg.png");
  width: 100%;
  height: 100%;
  position: fixed;
  background-size: 100% 100%;
}

/* 界面最顶部名称显示 */
#head432a {
  background: url("~@/img/HCSSZTJK.png");
  width: 1890px;
  height: 70px;
  position: absolute;
  background-size: 100% 100%;
}

/* 界面第二行船舶信息显示 */
#head432b {
  background: url("~@/img/head2.png");
  width: 1890px;
  height: 50px;
  position: relative;
  top: 8%;
  background-size: 100% 100%;
}

/* 界面中货舱点位名称信息显示（图片） */
#containHCKJ432 {
  background: url("~@/img/kuang3.png");
  width: 2000px;
  height: 1000px;
  position: relative;
  left: -50px;
  top: -4%;
  background-size: 100% 100%;
}

.test {
  font-size: 24px;
  color: #fff;
  text-align: right;
  margin-bottom: 48px;
}

.testleft {
  font-size: 22px;
  color: #fff;
  // margin-bottom: 25px;
}

.change {
  overflow: hidden;
  float: left;
  position: relative;
  width: 200px;
}

.postion {
  left: 6.5%;
  top: 20%;
}

.positionsix {
  left: 9.5%;
  top: 20%;
}

.positionfive {
  left: 12.6%;
  top: 20%;
}

.positionfour {
  left: 15.7%;
  top: 20%;
}

.postionthree {
  left: 18.7%;
  top: 20%;
}

.postiontwo {
  left: 21.7%;
  top: 20%;
}

.postionone {
  left: 25%;
  top: 20%;
}

.postionbottom {
  left: 6.5%;
  top: 22%;
  clear: both;
}

.postionbottomsix {
  left: 9.5%;
  top: 22%;
}

.postionbottomfive {
  left: 12.5%;
  top: 22%;
}

.postionbottomfour {
  left: 15.5%;
  top: 22%;
}

.postionbottomthree {
  left: 18.5%;
  top: 22%;
}

.postionbottomtwo {
  left: 21.7%;
  top: 22%;
}

.postionbottomone {
  left: 25%;
  top: 22%;
}

.title {
  color: #fff;
  text-align: center;
}

.COT1PH {
  width: 28px;
  height: 28px;
  margin-bottom: 25px;
}

.COT1PH2 {
  display: flex;
  justify-content: flex-end;
}
</style>
