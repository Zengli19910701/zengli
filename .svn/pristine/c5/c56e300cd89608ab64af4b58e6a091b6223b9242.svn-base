<template>
  <div style="display: flex;">
    <!-- 舵机左 -->
    <div style="flex: 1;height: 1050px;margin-right: 10px;margin-top: 20px">
      <h1 style="color: #FFF;width: 100%;background-color: #177cb0;border-radius: 15px;text-align: center;margin-top: 10px;">NO.1舵机（左）</h1>
      <div style="display: flex;padding-top: 20px;background-color: #8bcfe5;margin: 10px 0;border-radius: 15px">
        <div style="flex: 1;">
          <label>舵角控制失效<span style="margin-right: 150px;float: right;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{dataP11.zydj027}}
              </span></span></label><br>
          <label>操舵指令<span style="margin-right: 150px;float: right;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataP11.zydj068).toFixed(2) }}°
              </span></span></label><br>
        </div>
        <div style="flex: 1;">
          <label>实时舵角<span style="margin-right: 150px;float: right;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataP11.zydj066).toFixed(2) }}°
              </span></span></label><br>
          <label>转舵速度<span style="margin-right: 150px;float: right;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataP11.zydj067).toFixed(2) }}°/s
              </span></span></label><br>
        </div>
      </div>

      <div style="display: flex;">
        <!-- P11泵 -->
        <div style="flex: 1;height: 770px;margin-right: 10px;border-radius: 15px;">
          <h2 style="color: #FFF;width: 100%;background-color: #177cb0;border-radius: 15px;text-align: center;margin-top: 10px;">P11泵</h2>
          <div style="padding-left: 20px;background-color: #8bcfe5;margin: 10px 0;border-radius: 15px;padding-top: 10px;">
            <label>滤器堵塞<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP11.zydj005)}}
                </span></span></label><br>
            <label>油箱低液位<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP11.zydj006)}}
                </span></span></label><br>
            <label>电机断相<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP11.zydj010)}}
                </span></span></label><br>
            <label>电机过载<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP11.zydj009)}}
                </span></span></label><br>
            <label>变频器故障<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP11.zydj011)}}
                </span></span></label><br>
            <label>控制电源故障<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP11.zydj008)}}
                </span></span></label><br>
            <label>主电源故障<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP11.zydj007)}}
                </span></span></label><br>
            <label>运行状态<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP11.zydj015)}}
                </span></span></label><br>
            <label>A/B口工作压力<span style="margin-right: 90px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP11.zydj047).toFixed(2)+'/'+(dataP11.zydj048).toFixed(2) }}MPa
                </span></span></label><br>
            <label>液压油温<span style="margin-right: 120px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP11.zydj039).toFixed(2) }}℃
                </span></span></label><br>
            <label>电机电流<span style="margin-right: 120px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP11.zydj043*0.01).toFixed(2) }}A
                </span></span></label><br>
            <label>U绕组温度<span style="margin-right: 120px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP11.zydj040).toFixed(2) }}℃
                </span></span></label><br>
            <label>V绕组温度<span style="margin-right: 120px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP11.zydj041).toFixed(2) }}℃
                </span></span></label><br>
            <label>W绕组温度<span style="margin-right: 120px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP11.zydj042).toFixed(2) }}℃
                </span></span></label><br>
          </div>
        </div>

        <!-- P12泵 -->
        <div style="flex: 1;height: 770px;border-radius: 15px;">
          <h2 style="color: #FFF;width: 100%;background-color: #177cb0;border-radius: 15px;text-align: center;margin-top: 10px;">P12泵</h2>
          <div style="padding-left: 20px;background-color: #8bcfe5;margin: 10px 0;border-radius: 15px;padding-top: 10px;">
            <label>滤器堵塞<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP12.zydj016)}}
                </span></span></label><br>
            <label>油箱低液位<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP12.zydj017)}}
                </span></span></label><br>
            <label>电机断相<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP12.zydj021)}}
                </span></span></label><br>
            <label>电机过载<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP12.zydj020)}}
                </span></span></label><br>
            <label>变频器故障<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP12.zydj022)}}
                </span></span></label><br>
            <label>控制电源故障<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP12.zydj019)}}
                </span></span></label><br>
            <label>主电源故障<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP12.zydj018)}}
                </span></span></label><br>
            <label>运行状态<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP12.zydj026)}}
                </span></span></label><br>
            <label>A/B口工作压力<span style="margin-right: 90px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP12.zydj059).toFixed(2)+'/'+(dataP12.zydj060).toFixed(2) }}MPa
                </span></span></label><br>
            <label>液压油温<span style="margin-right: 120px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP12.zydj051).toFixed(2) }}℃
                </span></span></label><br>
            <label>电机电流<span style="margin-right: 120px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP12.zydj055*0.01).toFixed(2) }}A
                </span></span></label><br>
            <label>U绕组温度<span style="margin-right: 120px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP12.zydj052).toFixed(2) }}℃
                </span></span></label><br>
            <label>V绕组温度<span style="margin-right: 120px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP12.zydj053).toFixed(2) }}℃
                </span></span></label><br>
            <label>W绕组温度<span style="margin-right: 120px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP12.zydj054).toFixed(2) }}℃
                </span></span></label><br>
          </div>
        </div>

      </div>
    </div>
    <!-- 舵机右 -->
    <div style="flex: 1;height: 1050px;margin-right: 10px;margin-top: 20px">
      <h1 style="color: #FFF;width: 100%;background-color: #177cb0;border-radius: 15px;text-align: center;margin-top: 10px;">NO.2舵机（右）</h1>
      <div style="display: flex;padding-top: 20px;background-color: #8bcfe5;margin: 10px 0;border-radius: 15px">
        <div style="flex: 1;">
          <label>舵角控制失效<span style="margin-right: 150px;float: right;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{dataP21.zydj027}}
              </span></span></label><br>
          <label>操舵指令<span style="margin-right: 150px;float: right;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataP21.zydj068).toFixed(2) }}°
              </span></span></label><br>
        </div>
        <div style="flex: 1;">
          <label>实时舵角<span style="margin-right: 150px;float: right;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataP21.zydj066).toFixed(2) }}°
              </span></span></label><br>
          <label>转舵速度<span style="margin-right: 150px;float: right;">
              <span v-if="online == '离线'">N</span>
              <span v-if="online == '在线'">
                {{ (dataP21.zydj067).toFixed(2) }}°/s
              </span></span></label><br>
        </div>
      </div>

      <div style="display: flex;">
        <!-- P21泵 -->
        <div style="flex: 1;height: 770px;margin-right: 10px;border-radius: 15px;">
          <h2 style="color: #FFF;width: 100%;background-color: #177cb0;border-radius: 15px;text-align: center;margin-top: 10px;">P21泵</h2>
          <div style="padding-left: 20px;background-color: #8bcfe5;margin: 10px 0;border-radius: 15px;padding-top: 10px;">
            <label>滤器堵塞<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP21.zydj005)}}
                </span></span></label><br>
            <label>油箱低液位<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP21.zydj006)}}
                </span></span></label><br>
            <label>电机断相<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP21.zydj010)}}
                </span></span></label><br>
            <label>电机过载<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP21.zydj009)}}
                </span></span></label><br>
            <label>变频器故障<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP21.zydj011)}}
                </span></span></label><br>
            <label>控制电源故障<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP21.zydj008)}}
                </span></span></label><br>
            <label>主电源故障<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP21.zydj007)}}
                </span></span></label><br>
            <label>运行状态<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP21.zydj015)}}
                </span></span></label><br>
            <label>A/B口工作压力<span style="margin-right: 90px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP21.zydj047).toFixed(2)+'/'+(dataP21.zydj048).toFixed(2) }}MPa
                </span></span></label><br>
            <label>液压油温<span style="margin-right: 120px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP21.zydj039).toFixed(2) }}℃
                </span></span></label><br>
            <label>电机电流<span style="margin-right: 120px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP21.zydj043*0.01).toFixed(2) }}A
                </span></span></label><br>
            <label>U绕组温度<span style="margin-right: 120px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP21.zydj040).toFixed(2) }}℃
                </span></span></label><br>
            <label>V绕组温度<span style="margin-right: 120px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP21.zydj041).toFixed(2) }}℃
                </span></span></label><br>
            <label>W绕组温度<span style="margin-right: 120px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP21.zydj042).toFixed(2) }}℃
                </span></span></label><br>
          </div>
        </div>

        <!-- P22泵 -->
        <div style="flex: 1;height: 770px;border-radius: 15px;">
          <h2 style="color: #FFF;width: 100%;background-color: #177cb0;border-radius: 15px;text-align: center;margin-top: 10px;">P22泵</h2>
          <div style="padding-left: 20px;background-color: #8bcfe5;margin: 10px 0;border-radius: 15px;padding-top: 10px;">
            <label>滤器堵塞<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP22.zydj016)}}
                </span></span></label><br>
            <label>油箱低液位<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP22.zydj017)}}
                </span></span></label><br>
            <label>电机断相<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP22.zydj021)}}
                </span></span></label><br>
            <label>电机过载<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP22.zydj020)}}
                </span></span></label><br>
            <label>变频器故障<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP22.zydj022)}}
                </span></span></label><br>
            <label>控制电源故障<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP22.zydj019)}}
                </span></span></label><br>
            <label>主电源故障<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP22.zydj018)}}
                </span></span></label><br>
            <label>运行状态<span style="margin-right: 150px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP22.zydj026)}}
                </span></span></label><br>
            <label>A/B口工作压力<span style="margin-right: 90px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP22.zydj059).toFixed(2)+'/'+(dataP22.zydj060).toFixed(2) }}MPa
                </span></span></label><br>
            <label>液压油温<span style="margin-right: 120px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP22.zydj051).toFixed(2) }}℃
                </span></span></label><br>
            <label>电机电流<span style="margin-right: 120px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP22.zydj055*0.01).toFixed(2) }}A
                </span></span></label><br>
            <label>U绕组温度<span style="margin-right: 120px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP22.zydj052).toFixed(2) }}℃
                </span></span></label><br>
            <label>V绕组温度<span style="margin-right: 120px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP22.zydj053).toFixed(2) }}℃
                </span></span></label><br>
            <label>W绕组温度<span style="margin-right: 120px;float: right;">
                <span v-if="online == '离线'">N</span>
                <span v-if="online == '在线'">
                  {{ (dataP22.zydj054).toFixed(2) }}℃
                </span></span></label><br>
          </div>
        </div>

      </div>
    </div>

  </div>
</template>

<script>
export default {
  data() {
    return {
      dataP11: {},
      dataP12: {},
      dataP21: {},
      dataP22: {},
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
        url: this.appHttp.adornAppUrl("BC/realData"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //20小时内算在线
          var dt = Math.round(new Date()) - 20 * 60 * 60 * 1000;
          //console.log("data:" + JSON.stringify(data));
          //根据时间戳 判断是否在线
          if (
            data.realdataP11.ts == undefined || dt - data.realdataP11.ts > 0
          ) {
            this.online = "离线";
          } else {
            this.dataP11 = data.realdataP11;
            this.dataP12 = data.realdataP12;
            this.dataP21 = data.realdataP21;
            this.dataP22 = data.realdataP22;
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

<style scoped lang="less">
label {
  display: block;
  font-size: 20px;
  margin-left: 20px;
  margin-bottom: 10px;
}
</style>