<template>
  <el-dialog
    :title="'锁定'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="700px"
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
          <el-form-item label="总数量" prop="qty">
            <el-input
              class="input"
              disabled
              style="font-color: red"
              v-model="dataForm.qty"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="剩余数量" prop="syqty">
            <el-input
              disabled
              v-model="dataForm.syqty"
              placeholder="数量"
              type="number"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="锁定工号" prop="cocodice">
            <el-input
              class="input"
              style="font-color: red"
              placeholder="请输入锁定工号"
              v-model="dataForm.cocodice"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="锁定数量" prop="bcsdqty">
            <el-input
              v-model="dataForm.bcsdqty"
              placeholder="请输入本次锁定数量"
              type="number"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="锁定人" prop="CREATEMAN">
            <el-input
              class="input"
              disabled
              style="font-color: red"
              v-model="dataForm.CREATEMAN"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="锁定日期" prop="CREATEDATE">
            <el-input
              class="input"
              disabled
              style="font-color: red"
              v-model="dataForm.CREATEDATE"
            >
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button @click="visible = false" style="width: 70px">取消</el-button>
      <el-button
        class="button2"
        type="primary"
        @click="dataFormSubmit()"
        :disabled="isSubmitDisable"
        >确定</el-button
      >
    </span>
  </el-dialog>
</template>


<script>
export default {
  name: "addOrUpdate",
  data() {
    return {
      userInfo: "",
      CODESCOMData: [],
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      id: "",
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        qty: "",
        syqty: "",
        cocodice: "",
        bcsdqty: "",
        CREATEMAN: "",
        CREATEDATE: "",
      },
    };
  },
  methods: {
    init(qty, sdqty, id) {
      this.dataForm.cocodice = "";
      this.dataForm.bcsdqty = "";
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.dataForm.qty = qty;
      this.dataForm.syqty = sdqty;
      this.id = id;
      this.visible = true;
      this.appHttp({
        url: this.appHttp.adornAppUrl("/MMaintenance/firstinfo"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.dataForm.CREATEMAN = this.userInfo.user.userName;
            this.dataForm.CREATEDATE = data.map.now;
          } else {
            this.dataForm.CREATEMAN = "";
            this.dataForm.CREATEDATE = "";
          }
        } else {
          this.dataForm.CREATEMAN = "";
          this.dataForm.CREATEDATE = "";
        }
        this.dataListLoading = false;
      });
    },

    // 表单提交
    dataFormSubmit() {
      if (this.dataForm.bcsdqty.length < 0) {
        alert("请将数据填写完整");
        return;
      }
      // console.log("this.dataForm.bcsdqty:" + this.dataForm.bcsdqty);
      // console.log("this.dataForm.syqty:" + this.dataForm.syqty);
      // if (
      //   this.dataForm.bcsdqty > this.dataForm.syqty
      //   // ||
      //   // this.dataForm.bcsdqty < 1
      // ) {
      //   alert("锁定数量填写有误");
      //   return;
      // }
      this.isSubmitDisable = true;
      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          console.log("dataForm:" + JSON.stringify(this.dataForm));
          this.appHttp({
            url: this.appHttp.adornAppUrl("/materialOut/sublock"),
            method: "get",
            params: this.appHttp.adornParams({
              id: this.id,
              cocodice: this.dataForm.cocodice,
              bcsdqty: this.dataForm.bcsdqty,
              userId: this.dataForm.CREATEMAN,
              syqty: this.dataForm.syqty,
            }),
          }).then(({ data }) => {
            if (data && data.code === 40000) {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message({
                message: data.msg,
                type: "success",
                onClose: () => {},
              });
              this.visible = false;
              this.$emit("refreshDataList");
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg);
              this.dataForm.cocodice = "";
              this.dataForm.bcsdqty = "";
            }
          });
        }
        this.isSubmitDisable = false;
      });
      // setTimeout(() => {
      //   this.isSubmitDisable = false;
      // }, 500);
    },
  },
};
</script>

<style scoped>
/* el-input禁用后字体颜色不变 */
.el-input /deep/ .el-input__inner {
  color: rgb(83, 80, 80) !important;
  cursor: pointer;
}

.input {
  color: blue;
}
.el-col-24 {
  width: auto;
  background-color: rgb(red, green, blue);
}

.el-button--mini,
.el-button--mini.is-round {
  padding: 7px 1px;
}

.button2 {
  color: #fff;
  background-color: #2d6be9;
  width: 70px;
}

.bac {
  background-color: white;
  margin-top: 1%;
  /* width: 100%;
  height: 100%;
  margin-left: 0.5%;
  */
}
.textinput {
  width: 170px;
}
</style>
