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
          <el-form-item label="库位编码" prop="kwnum">
            <el-input
              v-model="dataForm.kwnum"
              placeholder="库位编码"
            ></el-input> </el-form-item
        ></el-col>
        <el-col :span="12">
          <el-form-item label="库位名称" prop="kwname">
            <el-input
              v-model="dataForm.kwname"
              placeholder="库位名称"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label="备 注" prop="remarks">
            <el-input
              v-model="dataForm.remarks"
              placeholder="备 注"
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
  name: "editKuAddress",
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
        kwnum: "",
        kwname: "",
        remarks: "",
      },
      dataRule: {
        kwnum: [
          { required: true, message: "库位编码不能为空", trigger: "blur" },
        ],
        kwname: [
          { required: true, message: "库位名称不能为空", trigger: "blur" },
        ],
      },
    };
  },
  methods: {
    //处理弹框
    initSet(fg, row) {
      this.isInserting = fg === "0" || fg === undefined;
      //console.log("row:" + JSON.stringify(row));
      //this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.visible = true;
      this.dataListLoading = true;
      if (this.isInserting) {
        //新增
        this.dataForm.kwnum = "";
        this.dataForm.kwname = "";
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
        url: this.appHttp.adornAppUrl("/basKuAddress"),
        method: this.isInserting ? "post" : "put",
        data: this.appHttp.adornParams({
          id: this.dataForm.id,
          kwnum: this.dataForm.kwnum,
          kwname: this.dataForm.kwname,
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
