<template>
  <el-dialog
    :title="'外协申请'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="800"
    append-to-body
  >
    <el-form
      :model="dataForm"
      ref="dataForm"
      @keyup.enter.native="dataFormSubmit()"
      label-width="120px"
    >
      <el-row v-if="wxflag">
        <el-col :span="11">
          <el-form-item label="协作工作中心" prop="clCodice">
            <el-select
              v-model="dataForm.clCodice"
              filterable
              clearable
              placeholder="请选择工作中心"
            >
              <el-option
                v-for="item in wclist"
                :key="item.wcno"
                :label="item.wcname"
                :value="item.wcno"
                @click.native="wcClick(item.wcname)"
              >
              </el-option>
            </el-select> </el-form-item
        ></el-col>
        <el-col :span="11">
          <el-form-item label="工作中心编码" prop="wcname">
            <el-tag>{{ dataForm.clCodice }}</el-tag>
          </el-form-item></el-col
        >
      </el-row>
      <el-row>
        <el-col :span="11">
          <el-form-item label="计划出厂时间" prop="stime">
            <el-date-picker
              v-model="dataForm.stime"
              type="date"
              placeholder="选择计划出厂时间"
              value-format="yyyy-MM-dd"
            >
            </el-date-picker> </el-form-item
        ></el-col>
        <el-col :span="11">
          <el-form-item label="计划回厂时间" prop="etime">
            <el-date-picker
              v-model="dataForm.etime"
              type="date"
              placeholder="选择计划回厂时间"
              value-format="yyyy-MM-dd"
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
        :disabled="isSubmitDisable"
        >确定</el-button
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
  name: "addWxTime",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      wclist: [],
      wcname: "",
      deptlist: [],
      dataListLoading: false,
      olddept: "",
      temprow: "",
      wxflag: false,
      dataForm: {
        laid: "",
        stime: "",
        etime: "",
        wxlx: "",
        clCodice: "",
      },
    };
  },
  methods: {
    //处理弹框
    initSet(rrow, lx) {
      //console.log("rrow:" + JSON.stringify(rrow));
      this.visible = true;
      this.dataListLoading = true;
      this.dataListLoading = false;
      this.dataForm.laid = rrow.laId;
      this.dataForm.stime = "";
      this.dataForm.etime = "";
      this.dataForm.wxlx = lx;
      this.temprow = rrow;
      if (lx == "3") {
        //临时外协需要选择外协工作中心
        this.wxflag = true;
      }

      //获取编码下的工作中心
      this.appHttp({
        url: this.appHttp.adornAppUrl("basWorkcenter/getWcByDept"),
        method: "get",
        params: this.appHttp.adornParams({
          deptno: "0470100",
        }),
      }).then(({ data }) => {
        console.log("data:" + JSON.stringify(data));
        if (data && data.code === 40000) {
          this.wclist = data.instance;
        }
      });
    },

    //根据点击，获取工作中心名称
    wcClick(val) {
      this.dataForm.wcname = val;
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
    // 表单提交
    dataFormSubmit() {
      if (
        this.wxflag &&
        (this.dataForm.clCodice == undefined || this.dataForm.clCodice == "")
      ) {
        this.$message.error("请选择外协工作中心后再提交。");
        return;
      }
      if (
        typeof this.dataForm.stime == "undefined" ||
        this.dataForm.stime == ""
      ) {
        this.$message.error("请选择计划出厂时间后再提交。");
        return;
      } else {
        this.dataForm.stime = this.formatData(this.dataForm.stime);
      }
      if (
        typeof this.dataForm.etime == "undefined" ||
        this.dataForm.etime == ""
      ) {
        this.$message.error("请选择计划回厂时间后再提交。");
        return;
      } else {
        this.dataForm.etime = this.formatData(this.dataForm.etime);
      }

      this.isSubmitDisable = true;

      this.appHttp({
        url: this.appHttp.adornAppUrl("manuNX/addwx"),
        method: "post",
        data: this.appHttp.adornParams({
          dataform: this.dataForm,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: "保存成功。",
            type: "success",
            duration: 1500,
          });
          this.visible = false;
          this.$emit("refresh", this.temprow);
          //this.$parent.refresh();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.msg);
        }
      });
      setTimeout(() => {
        this.isSubmitDisable = false;
      }, 500);
    },
  },
};
</script>
