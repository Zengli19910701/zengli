<template>
  <el-dialog
    :title="isInserting ? '新增' : '修改'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="800px"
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
        <el-col :span="12">
          <el-form-item label="识别码" prop="fnumber">
            <el-tag>{{ dataForm.fnumber }}</el-tag>
          </el-form-item></el-col
        >
        <el-col :span="12">
          <el-form-item label="工号名称" prop="proname">
            <el-input
              v-model="dataForm.proname"
              placeholder="工号名称"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="物料编码" prop="materialno">
            <el-input
              v-model="dataForm.materialno"
              placeholder="物料编码"
            ></el-input> </el-form-item
        ></el-col>
        <el-col :span="12">
          <el-form-item label="物料名称" prop="materialname">
            <el-input
              v-model="dataForm.materialname"
              placeholder="物料名称"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="图号" prop="th">
            <el-input
              v-model="dataForm.th"
              placeholder="图号"
            ></el-input> </el-form-item
        ></el-col>
        <el-col :span="12">
          <el-form-item label="数量" prop="qty">
            <el-input v-model="dataForm.qty"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="重量" prop="weight">
            <el-input v-model="dataForm.weight"></el-input> </el-form-item
        ></el-col>
        <el-col :span="12">
          <el-form-item label="备注" prop="remarks">
            <el-input v-model="dataForm.remarks" placeholder="备注"></el-input>
          </el-form-item>
        </el-col>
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
  name: "editPlannerOrder",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      isInserting: false,
      visible: false,
      deptlist: [],
      wclist: [],
      devlist: [],
      dataListLoading: false,
      userInfo: "",
      dataForm: {
        id: "",
        fnumber: "",
        proname: "",
        th: "",
        materialno: "",
        materialname: "",
        qty: "",
        weight: "",
        remarks: "",
      },
      dataRule: {
        proname: [
          { required: true, message: "工号名称不能为空", trigger: "blur" },
        ],
        materialname: [
          { required: true, message: "物料名称不能为空", trigger: "blur" },
        ],
        qty: [
          {
            pattern: /^-?[1-9]\d*$/,
            required: true,
            message: "需要输入整数",
            trigger: "blur",
          },
        ],
      },
    };
  },
  methods: {
    //处理弹框
    initSet(fg, reqnum, row) {
      this.isInserting = fg === "0" || fg === undefined;
      // console.log("sessionStorage:" + JSON.stringify(sessionStorage));
      //this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.visible = true;
      this.dataListLoading = true;
      this.dataForm.fnumber = reqnum;
      if (this.isInserting) {
        //新增
        this.dataForm.proname = "";
        this.dataForm.th = "";
        this.dataForm.materialno = "";
        this.dataForm.materialname = "";
        this.dataForm.qty = "";
        this.dataForm.weight = "";
        this.dataForm.remarks = "";
      } else {
        //修改
        //console.log("row:" + JSON.stringify(row));
        this.dataForm = row;
      }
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
      this.appHttp({
        url: this.appHttp.adornAppUrl("/handlQR"),
        method: this.isInserting ? "post" : "put",
        data: this.appHttp.adornParams({
          fnumber: this.dataForm.fnumber,
          proname: this.dataForm.proname,
          th: this.dataForm.th,
          materialno: this.dataForm.materialno,
          materialname: this.dataForm.materialname,
          qty: this.dataForm.qty,
          weight: this.dataForm.weight,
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
