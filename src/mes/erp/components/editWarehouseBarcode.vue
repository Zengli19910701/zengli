<template>
  <el-dialog :title="isInserting ? '新增' : '修改'" :close-on-click-modal="false" :visible.sync="visible" width="800px"
    append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm" @keyup.enter.native="dataFormSubmit()"
      label-width="150px">
      <el-row>
        <el-col :span="12">
          <el-form-item label="识别码" prop="erpCode">
            <el-tag>{{ dataForm.erpCode }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="备件名称" prop="mname">
            <el-input v-model="dataForm.mname" placeholder="备件名称"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="类型" prop="bjlx">
            <el-select v-model="dataForm.bjlx" placeholder="请选择类型">
              <el-option :key="'机械'" :value="'机械'" :label="'机械'"></el-option>
              <el-option :key="'电器'" :value="'电器'" :label="'电器'"></el-option>
              <el-option :key="'液压'" :value="'液压'" :label="'液压'"></el-option>
              <el-option :key="'数控'" :value="'数控'" :label="'数控'"></el-option>
              <el-option :key="'低值易耗'" :value="'低值易耗'" :label="'低值易耗'"></el-option>
              <el-option :key="'其他'" :value="'其他'" :label="'其他'"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="物料编码" prop="mnum">
            <el-input v-model="dataForm.mnum"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="厂家" prop="bjcj">
            <el-input v-model="dataForm.bjcj" placeholder="厂家"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="型号规格" prop="ggxh">
            <el-input v-model="dataForm.ggxh" placeholder="型号/规格"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="序列号" prop="xlh">
            <el-input v-model="dataForm.xlh" placeholder="序列号"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span=" 12">
          <el-form-item label="备注" prop="beizhu">
            <el-input v-model="dataForm.beizhu" placeholder="备注"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span=" 12">
          <el-form-item label="是否备件" prop="isbj">
            <el-tag>{{dataForm.isbj}}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>

    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="dataFormSubmit()" :disabled="isSubmitDisable">保存</el-button>
      <el-button type="primary" icon="el-icon-circle-close" @click="visible = false">关闭</el-button>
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
          erpCode: "",
          mname: "",
          xlh: "",
          bjcj: "",
          ggxh: "",
          mnum: "",
          bjlx: "",
          beizhu: "",
          isbj: "",
        },
        dataRule: {
          mname: [
            { required: true, message: "设备名称不能为空", trigger: "blur" },
          ],
          bjlx: [
            { required: true, message: "类型不能为空", trigger: "blur" },
          ],
          // mnum: [
          //   { required: true, message: "物料编码不能为空", trigger: "blur" },
          // ],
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
        this.dataForm.erpCode = reqnum;
        if (this.isInserting) {
          //新增
          this.dataForm.mname = "";
          this.dataForm.xlh = "无";
          this.dataForm.bjcj = "";
          this.dataForm.ggxh = "";
          this.dataForm.mnum = "";
          this.dataForm.bjlx = "";
          this.dataForm.beizhu = "";
          this.dataForm.isbj = "是";
        } else {
          //修改
          this.dataForm = row;
        }
      },

      // 表单校验是否通过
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
        this.dataForm.isbj = this.dataForm.isbj === "是" ? '1' : '0'
        this.appHttp({
          url: this.appHttp.adornAppUrl("/WarehouseBarcode"),
          method: this.isInserting ? "post" : "put",
          data: this.appHttp.adornParams({
            erpCode: this.dataForm.erpCode,
            mname: this.dataForm.mname,
            xlh: this.dataForm.xlh,
            bjcj: this.dataForm.bjcj,
            ggxh: this.dataForm.ggxh,
            mnum: this.dataForm.mnum,
            bjlx: this.dataForm.bjlx,
            beizhu: this.dataForm.beizhu,
            isbj: this.dataForm.isbj,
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
            this.messageBox = this.$message.error(data.mes);
          }
        });
        setTimeout(() => {
          this.isSubmitDisable = false;
        }, 500);
      },
    },
  };
</script>