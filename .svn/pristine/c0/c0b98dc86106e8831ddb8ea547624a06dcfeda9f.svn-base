<template>
  <div>
    <br><br>

    <el-card class="box-card">
      <!-- <div slot="header" class="clearfix">
        <span style="color: #409EFF;font-size: 25px;">操舵状态01实时数据</span>
      </div> -->
      <!-- <label style="font-size: 20px"><b>3300m3LPG船舵机状态01</b></label> -->
      <h1 style="color: #FFF;width: 380px;background-color: #177cb0;border-radius: 15px;text-align: center;">3300m3LPG船舵机状态01</h1>
      <hr><br>
      <div class="flex-container">
        <div id="div" class="flex-item">
          <h3>P1制动器过热<span style="margin-left: 50px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt01.zdjzt003)}}
              </span></span></h3><br>
          <h3>P1电机过载<span style="margin-left: 70px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt01.zdjzt009)}}
              </span></span></h3><br>
          <h3>P1电机转速<span style="margin-left: 70px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt01.zdjzt048)}}
              </span></span></h3><br>
          <h3>舵机舵角显示<span style="margin-left: 50px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt01.zdjzt070).toFixed(2) }}
              </span></span></h3>
        </div>
        <div id="div" class="flex-item">
          <h3>P3制动器过热<span style="margin-left: 50px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt01.zdjzt004)}}
              </span></span></h3><br>
          <h3>P3电机过载<span style="margin-left: 70px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt01.zdjzt020)}}
              </span></span></h3><br>
          <h3>P3电机转速<span style="margin-left: 70px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt01.zdjzt060)}}
              </span></span></h3><br>
          <h3>舵机控制失效<span style="margin-left: 54px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt01.zdjzt027)}}
              </span></span></h3>
        </div>
        <div id="div" class="flex-item">
          <h3>P1制动器磨损<span style="margin-left: 50px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt01.zdjzt006)}}
              </span></span></h3><br>
          <h3>P1电机断相<span style="margin-left: 70px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt01.zdjzt010)}}
              </span></span></h3><br>
          <h3>P1电机电流<span style="margin-left: 70px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt01.zdjzt047*0.01).toFixed(2) }}
              </span></span></h3>
        </div>
        <div id="div" class="flex-item">
          <h3>P3制动器磨损<span style="margin-left: 50px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt01.zdjzt017)}}
              </span></span></h3><br>
          <h3>P3电机断相<span style="margin-left: 70px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt01.zdjzt021)}}
              </span></span></h3><br>
          <h3>P3电机电流<span style="margin-left: 70px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt01.zdjzt059*0.01).toFixed(2) }}
              </span></span></h3>
        </div>
      </div>
    </el-card>

    <el-card class="box-card">
      <!-- <div slot="header" class="clearfix">
        <span style="color: #409EFF;font-size: 25px">操舵状态02实时数据</span>
      </div> -->
      <!-- <label style="font-size: 20px"><b>3300m3LPG船舵机状态02</b></label> -->
      <h1 style="color: #FFF;width: 380px;background-color: #177cb0;border-radius: 15px;text-align: center;">3300m3LPG船舵机状态02</h1>
      <hr><br>
      <div class="flex-container">
        <div id="div" class="flex-item">
          <h3>P2制动器过热<span style="margin-left: 50px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt02.ydjzt003)}}
              </span></span></h3><br>
          <h3>P2电机电流<span style="margin-left: 70px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt02.ydjzt044*0.01).toFixed(2) }}
              </span></span></h3>
        </div>
        <div id="div" class="flex-item">
          <h3>P2制动器磨损<span style="margin-left: 50px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt02.ydjzt006)}}
              </span></span></h3><br>
          <h3>P2电机转速<span style="margin-left: 70px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt02.ydjzt045)}}
              </span></span></h3>
        </div>
        <div id="div" class="flex-item">
          <h3>P2电机过载<span style="margin-left: 66px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt02.ydjzt009)}}
              </span></span></h3><br>
          <h3>舵机低液位<span style="margin-left: 70px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt02.ydjzt004)}}
              </span></span></h3>
        </div>
        <div id="div" class="flex-item">
          <h3>P2电机断相<span style="margin-left: 70px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt02.ydjzt010)}}
              </span></span></h3><br>
          <h3>舵机舵角显示<span style="margin-left: 54px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataDjzt02.ydjzt067).toFixed(2) }}
              </span></span></h3>
        </div>
      </div>
    </el-card>

    <el-card class="box-card">
      <!-- <div slot="header" class="clearfix">
        <span style="color: #409EFF;font-size: 25px">超级电容实时数据</span>
      </div> -->
      <!-- <label style="font-size: 20px"><b>3300m3LPG船超级电容01</b></label> -->
      <h1 style="color: #FFF;width: 380px;background-color: #177cb0;border-radius: 15px;text-align: center;">3300m3LPG船超级电容01</h1>
      <hr><br>
      <div class="flex-container">
        <div id="div" class="flex-item">
          <h3>高压端电压单向<span style="margin-left: 82px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataCjdr01.cjdr001)}}
              </span></span></h3><br>
          <h3>超级电容电流双向<span style="margin-left: 62px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataCjdr01.cjdr006)}}
              </span></span></h3>
        </div>
        <div id="div" class="flex-item">
          <h3>应急电源电压单向<span style="margin-left: 66px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataCjdr01.cjdr002)}}
              </span></span></h3><br>
          <h3>超级电容电压双向<span style="margin-left: 66px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataCjdr01.cjdr005)}}
              </span></span></h3>
        </div>
        <div id="div" class="flex-item">
          <h3>应急电源电流单向<span style="margin-left: 50px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataCjdr01.cjdr003)}}
              </span></span></h3>
        </div>
        <div id="div" class="flex-item">
          <h3>高压端电压双向<span style="margin-left: 50px;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataCjdr01.cjdr004)}}
              </span></span></h3>
        </div>
      </div>
    </el-card>
  </div>
</template>

<script>
export default {
  name: "lpg3300",
  data() {
    return {
      dataDjzt01: {},
      dataDjzt02: {},
      dataCjdr01: {},
      online: "离线",
      intervalId: null,
    };
  },
  components: {},

  created() {
    this.dataRefresh();
  },
  methods: {
    //重置 刷新
    refresh() {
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

    //请求后台数据
    getDataList() {
      this.dataList = [];
      this.appHttp({
        url: this.appHttp.adornAppUrl("LPG/realData"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //20小时内算在线
          var dt = Math.round(new Date()) - 20 * 60 * 60 * 1000;
          console.log("data:" + JSON.stringify(data));
          //根据时间戳 判断是否在线
          if (
            data.realdataDJZT01.ts == undefined || dt - data.realdataDJZT01.ts > 0
          ) {
            this.online = "离线";
          } else {
            this.dataDjzt01 = data.realdataDJZT01;
            this.dataDjzt02 = data.realdataDJZT02;
            this.dataCjdr01 = data.realdataCJDR;
            this.online = "在线";
          }
        }
      });
    },
  },

  destroyed() {
    clearInterval(this.intervalId); //清除计时器
    this.intervalId = null; //设置为null
  },
};
</script>

<style scoped>
.clearfix:before,
.clearfix:after {
  display: table;
  content: '';
}
.clearfix:after {
  clear: both;
}

.box-card {
  width: 100%;
  margin-bottom: 50px;
  background: #8bcfe5;
}

h3 {
  font-weight: normal;
}

.flex-container {
  display: flex;
  font-size: 18px;
}

.flex-item {
  flex: 1;
}
</style>