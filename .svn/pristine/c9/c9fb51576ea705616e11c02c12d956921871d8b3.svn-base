<template>
  <el-dialog
    :title="'强制完工'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="800"
    append-to-body
  >
    <el-form
      :model="dataForm"
      ref="dataForm"
      @keyup.enter.native="dataFormSubmit()"
      label-width="180px"
    >
      <el-row>
        <el-col :span="11">
          <el-form-item label="工作中心" prop="clCodice">
            <el-select
              v-model="dataForm.clCodice"
              filterable
              clearable
              placeholder="请选择工作中心"
              @change="wcSelected"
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
          <el-form-item label="设备名称" prop="maCodice">
            <el-select
              v-model="dataForm.maCodice"
              filterable
              clearable
              placeholder="请选择设备"
            >
              <el-option
                v-for="item in devlist"
                :key="item.devnum"
                :label="item.devbm"
                :value="item.devnum"
                @click.native="devClick(item.devbm)"
              >
              </el-option>
            </el-select> </el-form-item
        ></el-col>
        <el-col :span="11">
          <el-form-item label="设备编码" prop="devname">
            <el-tag>{{ dataForm.maCodice }}</el-tag>
          </el-form-item></el-col
        >
      </el-row>
    </el-form>

    <span slot="footer" class="dialog-footer">
      <el-button
        type="primary"
        icon="el-icon-receiving"
        @click="dataFormSubmit()"
        :disabled="isSubmitDisable"
        >强制完工</el-button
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
  name: "AisetDevInfo",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      laid: "",
      wclist: [],
      devlist: [],
      ty: "0",
      dataListLoading: false,
      userInfo: "",
      dataForm: {
        laid: "",
        clCodice: "",
        wcname: "",
        maCodice: "",
        devbm: "",
      },
    };
  },
  methods: {
    //处理弹框
    initSet(rrow, wclist) {
      // console.log("sessionStorage:" + JSON.stringify(sessionStorage));
      this.visible = true;
      this.dataListLoading = true;
      this.laid = rrow.laId;
      this.wclist = wclist;
      this.dataListLoading = false;

      this.dataForm.clCodice = "";
      this.dataForm.wcname = "";
      this.dataForm.maCodice = "";
      this.dataForm.devbm = "";

      this.dataForm.laid = rrow.laId;
      this.dataForm.clCodice = rrow.clCodice;
      this.dataForm.wcname = rrow.wcname;
      this.dataForm.maCodice = rrow.maCodice;
      this.dataForm.devbm = rrow.devbm;
      this.wcSelected();

      //如果工序部门为电气、综合、钢构即'00500'、'00800'2个部门,工时自动报工到设备第一个人
      if (rrow.departmentno == "00500" || rrow.departmentno == "00800") {
        this.ty = "1";
      } else {
        this.ty = "0";
      }
    },

    //点击工作中心后，根据工作中心获取设备信息
    wcSelected() {
      this.devlist = [];
      //获取工作中心下的设备信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("manuProcess/devInfoByWC"),
        method: "get",
        params: this.appHttp.adornParams({
          wcnum: this.dataForm.clCodice,
        }),
      }).then(({ data }) => {
        console.log("data:" + JSON.stringify(data));
        if (data && data.code === 40000) {
          //console.log("data.devlist:" + JSON.stringify(data.devlist.length));

          this.devlist = data.devlist;
        }
      });
    },

    //根据点击，获取设备名称
    devClick(val) {
      this.dataForm.devbm = val;
    },

    // 表单提交
    dataFormSubmit() {
      if (
        typeof this.dataForm.clCodice == "undefined" ||
        this.dataForm.clCodice == "0"
      ) {
        this.$message.error("请选择工作中心后再提交。");
        return;
      }
      if (
        typeof this.dataForm.maCodice == "undefined" ||
        this.dataForm.maCodice == "0"
      ) {
        this.$message.error("请选择设备后再提交。");
        return;
      }
      this.isSubmitDisable = true;

      this.$confirm("操作后不可恢复，是否确认强制完工？", "提示", {
        confirmButtonText: "确定",
        cancelButtonText: "取消",
        type: "warning",
      }).then(() => {
        this.appHttp({
          url: this.appHttp.adornAppUrl("manuProcess/setDoneList"),
          method: "get",
          params: this.appHttp.adornParams({
            id: this.laid,
            wcno: this.dataForm.clCodice,
            devno: this.dataForm.maCodice,
            ty: this.ty,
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
      });
      setTimeout(() => {
        this.isSubmitDisable = false;
      }, 500);
    },
  },
};
</script>
