<template>
  <el-dialog
    :title="'钳工分派'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="600px"
    append-to-body
  >
    <el-form
      :model="dataForm"
      ref="dataForm"
      @keyup.enter.native="dataFormSubmit()"
      label-width="100px"
    >
      <el-row>
        <el-col :span="12">
          <el-form-item label="任务号" prop="laId">
            <el-input
              class="input"
              disabled
              style="font-color: red"
              v-model="dataForm.laId"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="工号名称" prop="coDescom">
            <el-input
              class="input"
              disabled
              style="font-color: red"
              v-model="dataForm.coDescom"
            >
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="订单号" prop="rcCodice">
            <el-input
              class="input"
              disabled
              style="font-color: red"
              v-model="dataForm.rcCodice"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="工作订单" prop="olCodice">
            <el-input
              class="input"
              disabled
              style="font-color: red"
              v-model="dataForm.olCodice"
            >
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <!-- <el-form :model="dataForm" label-width="100px"> -->
        <el-col :span="12">
          <el-form-item label="图号" prop="arCodice">
            <el-input
              class="input"
              disabled
              style="font-color: red"
              v-model="dataForm.arCodice"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="零件名称" prop="arDesart">
            <el-input
              class="input"
              disabled
              style="font-color: red"
              v-model="dataForm.arDesart"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <!-- </el-form> -->
      </el-row>
      <el-row>
        <!-- <el-form :model="dataForm" label-width="100px"> -->
        <el-col :span="12">
          <el-form-item label="工序号" prop="laCodseq">
            <el-input
              class="input"
              disabled
              style="font-color: red"
              v-model="dataForm.laCodseq"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="工序名称" prop="opDesope">
            <el-input
              class="input"
              disabled
              style="font-color: red"
              v-model="dataForm.opDesope"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <!-- </el-form> -->
      </el-row>
      <el-row>
        <!-- <el-form :model="dataForm" label-width="100px"> -->
        <el-col :span="12">
          <el-form-item label="数量" prop="laQntprv">
            <el-input
              class="input"
              disabled
              style="font-color: red"
              v-model="dataForm.laQntprv"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="定额工时" prop="cpRaTime">
            <el-input
              class="input"
              disabled
              style="font-color: red"
              v-model="dataForm.cpRaTime"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <!-- </el-form> -->
      </el-row>
      <el-row>
        <!-- <el-form :model="dataForm" label-width="100px"> -->
        <el-col :span="12">
          <el-form-item label="计划开始时间" prop="laDtinprv">
            <el-input
              class="input"
              disabled
              style="font-color: red"
              v-model="dataForm.laDtinprv"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="计划结束时间" prop="laDtfiprv">
            <el-input
              class="input"
              disabled
              style="font-color: red"
              v-model="dataForm.laDtfiprv"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <!-- </el-form> -->
      </el-row>
      <el-row>
        <!-- <el-form label-width="100px"> -->
        <el-col :span="30">
          <el-form-item label="选择钳工" required="true">
            <el-checkbox-group v-model="Man_Code">
              <el-checkbox
                v-for="info in dataForm1"
                :label="info"
                :key="info"
                >{{ info }}</el-checkbox
              >
            </el-checkbox-group>
          </el-form-item>
        </el-col>
        <!-- </el-form> -->
      </el-row>
      <!-- <el-button type="primary" style="width: 150px" @click="save"
        >派发</el-button> -->
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button @click="visible = false" style="width: 70px">取消</el-button>
      <el-button
        type="primary"
        class="button2"
        @click="dataFormSubmit()"
        :disabled="isSubmitDisable"
        >派发</el-button
      >
    </span>
  </el-dialog>
</template>


<script>
//import { get } from "xe-utils";

export default {
  name: "addOrUpdate",
  data() {
    return {
      //登录人
      user: "",
      //选择钳工
      Man_Code: [],
      dataForm1: [],
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        laId: "",
        coDescom: "",
        rcCodice: "",
        olCodice: "",
        arCodice: "",
        arDesart: "",
        laCodseq: "",
        opDesope: "",
        laQntprv: "",
        cpRaTime: "",
        laDtinprv: "",
        laDtfiprv: "",
      },
    };
  },
  methods: {
    init(id) {
      this.user = JSON.parse(sessionStorage.getItem("userInfo"));
      if (this.$refs["dataForm"] !== undefined) {
        this.$refs["dataForm"].resetFields();
      }
      this.visible = true;
      this.dataForm.laId = id;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/FitterDispatch/allInfo"),
        method: "get",
        params: this.appHttp.adornParams({
          laId: this.dataForm.laId,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.dataForm.coDescom = data.map.coDescom;
            this.dataForm.rcCodice = data.map.rcCodice;
            this.dataForm.olCodice = data.map.olCodice;
            this.dataForm.arCodice = data.map.arCodice;
            this.dataForm.arDesart = data.map.arDesart;
            this.dataForm.laCodseq = data.map.laCodseq;
            this.dataForm.opDesope = data.map.opDesope;
            this.dataForm.laQntprv = data.map.laQntprv;
            this.dataForm.cpRaTime = data.map.cpRaTime;
            this.dataForm.laDtinprv = data.map.laDtinprv;
            this.dataForm.laDtfiprv = data.map.laDtfiprv;
            this.dataForm1 = JSON.parse(JSON.stringify(data.map.arrayEmployee));
          } else {
            (this.dataForm.laId = ""),
              (this.dataForm.coDescom = ""),
              (this.dataForm.rcCodice = ""),
              (this.dataForm.olCodice = ""),
              (this.dataForm.arCodice = ""),
              (this.dataForm.arDesart = ""),
              (this.dataForm.laCodseq = ""),
              (this.dataForm.opDesope = ""),
              (this.dataForm.laQntprv = ""),
              (this.dataForm.cpRaTime = ""),
              (this.dataForm.laDtinprv = ""),
              (this.dataForm.laDtfiprv = "");
          }
        } else {
          (this.dataForm.laId = ""),
            (this.dataForm.coDescom = ""),
            (this.dataForm.rcCodice = ""),
            (this.dataForm.olCodice = ""),
            (this.dataForm.arCodice = ""),
            (this.dataForm.arDesart = ""),
            (this.dataForm.laCodseq = ""),
            (this.dataForm.opDesope = ""),
            (this.dataForm.laQntprv = ""),
            (this.dataForm.cpRaTime = ""),
            (this.dataForm.laDtinprv = ""),
            (this.dataForm.laDtfiprv = "");
        }
        this.dataListLoading = false;
      });
    },

    // 表单提交
    dataFormSubmit() {
      //this.isSubmitDisable = true;
      this.user = JSON.parse(sessionStorage.getItem("userInfo"));
      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          if (this.Man_Code.length < 1) {
            this.$message({
              type: "info",
              message: "未选择人员，不允许提交！",
            });
          } else {
            // console.log("1112222this.laId:" + this.dataForm.laId);
            // console.log("1112222this.userId:" + this.user.user.userName);
            // console.log("1112222this.man:" + this.Man_Code.toString());
            this.$confirm("p", "提示", {
              message: `
                        <p style="word-wrap:break-word">
                        每个任务只能分派一次！<br/>
                        您确定要对工号名称：${this.dataForm.coDescom}，图号：${this.dataForm.arCodice}，工序：${this.dataForm.laCodseq}&nbsp的任务进行分派？
                        </p>
                    `,
              dangerouslyUseHTMLString: true,
              confirmButtonText: "确定",
              cancelButtonText: "取消",
              type: "warning",
            }).then(() => {
              this.appHttp({
                url: this.appHttp.adornAppUrl("/FitterDispatch/save"),
                method: "get",
                params: this.appHttp.adornParams({
                  laId: this.dataForm.laId,
                  userId: this.user.user.userName,
                  man: JSON.stringify(this.Man_Code),
                  // man: this.Man_Code.toString(),
                }),
              }).then(({ data }) => {
                if (data && data.code === 40000) {
                  this.messageBox && this.messageBox.close();
                  this.messageBox = this.$message({
                    message: data.msg,
                    type: "success",
                    //duration: 1500,
                    onClose: () => {},
                  });
                  this.visible = false;
                  this.$emit("refreshDataList");
                } else {
                  this.messageBox && this.messageBox.close();
                  this.messageBox = this.$message.error(data.msg);
                }
              });
            });
          }
        }
      });
      // setTimeout(() => {
      //   this.isSubmitDisable = false;
      // }, 500);
    },
  },
};
</script>

<style scoped>
.input {
  color: blue;
}
/* el-input禁用后字体颜色不变 */
.el-input /deep/ .el-input__inner {
  color: rgb(83, 80, 80) !important;
  cursor: pointer;
}
.button2 {
  color: #fff;
  background-color: #2d6be9;
  width: 70px;
}
</style>
