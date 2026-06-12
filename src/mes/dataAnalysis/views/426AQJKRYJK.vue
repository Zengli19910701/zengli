<template>
  <!-- <div id="building1" style="width: 1840px; height: 1080px"> -->
  <div id="building426">
    <!-- 界面最顶部名称显示  -->
    <div id="head426RY">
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

    <!-- 燃油监控状态点位名称及点位实时数据显示  -->
    <div id="containRYJK426">
      <!-- 加油监控-->
      <!-- 1.加注总管（HFO）-->
      <h2 style="color: white;font-size: 20px;position: relative; left: 70px;top: 215px;">
        {{ dataForm.denhfoin }} kg/m³
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 270px;top: 190px;">
        {{ dataForm.tmphfoin }} ℃
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 70px;top: 235px;">
        {{ dataForm.vflowhfoin }} m³/h
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 270px;top: 215px;">
        {{ dataForm.maflowhfoin }} kg/h
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 70px;top: 275px;">
        {{ dataForm.tovflowhfoin }} L/min
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 270px;top: 250px;">
        {{ dataForm.tomaflowhfoin }} t
      </h2>
      <!--  2.加注总管（MGO） -->
      <h2 style="color: white;font-size: 20px;position: relative; left: 70px;top: 370px;">
        {{ dataForm.denmgoin }} kg/m³
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 270px;top:345px;">
        {{ dataForm.tmpmgoin }} ℃
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 70px;top: 400px;">
        {{ dataForm.vflowmgoin }} m³/h
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 270px;top: 380px;">
        {{ dataForm.maflowmgoin }} kg/h
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 70px;top: 430px;">
        {{ dataForm.tovflowmgoin }} L/min
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 270px;top: 410px;">
        {{ dataForm.tomaflowmgoin }} t
      </h2>
      <!--  储油状态-->
      <!-- 1.油箱（HFO） -->
      <h2 style="color: white;font-size: 20px;position: relative; left: 540px;top: -65px;">
        {{ dataForm.hfoin }} t
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 725px;top: -85px;">
        {{ dataForm.hfostorage }} t
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 560px;top: -35px;">
        {{ dataYWB.no1prycr }} m³
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 740px;top: -55px;">
        {{ dataYWB.no2prycr }} m³
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 560px;top: 10px;">
        {{ dataYWB.no1srycr }} m³
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 740px;top: -10px;">
        {{ dataYWB.no2srycr }} m³
      </h2>
      <!-- 2.油箱（MGO）-->
      <h2 style="color: white;font-size: 20px;position: relative; left: 540px;top: 130px;">
        {{ dataForm.mgoin }} t
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 725px;top: 110px;">
        {{ dataForm.mgostorage }} t
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 540px;top: 200px;">
        {{ dataYWB.t1qycr }} m³
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 725px;top: 180px;">
        {{ dataYWB.t2qycr }} m³
      </h2>
      <!-- 油耗监控-->
      <!-- 1.主机 -->
      <h2 style="color: white;font-size: 20px;position: relative; left: 975px;top: -300px;">
        {{ dataForm.hfomengout }} t
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 1150px;top: -320px;">
        {{ dataForm.mgomengout }} t
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 950px;top: -285px;">
        {{ dataForm.denmengout }} Kg/m³
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 1140px;top: -310px;">
        {{ dataForm.tmpmengout }} ℃
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 950px;top: -280px;">
        {{ dataForm.vflowmengout }} m³/h
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 1140px;top: -305px;">
        {{ dataForm.maflowmengout }} kg/h
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 950px;top: -275px;">
        {{ dataForm.tovflowmengout }} L/min
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 1140px;top: -300px;">
        {{ dataForm.tomaflowmengout }} t
      </h2>
      <!-- 2.组合锅炉-->
      <h2 style="color: white;font-size: 20px;position: relative; left: 975px;top: -180px;">
        {{ dataForm.hfocomboiler }} t
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 1150px;top: -200px;">
        {{ dataForm.mgocomboiler }} t
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 955px;top: -165px;">
        {{ dataForm.dencomboiler }} Kg/m³
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 1145px;top: -190px;">
        {{ dataForm.tmpcomboiler }} ℃
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 955px;top: -160px;">
        {{ dataForm.vflowcomboiler }} m³/h
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 1145px;top: -180px;">
        {{ dataForm.maflowcomboiler }} kg/h
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 955px;top: -150px;">
        {{ dataForm.tovflowcomboiler }} L/min
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 1145px;top: -170px;">
        {{ dataForm.tomaflowcomboiler }} t
      </h2>
      <!-- 3.发电机组 -->
      <h2 style="color: white;font-size: 20px;position: relative; left: 1400px;top: -670px;">
        {{ dataForm.auengout }} t
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 1320px;top: -580px;">
        {{ dataForm.vflowauengin }} m³/h
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 1490px;top: -600px;">
        {{ dataForm.tomaflowauengin }} kg/h
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 1320px;top: -555px;">
        {{ dataForm.vflowauengout }} L/min
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 1510px;top: -575px;">
        {{ dataForm.tomaflowauengout }} t
      </h2>
      <!-- 4.燃油锅炉-->
      <h2 style="color: white;font-size: 20px;position: relative; left: 1340px;top: -475px;">
        {{ dataForm.hfofuelboiler }} t
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 1520px;top: -495px;">
        {{ dataForm.mgofuelboiler }} t
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 1320px;top: -460px;">
        {{ dataForm.denfuelboiler }} Kg/m³
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 1510px;top: -485px;">
        {{ dataForm.tmpfuelboiler }} ℃
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 1320px;top: -455px;">
        {{ dataForm.vflowfuelboiler }} m³/h
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 1510px;top: -480px;">
        {{ dataForm.maflowfuelboiler }} kg/h
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 1320px;top: -450px;">
        {{ dataForm.tovflowfuelboiler }} L/min
      </h2>
      <h2 style="color: white;font-size: 20px;position: relative; left: 1510px;top: -470px;">
        {{ dataForm.tomaflowfuelboiler }} t
      </h2>
    </div>
  </div>
</template>

<script>
import dateformat from "../../../../public/js/dateformat";

export default {
  name: "yhTBMS426-1",
  // props:{

  //   todos: Array,
  // },
  data() {
    return {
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
      dataForm: {
        // 加油监控
        // 1.加注总管（HFO）
        // denhfoin: 0, //燃油密度
        // tmphfoin: 0, //燃油温度
        // vflowhfoin: 0, //瞬时体积流量
        // maflowhfoin: 0, //瞬时质量流量
        // tovflowhfoin: 0, //总体积流量
        // tomaflowhfoin: 0, //总质量流量
        // //2.加注总管（MGO）
        // denmgoin: 0, //燃油密度
        // tmpmgoin: 0, //燃油温度
        // vflowmgoin: 0, //瞬时体积流量
        // maflowmgoin: 0, //瞬时质量流量
        // tovflowmgoin: 0, //总体积流量
        // tomaflowmgoin: 0, //总质量流量
        // // 储油状态
        // // 1.油箱（HFO）
        // hfoin: 0, //本次加注
        // hfostorage: 0, //每日库存
        // // 储油状态
        // // 2.油箱（MGO）
        // mgoin: 0, //本次加注
        // mgostorage: 0, //每日库存
        // // 油耗监控
        // // 1.主机
        // hfomengout: 0, //日油耗（HFO）
        // mgomengout: 0, //日油耗（MGO）
        // denmengout: 0, //燃油密度
        // tmpmengout: 0, //燃油温度
        // vflowmengout: 0, //瞬时体积流量
        // maflowmengout: 0, //瞬时质量流量
        // tovflowmengout: 0, //总体积流量
        // tomaflowmengout: 0, //总质量流量
        // // 油耗监控
        // // 2.组合锅炉
        // hfocomboiler: 0, //日油耗（HFO）
        // mgocomboiler: 0, //日油耗（MGO）
        // dencomboiler: 0, //燃油密度
        // tmpcomboiler: 0, //燃油温度
        // vflowcomboiler: 0, //瞬时体积流量
        // maflowcomboiler: 0, //瞬时质量流量
        // tovflowcomboiler: 0, //总体积流量
        // tomaflowcomboiler: 0, //总质量流量
        // // 油耗监控
        // // 3.燃油锅炉
        // hfofuelboiler: 0, //日油耗（HFO）
        // mgofuelboiler: 0, //日油耗（MGO）
        // denfuelboiler: 0, //燃油密度
        // tmpfuelboiler: 0, //燃油温度
        // vflowfuelboiler: 0, //瞬时体积流量
        // maflowfuelboiler: 0, //瞬时质量流量
        // tovflowfuelboiler: 0, //总体积流量
        // tomaflowfuelboiler: 0, //总质量流量
        // // 油耗监控
        // // 4.发电机组
        // auengout: 0, //日油耗（MGO）
        // vflowauengin: 0, //瞬时体积流量(输入)
        // tomaflowauengin: 0, //总质量流量(输入)
        // vflowauengout: 0, //瞬时体积流量(输出)
        // tomaflowauengout: 0, //总质量流量(输出)
      },
      dataYWB: {
        // no1prycr: 0, //P1燃油储存舱舱容（立方米）,取数是液位遥测系统数据
        // no2prycr: 0, //P2燃油储存舱舱容（立方米）,取数是液位遥测系统数据
        // no1srycr: 0, //S1燃油储存舱舱容（立方米）,取数是液位遥测系统数据
        // no2srycr: 0, //S2燃油储存舱舱容（立方米）,取数是液位遥测系统数据
        // t1qycr: 0, //T1轻油储存舱舱容（立方米）,取数是液位遥测系统数据
        // t2qycr: 0, //T2轻油储存舱舱容（立方米）,取数是液位遥测系统数据
      },
      intervalId: null,
      online: "离线",
      nowdate: "",
    };
  },
  components: {
    // echarts
  },

  created() {
    this.dataRefresh();
  },
  mounted() {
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
        url: this.appHttp.adornAppUrl("NH426/rtdata/ryjk"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log("data:" + JSON.stringify(data));
          //2小时内算在线
          var dt = Math.round(new Date()) - 2 * 60 * 60 * 1000;
          if (
            data.realdataLLJ.ts == undefined ||
            dt - data.realdataLLJ.ts > 0
          ) {
            //离线
            this.dataForm = {};
            this.dataYWB = {};
            this.online = "离线";
          } else {
            this.dataForm = data.realdataLLJ;
            this.dataYWB = data.realdataYWB;
            this.online = "在线";
          }
          // this.dataForm = data.realdataLLJ;
          // this.dataYWB = data.realdataYWB;
        } else {
          this.dataForm = {};
          this.dataYWB = {};
          this.online = "离线";
        }
        this.dataListLoading = false;
      });
    },

    destroyed() {
      clearInterval(this.intervalId); //清除计时器
      this.intervalId = null; //设置为null

      clearInterval(this.videoId); //清除计时器
      this.videoId = null; //设置为null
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

<style scoped>
#building426 {
  background: url('~@/img/bg1.png');
  width: 100%;
  height: 100%;
  position: fixed;
  background-size: 100% 100%;
}

/* 界面最顶部名称显示 */
#head426RY {
  background: url('~@/img/NH426TitleRyjk.png');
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
#containRYJK426 {
  background: url('~@/img/426RYJKKJ.png');
  width: 1650px;
  height: 750px;
  position: relative;
  top: 8%;
  left: 110px;
  background-size: 100% 100%;
}
</style>
