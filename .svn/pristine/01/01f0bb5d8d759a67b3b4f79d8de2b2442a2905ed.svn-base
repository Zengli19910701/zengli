<template>
  <el-dialog
    :title="'内协申请'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="800"
    append-to-body
  >
    <el-form
      :model="dataForm"
      :rules="dataRule"
      ref="dataForm"
      @keyup.enter.native="dataFormSubmit()"
      label-width="180px"
    >
      <el-row>
        <el-col :span="11">
          <el-form-item label="协作部门" prop="xzdeptno">
            <el-select
              v-model="dataForm.xzdeptno"
              filterable
              clearable
              placeholder="请选择协作部门"
              @change="deptSelected"
            >
              <el-option
                v-for="item in deptlist"
                :key="item.code"
                :label="item.name"
                :value="item.code"
                @click.native="deptClick(item.name)"
              >
              </el-option>
            </el-select> </el-form-item
        ></el-col>
        <el-col :span="11">
          <el-form-item label="部门编码" prop="xzdeptname">
            <el-tag>{{ dataForm.xzdeptno }}</el-tag>
          </el-form-item></el-col
        >
      </el-row>
      <el-row>
        <el-col :span="11">
          <el-form-item label="协作工作中心" prop="clCodice">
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
          <el-form-item label="协作设备名称" prop="maCodice">
            <el-select
              v-model="dataForm.maCodice"
              filterable
              clearable
              placeholder="请选择协作设备"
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
          <el-form-item label="协作设备编码" prop="devbm">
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
  name: "editDeptWc",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      wclist: [],
      deptlist: [],
      devlist: [],
      dataListLoading: false,
      olddept: "",
      dataForm: {
        laid: "",
        xzdeptno: "",
        xzdeptname: "",
        clCodice: "",
        wcname: "",
        maCodice: "",
        devname: "",
      },
      dataRule: {
        xzdeptno: [
          { required: true, message: "协作部门不能为空", trigger: "blur" },
        ],
        clCodice: [
          { required: true, message: "工作中心不能为空", trigger: "blur" },
        ],
        maCodice: [{ required: true, message: "不能为空", trigger: "blur" }],
      },
    };
  },
  methods: {
    //处理弹框
    initSet(rrow) {
      console.log("rrow:" + JSON.stringify(rrow));
      this.visible = true;
      this.dataListLoading = true;
      this.dataListLoading = false;
      this.olddept = rrow.departmentno;

      this.dataForm.xzdeptno = "";
      this.dataForm.xzdeptname = "";
      this.dataForm.clCodice = "";
      this.dataForm.wcname = "";
      this.dataForm.maCodice = "";
      this.dataForm.devname = "";
      this.wclist = [];
      this.devlist = [];

      this.dataForm.laid = rrow.laId;

      //获取工序，主制部门
      this.appHttp({
        url: this.appHttp.adornAppUrl("manuNX/getDeptList"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log("data:" + JSON.stringify(data));
          this.deptlist = data.deptlist;
        } else {
          this.deptlist = [];
        }
        this.dataListLoading = false;
      });
    },

    //点击部门后，根据编码获取工作中心
    deptSelected() {
      this.wclist = [];
      var deptno = this.dataForm.xzdeptno.concat("00");
      console.log("deptno:" + deptno + ",this.olddept:" + this.olddept);
      if (deptno == this.olddept) {
        var msg = "不能内协给本部门，请重新选择协作部门。";
        this.$message.warning(msg);
        this.dataForm.xzdeptno = "";
        this.dataForm.xzdeptname = "";
        return;
      }
      //获取编码下的工作中心
      this.appHttp({
        url: this.appHttp.adornAppUrl("basWorkcenter/getWcByDept"),
        method: "get",
        params: this.appHttp.adornParams({
          deptno: deptno,
        }),
      }).then(({ data }) => {
        console.log("data:" + JSON.stringify(data));
        if (data && data.code === 40000) {
          this.wclist = data.instance;
        }
      });
    },

    //根据点击，获取部门名称
    deptClick(val) {
      if (val.indexOf("本部") < 0) {
        val = val.concat("本部");
      }
      this.dataForm.xzdeptname = val;
    },

    //根据点击，获取工作中心名称
    wcClick(val) {
      this.dataForm.wcname = val;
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
          console.log("data.devlist:" + JSON.stringify(data.devlist));
          this.devlist = data.devlist;
        }
      });
    },

    devClick(val) {
      this.dataForm.devname = val;
    },

    // 表单提交
    dataFormSubmit() {
      if (
        typeof this.dataForm.xzdeptno == "undefined" ||
        this.dataForm.xzdeptno == ""
      ) {
        this.$message.error("请选择部门后再提交。");
        return;
      }
      if (
        typeof this.dataForm.clCodice == "undefined" ||
        this.dataForm.clCodice == ""
      ) {
        this.$message.error("请选择协作工作中心后再提交。");
        return;
      }
      if (
        typeof this.dataForm.maCodice == "undefined" ||
        this.dataForm.maCodice == ""
      ) {
        this.$message.error("请选择设备后再提交。");
        return;
      }

      this.isSubmitDisable = true;

      var deptno = this.dataForm.xzdeptno.concat("00");
      this.dataForm.xzdeptno = deptno;

      this.appHttp({
        url: this.appHttp.adornAppUrl("/manuNX"),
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
          this.$emit("refresh");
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
