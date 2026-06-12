<template>
  <!-- <div id="building1" style="width: 1840px; height: 1080px"> -->
  <div id="building426">
    <!-- 界面最顶部名称显示  -->
    <div id="head426SB">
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

    <!-- 货油泵设备状态点位名称及点位实时数据显示  -->

    <div id="containSBKJ426">
      <el-form class="change postion">
        <el-form-item>
          <h1 class="title">SLOPP泵</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">转速</span>
          </span>
          <div class="test">{{ dataForm.p6pumpspeed }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">电流</span>
          </span>
          <div class="test">{{ dataForm.p6pumpcurrent }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">功率</span>
          </span>
          <div class="test">{{ dataForm.p6pumppower }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">出口压力</span>
          </span>
          <div class="test">{{ dataYWB.sloppboutp }}&nbsp;bar</div>
        </el-form-item>
      </el-form>

      <el-form class="change positionfive">
        <el-form-item>
          <h1 class="title">COT5P舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">转速</span>
          </span>
          <div class="test">{{ dataForm.p5pumpspeed }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">电流</span>
          </span>
          <div class="test">{{ dataForm.p5pumpcurrent }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">功率</span>
          </span>
          <div class="test">{{ dataForm.p5pumppower }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">出口压力</span>
          </span>
          <div class="test">{{ dataYWB.p5boutp }}&nbsp;bar</div>
        </el-form-item>
      </el-form>

      <el-form class="change positionfour">
        <el-form-item>
          <h1 class="title">COT4P舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">转速</span>
          </span>
          <div class="test">{{ dataForm.p4pumpspeed }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">电流</span>
          </span>
          <div class="test">{{ dataForm.p4pumpcurrent }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">功率</span>
          </span>
          <div class="test">{{ dataForm.p4pumppower }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">出口压力</span>
          </span>
          <div class="test">{{ dataYWB.p4boutp }}&nbsp;bar</div>
        </el-form-item>
      </el-form>

      <el-form class="change postionthree">
        <el-form-item>
          <h1 class="title">COT3P舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">转速</span>
          </span>
          <div class="test">{{ dataForm.p3pumpspeed }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">电流</span>
          </span>
          <div class="test">{{ dataForm.p3pumpcurrent }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">功率</span>
          </span>
          <div class="test">{{ dataForm.p3pumppower }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">出口压力</span>
          </span>
          <div class="test">{{ dataYWB.p3boutp }}&nbsp;bar</div>
        </el-form-item>
      </el-form>

      <el-form class="change postiontwo">
        <el-form-item>
          <h1 class="title">COT2P舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">转速</span>
          </span>
          <div class="test">{{ dataForm.p2pumpspeed }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">电流</span>
          </span>
          <div class="test">{{ dataForm.p2pumpcurrent }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">功率</span>
          </span>
          <div class="test">{{ dataForm.p2pumppower }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">出口压力</span>
          </span>
          <div class="test">{{ dataYWB.p2boutp }}&nbsp;bar</div>
        </el-form-item>
      </el-form>

      <el-form class="change postionone">
        <el-form-item>
          <h1 class="title">COT1P舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">转速</span>
          </span>
          <div class="test">{{ dataForm.p1pumpspeed }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">电流</span>
          </span>
          <div class="test">{{ dataForm.p1pumpcurrent }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">功率</span>
          </span>
          <div class="test">{{ dataForm.p1pumppower }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">出口压力</span>
          </span>
          <div class="test">{{ dataYWB.p1boutp }}&nbsp;bar</div>
        </el-form-item>
      </el-form>

      <el-form class="change postionbottom">
        <el-form-item>
          <h1 class="title">SLOPS舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">转速</span>
          </span>
          <div class="test">{{ dataForm.s6pumpspeed }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">电流</span>
          </span>
          <div class="test">{{ dataForm.s6pumpcurrent }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">功率</span>
          </span>
          <div class="test">{{ dataForm.s6pumppower }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">出口压力</span>
          </span>
          <div class="test">{{ dataYWB.slopsboutp }}&nbsp;bar</div>
        </el-form-item>
      </el-form>

      <el-form class="change postionbottomfive">
        <el-form-item>
          <h1 class="title">COT5S舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">转速</span>
          </span>
          <div class="test">{{ dataForm.s5pumpspeed }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">电流</span>
          </span>
          <div class="test">{{ dataForm.s5pumpcurrent }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">功率</span>
          </span>
          <div class="test">{{ dataForm.s5pumppower }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">出口压力</span>
          </span>
          <div class="test">{{ dataYWB.s5boutp }}&nbsp;bar</div>
        </el-form-item>
      </el-form>

      <el-form class="change postionbottomfour">
        <el-form-item>
          <h1 class="title">COT4S舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">转速</span>
          </span>
          <div class="test">{{ dataForm.s4pumpspeed }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">电流</span>
          </span>
          <div class="test">{{ dataForm.s4pumpcurrent }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">功率</span>
          </span>
          <div class="test">{{ dataForm.s4pumppower }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">出口压力</span>
          </span>
          <div class="test">{{ dataYWB.s4boutp }}&nbsp;bar</div>
        </el-form-item>
      </el-form>

      <el-form class="change postionbottomthree">
        <el-form-item>
          <h1 class="title">COT3S舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">转速</span>
          </span>
          <div class="test">{{ dataForm.s3pumpspeed }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">电流</span>
          </span>
          <div class="test">{{ dataForm.s3pumpcurrent }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">功率</span>
          </span>
          <div class="test">{{ dataForm.s3pumppower }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">出口压力</span>
          </span>
          <div class="test">{{ dataYWB.s3boutp }}&nbsp;bar</div>
        </el-form-item>
      </el-form>

      <el-form class="change postionbottomtwo">
        <el-form-item>
          <h1 class="title">COT2S舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">转速</span>
          </span>
          <div class="test">{{ dataForm.s2pumpspeed }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">电流</span>
          </span>
          <div class="test">{{ dataForm.s2pumpcurrent }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">功率</span>
          </span>
          <div class="test">{{ dataForm.s2pumppower }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">出口压力</span>
          </span>
          <div class="test">{{ dataYWB.s2boutp }}&nbsp;bar</div>
        </el-form-item>
      </el-form>

      <el-form class="change postionbottomone">
        <el-form-item>
          <h1 class="title">COT1S舱室</h1>
          <h1>&nbsp;</h1>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">转速</span>
          </span>
          <div class="test">{{ dataForm.s1pumpspeed }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">电流</span>
          </span>
          <div class="test">{{ dataForm.s1pumpcurrent }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">功率</span>
          </span>
          <div class="test">{{ dataForm.s1pumppower }}&nbsp;%</div>
        </el-form-item>
        <el-form-item>
          <span slot="label">
            <span class="testleft">出口压力</span>
          </span>
          <div class="test">{{ dataYWB.s1boutp }}&nbsp;bar</div>
        </el-form-item>
      </el-form>
    </div>

    <div id="btm426">
      <!-- <img  :src="AlarmInfoCheckImg" id="btnBJCX424" title="报警信息查询" v-on:click ="BJCXClick" />
        <img  :src="HistoryDataCheckImg" id="btnLSCX424" title="历史数据查询" v-on:click = "LSCXClick"/> -->
      <!-- <div id="btm426-1">
        <el-button  style="color: black;font-size: 16px;width: 130px;height: 35px;background-color: lightskyblue;" round @click="handle()">历史数据查询</el-button>
        <el-button  style="color: black;font-size: 16px;width: 130px;height: 35px;background-color: lightskyblue;" round @click="handle1()">报警信息查询</el-button>
       </div> -->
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
      dataForm: {},
      dataYWB: {},
      intervalId: null,
      online: "离线",
      nowdate: "",
    };
  },

  created() {
    this.dataRefresh();
  },
  mounted() {
    this.nowTimes();
  },

  components: {
    // echarts
  },

  methods: {
    handle() { },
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
      }, 2000);
    },

    getDataList() {
      this.dataListLoading = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("NH426/rtdata/sbjk"),
        method: "get",
        params: this.appHttp.adornParams({
          current: this.current,
          size: this.size,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          console.log("data:" + JSON.stringify(data));
          //20小时内算在线
          var dt = Math.round(new Date()) - 20 * 60 * 60 * 1000;
          //console.log("dt:" + dt);
          if (
            data.realdataSJB.ts == undefined ||
            dt - data.realdataSJB.ts > 0
          ) {
            //离线
            this.dataForm = {};
            this.dataYWB = {};
            this.online = "离线";
          } else {
            //在线
            this.dataForm = data.realdataSJB;
            this.dataYWB = data.realdataYWB;
            this.online = "在线";
          }
        } else {
          this.dataForm = {};
          this.dataYWB = {};
          this.online = "离线";
        }
        this.dataListLoading = false;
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
#head426SB {
  background: url('~@/img/NH426TitleSBZT.png');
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
#containSBKJ426 {
  background: url('~@/img/kuang.png');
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
  margin-bottom: 25px;
}

.testleft {
  font-size: 24px;
  color: #fff;
  margin-bottom: 25px;
}

.change {
  overflow: hidden;
  float: left;
  position: relative;
  width: 260px;
}

.postion {
  left: 5.1%;
  top: 20%;
}

.positionfive {
  left: 7.3%;
  top: 20%;
}

.positionfour {
  left: 9.5%;
  top: 20%;
}

.postionthree {
  left: 11.9%;
  top: 20%;
}

.postiontwo {
  left: 14.3%;
  top: 20%;
}

.postionone {
  left: 16.4%;
  top: 20%;
}

.postionbottom {
  left: 5.1%;
  top: 21%;
  clear: both;
}

.postionbottomfive {
  left: 7.3%;
  top: 21%;
}

.postionbottomfour {
  left: 9.5%;
  top: 21%;
}

.postionbottomthree {
  left: 11.9%;
  top: 21%;
}

.postionbottomtwo {
  left: 14.3%;
  top: 21%;
}

.postionbottomone {
  left: 16.4%;
  top: 21%;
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
