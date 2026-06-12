<template>
  <!-- <div id="building1" style="width: 1840px; height: 1080px"> -->
  <div id="building426">
    <!-- 界面最顶部名称显示  -->
    <div id="head426HC">
      <div>
        <span style="color: white;font-size: 24px;position: relative; left: 150px;top:20px;font-weight:normal">{{ nowdate }}
        </span>
      </div>
    </div>
    <!-- 界面第二层船舶信息显示  -->
    <div id="head426b">
      <span style="color: white;font-size: 24px;position: relative; left: 12%;top: 20%;font-weight:normal">
        船舶名称：宁化426
      </span>
      <span style="color: white;font-size: 24px;position: relative; left: 20%;top: 20%;font-weight:normal">
        MMSI:413342350
      </span>
      <span style="color: white;font-size: 24px;position: relative; left: 28%;top: 20%;font-weight:normal">
        船 长:95m
      </span>
      <span style="color: white;font-size: 24px;position: relative; left: 36%;top: 20%;font-weight:normal">
        船 宽：15m
      </span>
      <span style="color: white;font-size: 24px;position: relative; left: 40%;top: 20%;font-weight:normal">状态：{{ online }}
      </span>
    </div>

    <!-- 界面货舱状态点位名称及点位实时数据显示  -->
    <div id="containHCJK426">
      <!-- COT1P高位/高高位报警状态 -->
      <div id="COT1PH426" :style="{ background: 'url(' + url1PH + ')no-repeat center/contain' }"></div>
      <div id="COT1PHH426" :style="{ background: 'url(' + url1PHH + ')no-repeat center/contain' }"></div>
      <!-- COT2P高位/高高位报警状态 -->
      <div id="COT2PH426" :style="{ background: 'url(' + url2PH + ')no-repeat center/contain' }"></div>
      <div id="COT2PHH426" :style="{ background: 'url(' + url2PHH + ')no-repeat center/contain' }"></div>
      <!-- COT3P高位/高高位报警状态 -->
      <div id="COT3PH426" :style="{ background: 'url(' + url3PH + ')no-repeat center/contain' }"></div>
      <div id="COT3PHH426" :style="{ background: 'url(' + url3PHH + ')no-repeat center/contain' }"></div>
      <!-- COT4P高位/高高位报警状态 -->
      <div id="COT4PH426" :style="{ background: 'url(' + url4PH + ')no-repeat center/contain' }"></div>
      <div id="COT4PHH426" :style="{ background: 'url(' + url4PHH + ')no-repeat center/contain' }"></div>
      <!-- COT5P高位/高高位报警状态 -->
      <div id="COT5PH426" :style="{ background: 'url(' + url5PH + ')no-repeat center/contain' }"></div>
      <div id="COT5PHH426" :style="{ background: 'url(' + url5PHH + ')no-repeat center/contain' }"></div>
      <!-- SLOPP高位/高高位报警状态 -->
      <div id="SLOPPH426" :style="{background: 'url(' + urlSLOPPH + ')no-repeat center/contain',}"></div>
      <div id="SLOPPHH426" :style="{background: 'url(' + urlSLOPPHH + ')no-repeat center/contain',}"></div>
      <!-- COT1S高位/高高位报警状态 -->
      <div id="COT1SH426" :style="{ background: 'url(' + url1SH + ')no-repeat center/contain' }"></div>
      <div id="COT1SHH426" :style="{ background: 'url(' + url1SHH + ')no-repeat center/contain' }"></div>
      <!-- COT2S高位/高高位报警状态 -->
      <div id="COT2SH426" :style="{ background: 'url(' + url2SH + ')no-repeat center/contain' }"></div>
      <div id="COT2SHH426" :style="{ background: 'url(' + url2SHH + ')no-repeat center/contain' }"></div>
      <!-- COT3S高位/高高位报警状态 -->
      <div id="COT3SH426" :style="{ background: 'url(' + url3SH + ')no-repeat center/contain' }"></div>
      <div id="COT3SHH426" :style="{ background: 'url(' + url3SHH + ')no-repeat center/contain' }"></div>
      <!-- COT4S高位/高高位报警状态 -->
      <div id="COT4SH426" :style="{ background: 'url(' + url4SH + ')no-repeat center/contain' }"></div>
      <div id="COT4SHH426" :style="{ background: 'url(' + url4SHH + ')no-repeat center/contain' }"></div>
      <!-- COT5S高位/高高位报警状态 -->
      <div id="COT5SH426" :style="{ background: 'url(' + url5SH + ')no-repeat center/contain' }"></div>
      <div id="COT5SHH426" :style="{ background: 'url(' + url5SHH + ')no-repeat center/contain' }"></div>
      <!-- SLOPS高位/高高位报警状态 -->
      <div id="SLOPSH426" :style="{background: 'url(' + urlSLOPSH + ')no-repeat center/contain',}"></div>
      <div id="SLOPSHH426" :style="{background: 'url(' + urlSLOPSHH + ')no-repeat center/contain',}"></div>
      <!-- 上面是绿点 -->

      <!-- 泵数据 -->

      <!-- 舱室数据 -->
      <div>
        <!-- cot1p -->
        <h2 style="color: white;font-size: 20px;position: relative; left: 1372px;top: -290px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.cot1pinnage * 0.001).toFixed(2) }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 1372px;top: -280px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ dataReal.cot1paveragetemp }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 1372px;top: -270px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.cot1ppressure * 0.1).toFixed(2) }}
          </span>
        </h2>

        <!-- cot2p-->
        <h2 style="color: white;font-size: 20px;position: relative; left: 1163px;top: -355px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.cot2pinnage * 0.001).toFixed(2) }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 1163px;top: -345px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ dataReal.cot2paveragetemp }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 1163px;top: -335px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.cot2ppressure * 0.1).toFixed(2) }}
          </span>
        </h2>

        <!-- cot3p-->
        <h2 style="color: white;font-size: 20px;position: relative; left: 953px;top: -420px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.cot3pinnage * 0.001).toFixed(2) }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 953px;top: -410px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ dataReal.cot3paveragetemp }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 953px;top: -400px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.cot3ppressure * 0.1).toFixed(2) }}
          </span>
        </h2>

        <!-- cot4p-->
        <h2 style="color: white;font-size: 20px;position: relative; left: 746px;top: -490px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.cot4pinnage * 0.001).toFixed(2) }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 746px;top: -480px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ dataReal.cot4paveragetemp }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 746px;top: -470px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.cot4ppressure * 0.1).toFixed(2) }}
          </span>
        </h2>

        <!-- cot5p-->
        <h2 style="color: white;font-size: 20px;position: relative; left: 539px;top: -555px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.cot5pinnage * 0.001).toFixed(2) }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 539px;top: -545px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ dataReal.cot5paveragetemp }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 539px;top: -535px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.cot5ppressure * 0.1).toFixed(2) }}
          </span>
        </h2>

        <!-- slopp-->
        <h2 style="color: white;font-size: 20px;position: relative; left: 327px;top: -625px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.sloppinnage * 0.001).toFixed(2) }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 327px;top: -615px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ dataReal.sloppaveragetemp }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 327px;top: -605px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.slopppressure * 0.1).toFixed(2) }}
          </span>
        </h2>

        <!-- co1s-->
        <h2 style="color: white;font-size: 20px;position: relative; left: 1372px;top: -450px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.cot1sinnage * 0.001).toFixed(2) }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 1372px;top: -440px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ dataReal.cot1saveragetemp }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 1372px;top: -435px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.cot1spressure * 0.1).toFixed(2) }}
          </span>
        </h2>

        <!-- cot2s-->
        <h2 style="color: white;font-size: 20px;position: relative; left: 1163px;top: -515px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.cot2sinnage * 0.001).toFixed(2) }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 1163px;top: -505px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ dataReal.cot2saveragetemp }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 1163px;top: -500px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.cot2spressure * 0.1).toFixed(2) }}
          </span>
        </h2>

        <!-- cot3s-->
        <h2 style="color: white;font-size: 20px;position: relative; left: 956px;top: -585px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.cot3sinnage * 0.001).toFixed(2) }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 956px;top: -575px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ dataReal.cot3saveragetemp }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 956px;top: -570px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.cot3spressure * 0.1).toFixed(2) }}
          </span>
        </h2>

        <!-- cot4s-->
        <h2 style="color: white;font-size: 20px;position: relative; left: 746px;top: -650px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.cot4sinnage * 0.001).toFixed(2) }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 746px;top: -640px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ dataReal.cot4saveragetemp }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 746px;top: -635px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.cot4spressure * 0.1).toFixed(2) }}
          </span>
        </h2>

        <!-- cot5s-->
        <h2 style="color: white;font-size: 20px;position: relative; left: 539px;top: -715px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.cot5sinnage * 0.001).toFixed(2) }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 539px;top: -705px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ dataReal.cot5saveragetemp }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 539px;top: -700px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.cot5spressure * 0.1).toFixed(2) }}
          </span>
        </h2>

        <!-- slopp-->
        <h2 style="color: white;font-size: 20px;position: relative; left: 327px;top: -785px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.slopsinnage * 0.001).toFixed(2) }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 327px;top: -775px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ dataReal.slopsaveragetemp }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 327px;top: -770px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.slopspressure * 0.1).toFixed(2) }}
          </span>
        </h2>

        <!-- bwp -->
        <h2 style="color: white;font-size: 20px;position: relative; left: 1360px;top: -1285px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.no1wbtplevel * 0.001).toFixed(2) }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 1110px;top: -1305px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.no2wbtplevel * 0.001).toFixed(2) }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 860px;top: -1330px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.no3wbtplevel * 0.001).toFixed(2) }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 610px;top: -1350px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.no4wbtplevel * 0.001).toFixed(2) }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 360px;top: -1370px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.no5wbtplevel * 0.001).toFixed(2) }}
          </span>
        </h2>

        <!-- bws -->
        <h2 style="color: white;font-size: 20px;position: relative; left: 360px;top: -785px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.no5wbtslevel * 0.001).toFixed(2) }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left:610px;top: -805px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.no4wbtslevel * 0.001).toFixed(2) }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 860px;top: -830px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.no3wbtslevel * 0.001).toFixed(2) }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 1110px;top: -850px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.no2wbtslevel * 0.001).toFixed(2) }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 1360px;top: -870px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ (dataReal.no1wbtslevel * 0.001).toFixed(2) }}
          </span>
        </h2>

        <!-- 压载泵 -->
        <h2 style="color: white;font-size: 20px;position: relative; left: 125px;top: -1460px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ dataReal.no1yzboutp }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 20px;top: -1480px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ dataReal.no2yzbinp }}
          </span>
        </h2>

        <h2 style="color: white;font-size: 20px;position: relative; left: 125px;top: -1325px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ dataReal.no2yzboutp }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 20px;top: -1345px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ dataReal.no2yzbinp }}
          </span>
        </h2>

        <!-- 洗舱泵 -->
        <h2 style="color: white;font-size: 20px;position: relative; left: 125px;top: -1170px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ dataReal.no1xcboutp }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 20px;top: -1190px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ dataReal.no1xcbinp }}
          </span>
        </h2>

        <h2 style="color: white;font-size: 20px;position: relative; left: 125px;top: -1030px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ dataReal.no2xcboutp }}
          </span>
        </h2>
        <h2 style="color: white;font-size: 20px;position: relative; left: 20px;top: -1050px;">
          <span v-if="online == '离线'"> </span>
          <span v-if="online == '在线'">
            {{ dataReal.no2xcbinp }}
          </span>
        </h2>
      </div>
    </div>
    <div id="myChartslopp426" style="position: relative; left: 337px;top: -463px;width:10px;height:140px;"></div>
    <div id="myChart5p426" style="position: relative; left: 545px;top: -602px;width:10px;height:140px;"></div>
    <div id="myChart4p426" style="position: relative; left: 754px;top: -741px;width:10px;height:140px;"></div>
    <div id="myChart3p426" style="position: relative; left: 964px;top: -882px;width:10px;height:140px;"></div>
    <div id="myChart2p426" style="position: relative; left: 1173px;top: -1022px;width:10px;height:140px;"></div>
    <div id="myChart1p426" style="position: relative; left: 1382px;top: -1162px;width:10px;height:140px;"></div>
    <div id="myChartslops426" style="position: relative; left: 337px;top: -1060px;width:10px;height:140px;"></div>
    <div id="myChart5s426" style="position: relative; left: 545px;top: -1200px;width:10px;height:140px;"></div>
    <div id="myChart4s426" style="position: relative; left: 754px;top: -1340px;width:10px;height:140px;"></div>
    <div id="myChart3s426" style="position: relative; left: 964px;top: -1480px;width:10px;height:140px;"></div>
    <div id="myChart2s426" style="position: relative; left: 1173px;top: -1620px;width:10px;height:140px;"></div>
    <div id="myChart1s426" style="position: relative; left: 1382px;top: -1760px;width:10px;height:140px;"></div>
  </div>
</template>

<script>
import HUnAlarm426 from "@/img/GreenLight22.png";
import HAlarm426 from "@/img/RedLight22.png";
import dateformat from "../../../../public/js/dateformat";
import * as echarts from "echarts";
import "echarts-liquidfill";

export default {
  name: "yhTBMS426-1",
  // props:{

  //   todos: Array,
  // },
  data() {
    return {
      url1PH: this.h1p == true ? HAlarm426 : HUnAlarm426, //COT1P高位报警
      // url1PH: this.h1p,
      url1PHH: HUnAlarm426, //COT1P高位报警
      url2PH: HUnAlarm426, //COT2P高位报警
      url2PHH: HUnAlarm426, //COT2P高位报警
      url3PH: HUnAlarm426, //COT3P高位报警
      url3PHH: HUnAlarm426, //COT3P高位报警
      url4PH: HUnAlarm426, //COT4P高位报警
      url4PHH: HUnAlarm426, //COT4P高位报警
      url5PH: HUnAlarm426, //COT5P高位报警
      url5PHH: HUnAlarm426, //COT5P高位报警
      urlSLOPPH: HUnAlarm426, //SLOPP高位报警
      urlSLOPPHH: this.hhslopp == true ? HAlarm426 : HUnAlarm426, //SLOPP高位报警
      // url1PH: this.h1p==true?HAlarm:HUnAlarm,
      url1SH: HUnAlarm426, //COT1S高位报警
      url1SHH: HUnAlarm426, //COT1S高位报警
      url2SH: HUnAlarm426, //COT2S高位报警
      url2SHH: HUnAlarm426, //COT2S高位报警
      url3SH: HUnAlarm426, //COT3S高位报警
      url3SHH: HUnAlarm426, //COT3S高位报警
      url4SH: HUnAlarm426, //COT4S高位报警
      url4SHH: HUnAlarm426, //COT4S高位报警
      url5SH: HUnAlarm426, //COT5S高位报警
      url5SHH: HUnAlarm426, //COT5S高位报警
      urlSLOPSH: HUnAlarm426, //SLOPS高位报警
      urlSLOPSHH: HUnAlarm426, //SLOPS高位报警
      AlarmInfoCheckImg: require("../../../img/AlarmInfoCheck.png"),
      HistoryDataCheckImg: require("../../../img/HistoryDataCheck.png"),
      dataListLoading: true,
      current: 1,
      size: 18,
      total: 0,
      // message实例容器  用于关闭上一个message
      messageBox: null,
      search: "",
      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
      dataForm: {},
      dataAlarm: {},
      dataReal: {},
      intervalId: null,
      online: "离线",
      nowdate: "",
      H1P: 6.46,
      H2P: 6.46,
      H3P: 6.46,
      H4P: 6.46,
      H5P: 6.46,
      HSLOPP: 6.36,
      H1S: 6.46,
      H2S: 6.46,
      H3S: 6.46,
      H4S: 6.46,
      H5S: 6.46,
      HSLOPS: 6.36,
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
    this.yw5p();
    this.yw4p();
    this.yw3p();
    this.yw2p();
    this.yw1p();
    this.ywslopp();
    this.yw5s();
    this.yw4s();
    this.yw3s();
    this.yw2s();
    this.yw1s();
    this.ywslops();
  },
  methods: {
    handle() {
      this.$router.push({
        path: "/mes/dataAnalysis/components/NH426HistoryDataCheckRouter",
      });
    },
    handle1() {
      this.$router.push({
        path: "/mes/dataAnalysis/components/NH426AlarmDataCheckRouter",
      });
    },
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
        this.getDataList();
      }, 2000);
    },

    getDataList() {
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("NH426/rtdata/hcjk"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //20小时内算在线
          var dt = Math.round(new Date()) - 20 * 60 * 60 * 1000;
          console.log("data:" + JSON.stringify(data));
          // this.timer = this.timer + 1;
          //console.log("ts:" + data.realdataYWA.ts);
          //根据时间戳 判断是否在线
          if (
            data.realdataYWA.ts == undefined ||
            dt - data.realdataYWA.ts > 0
          ) {
            this.online = "离线";
          } else {
            this.dataAlarm = data.realdataFM;
            this.dataReal = data.realdataYWA;
            this.online = "在线";
          }
          this.yw5p();
          this.yw4p();
          this.yw3p();
          this.yw2p();
          this.yw1p();
          this.ywslopp();
          this.yw5s();
          this.yw4s();
          this.yw3s();
          this.yw2s();
          this.yw1s();
          this.ywslops();
          // this.dataAlarm = data.realdataFM;
          // this.dataReal = data.realdataYWA;
          // this.online = "在线";
          //COT1P高位高高位逻辑判断
          if (this.dataAlarm.cot1phalarm === 1) {
            this.url1PH = HAlarm426;
          } else {
            this.url1PH = HUnAlarm426;
          }

          if (this.dataAlarm.cot1phhalarm === 1) {
            this.url1PHH = HAlarm426;
          } else {
            this.url1PHH = HUnAlarm426;
          }
          //COT2P高位高高位逻辑判断
          if (this.dataAlarm.cot2phalarm === 1) {
            this.url2PH = HAlarm426;
          } else {
            this.url2PH = HUnAlarm426;
          }

          if (this.dataAlarm.cot2phhalarm === 1) {
            this.url2PHH = HAlarm426;
          } else {
            this.url2PHH = HUnAlarm426;
          }
          //COT3P高位高高位逻辑判断
          if (this.dataAlarm.cot3phalarm === 1) {
            this.url3PH = HAlarm426;
          } else {
            this.url3PH = HUnAlarm426;
          }

          if (this.dataAlarm.cot3phhalarm === 1) {
            this.url3PHH = HAlarm426;
          } else {
            this.url3PHH = HUnAlarm426;
          }
          //COT4P高位高高位逻辑判断
          if (this.dataAlarm.cot4phalarm === 1) {
            this.url4PH = HAlarm426;
          } else {
            this.url4PH = HUnAlarm426;
          }

          if (this.dataAlarm.cot4phhalarm === 1) {
            this.url4PHH = HAlarm426;
          } else {
            this.url4PHH = HUnAlarm426;
          }
          //COT5P高位高高位逻辑判断
          if (this.dataAlarm.cot5phalarm === 1) {
            this.url5PH = HAlarm426;
          } else {
            this.url5PH = HUnAlarm426;
          }

          if (this.dataAlarm.cot5phhalarm === 1) {
            this.url5PHH = HAlarm426;
          } else {
            this.url5PHH = HUnAlarm426;
          }
          //SLOPP高位高高位逻辑判断
          if (this.dataAlarm.slopphalarm === 1) {
            this.urlSLOPPH = HAlarm426;
          } else {
            this.urlSLOPPH = HUnAlarm426;
          }

          if (this.dataAlarm.slopphhalarm === 1) {
            this.urlSLOPPHH = HAlarm426;
          } else {
            this.urlSLOPPHH = HUnAlarm426;
          }
          //COT1S高位高高位逻辑判断
          if (this.dataAlarm.cot1shalarm === 1) {
            this.url1SH = HAlarm426;
          } else {
            this.url1SH = HUnAlarm426;
          }

          if (this.dataAlarm.cot1shhalarm === 1) {
            this.url1SHH = HAlarm426;
          } else {
            this.url1SHH = HUnAlarm426;
          }
          //COT2S高位高高位逻辑判断
          if (this.dataAlarm.cot2shalarm === 1) {
            this.url2SH = HAlarm426;
          } else {
            this.url2SH = HUnAlarm426;
          }

          if (this.dataAlarm.cot2shhalarm === 1) {
            this.url2SHH = HAlarm426;
          } else {
            this.url2SHH = HUnAlarm426;
          }
          //COT3S高位高高位逻辑判断
          if (this.dataAlarm.cot3shalarm === 1) {
            this.url3SH = HAlarm426;
          } else {
            this.url3SH = HUnAlarm426;
          }

          if (this.dataAlarm.cot3shhalarm === 1) {
            this.url3SHH = HAlarm426;
          } else {
            this.url3SHH = HUnAlarm426;
          }
          //COT4S高位高高位逻辑判断
          if (this.dataAlarm.cot4shalarm === 1) {
            this.url4SH = HAlarm426;
          } else {
            this.url4SH = HUnAlarm426;
          }

          if (this.dataAlarm.cot4shhalarm === 1) {
            this.url4SHH = HAlarm426;
          } else {
            this.url4SHH = HUnAlarm426;
          }
          //COT5S高位高高位逻辑判断
          if (this.dataAlarm.cot5shalarm === 1) {
            this.url5SH = HAlarm426;
          } else {
            this.url5SH = HUnAlarm426;
          }

          if (this.dataAlarm.cot5shhalarm === 1) {
            this.url5SHH = HAlarm426;
          } else {
            this.url5SHH = HUnAlarm426;
          }
          //SLOPS高位高高位逻辑判断
          if (this.dataAlarm.slopshalarm === 1) {
            this.urlSLOPSH = HAlarm426;
          } else {
            this.urlSLOPSH = HUnAlarm426;
          }

          if (this.dataAlarm.slopshhalarm === 1) {
            this.urlSLOPSHH = HAlarm426;
          } else {
            this.urlSLOPSHH = HUnAlarm426;
          }
        } else {
          this.dataAlarm = {};
          this.dataReal = {};
        }
        this.dataListLoading = false;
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

    destroyed() {
      clearInterval(this.intervalId); //清除计时器
      this.intervalId = null; //设置为null
    },

    //获取页面图组件
    yw5p() {
      var dt = (this.dataReal.cot5pinnage * 0.01) / this.H5P;
      this.drawYW("myChart5p426", dt);
    },

    //获取页面图组件
    yw4p() {
      var dt = (this.dataReal.cot4pinnage * 0.01) / this.H4P;
      this.drawYW("myChart4p426", dt);
    },
    //获取页面图组件
    yw3p() {
      var dt = (this.dataReal.cot3pinnage * 0.01) / this.H3P;
      this.drawYW("myChart3p426", dt);
    },

    //获取页面图组件
    yw2p() {
      var dt = (this.dataReal.cot2pinnage * 0.01) / this.H2P;
      this.drawYW("myChart2p426", dt);
    },

    //获取页面图组件
    yw1p() {
      var dt = (this.dataReal.cot1pinnage * 0.01) / this.H1P;
      this.drawYW("myChart1p426", dt);
    },
    ywslopp() {
      var dt = (this.dataReal.sloppinnage * 0.01) / this.HSLOPP;
      this.drawYW("myChartslopp426", dt);
    },

    //获取页面图组件
    yw5s() {
      var dt = (this.dataReal.cot5sinnage * 0.01) / this.H5S;
      this.drawYW("myChart5s426", dt);
    },

    //获取页面图组件
    yw4s() {
      var dt = (this.dataReal.cot4sinnage * 0.01) / this.H4S;
      this.drawYW("myChart4s426", dt);
    },
    //获取页面图组件
    yw3s() {
      var dt = (this.dataReal.cot3sinnage * 0.01) / this.H3S;
      this.drawYW("myChart3s426", dt);
    },

    //获取页面图组件
    yw2s() {
      var dt = (this.dataReal.cot2sinnage * 0.01) / this.H2S;
      this.drawYW("myChart2s426", dt);
    },

    //获取页面图组件
    yw1s() {
      var dt = (this.dataReal.cot1sinnage * 0.01) / this.H1S;
      this.drawYW("myChart1s426", dt);
    },

    //获取页面图组件
    ywslops() {
      var dt = (this.dataReal.slopsinnage * 0.01) / this.HSLOPS;
      this.drawYW("myChartslops426", dt);
    },

    //配置画图插件
    drawYW(id, dt) {
      // var myChart = echarts.init(document.getElementById("myChart"));
      //console.log("this.dataForm.cargolevel5p:" + this.dataForm.cargolevel5p);
      // var dt = (this.dataForm.cargolevel5p * 0.01) / 7;
      if (dt === "NaN" || dt === "" || this.online === "离线") {
        dt = 0;
      }
      // 有的话就获取已有echarts实例的DOM节点
      if (document.getElementById(id) == null) return;
      let myChart = echarts.getInstanceByDom(document.getElementById(id));
      // 如果不存在，就进行初始化
      if (myChart == null) {
        myChart = echarts.init(document.getElementById(id));
      }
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
#building426 {
  background: url('~@/img/bg1.png');
  width: 100%;
  height: 100%;
  position: fixed;
  background-size: 100% 100%;
}

/* 界面最顶部名称显示 */
#head426HC {
  background: url('~@/img/HCSSZTJK.png');
  width: 1890px;
  height: 50px;
  position: absolute;
  background-size: 100% 100%;
}

/* 界面第二行船舶信息显示 */
#head426b {
  background: url('~@/img/head2.png');
  width: 1890px;
  height: 50px;
  position: relative;
  top: 7%;
  background-size: 100% 100%;
}

/* 界面中货舱点位名称信息显示（图片） */
#containHCJK426 {
  background: url('~@/img/NH426HCZTKJ.png');
  width: 1650px;
  height: 750px;
  position: relative;
  top: 8%;
  left: 110px;
  background-size: 100% 100%;
}

#COT1PH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: 197px;
  left: 1428px;
}
#COT1PHH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: 204px;
  left: 1428px;
}

#COT2PH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: 152px;
  left: 1220px;
}
#COT2PHH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: 159px;
  left: 1220px;
}

#COT3PH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: 107px;
  left: 1010px;
}
#COT3PHH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: 114px;
  left: 1010px;
}

#COT4PH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: 62px;
  left: 800px;
}
#COT4PHH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: 69px;
  left: 800px;
}

#COT5PH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: 17px;
  left: 590px;
}
#COT5PHH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: 24px;
  left: 590px;
}

#SLOPPH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: -28px;
  left: 380px;
}
#SLOPPHH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: -21px;
  left: 380px;
}

#COT1SH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: 167px;
  left: 1428px;
}
#COT1SHH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: 174px;
  left: 1428px;
}
#COT2SH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: 122px;
  left: 1220px;
}
#COT2SHH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: 127px;
  left: 1220px;
}
#COT3SH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: 72px;
  left: 1010px;
}
#COT3SHH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: 79px;
  left: 1010px;
}
#COT4SH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: 27px;
  left: 800px;
}
#COT4SHH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: 34px;
  left: 800px;
}
#COT5SH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: -19px;
  left: 590px;
}
#COT5SHH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: -12px;
  left: 590px;
}
#SLOPSH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: -65px;
  left: 380px;
}
#SLOPSHH426 {
  width: 23px;
  height: 23px;
  position: relative;
  top: -58px;
  left: 380px;
}
</style>
