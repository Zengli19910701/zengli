<template>
  <!-- <div id="building1" style="width: 1840px; height: 1080px"> -->
  <div id="building422">
    <!-- 界面最顶部名称显示  -->
    <div id="head422a">
      <div>
        <span
          style="color: white;font-size: 24px;position: relative; left: 150px;top:20px;font-weight:normal"
          >{{ nowdate }}
        </span>
      </div>
    </div>

    <!-- 界面第二层船舶信息显示  -->
    <div id="head422b">
      <span
        style="color: white;font-size: 24px;position: relative; left: 12%;top: 20%;font-weight:normal"
      >
        船舶名称：宁化422
      </span>
      <span
        style="color: white;font-size: 24px;position: relative; left: 20%;top: 20%;font-weight:normal"
      >
        MMSI：413357440
      </span>
      <span
        style="color: white;font-size: 24px;position: relative; left: 28%;top: 20%;font-weight:normal"
      >
        船 长：105m
      </span>
      <span
        style="color: white;font-size: 24px;position: relative; left: 36%;top: 20%;font-weight:normal"
      >
        船 宽：18m
      </span>
      <span
        style="color: white;font-size: 24px;position: relative; left: 40%;top: 20%;font-weight:normal"
        >状态：{{ online }}
      </span>
    </div>

    <!-- 界面货舱状态点位名称及点位实时数据显示  -->
    <div id="containHCKJ422">
      <el-form class="change postion">
        <el-form-item>
          <h1 class="title">SLOPP舱室</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + urlSLOPPH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + urlSLOPPHH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">液位</span>
          </span>
          <div class="test">
            {{ (dataForm.cotslopplevel * 0.01) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(中)</span>
          </span>
          <div class="test">{{ dataForm.cotslopptempm }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(低)</span>
          </span>
          <div class="test">{{ dataForm.cotslopptempl }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">{{ dataForm.cotslopppress }}&nbsp;KPa</div>
        </el-form-item>
      </el-form>

      <el-form class="change positionfive">
        <el-form-item>
          <h1 class="title">COT5P舱室</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + url5PH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + url5PHH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">液位</span>
          </span>
          <div class="test">
            {{ (dataForm.cot5plevel * 0.01) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(中)</span>
          </span>
          <div class="test">{{ dataForm.cot5ptempm }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(低)</span>
          </span>
          <div class="test">{{ dataForm.cot5ptempl }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">{{ dataForm.cot5ppress }}&nbsp;KPa</div>
        </el-form-item>
      </el-form>

      <el-form class="change positionfour">
        <el-form-item>
          <h1 class="title">COT4P舱室</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + url4PH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + url4PHH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">液位</span>
          </span>
          <div class="test">
            {{ (dataForm.cot4plevel * 0.01) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(中)</span>
          </span>
          <div class="test">{{ dataForm.cot4ptempm }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(低)</span>
          </span>
          <div class="test">{{ dataForm.cot4ptempl }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">{{ dataForm.cot4ppress }}&nbsp;KPa</div>
        </el-form-item>
      </el-form>

      <el-form class="change postionthree">
        <el-form-item>
          <h1 class="title">COT3P舱室</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + url3PH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + url3PHH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">液位</span>
          </span>
          <div class="test">
            {{ (dataForm.cot3plevel * 0.01) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(中)</span>
          </span>
          <div class="test">{{ dataForm.cot3ptempm }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(低)</span>
          </span>
          <div class="test">{{ dataForm.cot3ptempl }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">{{ dataForm.cot3ppress }}&nbsp;KPa</div>
        </el-form-item>
      </el-form>

      <el-form class="change postiontwo">
        <el-form-item>
          <h1 class="title">COT2P舱室</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + url2PH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + url2PHH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">液位</span>
          </span>
          <div class="test">
            {{ (dataForm.cot2plevel * 0.01) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(中)</span>
          </span>
          <div class="test">{{ dataForm.cot2ptempm }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(低)</span>
          </span>
          <div class="test">{{ dataForm.cot2ptempl }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">{{ dataForm.cot2ppress }}&nbsp;KPa</div>
        </el-form-item>
      </el-form>

      <el-form class="change postionone">
        <el-form-item>
          <h1 class="title">COT1P舱室</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + url1PH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + url1PHH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">液位</span>
          </span>
          <div class="test">
            {{ (dataForm.cot1plevel * 0.01) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(中)</span>
          </span>
          <div class="test">{{ dataForm.cot1ptempm }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(低)</span>
          </span>
          <div class="test">{{ dataForm.cot1ptempl }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">{{ dataForm.cot1ppress }}&nbsp;KPa</div>
        </el-form-item>
      </el-form>

      <el-form class="change postionbottom">
        <el-form-item>
          <h1 class="title">SLOPS舱室</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + urlSLOPSH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + urlSLOPSHH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">液位</span>
          </span>
          <div class="test">
            {{ (dataForm.cotslopslevel * 0.01) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(中)</span>
          </span>
          <div class="test">{{ dataForm.cotslopstempm }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(低)</span>
          </span>
          <div class="test">{{ dataForm.cotslopstempl }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">{{ dataForm.cotslopspress }}&nbsp;KPa</div>
        </el-form-item>
      </el-form>

      <el-form class="change postionbottomfive">
        <el-form-item>
          <h1 class="title">COT5S舱室</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + url5SH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + url5SHH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">液位</span>
          </span>
          <div class="test">
            {{ (dataForm.cot5slevel * 0.01) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(中)</span>
          </span>
          <div class="test">{{ dataForm.cot5stempm }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(低)</span>
          </span>
          <div class="test">{{ dataForm.cot5stempl }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">{{ dataForm.cot5spress }}&nbsp;KPa</div>
        </el-form-item>
      </el-form>

      <el-form class="change postionbottomfour">
        <el-form-item>
          <h1 class="title">COT4S舱室</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + url4SH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + url4SHH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">液位</span>
          </span>
          <div class="test">
            {{ (dataForm.cot4slevel * 0.01) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(中)</span>
          </span>
          <div class="test">{{ dataForm.cot4stempm }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(低)</span>
          </span>
          <div class="test">{{ dataForm.cot4stempl }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">{{ dataForm.cot4spress }}&nbsp;KPa</div>
        </el-form-item>
      </el-form>

      <el-form class="change postionbottomthree">
        <el-form-item>
          <h1 class="title">COT3S舱室</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + url3SH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + url3SHH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">液位</span>
          </span>
          <div class="test">
            {{ (dataForm.cot3slevel * 0.01) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(中)</span>
          </span>
          <div class="test">{{ dataForm.cot3stempm }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(低)</span>
          </span>
          <div class="test">{{ dataForm.cot3stempl }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">{{ dataForm.cot3spress }}&nbsp;KPa</div>
        </el-form-item>
      </el-form>

      <el-form class="change postionbottomtwo">
        <el-form-item>
          <h1 class="title">COT2S舱室</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + url2SH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + url2SHH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">液位</span>
          </span>
          <div class="test">
            {{ (dataForm.cot2slevel * 0.01) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(中)</span>
          </span>
          <div class="test">{{ dataForm.cot2stempm }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(低)</span>
          </span>
          <div class="test">{{ dataForm.cot2stempl }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">{{ dataForm.cot2spress }}&nbsp;KPa</div>
        </el-form-item>
      </el-form>

      <el-form class="change postionbottomone">
        <el-form-item>
          <h1 class="title">COT1S舱室</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + url1SH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">高高位</span>
          </span>
          <div class="COT1PH2">
            <div
              class="COT1PH"
              :style="{
                background: 'url(' + url1SHH + ')no-repeat center/contain',
              }"
            ></div>
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">液位</span>
          </span>
          <div class="test">
            {{ (dataForm.cot1slevel * 0.01) | numFilter }}&nbsp;m
          </div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(中)</span>
          </span>
          <div class="test">{{ dataForm.cot1stempm }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">温度(低)</span>
          </span>
          <div class="test">{{ dataForm.cot1stempl }}&nbsp;℃</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">压力</span>
          </span>
          <div class="test">{{ dataForm.cot1spress }}&nbsp;KPa</div>
        </el-form-item>
      </el-form>
      <div
        id="myChart5p422"
        style="position: relative; left: 20.5%;top: 25%;width:30px;height:300px;"
      ></div>
      <div
        id="myChart4p422"
        style="position: relative; left: 35.7%;top: -5%;width:30px;height:300px;"
      ></div>
      <div
        id="myChart3p422"
        style="position: relative; left: 50.8%;top: -35%;width:30px;height:300px;"
      ></div>
      <div
        id="myChart2p422"
        style="position: relative; left: 66.5%;top: -65%;width:30px;height:300px;"
      ></div>
      <div
        id="myChart1p422"
        style="position: relative; left: 81.8%;top: -95%;width:30px;height:300px;"
      ></div>
      <div
        id="myChart5s422"
        style="position: relative; left: 20.5%;top: -85%;width:30px;height:300px;"
      ></div>
      <div
        id="myChart4s422"
        style="position: relative; left: 35.7%;top: -115%;width:30px;height:300px;"
      ></div>
      <div
        id="myChart3s422"
        style="position: relative; left: 50.8%;top: -145%;width:30px;height:300px;"
      ></div>
      <div
        id="myChart2s422"
        style="position: relative; left: 66.5%;top: -175%;width:30px;height:300px;"
      ></div>
      <div
        id="myChart1s422"
        style="position: relative; left: 81.8%;top: -205%;width:30px;height:300px;"
      ></div>
      <div
        id="myChartslopp422"
        style="position: relative; left: 5%;top: -275%;width:30px;height:300px;"
      ></div>
      <div
        id="myChartslops422"
        style="position: relative; left: 5%;top: -265%;width:30px;height:300px;"
      ></div>
    </div>
    <div id="btm424">
      <!-- <img  :src="AlarmInfoCheckImg" id="btnBJCX424" title="报警信息查询" v-on:click ="BJCXClick" />
        <img  :src="HistoryDataCheckImg" id="btnLSCX424" title="历史数据查询" v-on:click = "LSCXClick"/> -->
      <div id="btm424-1">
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
  name: "yhTBMS424",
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
      current: 1,
      size: 18,
      total: 0,
      // message实例容器  用于关闭上一个message
      messageBox: null,
      search: "",
      dataListSelectionsId: "",
      dataListSelectionsName: "",
      isAloneDelete: "",
      // dataForm:{},
      dataForm: {
        h1p: false,
        hh1p: false,
        h2p: false,
        hh2p: false,
        h3p: false,
        hh3p: false,
        h4p: false,
        hh4p: false,
        h5p: false,
        hh5p: false,
        hslopp: false,
        hhslopp: false,
        h1s: false,
        hh1s: false,
        h2s: false,
        hh2s: false,
        h3s: false,
        hh3s: false,
        h4s: false,
        hh4s: false,
        h5s: false,
        hh5s: false,
        hslops: false,
        hhslops: false,
      },
      intervalId: null,
      online: "离线",
      nowdate: "",
      H1P: 7.54,
      H2P: 7.51,
      H3P: 7.51,
      H4P: 7.52,
      H5P: 7.48,
      H1S: 7.51,
      H2S: 7.52,
      H3S: 7.52,
      H4S: 7.5,
      H5S: 7.5,
      HSLOPP: 7.5,
      HSLOPS: 7.39,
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

    this.yw5s();
    this.yw4s();
    this.yw3s();
    this.yw2s();
    this.yw1s();
    this.ywslopp();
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
        this.getDataList();
      }, 8000);
    },

    getDataList() {
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("NH422/rtdata"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log("data.nh424:" + JSON.stringify(data.realdata));
          this.dataForm = data.realdata;
          this.yw5p();
          this.yw4p();
          this.yw3p();
          this.yw2p();
          this.yw1p();

          this.yw5s();
          this.yw4s();
          this.yw3s();
          this.yw2s();
          this.yw1s();
          this.ywslopp();
          this.ywslops();
          //判断在线状态
          if (this.dataForm.SLOPPTempM == 0 && this.dataForm.SLOPPPress == 0) {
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
    yw5p() {
      var dt = (this.dataForm.cot5plevel * 0.01) / this.H5P;
      this.drawYW("myChart5p422", dt);
    },

    //获取页面图组件
    yw4p() {
      var dt = (this.dataForm.cot4plevel * 0.01) / this.H4P;
      this.drawYW("myChart4p422", dt);
    },
    //获取页面图组件
    yw3p() {
      var dt = (this.dataForm.cot3plevel * 0.01) / this.H3P;
      this.drawYW("myChart3p422", dt);
    },

    //获取页面图组件
    yw2p() {
      var dt = (this.dataForm.cot2plevel * 0.01) / this.H2P;
      this.drawYW("myChart2p422", dt);
    },

    //获取页面图组件
    yw1p() {
      var dt = (this.dataForm.cot1plevel * 0.01) / this.H1P;
      this.drawYW("myChart1p422", dt);
    },
    //获取页面图组件
    yw5s() {
      var dt = (this.dataForm.cot5slevel * 0.01) / this.H5S;
      this.drawYW("myChart5s422", dt);
    },

    //获取页面图组件
    yw4s() {
      var dt = (this.dataForm.cot4slevel * 0.01) / this.H4S;
      this.drawYW("myChart4s422", dt);
    },
    //获取页面图组件
    yw3s() {
      var dt = (this.dataForm.cot3slevel * 0.01) / this.H3S;
      this.drawYW("myChart3s422", dt);
    },

    //获取页面图组件
    yw2s() {
      var dt = (this.dataForm.cot2slevel * 0.01) / this.H2S;
      this.drawYW("myChart2s422", dt);
    },

    //获取页面图组件
    yw1s() {
      var dt = (this.dataForm.cot1slevel * 0.01) / this.H1S;
      this.drawYW("myChart1s422", dt);
    },

    //获取页面图组件
    ywslopp() {
      var dt = (this.dataForm.cotslopplevel * 0.01) / this.HSLOPP;
      this.drawYW("myChartslopp422", dt);
    },

    //获取页面图组件
    ywslops() {
      var dt = (this.dataForm.cotslopslevel * 0.01) / this.HSLOPS;
      this.drawYW("myChartslops422", dt);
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
#building422 {
  background: url("~@/img/bg.png");
  width: 100%;
  height: 100%;
  position: fixed;
  background-size: 100% 100%;
}

/* 界面最顶部名称显示 */
#head422a {
  background: url("~@/img/HCSSZTJK.png");
  width: 1890px;
  height: 70px;
  position: absolute;
  background-size: 100% 100%;
}

/* 界面第二行船舶信息显示 */
#head422b {
  background: url("~@/img/head2.png");
  width: 1890px;
  height: 50px;
  position: relative;
  top: 8%;
  background-size: 100% 100%;
}

/* 界面中货舱点位名称信息显示（图片） */
#containHCKJ422 {
  background: url("~@/img/kuang.png");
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
}

.testleft {
  font-size: 24px;
  color: #fff;
}

.change {
  overflow: hidden;
  float: left;
  position: relative;
  width: 200px;
}

.postion {
  left: 7.5%;
  top: 20%;
}

.positionfive {
  left: 13%;
  top: 20%;
}

.positionfour {
  left: 18.6%;
  top: 20%;
}

.postionthree {
  left: 24%;
  top: 20%;
}

.postiontwo {
  left: 30%;
  top: 20%;
}

.postionone {
  left: 35%;
  top: 20%;
}

.postionbottom {
  left: 7.5%;
  top: 23%;
  clear: both;
}

.postionbottomfive {
  left: 13%;
  top: 23%;
}

.postionbottomfour {
  left: 18.6%;
  top: 23%;
}

.postionbottomthree {
  left: 24%;
  top: 23%;
}

.postionbottomtwo {
  left: 30%;
  top: 23%;
}

.postionbottomone {
  left: 35%;
  top: 23%;
}

.title {
  color: #fff;
  text-align: center;
}

.COT1PH {
  width: 28px;
  height: 28px;
}

.COT1PH2 {
  display: flex;
  justify-content: flex-end;
}
</style>
