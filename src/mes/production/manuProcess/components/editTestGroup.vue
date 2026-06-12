<template>
  <el-dialog
    :title="'指定检验组和计划时间'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="850"
    append-to-body
  >
    <el-form
      :model="dataForm"
      :rules="dataRule"
      ref="dataForm"
      @keyup.enter.native="dataFormSubmit()"
      label-width="150px"
    >
      <el-row>
        <el-col :span="11">
          <el-form-item label="检验组" prop="checkGroup">
            <el-select
              v-model="dataForm.testgroupno"
              filterable
              clearable
              placeholder="请选择检验组"
            >
              <el-option
                v-for="item in cklist"
                :key="item.testgroupno"
                :label="item.testgroupname"
                :value="item.testgroupno"
                @click.native="ckClick(item.testgroupname)"
              >
              </el-option>
            </el-select> </el-form-item
        ></el-col>
        <el-col :span="11">
          <el-form-item label="检验组编码" prop="testgroupno">
            <el-tag>{{ dataForm.testgroupno }}</el-tag>
          </el-form-item></el-col
        >
      </el-row>
      <el-row>
        <el-col :span="11">
          <el-form-item label="计划开始时间" prop="laDtinprv">
            <el-date-picker
              v-model="dataForm.laDtinprv"
              type="datetime"
              placeholder="选择日期时间"
              :default-time="['08:00:00']"
              @change="changeStime"
            >
            </el-date-picker> </el-form-item
        ></el-col>
        <el-col :span="11">
          <el-form-item label="计划结束时间" prop="laDtfiprv">
            <el-date-picker
              v-model="dataForm.laDtfiprv"
              type="datetime"
              placeholder="选择日期时间"
              @change="changeEtime"
            >
            </el-date-picker> </el-form-item
        ></el-col>
      </el-row>
    </el-form>

    <span slot="footer" class="dialog-footer">
      <el-button
        type="primary"
        icon="el-icon-receiving"
        @click="dataFormSubmit()"
        >保存</el-button
      >
      <el-button
        type="primary"
        icon="el-icon-circle-close"
        @click="visible = false"
        >关闭</el-button
      >
    </span>
  </el-dialog>
</template>
​
<script>
export default {
  name: "editTestGroup",
  data() {
    return {
      visible: false,
      cklist: [],
      dataListLoading: false,
      userInfo: "",
      dataForm: {
        laid: "",
        testgroupno: "",
        testgroupname: "",
        laDtinprv: "",
        laDtfiprv: "",
        degs: 0,
        sl: 1,
        laStatus: "",
      },
      dataRule: {
        testgroupno: [
          { required: true, message: "检验组不能为空", trigger: "blur" },
        ],
        laDtinprv: [
          { required: true, message: "计划开始时间不能为空", trigger: "blur" },
        ],
        laDtfiprv: [
          { required: true, message: "计划结束时间不能为空", trigger: "blur" },
        ],
      },
    };
  },
  methods: {
    //处理弹框
    initSet(rrow) {
      // console.log("sessionStorage:" + JSON.stringify(sessionStorage));
      this.visible = true;
      this.dataListLoading = true;
      this.dataForm.laid = rrow.laId;
      this.dataListLoading = false;
      this.dataForm.testgroupno = rrow.tsnum;
      this.dataForm.laDtinprv = rrow.laDtinprv;
      this.dataForm.laDtfiprv = rrow.laDtfiprv;
      this.dataForm.testgroupname = rrow.ckname;
      this.dataForm.degs = rrow.cpRaTime;
      this.dataForm.sl = rrow.laQntprv;
      this.dataForm.laStatus = rrow.laStatus;
      //获取检验组信息
      this.cklist = [];
      this.appHttp({
        url: this.appHttp.adornAppUrl("manuProcess/ckInfo"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          var ck = {
            testgroupno: "0",
            testgroupname: "---请选择---",
          };
          this.cklist.push(ck);
          this.cklist = this.cklist.concat(data.ckList);
        }
      });
    },

    //根据点击，获取检验组名称
    ckClick(val) {
      this.dataForm.testgroupname = val;
    },

    //表单校验是否通过
    isValidate() {
      let isV = true;
      if (this.$refs["dataForm"] != undefined) {
        this.$refs["dataForm"].validate((valid) => {
          isV = valid;
        });
      }
      return isV;
    },

    //JS代码格式化时间类型
    formatData(value) {
      if (value != null && value != "") {
        var dt = new Date(value);
        var y = dt.getFullYear();
        var m = dt.getMonth() + 1;
        var d = dt.getDate();
        var hh = dt.getHours();
        var mm = dt.getMinutes();
        var ss = dt.getSeconds();
        if (m < 10) m = "0" + m;
        if (d < 10) d = "0" + d;
        return y + "-" + m + "-" + d + " " + hh + ":" + mm + ":" + ss;
      }
    },

    //点击开始时间，校验并计算结束时间
    changeStime() {
      console.log("点击开始时间");
      var curTime = new Date();
      var stime = new Date(this.dataForm.laDtinprv);
      var diff =
        (new Date(this.dataForm.laDtinprv) - new Date()) / (1000 * 3600 * 24);

      if (stime.getTime() < curTime.getTime()) {
        var msg = "计划开始时间不能小于当前时间!";
        this.$message.warning(msg);
        this.dataForm.laDtinprv = this.formatData(
          curTime.setMinutes(curTime.getMinutes() + 60)
        );
      } else if (this.dataForm.laStatus == "10" && diff > 7) {
        var msg = "任务已计划,计划开始时间应在7天之内!";
        this.$message.warning(msg);
        this.dataForm.laDtinprv = this.formatData(
          curTime.setMinutes(curTime.getMinutes() + 60)
        );
      }
      this.getEtime();
    },

    //点击结束时间，校验并计算开始时间
    changeEtime() {
      console.log("点击结束时间，校验并计算开始时间");
      var stime = new Date(this.dataForm.laDtinprv);
      var etime = new Date(this.dataForm.laDtfiprv);
      //修改了计划结束时间
      if (stime.getTime() > etime.getTime()) {
        var msg =
          "计划结束时间不能早于计划开始时间!stime:" + stime + ",etime:" + etime;
        this.$message.warning(msg);
        this.getEtime();
      } else {
        this.getStime();
      }
    },

    //八小时工作制 8:00-12:00 13:30-17:30
    //根据计划开始时间，定额工时和数量计算计划结束时间
    getEtime() {
      //转换为日期格式
      var d_stime = new Date(this.dataForm.laDtinprv);
      var d_etime = d_stime;
      //获取小时数
      var s_hour = d_stime.getHours();
      //获取分
      var s_min = d_stime.getMinutes();
      //当天剩余工作分钟数

      var degh = this.dataForm.degs;
      var sl = this.dataForm.sl;
      if (typeof degh == "undefined") {
        degh = 0;
      } else {
        degh = degh * sl * 60;
      }
      //一天工作时间=8*60，先确定天数
      var d = parseInt(degh / 480);
      d_etime.setDate(d_etime.getDate() + d);
      //剩余的分钟数
      var mins = degh % 480;
      //当天剩余工作时长-分钟
      var leftMins = 0;
      //当天上午剩余工作时长-分钟
      var AmleftMin = 0;

      if (s_hour < 8) {
        AmleftMin = 240;
        leftMins = 480;
      } else if (s_hour > 7 && s_hour < 12) {
        AmleftMin = (12 - s_hour) * 60 - s_min;
        leftMins = AmleftMin + 240;
      } else if (s_hour == 12 || (s_hour == 13 && s_min < 31)) {
        AmleftMin = 0;
        leftMins = 240;
      } else if (
        (s_hour > 13 && s_hour < 17) ||
        (s_hour == 13 && s_min > 29) ||
        (s_hour == 17 && s_min < 31)
      ) {
        AmleftMin = 0;
        leftMins = (17 - s_hour) * 60 + 30 - s_min;
      } else {
        AmleftMin = 0;
        leftMins = 0;
      }
      //如果当天剩余工作时长<任务剩余分钟数，则日期＋1天,剩余分钟数从第二天8点开始算
      if (leftMins < mins) {
        var subMins = mins - leftMins;
        d_etime.setDate(d_etime.getDate() + 1);
        d_etime.setHours(8);
        d_etime.setSeconds(0);
        d_etime.setMilliseconds(0);
        if (subMins < 240) {
          //第二天上午结束
          d_etime.setMinutes(subMins);
        } else {
          //第二天下午结束
          d_etime.setMinutes(subMins + 90);
        }
      } else {
        //当天计划结束
        if (mins <= AmleftMin) {
          //上午结束
          if (s_hour < 8) {
            //最早8点开始
            d_etime.setHours(8);
            d_etime.setMinutes(mins);
            d_etime.setSeconds(0);
            d_etime.setMilliseconds(0);
          } else {
            d_etime.setMinutes(d_etime.getMinutes() + mins);
          }
        } else {
          //下午结束
          d_etime.setMinutes(d_etime.getMinutes() + mins);
        }
      }
      this.dataForm.laDtfiprv = this.formatData(d_etime);
    },

    //八小时工作制 8:00-12:00 13:30-17:30
    //根据计划完成时间，定额工时和数量计算计划开始时间
    getStime() {
      //转换为日期格式
      var d_etime = new Date(this.dataForm.laDtfiprv);
      var d_stime = d_etime;
      //获取小时数
      var e_hour = d_etime.getHours();
      //获取分
      var e_min = d_etime.getMinutes();
      //当天剩余工作分钟数

      var degh = this.dataForm.degs;
      var sl = this.dataForm.sl;
      if (typeof degh == "undefined") {
        degh = 0;
      } else {
        degh = degh * sl * 60;
      }
      //一天工作时间=8*60，先确定天数
      var d = parseInt(degh / 480);
      d_stime.setDate(d_stime.getDate() - d);
      console.log("d_stime:" + this.formatData(d_stime));
      //剩余的分钟数
      var mins = degh % 480;
      //当天剩余工作时长-分钟
      var leftMins = 0;
      //当天下午剩余工作时长-分钟
      var PmleftMin = 0;

      if (e_hour < 8) {
        PmleftMin = 0;
        leftMins = 0;
      } else if (e_hour > 7 && e_hour < 12) {
        PmleftMin = 0;
        leftMins = (e_hour - 8) * 60 + e_min;
      } else if (e_hour == 12 || (e_hour == 13 && e_min < 31)) {
        PmleftMin = 0;
        leftMins = 240;
      } else if (
        (e_hour > 13 && e_hour < 17) ||
        (e_hour == 13 && e_hour > 30) ||
        (e_hour == 17 && e_hour < 31)
      ) {
        PmleftMin = (e_hour - 13) * 60 - 30 + e_min;
        leftMins = PmleftMin + 240;
      } else {
        PmleftMin = 240;
        leftMins = 480;
      }
      //如果当天剩余工作时长<任务剩余分钟数，则日期-1天,剩余分钟数从前一天下午17:30开始算
      if (leftMins < mins) {
        var subMins = mins - leftMins;
        d_stime.setDate(d_stime.getDate() - 1);
        d_stime.setHours(17);
        d_stime.setMinutes(30);
        d_stime.setSeconds(0);
        d_stime.setMilliseconds(0);
        if (subMins < 240) {
          //前一天下午开始
          d_stime.setMinutes(d_stime.getMinutes() - subMins);
        } else {
          //前一天上午开始
          d_stime.setMinutes(d_stime.getMinutes() - subMins - 90);
        }
      } else {
        //当天计划开始
        if (mins < PmleftMin) {
          //下午开始
          if (e_hour > 18 || (e_hour == 17 && e_min > 30)) {
            //最晚17:30点开始
            d_stime.setHours(17);
            d_stime.setMinutes(30 - mins);
            d_stime.setSeconds(0);
            d_stime.setMilliseconds(0);
          } else {
            d_stime.setMinutes(d_stime.getMinutes() - mins);
          }
        } else {
          //上午开始
          if (e_hour > 12) {
            d_stime.setMinutes(d_stime.getMinutes() - mins - 90);
          } else {
            d_stime.setMinutes(d_stime.getMinutes() - mins);
          }
        }
      }
      this.dataForm.laDtinprv = this.formatData(d_stime);
      var dt = new Date();
      if (dt.getTime() > d_stime.getTime()) {
        var msg = "计划开始时间小于当前时间!";
        this.$message.warning(msg);
      }
    },

    // 表单提交
    dataFormSubmit() {
      if (
        typeof this.dataForm.testgroupno == "undefined" ||
        this.dataForm.testgroupno == "0"
      ) {
        this.$message.error("请选择检验组后再提交。");
        return;
      }
      if (
        typeof this.dataForm.laDtinprv == "undefined" ||
        this.dataForm.laDtinprv == ""
      ) {
        this.$message.error("请选择计划开始时间再提交。");
        return;
      }
      if (
        typeof this.dataForm.laDtfiprv == "undefined" ||
        this.dataForm.laDtfiprv == ""
      ) {
        this.$message.error("请选择计划结束时间再提交。");
        return;
      }
      console.log("this.dataForm:" + JSON.stringify(this.dataForm));
      //保存到数据库
      this.appHttp({
        url: this.appHttp.adornAppUrl("WsProcessTemp/upTimeInfo"),
        method: "get",
        params: this.appHttp.adornParams({
          id: this.dataForm.laid,
          planstime: this.formatData(this.dataForm.laDtinprv),
          planetime: this.formatData(this.dataForm.laDtfiprv),
          ckno: this.dataForm.testgroupno,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.visible = false;
          this.$emit("refresh", this.dataForm);
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
    },
  },
};
</script>
