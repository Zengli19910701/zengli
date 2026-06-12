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
          <el-form-item label="条码/二维码" prop="erpCode">
            <el-input
              class="input"
              disabled
              style="font-color: red"
              v-model="dataForm.erpCode"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="物料类别" prop="wllb">
            <el-select
              clearable
              v-model="dataForm.wllb"
              filterable
              default-first-option
              placeholder="请选择物料类别"
              @change="selectwllb"
              size="small"
              style="width: 90%"
            >
              <el-option label="设备备件" value="9"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="存放地点" prop="PSNOTE">
            <el-select
              clearable
              v-model="dataForm.PSNOTE"
              filterable
              default-first-option
              placeholder="请选择存放地点"
              size="small"
              @change="selectpsNote"
              :disabled="psNoteable"
              style="width: 90%"
            >
              <el-option
                v-for="item in psNoteData"
                :key="item.PSNOTE"
                :label="item.PSNOTE"
                :value="item.PSNOTE"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="备件来源" prop="TOOL">
            <el-select
              clearable
              v-model="dataForm.TOOL"
              filterable
              default-first-option
              placeholder="请选择备件来源"
              size="small"
              @change="selectTOOL"
              style="width: 90%"
            >
              <el-option label="物供" value="物供"></el-option>
              <el-option label="紧急采购" value="紧急采购"></el-option>
              <el-option label="集中采购" value="集中采购"></el-option>
              <el-option label="新设备" value="新设备"></el-option>
              <el-option label="返修" value="返修"></el-option>
              <el-option label="利库" value="利库"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="入库接收人" prop="FSUSER">
            <el-select
              clearable
              v-model="dataForm.FSUSER"
              filterable
              default-first-option
              placeholder="请选择入库接收人"
              size="small"
              @change="selectFSUser"
              style="width: 90%"
            >
              <el-option
                v-for="item in FSUserData"
                :key="item.FSUSER"
                :label="item.FSUSERN"
                :value="item.FSUSER"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="入库库位" prop="PSNAME">
            <el-select
              clearable
              v-model="dataForm.PSNAME"
              filterable
              default-first-option
              placeholder="请选择入库库位"
              size="small"
              @change="selectpsName"
              :disabled="psNameable"
              style="width: 90%"
            >
              <el-option
                v-for="item in psNameData"
                :key="item.PSNAME"
                :label="item.PSNAME"
                :value="item.PSNAME"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="入库数量" prop="qty">
            <el-input
              class="textinput"
              clearable
              disabled
              v-model="dataForm.qty"
              style="width: 90%"
            >
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button @click="visible = false" style="width: 70px">取消</el-button>
      <el-button
        type="primary"
        class="button2"
        @click="dataFormSubmit()"
        :disabled="isSubmitDisable"
        >确认</el-button
      >
    </span>
  </el-dialog>
</template>


<script>
import { eqNull, isNull } from "xe-utils";
//import { get } from "xe-utils";

export default {
  name: "addOrUpdate",
  data() {
    return {
      //登录人
      user: "",
      wsId: "",
      psNoteData: [],
      FSUserData: [],
      psNameData: [],
      psNoteable: true,
      psNameable: true,
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        wllb: "",
        PSNOTE: "",
        TOOL: "",
        FSUSER: "",
        PSNAME: "",
        erpCode: "",
        qty: "",
      },
    };
  },
  methods: {
    init(id, wllb, psNote, bjly, fsuser, psName, erpCode, qty) {
      this.user = JSON.parse(sessionStorage.getItem("userInfo"));
      if (this.$refs["dataForm"] !== undefined) {
        this.$refs["dataForm"].resetFields();
      }
      this.visible = true;
      this.wsId = id;
      console.log("1112222wsId:" + this.wsId);
      this.dataForm.wllb = wllb;
      this.dataForm.PSNOTE = psNote;
      this.dataForm.TOOL = bjly;
      this.dataForm.FSUSER = fsuser;
      this.dataForm.PSNAME = psName;
      this.dataForm.erpCode = erpCode;
      this.dataForm.qty = qty;
      console.log("1113333bjly:" + bjly);
      this.getFSUserData();
      this.getpsNoteData();
      this.getpsNameData();
      if (this.dataForm.PSNOTE.length > 0) {
        this.psNameable = false;
      }
    },

    getpsNoteData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialIn/getNoteData"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          wllb: this.dataForm.wllb,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.psNoteData = data.map.psNotelist;
            console.log("22222222222:" + JSON.stringify(this.psNoteData));
          } else {
            this.psNoteData = [];
          }
        } else {
          this.psNoteData = [];
        }
      });
    },

    getpsNameData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialIn/getpsNameData"),
        method: "get",
        params: this.appHttp.adornParams({
          wllb: this.dataForm.wllb,
          psNote: this.dataForm.PSNOTE,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.psNameData = data.map.psNamelist;
            console.log("33333333333:" + JSON.stringify(this.psNameData));
          } else {
            this.psNameData = [];
          }
        } else {
          this.psNameData = [];
        }
      });
    },

    getFSUserData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialIn/getFSUserData"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.FSUserData = data.map.FSUsernlist;
            console.log("44444444444:" + JSON.stringify(this.FSUserData));
          } else {
            this.FSUserData = [];
          }
        } else {
          this.FSUserData = [];
        }
      });
    },

    selectwllb(val) {
      this.wllb = val;
      this.psNoteable = false;
      this.dataForm.PSNOTE = "";
      this.dataForm.PSNAME = "";
      this.psNoteData = [];
      this.psNameable = [];
      this.getpsNoteData();
    },
    selectpsNote(val) {
      this.PSNOTE = val;
      this.psNameable = false;
      this.dataForm.PSNAME = "";
      this.getpsNameData();
    },
    selectTOOL(val) {
      this.TOOL = val;
    },
    selectFSUser(val) {
      this.FSUSER = val;
    },
    selectpsName(val) {
      this.PSNAME = val;
    },

    // 表单提交
    dataFormSubmit() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      //console.log("111111111：" + this.dataForm.wllb);
      // console.log("222222222：" + this.dataForm.FSUSER.length);
      if (
        this.dataForm.wllb.length == 0 ||
        this.dataForm.PSNOTE.length == 0 ||
        this.dataForm.TOOL.length == 0 ||
        this.dataForm.FSUSER.length == 0 ||
        this.dataForm.PSNAME.length == 0 ||
        this.dataForm.erpCode.length == 0 ||
        this.dataForm.qty.length == 0
      ) {
        alert("请将数据填写完整");
        return;
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl("/materialIn/dataSubbj"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
          wsId: this.wsId,
          TOOL: this.dataForm.TOOL,
          FSUSER: this.dataForm.FSUSER,
          psName: this.dataForm.PSNAME,
          erpCode: this.dataForm.erpCode,
          qty: this.dataForm.qty,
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
