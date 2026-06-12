<template>
  <el-dialog
    :title="'修改'"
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
          <el-form-item label="业务类型" prop="typename">
            <el-input
              class="input"
              clearable
              style="font-color: red; width: 90%"
              v-model="dataForm.typename"
              disabled
              >
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="库房" prop="whName">
            <el-input
              class="input"
              clearable
              style="font-color: red; width: 90%"
              v-model="dataForm.whName"
              disabled
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="库位编码" prop="psname">
            <el-select
              v-model="dataForm.psname"
              filterable
              default-first-option
              clearable
              placeholder="请选择库位编码"
              size="small"
              style="width: 90%"
            >
              <el-option
                v-for="item in pslist"
                :key="item.KFBM"
                :label="item.KFBM"
                :value="item.KFBM"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="物料条码" prop="erpcode">
            <el-input
              class="input"
              clearable
              style="font-color: red; width: 90%"
              v-model="dataForm.erpcode"
              placeholder="请输入物料条码"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="数量" prop="qty">
            <el-input
              class="input"
              clearable
              style="font-color: red; width: 90%"
              v-model="dataForm.qty"
              placeholder="请输入数量"
              type="text"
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
//import { get } from "xe-utils";

export default {
  name: "addOrUpdate",
  data() {
    return {
      user: "",
      id: "",
      pslist: [],
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        typename: "",
        whName: "",
        psname: "",
        erpcode: "",
        qty: "",
      },
    };
  },
  methods: {
    init(id) {
      this.id = id;
      this.getpsname();
      this.visible = true;
      this.dataList = [];
      this.appHttp({
        url: this.appHttp.adornAppUrl("/wareAppscan/getOne"),
        method: "get",
        params: this.appHttp.adornParams({
          id: id,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.dataForm = data.map.storemanage;
        }
      });
    },

    getpsname() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/wareAppscan/getpsname"),
        method: "get",
        params: this.appHttp.adornParams({
          whName: this.dataForm.whName,
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.pslist = data.map.pslist;
          } else {
            this.pslist = [];
          }
        } else {
          this.pslist = [];
        }
      });
    },

    // 表单提交
    dataFormSubmit() {
      this.isSubmitDisable = true;
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (this.dataForm.psname.length == 0) {
        alert("请将信息填写完整");
        return;
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl("/wareAppscan/dataFormSubmit"),
        method: "get",
        params: this.appHttp.adornParams({
          psname: this.dataForm.psname,
          id: this.id,
          erpcode: this.dataForm.erpcode,
          qty: this.dataForm.qty,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.msg,
            type: "success",
            duration: 1500,
            onClose: () => {},
          });
          this.visible = false;
          this.$emit("refreshDataList");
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

<style scoped>
/* el-input禁用后字体颜色不变 */
.el-input /deep/ .el-input__inner {
  color: rgb(83, 80, 80) !important;
  cursor: pointer;
}

.el-select /deep/ .el-select__inner {
  color: rgb(17, 17, 17) !important;
}

select[disabled="disabled"]::-ms-value {
  color: #000;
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
.button3 {
  margin-left: 495px;
  color: #2062e6e0;
  font: 1em sans-serif;
  border-color: #fff;
  background-color: #fff;
  width: 50px;
}
.button4 {
  /* margin-left: 540px; */
  color: #7699df;
  font: 1em sans-serif;
  border-color: #fff;
  background-color: #fff;
  width: 15px;
  margin-left: 0px;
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
