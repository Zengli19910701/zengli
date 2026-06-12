<template>
  <el-dialog
    :title="'新增'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="1080px"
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
        <el-col :span="8">
          <el-form-item label="订单号" prop="smnum">
            <el-input
              v-model="dataForm.smnum"
              disabled
            ></el-input> </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="工号编码" prop="projectno">
            <el-input
              v-model="dataForm.projectno"
              placeholder="工号编码"
            ></el-input> </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="工号名称" prop="projectname">
            <el-input
              v-model="dataForm.projectname"
              placeholder="工号名称"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="主承制部门" prop="deptname">
            <el-input
              v-model="dataForm.deptname"
              placeholder="主承制部门"
            ></el-input> </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="BOM序号" prop="bomorder">
            <el-input
              v-model="dataForm.bomorder"
              placeholder="BOM序号"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="交货期" prop="codtconfprv">
            <el-date-picker
              v-model="dataForm.codtconfprv"
              type="date"
              placeholder="请选择日期"
            >
            </el-date-picker></el-form-item
        ></el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="零件图号">
            <el-input
              v-model="dataForm.arcodice"
              placeholder="零件图号"
            ></el-input> </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="零件编码">
            <el-input
              v-model="dataForm.arudm"
              placeholder="零件编码"
            ></el-input> </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="零件名称">
            <el-input
              v-model="dataForm.ardesart"
              placeholder="零件名称"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="数量" prop="qty">
            <el-input
              v-model="dataForm.qty"
              placeholder="数量"
              type="number"
            ></el-input> </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="船检钢印标识">
            <el-input
              v-model="dataForm.boatcheck"
              placeholder="船检钢印标识"
            ></el-input> </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="技术员">
            <el-input
              v-model="dataForm.rounter"
              placeholder="技术员"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="关重属性">
            <el-input
              v-model="dataForm.arweight"
              placeholder="关重属性"
            ></el-input> </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="BOM路径">
            <el-input
              v-model="dataForm.bomurl"
              placeholder="BOM路径"
            ></el-input> </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="二级部套编码">
            <el-input
              v-model="dataForm.partnum"
              placeholder="二级部套编码"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="成本对象编码">
            <el-input
              v-model="dataForm.objectcode"
              placeholder="成本对象编码"
            ></el-input> </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="物料属性">
            <el-input
              v-model="dataForm.ctcodice"
              placeholder="物料属性"
            ></el-input> </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="炉批号">
            <el-input
              v-model="dataForm.batchno"
              placeholder="炉批号"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="8">
          <el-form-item label="计划开始时间" prop="scdtinprv">
            <el-date-picker
              v-model="dataForm.scdtinprv"
              type="date"
              placeholder="请选择日期"
            >
            </el-date-picker> </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="计划结束时间" prop="scdtcons">
            <el-date-picker
              v-model="dataForm.scdtcons"
              type="date"
              placeholder="请选择日期"
            >
            </el-date-picker> </el-form-item></el-col
        ><el-col :span="8">
          <el-form-item label="工艺路线编码" prop="lanum">
            <el-input
              v-model="dataForm.lanum"
              placeholder="工艺路线编码"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="BOM编码" prop="bomnum">
            <el-input
              v-model="dataForm.bomnum"
              placeholder="BOM编码"
            ></el-input> </el-form-item
        ></el-col>
        <el-col :span="8">
          <el-form-item label="APS排产优先级">
            <el-input
              v-model="dataForm.yxj"
              placeholder="APS排产优先级"
            ></el-input> </el-form-item
        ></el-col>
        <el-col :span="8">
          <el-form-item label="重量">
            <el-input
              v-model="dataForm.weights"
              placeholder="重量"
              type="number"
            ></el-input> </el-form-item
        ></el-col>
      </el-row>
      <el-row>
        <el-col :span="16">
          <el-form-item label="备注">
            <el-input
              type="textarea"
              :autosize="{ minRows: 3, maxRows: 5 }"
              v-model="dataForm.remarks"
              placeholder="备注"
            ></el-input> </el-form-item
        ></el-col>
      </el-row>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button
        type="primary"
        @click="dataFormSubmit()"
        :disabled="isSubmitDisable"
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
  name: "addManuOrderInfo",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      dataForm: {
        id: "",
        status: "",
        projectno: "",
        projectname: "",
        codtconfprv: "",
        deptname: "",
        smnum: "",
        bomorder: "",
        arcodice: "",
        arudm: "",
        ardesart: "",
        qty: "",
        boatcheck: "",
        rounter: "",
        arweight: "",
        bomurl: "",
        partnum: "",
        objectcode: "",
        ctcodice: "",
        batchno: "",
        scdtinprv: "",
        scdtcons: "",
        lanum: "",
        bomnum: "",
        yxj: "",
        remarks: "",
      },
      dataRule: {
        projectno: [
          { required: true, message: "工号编码不能为空", trigger: "blur" },
        ],
        projectname: [
          { required: true, message: "工号名称不能为空", trigger: "blur" },
        ],
        qty: [{ required: true, message: "数量不能为空", trigger: "blur" }],
        deptname: [
          { required: true, message: "主承制部门不能为空", trigger: "blur" },
        ],
        bomorder: [
          { required: true, message: "BOM序号不能为空", trigger: "blur" },
        ],
        lanum: [
          { required: true, message: "工艺路线编码不能为空", trigger: "blur" },
        ],
        bomnum: [
          { required: true, message: "BOM编码不能为空", trigger: "blur" },
        ],
        scdtinprv: [
          { required: true, message: "计划开始时间不能为空", trigger: "blur" },
        ],
        scdtcons: [
          { required: true, message: "计划结束时间不能为空", trigger: "blur" },
        ],
        codtconfprv: [
          { required: true, message: "交货期不能为空", trigger: "blur" },
        ],
      },
    };
  },
  methods: {
    //处理弹框
    initSet() {
      this.visible = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].resetFields();
        //获取当前日期
        let dt = new Date();
        var year = dt.getFullYear();
        var month = dt.getMonth() + 1;
        var strday = dt.getDate();
        if (month < 10) month = "0" + month;
        if (strday < 10) strday = "0" + strday;
        //获取随机数
        var rd = Math.floor(Math.random() * 1000);

        this.dataForm.smnum =
          "PLAN" + year + month + strday + ("000" + rd).substr(-3);
      });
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
    // 表单提交
    dataFormSubmit() {
      if (!this.isValidate()) {
        this.$message.error("请填写完整后再提交。");
        return;
      }
      this.isSubmitDisable = true;
      //界面上日期格式转换
      var cp = this.dataForm.codtconfprv;
      var c_y = cp.getFullYear();
      var c_m = cp.getMonth() + 1;
      var c_d = cp.getDate();
      if (c_m < 10) c_m = "0" + c_m;
      if (c_d < 10) c_d = "0" + c_d;
      var c_cp = c_y + "-" + c_m + "-" + c_d + " 00:00:00";

      var si = this.dataForm.scdtinprv;
      var s_y = si.getFullYear();
      var s_m = si.getMonth() + 1;
      var s_d = si.getDate();
      if (s_m < 10) s_m = "0" + s_m;
      if (s_d < 10) s_d = "0" + s_d;
      var s_si = s_y + "-" + s_m + "-" + s_d + " 00:00:00";

      var sc = this.dataForm.scdtcons;
      var sc_y = sc.getFullYear();
      var sc_m = sc.getMonth() + 1;
      var sc_d = sc.getDate();
      if (sc_m < 10) sc_m = "0" + sc_m;
      if (sc_d < 10) sc_d = "0" + sc_d;
      var s_sc = sc_y + "-" + sc_m + "-" + sc_d + " 00:00:00";

      this.appHttp({
        url: this.appHttp.adornAppUrl("/manuOrder"),
        method: "post",
        data: this.appHttp.adornParams({
          status: "0",
          projectno: this.dataForm.projectno,
          projectState: this.dataForm.projectState,
          projectname: this.dataForm.projectname,
          codtconfprv: c_cp,

          deptname: this.dataForm.deptname,
          smnum: this.dataForm.smnum,
          bomorder: this.dataForm.bomorder,
          arcodice: this.dataForm.arcodice,

          arudm: this.dataForm.arudm,
          ardesart: this.dataForm.ardesart,
          qty: this.dataForm.qty,
          boatcheck: this.dataForm.boatcheck,
          rounter: this.dataForm.rounter,

          arweight: this.dataForm.arweight,
          bomurl: this.dataForm.bomurl,
          partnum: this.dataForm.partnum,
          objectcode: this.dataForm.objectcode,

          ctcodice: this.dataForm.ctcodice,
          batchno: this.dataForm.batchno,
          scdtinprv: s_si,
          scdtcons: s_sc,

          lanum: this.dataForm.lanum,
          bomnum: this.dataForm.bomnum,
          yxj: this.dataForm.yxj,
          weights: this.dataForm.weights,

          remarks: this.dataForm.remarks,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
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
