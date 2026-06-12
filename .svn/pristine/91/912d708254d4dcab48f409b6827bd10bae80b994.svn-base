<template>
  <!-- <div id="building1" style="width: 1840px; height: 1080px"> -->
  <div id="building426">
    <!-- 界面最顶部名称显示  -->
    <div id="head426KRQT">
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

    <!-- 可燃气体状态点位名称及点位实时数据显示  -->
    <div id="containKRQTJK426">
      <!-- 泵舱可燃气体 H2S-->
      <h2 style="color: white;font-size: 24px;position: relative; left: 180px;top: 210px;">
        {{
          dataForm.pumproomtopcg >= 0 && dataForm.pumproomtopcg <= 100
            ? dataForm.pumproomtopcg
            : convt[dataForm.pumproomtopcg]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 180px;top: 380px;">
        {{
          dataForm.pumproommidcg >= 0 && dataForm.pumproommidcg <= 100
            ? dataForm.pumproommidcg
            : convt[dataForm.pumproommidcg]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 180px;top: 545px;">
        {{
          dataForm.pumproombotcg >= 0 && dataForm.pumproombotcg <= 100
            ? dataForm.pumproombotcg
            : convt[dataForm.pumproombotcg]
        }}
      </h2>

      <h2 style="color: white;font-size: 24px;position: relative; left: 340px;top: 130px;">
        {{
          dataForm.pumproomtoph2s >= 0 && dataForm.pumproomtoph2s <= 100
            ? dataForm.pumproomtoph2s
            : convt[dataForm.pumproomtoph2s]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 340px;top: 300px;">
        {{
          dataForm.pumproommidh2s >= 0 && dataForm.pumproommidh2s <= 100
            ? dataForm.pumproommidh2s
            : convt[dataForm.pumproommidh2s]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 340px;top: 465px;">
        {{
          dataForm.pumproomboth2s >= 0 && dataForm.pumproomboth2s <= 100
            ? dataForm.pumproomboth2s
            : convt[dataForm.pumproomboth2s]
        }}
      </h2>
      <!-- 压载舱可燃气体状态--可燃气体 -->
      <h2 style="color: white;font-size: 24px;position: relative; left: 1375px;top: 40px;">
        {{
          dataForm.cqsbw1pcg >= 0 && dataForm.cqsbw1pcg <= 100
            ? dataForm.cqsbw1pcg
            : convt[dataForm.cqsbw1pcg]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 1157px;top:5px;">
        {{
          dataForm.cqsbw2pcg >= 0 && dataForm.cqsbw2pcg <= 100
            ? dataForm.cqsbw2pcg
            : convt[dataForm.cqsbw2pcg]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 947px;top: -30px;">
        {{
          dataForm.cqsbw3pcg >= 0 && dataForm.cqsbw3pcg <= 100
            ? dataForm.cqsbw3pcg
            : convt[dataForm.cqsbw3pcg]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 737px;top: -65px;">
        {{
          dataForm.cqsbw4pcg >= 0 && dataForm.cqsbw4pcg <= 100
            ? dataForm.cqsbw4pcg
            : convt[dataForm.cqsbw4pcg]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 527px;top: -90px;">
        {{
          dataForm.cqsbw5pcg >= 0 && dataForm.cqsbw5pcg <= 100
            ? dataForm.cqsbw5pcg
            : convt[dataForm.cqsbw5pcg]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 1375px;top: 60px;">
        {{
          dataForm.cqsbw1scg >= 0 && dataForm.cqsbw1scg <= 100
            ? dataForm.cqsbw1scg
            : convt[dataForm.cqsbw1scg]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 1157px;top: 30px;">
        {{
          dataForm.cqsbw2scg >= 0 && dataForm.cqsbw2scg <= 100
            ? dataForm.cqsbw2scg
            : convt[dataForm.cqsbw2scg]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 947px;top: 0px;">
        {{
          dataForm.cqsbw3scg >= 0 && dataForm.cqsbw3scg <= 100
            ? dataForm.cqsbw3scg
            : convt[dataForm.cqsbw3scg]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 737px;top: -30px;">
        {{
          dataForm.cqsbw4scg >= 0 && dataForm.cqsbw4scg <= 100
            ? dataForm.cqsbw4scg
            : convt[dataForm.cqsbw4scg]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 527px;top: -60px;">
        {{
          dataForm.cqsbw5scg >= 0 && dataForm.cqsbw5scg <= 100
            ? dataForm.cqsbw5scg
            : convt[dataForm.cqsbw5scg]
        }}
      </h2>
      <!-- 压载舱可燃气体状态--H2S -->
      <h2 style="color: white;font-size: 24px;position: relative; left: 1473px;top: -270px;">
        {{
          dataForm.cqsbw1ph2s >= 0 && dataForm.cqsbw1ph2s <= 100
            ? dataForm.cqsbw1ph2s
            : convt[dataForm.cqsbw1ph2s]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 1263px;top: -305px;">
        {{
          dataForm.cqsbw2ph2s >= 0 && dataForm.cqsbw2ph2s <= 100
            ? dataForm.cqsbw2ph2s
            : convt[dataForm.cqsbw2ph2s]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 1051px;top: -340px;">
        {{
          dataForm.cqsbw3ph2s >= 0 && dataForm.cqsbw3ph2s <= 100
            ? dataForm.cqsbw3ph2s
            : convt[dataForm.cqsbw3ph2s]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 841px;top: -375px;">
        {{
          dataForm.cqsbw4ph2s >= 0 && dataForm.cqsbw4ph2s <= 100
            ? dataForm.cqsbw4ph2s
            : convt[dataForm.cqsbw4ph2s]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 631px;top: -410px;">
        {{
          dataForm.cqsbw5ph2s >= 0 && dataForm.cqsbw5ph2s <= 100
            ? dataForm.cqsbw5ph2s
            : convt[dataForm.cqsbw5ph2s]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 1471px;top: -255px;">
        {{
          dataForm.cqsbw1sh2s >= 0 && dataForm.cqsbw1sh2s <= 100
            ? dataForm.cqsbw1sh2s
            : convt[dataForm.cqsbw1sh2s]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 1261px;top: -285px;">
        {{
          dataForm.cqsbw2sh2s >= 0 && dataForm.cqsbw2sh2s <= 100
            ? dataForm.cqsbw2sh2s
            : convt[dataForm.cqsbw2sh2s]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 1049px;top: -315px;">
        {{
          dataForm.cqsbw3sh2s >= 0 && dataForm.cqsbw3sh2s <= 100
            ? dataForm.cqsbw3sh2s
            : convt[dataForm.cqsbw3sh2s]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 839px;top: -345px;">
        {{
          dataForm.cqsbw4sh2s >= 0 && dataForm.cqsbw4sh2s <= 100
            ? dataForm.cqsbw4sh2s
            : convt[dataForm.cqsbw4sh2s]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 629px;top: -375px;">
        {{
          dataForm.cqsbw5sh2s >= 0 && dataForm.cqsbw5sh2s <= 100
            ? dataForm.cqsbw5sh2s
            : convt[dataForm.cqsbw5sh2s]
        }}
      </h2>
      <!-- 管路可燃气体状态--甲板喉管 -->
      <h2 style="color: white;font-size: 24px;position: relative; left: 780px;top: -185px;">
        {{
          dataForm.cqsdeckmfoldscg >= 0 && dataForm.cqsdeckmfoldscg <= 100
            ? dataForm.cqsdeckmfoldscg
            : convt[dataForm.cqsdeckmfoldscg]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 780px;top: -125px;">
        {{
          dataForm.cqsdeckmfoldpcg >= 0 && dataForm.cqsdeckmfoldpcg <= 100
            ? dataForm.cqsdeckmfoldpcg
            : convt[dataForm.cqsdeckmfoldpcg]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 880px;top: -240px;">
        {{
          dataForm.cqsdeckmfoldsh2s >= 0 && dataForm.cqsdeckmfoldsh2s <= 100
            ? dataForm.cqsdeckmfoldsh2s
            : convt[dataForm.cqsdeckmfoldsh2s]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 880px;top: -180px;">
        {{
          dataForm.cqsdeckmfoldph2s >= 0 && dataForm.cqsdeckmfoldph2s <= 100
            ? dataForm.cqsdeckmfoldph2s
            : convt[dataForm.cqsdeckmfoldph2s]
        }}
      </h2>
      <!-- 管路可燃气体状态--舱室进口 -->
      <h2 style="color: white;font-size: 24px;position: relative; left: 1055px;top: -295px;">
        {{
          dataForm.cqsuppdeckinscg >= 0 && dataForm.cqsuppdeckinscg <= 100
            ? dataForm.cqsuppdeckinscg
            : convt[dataForm.cqsuppdeckinscg]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 1055px;top: -235px;">
        {{
          dataForm.cqsuppdeckinpcg >= 0 && dataForm.cqsuppdeckinpcg <= 100
            ? dataForm.cqsuppdeckinpcg
            : convt[dataForm.cqsuppdeckinpcg]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 1155px;top: -350px;">
        {{
          dataForm.cqsuppdeckinsh2s >= 0 && dataForm.cqsuppdeckinsh2s <= 100
            ? dataForm.cqsuppdeckinsh2s
            : convt[dataForm.cqsuppdeckinsh2s]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 1155px;top: -290px;">
        {{
          dataForm.cqsuppdeckinph2s >= 0 && dataForm.cqsuppdeckinph2s <= 100
            ? dataForm.cqsuppdeckinph2s
            : convt[dataForm.cqsuppdeckinph2s]
        }}
      </h2>
      <!-- 管路可燃气体状态--空调新风口 -->
      <h2 style="color: white;font-size: 24px;position: relative; left: 1345px;top: -350px;">
        {{
          dataForm.cqsairconcg >= 0 && dataForm.cqsairconcg <= 100
            ? dataForm.cqsairconcg
            : convt[dataForm.cqsairconcg]
        }}
      </h2>
      <h2 style="color: white;font-size: 24px;position: relative; left: 1445px;top: -380px;">
        {{
          dataForm.cqsairconh2s >= 0 && dataForm.cqsairconh2s <= 100
            ? dataForm.cqsairconh2s
            : convt[dataForm.cqsairconh2s]
        }}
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
        // // 泵舱可燃气体状态--可燃气体
        // pumproomtopcg: 0, //泵舱顶部可燃气浓度
        // pumproommidcg: 0, //泵舱中部可燃气浓度
        // pumproombotcg: 0, //泵舱底部可燃气浓度
        // // 泵舱可燃气体状态--H2S
        // pumproomtoph2s: 0, //泵舱顶部H2S浓度
        // pumproommidh2s: 0, //泵舱中部H2S浓度
        // pumproomboth2s: 0, //泵舱底部H2S浓度
        // // 压载舱可燃气体状态--可燃气体
        // cqsbw1pcg: 0,
        // cqsbw1scg: 0,
        // cqsbw2pcg: 0,
        // cqsbw2scg: 0,
        // cqsbw3pcg: 0,
        // cqsbw3scg: 0,
        // cqsbw4pcg: 0,
        // cqsbw4scg: 0,
        // cqsbw5pcg: 0,
        // cqsbw5scg: 0,
        // // 压载舱可燃气体状态--H2S
        // cqsbw1ph2s: 0,
        // cqsbw1sh2s: 0,
        // cqsbw2ph2s: 0,
        // cqsbw2sh2s: 0,
        // cqsbw3ph2s: 0,
        // cqsbw3sh2s: 0,
        // cqsbw4ph2s: 0,
        // cqsbw4sh2s: 0,
        // cqsbw5ph2s: 0,
        // cqsbw5sh2s: 0,
        // // 管路可燃气体状态--甲板喉管
        // cqsdeckmfoldscg: 0, //甲板喉管（右）(可燃气体）
        // cqsdeckmfoldpcg: 0, //甲板喉管（左）(可燃气体）
        // cqsdeckmfoldsh2s: 0, //甲板喉管（右）(H2S）
        // cqsdeckmfoldph2s: 0, //甲板喉管（左）(H2S）
        // // 管路可燃气体状态--舱室进口
        // cqsuppdeckinscg: 0, //舱室进口（右）(可燃气体）
        // cqsuppdeckinpcg: 0, //舱室进口（左）(可燃气体）
        // cqsuppdeckinsh2s: 0, //舱室进口（右）(H2S）
        // cqsuppdeckinph2s: 0, //舱室进口（左）(H2S）
        // // 管路可燃气体状态--空调新风口
        // cqsairconcg: 0, //空调新风口(可燃气体）
        // cqsairconh2s: 0, //空调新风口(H2S）
      },
      intervalId: null,
      online: "离线",
      convt: { 201: "越控", 202: "闭锁", 203: "掉线" },
      nowdate: "",
    };
  },
  components: {
    // echarts
  },

  computed: {
    yxxl() {
      // console.log('this.dataForm.ljyxsj:' + this.dataForm.ljyxsj);
      // console.log('this.yxxl:' + (this.dataForm.ljyxsj / 50000).toFixed(2) * 100);
      //return (this.dataForm.ljyxsj / 5000).toFixed(2) * 100
    },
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
        url: this.appHttp.adornAppUrl("NH426/rtdata/krqtjk"),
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
          if (data.realdataXH.ts == undefined || dt - data.realdataXH.ts > 0) {
            this.dataForm = {};
            this.online = "离线";
          } else {
            this.dataForm = data.realdataXH;
            this.online = "在线";
          }
          //this.dataForm = data.realdataXH;
        } else {
          this.dataForm = {};
          this.online = "离线";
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

      clearInterval(this.videoId); //清除计时器
      this.videoId = null; //设置为null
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
#head426KRQT {
  background: url('~@/img/NH426TitleKrqjk.png');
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
#containKRQTJK426 {
  background: url('~@/img/426KRQTBJKJ.png');
  width: 1650px;
  height: 750px;
  position: relative;
  top: 8%;
  left: 110px;
  background-size: 100% 100%;
}
</style>
