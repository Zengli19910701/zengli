<template>
  <el-dialog
    :title="isInserting ? '新增' : '修改'"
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
          <el-form-item label="类型" prop="agvmsg">
            <el-radio-group
              @change="lxchange"
              fill="#2062e6e0"
              v-model="dataForm.agvmsg"
              :disabled="!isInserting"
            >
              <el-radio-button :label="1">叉车</el-radio-button>
              <el-radio-button :label="0">重载</el-radio-button>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="取货区域" prop="sagvposition">
            <el-select
              v-model="dataForm.sagvposition"
              filterable
              clearable
              default-first-option
              placeholder="请选择取货区域"
              size="small"
              @change="sqselectChange"
              style="width: 90%"
              :disabled="!isInserting"
            >
              <el-option
                v-for="item in sqypositionlist"
                :key="item.AGVPOSITION"
                :label="item.AGVPOSITION"
                :value="item.AGVPOSITION"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="取货站点" prop="sagvpositionno">
            <el-select
              v-model="dataForm.sagvpositionno"
              filterable
              default-first-option
              clearable
              placeholder="请选择取货站点"
              size="small"
              @change="saselectChange"
              style="width: 90%"
              :disabled="!isInserting"
            >
              <el-option
                v-for="item in sagvpositionlist"
                :key="item.AGVPOSITIONNO"
                :label="item.AGVPOSITIONNAME"
                :value="item.AGVPOSITIONNO"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="送货区域" prop="eagvposition">
            <el-select
              v-model="dataForm.eagvposition"
              filterable
              default-first-option
              clearable
              placeholder="请选择送货区域"
              size="small"
              @change="eqselectChange"
              style="width: 90%"
              :disabled="!isInserting"
            >
              <el-option
                v-for="item in eqypositionlist"
                :key="item.AGVPOSITION"
                :label="item.AGVPOSITION"
                :value="item.AGVPOSITION"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="送货站点" prop="eagvpositionno">
            <el-select
              v-model="dataForm.eagvpositionno"
              filterable
              default-first-option
              clearable
              placeholder="请选择送货站点"
              size="small"
              @change="easelectChange"
              style="width: 90%"
              :disabled="!isInserting"
            >
              <el-option
                v-for="item in eagvpositionlist"
                :key="item.AGVPOSITIONNO"
                :label="item.AGVPOSITIONNAME"
                :value="item.AGVPOSITIONNO"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="托盘规格" prop="agvsizeno">
            <el-select
              clearable
              v-model="dataForm.agvsizeno"
              filterable
              default-first-option
              placeholder="请选择托盘规格"
              size="small"
              style="width: 90%"
              :disabled="!isInserting"
            >
              <el-option label="大" value="3"></el-option>
              <el-option label="中" value="2"></el-option>
              <el-option label="小" value="1"></el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="托盘条码" prop="stockBarcode">
            <el-input
              class="input"
              clearable
              style="font-color: red; width: 90%"
              placeholder="请输入托盘条码"
              v-model="dataForm.stockBarcode"
              :disabled="!isInserting"
            >
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col>
          <el-button
            type="primary"
            size="mini"
            icon="el-icon-circle-plus"
            class="button3"
            @click="Addrow()"
            >物料
          </el-button>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;|<el-button
            type="primary"
            size="mini"
            icon="el-icon-remove"
            class="button4"
            @click="delerowa"
            >物料
          </el-button>
          <!-- delerow(item, index) -->
        </el-col>
      </el-row>
    </el-form>
    <vxe-table
      style="width: 615px; margin-left: 4%"
      align="center"
      size="mini"
      show-overflow
      export-config
      highlight-current-row
      highlight-current-column
      :row-class-name="tableRowClassName"
      @checkbox-change="selectionChangeHandle"
      @checkbox-all="selectionChangeHandle"
      resizable
      row-key
      border
      :loading="dataListLoading"
      :edit-config="{ trigger: 'click', mode: 'row' }"
      :data="dataList"
    >
      <vxe-table-column type="checkbox" checked width="30" />
      <vxe-table-column type="seq" title="序号" width="50"></vxe-table-column>
      <vxe-table-column
        title="ids"
        field="ids"
        :visible="false"
      ></vxe-table-column>
      <vxe-table-column
        title="物料条码"
        field="goodsCode"
        :edit-render="{}"
        :show-overflow-tooltip="true"
      >
        <template #edit="{ row }">
          <vxe-input v-model="row.goodsCode" type="text"></vxe-input>
        </template>
      </vxe-table-column>
      <vxe-table-column
        title="物料数量"
        width="110"
        field="quantity"
        :edit-render="{}"
        :show-overflow-tooltip="true"
      >
        <template #edit="{ row }">
          <vxe-input v-model="row.quantity" type="text"></vxe-input>
        </template>
      </vxe-table-column>
    </vxe-table>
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
      sagvpositionlist: [],
      sqypositionlist: [],
      eagvpositionlist: [],
      eqypositionlist: [],
      dataList: [],
      checklist: [],
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        agvmsg: "1",
        sagvposition: "",
        sagvpositionno: "",
        eagvposition: "",
        eagvpositionno: "",
        agvsizeno: "",
        stockBarcode: "",
      },
    };
  },
  methods: {
    init(id) {
      this.id = id;
      this.isInserting = id === "" || id === undefined;
      this.visible = true;
      this.dataList = [];
      //新增
      if (this.isInserting) {
        console.log("新增新增新增新增新增新增新增新增新增新增");
        this.dataForm.agvmsg = "1";
        this.dataForm.sagvposition = "";
        this.dataForm.sagvpositionno = "";
        this.dataForm.eagvposition = "";
        this.dataForm.eagvpositionno = "";
        this.dataForm.agvsizeno = "";
        this.dataForm.stockBarcode = "";
        this.getsQYPositionData();
        this.geteQYPositionData();
      } else {
        console.log("修改修改修改修改修改修改修改修改修改");
        this.appHttp({
          url: this.appHttp.adornAppUrl("/AGVCalling/getOne"),
          method: "get",
          params: this.appHttp.adornParams({
            id: id,
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.dataForm = data.map.agvcallModel;
            this.dataList = data.map.list;
            this.getsQYPositionData();
            this.geteQYPositionData();
            this.getsAGVPositionData();
            this.geteAGVPositionData();
            console.log("2222222222instance:" + JSON.stringify(this.dataList));
          }
        });
      }
    },

    // 表格checkBox多选
    selectionChangeHandle(val) {
      this.checklist = [];
      for (let i = 0; i < val.records.length; i++) {
        this.checklist.push(val.records[i].ids);
      }
    },

    getsAGVPositionData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/AGVCalling/getzPosition"),
        method: "get",
        params: this.appHttp.adornParams({
          agvposition: this.dataForm.sagvposition,
          agvmsg: this.dataForm.agvmsg,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.sagvpositionlist = data.map.positionlist;
          } else {
            this.sagvpositionlist = [];
          }
        } else {
          this.sagvpositionlist = [];
        }
      });
    },

    getsQYPositionData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/AGVCalling/getqPosition"),
        method: "get",
        params: this.appHttp.adornParams({
          agvpositionno: this.dataForm.sagvpositionno,
          agvmsg: this.dataForm.agvmsg,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.sqypositionlist = data.map.positionlist;
          } else {
            this.sqypositionlist = [];
          }
        } else {
          this.sqypositionlist = [];
        }
      });
    },

    geteAGVPositionData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/AGVCalling/getzPosition"),
        method: "get",
        params: this.appHttp.adornParams({
          agvposition: this.dataForm.eagvposition,
          agvmsg: this.dataForm.agvmsg,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.eagvpositionlist = data.map.positionlist;
          } else {
            this.eagvpositionlist = [];
          }
        } else {
          this.eagvpositionlist = [];
        }
      });
    },

    geteQYPositionData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/AGVCalling/getqPosition"),
        method: "get",
        params: this.appHttp.adornParams({
          agvpositionno: this.dataForm.eagvpositionno,
          agvmsg: this.dataForm.agvmsg,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.eqypositionlist = data.map.positionlist;
          } else {
            this.eqypositionlist = [];
          }
        } else {
          this.eqypositionlist = [];
        }
      });
    },

    sqselectChange(val) {
      this.sagvposition = val;
      this.dataForm.sagvpositionno = "";
      this.getsAGVPositionData();
    },

    saselectChange(val) {
      this.sagvpositionno = val;
      if (this.dataForm.sagvposition.length == 0) {
        this.getsQYPositionData();
      }
    },

    eqselectChange(val) {
      this.eagvposition = val;
      this.dataForm.eagvpositionno = "";
      this.geteAGVPositionData();
    },

    easelectChange(val) {
      this.eagvpositionno = val;
      if (this.dataForm.eagvposition.length == 0) {
        this.geteQYPositionData();
      }
    },

    lxchange(val) {
      this.agvmsg = val;
      this.dataForm.sagvposition = "";
      this.dataForm.sagvpositionno = "";
      this.dataForm.eagvposition = "";
      this.dataForm.eagvpositionno = "";
      this.getsQYPositionData();
      this.geteQYPositionData();
    },

    tableRowClassName({ row, rowIndex }) {
      row.ids = rowIndex;
    },

    Addrow() {
      this.dataList.push({ goodsCode: "", quantity: "" });
    },
    delerow(item, index) {
      this.dataList.splice(index, 1);
    },
    delerowa() {
      if (this.checklist.length == 0) {
        this.$alert("请先选择要删除的数据", "提示", {
          confirmButtonText: "确定",
        });
      } else {
        this.dataList.splice(this.checklist[0], 1);
      }
    },

    // 表单提交
    dataFormSubmit() {
      this.isSubmitDisable = true;
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      if (this.dataForm.agvmsg.length == 0) {
        alert("请选择类型");
        return;
      }
      if (
        this.dataForm.agvmsg == 0 &&
        (this.dataForm.sagvpositionno.length == 0 ||
          this.dataForm.eagvpositionno.length == 0)
      ) {
        alert("请将站点信息填写完整");
        return;
      }
      if (this.dataForm.agvmsg == 1) {
        if (
          this.dataForm.sagvpositionno.length == 0 ||
          this.dataForm.eagvpositionno.length == 0
        ) {
          alert("请将站点信息填写完整");
          return;
        }
      }
      this.appHttp({
        url: this.appHttp.adornAppUrl("/AGVCalling/dataFormSubmit"),
        method: "get",
        params: this.appHttp.adornParams({
          isInserting: this.isInserting,
          id: this.id,
          agvmsg: this.dataForm.agvmsg,
          sagvposition: this.dataForm.sagvposition,
          sagvpositionname: this.dataForm.sagvpositionno,
          eagvposition: this.dataForm.eagvposition,
          eagvpositionname: this.dataForm.eagvpositionno,
          agvsize: this.dataForm.agvsizeno,
          stockBarcode: this.dataForm.stockBarcode,
          dataList: JSON.stringify(this.dataList),
          userId: this.userInfo.user.userName,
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
/* .el-input /deep/ .el-input__inner {
  color: rgb(83, 80, 80) !important;
  cursor: pointer;
}

.el-select /deep/ .el-select__inner {
  color: rgb(17, 17, 17) !important;
 
}

select[disabled="disabled"]::-ms-value {
  color: #000;
} */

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
