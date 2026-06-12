<template>
  <!-- <div id="building1" style="width: 1840px; height: 1080px"> -->
  <div id="building426">
    <!-- 界面最顶部名称显示  -->
    <div id="head426a"></div>

    <!-- 界面第二层船舶信息显示  -->
    <div id="head426b">
      <span
        style="color: white;font-size: 24px;position: relative; left: 18%;top: 20%;font-weight:normal"
      >
        船舶名称: 宁化426
      </span>
      <span
        style="color: white;font-size: 24px;position: relative; left: 28%;top: 20%;font-weight:normal"
      >
        MMSI: 413342350
      </span>
      <span
        style="color: white;font-size: 24px;position: relative; left: 38%;top: 20%;font-weight:normal"
      >
        船 长: 95m
      </span>
      <span
        style="color: white;font-size: 24px;position: relative; left: 48%;top: 20%;font-weight:normal"
      >
        船 宽: 15m
      </span>
    </div>

    <!-- 界面货舱状态点位名称及点位实时数据显示  -->
    <div id="containSBJK426">
      <div>
        <!-- 驾驶室监控1 -->
        <img :src="vedioAImg" id="vedioAJSS1" />
        <!-- 驾驶室监控2 -->
        <img :src="vedioBImg" id="vedioBJSS2" />
        <!-- 货控室监控1 -->
        <img :src="vedioCImg" id="vedioCHKS1" />
        <!-- 货控室监控2 -->
        <img :src="vedioDImg" id="vedioDHKS2" />
        <!-- 集管区监控1 -->
        <img :src="vedioEImg" id="vedioEJGQ1" />
        <!-- 集管区监控2 -->
        <img :src="vedioFImg" id="vedioFJGQ2" />
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "NH426Video",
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
      // message实例容器  用于关闭上一个message
      messageBox: null,
      intervalId: null,
      videoId: null,
    };
  },
  components: {
    // echarts
  },

  computed: {},

  created() {
    this.dataRefresh();
  },
  methods: {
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
        // this.getDataList();
        this.getVideo();
      }, 2000);

      // 计时器正在进行中，退出函数
      if (this.videoId != null) {
        return;
      }
    },

    getVideo() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/NH426/video"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log("msgStr:"+JSON.stringify(data))
          this.vedioAImg = data.videoA;
          this.vedioBImg = data.videoB;
          this.vedioCImg = data.videoC;
          this.vedioDImg = data.videoD;
          this.vedioEImg = data.videoE;
          this.vedioFImg = data.videoF;
        }
      });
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
#building426 {
  background: url("~@/img/bg1.png");
  width: 100%;
  height: 100%;
  position: fixed;
  background-size: 100% 100%;
}

#head426a {
  background: url("~@/img/HCSSZTJK.png");
  width: 1890px;
  height: 50px;
  position: absolute;
  background-size: 100% 100%;
}
#head426b {
  background: url("~@/img/head2.png");
  width: 1890px;
  height: 50px;
  position: relative;
  top: 7%;
  background-size: 100% 100%;
}
/* 界面中视频信号信息显示（图片） */
#containSBJK426 {
  background: url("~@/img/426SPJKKJ.png");
  width: 1650px;
  height: 750px;
  position: relative;
  top: 8%;
  left: 110px;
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

#vedioAJSS1 {
  width: 380px;
  height: 260px;
  position: relative;
  top: 130px;
  left: 75px;
  /* background-size:100% 100%;  */
}

#vedioBJSS2 {
  width: 380px;
  height: 260px;
  position: relative;
  top: 470px;
  left: -305px;
  background-size: 100% 100%;
}

#vedioCHKS1 {
  width: 380px;
  height: 260px;
  position: relative;
  top: 130px;
  left: -125px;
  background-size: 100% 100%;
}

#vedioDHKS2 {
  width: 380px;
  height: 260px;
  position: relative;
  top: 470px;
  left: -510px;
  background-size: 100% 100%;
}

#vedioEJGQ1 {
  width: 380px;
  height: 260px;
  position: relative;
  top: -128px;
  left: 1200px;
  background-size: 100% 100%;
}

#vedioFJGQ2 {
  width: 380px;
  height: 260px;
  position: relative;
  top: 213px;
  left: 820px;
  background-size: 100% 100%;
}
</style>
