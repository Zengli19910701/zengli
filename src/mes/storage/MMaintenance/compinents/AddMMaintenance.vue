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
      ref="dataForm"
      @keyup.enter.native="dataFormSubmit()"
      label-width="100px"
      :rules="dataRule"
    >
      <el-row>
        <el-col :span="12">
          <el-form-item label="是否为工装工具" prop="isdgj" label-width="120px">
            <el-radio-group @change="gjchange" fill="#2d94e9" v-model="dataForm.isdgj" :disabled="dgj == 1">
              <el-radio-button :label="1">是</el-radio-button>
              <el-radio-button :label="0">否</el-radio-button>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="条码/二维码" prop="erpcode">
            <el-input
              class="input"
              style="font-color: red"
              disabled
              v-model="dataForm.erpcode"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="批次" prop="olcodice">
            <el-input
              class="input"
              style="font-color: red"
              placeholder="请输入批次"
              v-model="dataForm.olcodice"
            >
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="工号名称" prop="codescom">
            <el-select
              v-model="dataForm.codescom"
              clearable
              filterable
              default-first-option
              placeholder="请选择工号名称"
              size="small"
            >
              <el-option
                v-for="item in CODESCOMData"
                :key="item.CODESCOM"
                :label="item.CODESCOM"
                :value="item.CODESCOM"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="图号" prop="arcodice">
            <el-input
              class="input"
              style="font-color: red"
              placeholder="请输入图号"
              v-model="dataForm.arcodice"
            >
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="物料名称" prop="mname">
            <el-input
              class="input"
              style="font-color: red"
              placeholder="请输入物料名称"
              v-model="dataForm.mname"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="型号" prop="ggxh">
            <el-input
              class="input"
              style="font-color: red"
              placeholder="请输入型号"
              v-model="dataForm.ggxh"
            >
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="物料编码" prop="mnum">
            <el-input
              class="input"
              style="font-color: red"
              disabled
              v-model="dataForm.mnum"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="规格" prop="wltoolxh">
            <el-input
              class="input"
              style="font-color: red"
              placeholder="请输入规格"
              v-model="dataForm.wltoolxh"
            >
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="参数1" prop="param1">
            <el-input
              class="input"
              style="font-color: red"
              placeholder="请输入参数1"
              :disabled="dataForm.isdgj != 1"
              v-model="dataForm.param1"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="参数2" prop="param2">
            <el-input
              class="input"
              style="font-color: red"
              placeholder="请输入参数2"
              :disabled="dataForm.isdgj != 1"
              v-model="dataForm.param2"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="参数3" prop="param3">
            <el-input
              class="input"
              style="font-color: red"
              placeholder="请输入参数3"
              :disabled="dataForm.isdgj != 1"
              v-model="dataForm.param3"
            >
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="创建日期" prop="CREATEDATE">
            <el-input
              class="input"
              disabled
              style="font-color: red"
              v-model="dataForm.CREATEDATE"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="创建人" prop="CREATEMAN">
            <el-input
              class="input"
              disabled
              style="font-color: red"
              v-model="dataForm.CREATEMAN"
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
      userInfo: "",
      CODESCOMData: [],
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      id: "",
      kid: "",
      dgj: 0,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        isdgj: "",
        erpcode: "",
        olcodice: "",
        codescom: "",
        arcodice: "",
        mname: "",
        ggxh: "",
        mnum: "",
        wltoolxh: "",
        param1: "",
        param2: "",
        param3: "",
        CREATEDATE: "",
        CREATEMAN: "",
      },
      dataRule: {
        isdgj: [
          {
            required: true,
            message: "是否为工装工具不能为空",
            trigger: "blur",
          },
        ],
        codescom: [
          { required: true, message: "工号名称不能为空", trigger: "blur" },
        ],
        mname: [
          { required: true, message: "物料名称不能为空", trigger: "blur" },
        ],
        arcodice: [
          { required: true, message: "图号不能为空", trigger: "blur" },
        ],
        ggxh: [{ required: true, message: "型号不能为空", trigger: "blur" }],
      },
    };
  },
  methods: {
    init(id) {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.getCODESCOMData();
      this.id = id;
      this.isInserting = id === "" || id === undefined;
      this.visible = true;
      //新增
      if (this.isInserting) {
        this.dgj = 0;
        console.log("新增新增新增新增新增新增新增新增新增新增");
        this.appHttp({
          url: this.appHttp.adornAppUrl("/MMaintenance/firstinfo"),
          method: "get",
          params: this.appHttp.adornParams({
            userId: this.userInfo.user.userName,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            if (data.map !== undefined) {
              this.dataForm.isdgj = "";
              this.dataForm.erpcode = "";
              this.dataForm.olcodice = "";
              this.dataForm.codescom = "";
              this.dataForm.arcodice = "";
              this.dataForm.mname = "";
              this.dataForm.ggxh = "";
              this.dataForm.mnum = "";
              this.dataForm.wltoolxh = "";
              this.dataForm.param1 = "";
              this.dataForm.param2 = "";
              this.dataForm.param3 = "";
              this.dataForm.CREATEMAN = this.userInfo.user.userName;
              this.dataForm.CREATEDATE = data.map.now;
              this.dataForm1 = JSON.parse(
                JSON.stringify(data.map.arrayEmployee)
              );
            } else {
              this.dataForm.isdgj = "";
              this.dataForm.erpcode = "";
              this.dataForm.olcodice = "";
              this.dataForm.codescom = "";
              this.dataForm.arcodice = "";
              this.dataForm.mname = "";
              this.dataForm.ggxh = "";
              this.dataForm.mnum = "";
              this.dataForm.wltoolxh = "";
              this.dataForm.param1 = "";
              this.dataForm.param2 = "";
              this.dataForm.param3 = "";
              this.dataForm.CREATEMAN = "";
              this.dataForm.CREATEDATE = "";
            }
          } else {
            this.dataForm.isdgj = "";
            this.dataForm.erpcode = "";
            this.dataForm.olcodice = "";
            this.dataForm.codescom = "";
            this.dataForm.arcodice = "";
            this.dataForm.mname = "";
            this.dataForm.ggxh = "";
            this.dataForm.mnum = "";
            this.dataForm.wltoolxh = "";
            this.dataForm.param1 = "";
            this.dataForm.param2 = "";
            this.dataForm.param3 = "";
            this.dataForm.CREATEMAN = "";
            this.dataForm.CREATEDATE = "";
          }
          this.dataListLoading = false;
        });
      } else {
        console.log("修改修改修改修改修改修改修改修改修改");
        this.appHttp({
          url: this.appHttp.adornAppUrl("/MMaintenance/getone"),
          method: "get",
          params: this.appHttp.adornParams({
            userId: this.userInfo.user.userName,
            Id: id,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.dataForm = data.map.instance[0];
            this.dataForm.CREATEMAN = this.userInfo.user.userName;
            this.dataForm.CREATEDATE = data.map.now;
            this.kid = data.map.kid;
            this.dgj = 1;
            console.log(
              "2222222222instance:" + JSON.stringify(data.map.instance[0])
            );
          }
        });
      }
    },

    gjchange(){
      this.appHttp({
          url: this.appHttp.adornAppUrl("/MMaintenance/getcode"),
          method: "get",
          params: this.appHttp.adornParams({
            isdgj:this.dataForm.isdgj
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.dataForm.erpcode = data.map.erpcode;
            this.dataForm.mnum = data.map.macodice;
            console.log(
              "2222222222instance:" + JSON.stringify(data.map.instance[0])
            );
          }
        });
    },

    getCODESCOMData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/MMaintenance/getCODESCOM"),
        method: "get",
        params: this.appHttp.adornParams({
          userId: this.userInfo.user.userName,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.CODESCOMData = data.map.codescomlist;
            console.log("44444444444:" + JSON.stringify(this.CODESCOMData));
          } else {
            this.CODESCOMData = [];
          }
        } else {
          this.CODESCOMData = [];
        }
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
