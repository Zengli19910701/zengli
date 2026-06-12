<template>
  <el-dialog
    :title="'新增检验要求'"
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
      label-width="150px">
      <el-row>
        <el-col :span="11">
          <el-form-item label="检验类型" prop="ty">
            <el-radio-group v-model="dataForm.ty">
              <el-radio :label="0" @change.native="handleClick">定性</el-radio>
              <el-radio :label="1" @change.native="handleClick">定量</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="11">
          <el-form-item label="检验要求" prop="requires">
            <el-input
              v-model="dataForm.requires"
              placeholder="检验要求"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="11">
          <el-form-item label="检验要求备注" prop="jybz">
            <el-input
              v-model="dataForm.jybz"
              placeholder="检验要求备注"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="11">
          <el-form-item label="最大值" prop="maxval">
            <el-input
              v-model="dataForm.maxval"  placeholder="最大值" :disabled="tyStatus" type="number">
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="11">
          <el-form-item label="最小值" prop="minval">
            <el-input
              v-model="dataForm.minval" placeholder="最小值" :disabled="tyStatus" type="number">
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="11">
          <el-form-item label="标准值" prop="bzval">
            <el-input
              v-model="dataForm.bzval"  placeholder="标准值" :disabled="tyStatus" type="number">
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button @click="visible = false">取消</el-button>
      <el-button
        type="primary"
        @click="dataFormSubmit()"
        :disabled="isSubmitDisable"
        >确定</el-button
      >
    </span>
  </el-dialog>
</template>
​
<script>
export default {
  name: "addFirstCheck",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      tyStatus: true,
      laId: "",
      osId: "",
      type: "", //0/自检  1/首检
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        id: "",
        requires: "",
        jybz: "",
        ty: "",
        maxval: "",
        minval: "",
        bzval: "",
      },
      dataRule: {
        requires: [
          { required: true, message: "检验要求不能为空", trigger: "blur" },
        ],
      },
    };
  },

  methods: {
    init(laId, osId) {
      if (this.$refs["dataForm"] !== undefined) {
        this.$refs["dataForm"].resetFields();
      }
      this.laId = laId;
      this.osId = osId;
      this.isInserting = true;
      this.visible = true;
      this.dataForm.requires = "";
      this.dataForm.jybz = "";
      this.dataForm.ty = 0;
    },

    handleClick(){
      if(this.dataForm.ty == 1){
        this.tyStatus = false
      }else{
        this.tyStatus = true
      }
    },

    // 表单提交
    dataFormSubmit() {
      if(this.dataForm.ty == 1 && (this.dataForm.maxval == '' || this.dataForm.minval == '')){
        this.$message.warning("请填写最大值、最小值!");
        return;
      }
      if(Number(this.dataForm.maxval) <  Number(this.dataForm.minval)){
        debugger;
        this.$message.warning("最大值不能小于最小值!");
        return; 
      }
      this.isSubmitDisable = true;
      this.visible = false;
      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/checkInfo/checkTJ"),
            method: "get",
            params: this.appHttp.adornParams({
              laId: this.laId,
              osId: this.osId,
              requires: this.dataForm.requires,
              jybz: this.dataForm.jybz,
              ty: this.dataForm.ty,
              maxval: this.dataForm.maxval,
              minval: this.dataForm.minval,
              bzval: this.dataForm.bzval,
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
              this.$emit("refreshDataList");
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg);
            }
            this.tyStatus = true;
          });
        }
      });
      setTimeout(() => {
        this.isSubmitDisable = false;
      }, 500);
    },
  },
};
</script>