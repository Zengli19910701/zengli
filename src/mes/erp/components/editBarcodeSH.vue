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
          <el-form-item label="二维码" prop="erpcode">
            <el-tag>{{ dataForm.erpcode }}</el-tag>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="物料名称" prop="ardesart">
            <el-tag>{{ dataForm.ardesart }}</el-tag>
            <!-- <el-input
              v-model="dataForm.ardesart"
              clearable
              placeholder="请输入物料名称"
            ></el-input> -->
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="物料编码" prop="arcodice">
            <el-tag>{{ dataForm.arcodice }}</el-tag>
            <!-- <el-input
              v-model="dataForm.arcodice"
              clearable
              placeholder="请输入物料编码"
            ></el-input> -->
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="零件图号" prop="drawno">
            <el-tag>{{ dataForm.drawno }}</el-tag>
            <!-- <el-input
              v-model="dataForm.drawno"
              clearable
              placeholder="请输入零件图号"
            ></el-input> -->
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="项目名称" prop="coDescom">
            <el-select
              clearable
              v-model="dataForm.coDescom"
              filterable
              default-first-option
              placeholder="请选择项目名称"
              size="small"
              :filter-method="filterCheck"
              collapse-tags
            >
              <el-option
                v-for="item in COCODICEData30"
                :key="item.COCODICE"
                :label="item.COCODICEN"
                :value="item.COCODICE"
              >
              </el-option>
              <el-option
                v-if="COCODICEData30.length === 30 && COCODICEData.length > 30"
                value="tip"
                disabled
              >
                <span class="gray">只显示前30条数据,更多请输入查询</span>
              </el-option>
            </el-select>
          </el-form-item>
          <!-- <el-form-item label="项目名称" prop="COCODICE">
            <el-input
              v-model="dataForm.COCODICE"
              placeholder="请输入项目名称"
            ></el-input>
          </el-form-item> -->
        </el-col>
        <el-col :span="12">
          <el-form-item label="创建日期" prop="createDate">
            <el-tag>{{ dataForm.createDate }}</el-tag>
          </el-form-item>
        </el-col>
        <!-- <el-col :span="12">
          <el-form-item label="型号规格" prop="ggxh">
            <el-input
              v-model="dataForm.ggxh"
              clearable
              placeholder="请输入型号规格"
            ></el-input>
          </el-form-item>
        </el-col> -->
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="创建人" prop="createman">
            <el-tag>{{ dataForm.createman }}</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>

    <span slot="footer" class="dialog-footer">
      <!-- <el-button
        type="primary"
        @click="dataFormSubmit()"
        :disabled="isSubmitDisable"
        >保存</el-button
      > -->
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
​
<script>
export default {
  name: "editBarcodeSH",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      isInserting: false,
      visible: false,
      deptlist: [],
      wclist: [],
      devlist: [],
      COCODICEData: [],
      COCODICEData30: [],
      dataListLoading: false,
      id: "",
      userInfo: "",
      dataForm: {
        erpcode: "",
        arcodice: "",
        ardesart: "",
        drawno: "",
        coDescom: "",
        // ggxh: "",
        createman: "",
        createDate: "",
      },
      dataRule: {
        arcodice: [
          { required: true, message: "物料编码不能为空", trigger: "blur" },
        ],
        coDescom: [
          { required: true, message: "项目名称不能为空", trigger: "blur" },
        ],
        ardesart: [
          { required: true, message: "物料名称不能为空", trigger: "blur" },
        ],
      },
    };
  },
  created() {
    this.getCOCODICEData();
  },
  methods: {
    //处理弹框
    initSet(fg, reqnum, row, id) {
      this.isInserting = fg === "0" || fg === undefined;
      this.id = id;
      // console.log("sessionStorage:" + JSON.stringify(sessionStorage));
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.visible = true;
      this.dataListLoading = true;
      this.dataForm.erpcode = reqnum;
      this.getCOCODICEData();
      if (this.isInserting) {
        //新增
        this.dataForm.ardesart = row.ardesart;
        this.dataForm.arcodice = row.arcodice;
        this.dataForm.drawno = row.drawno;
        this.dataForm.coDescom = "";
        // this.dataForm.ggxh = "";
        this.dataForm.createman = this.userInfo.user.realName;
        // yyyy-mm-dd hh24:mi:ss
        var dt = new Date();
        var y = dt.getFullYear();
        var m = dt.getMonth() + 1;
        var d = dt.getDate();
        var hh = dt.getHours();
        var mm = dt.getMinutes();
        var ss = dt.getSeconds();
        this.dataForm.createDate =
          y + "-" + m + "-" + d + " " + hh + ":" + mm + ":" + ss;
      } else {
        //修改
        this.dataForm = row;
      }
    },

    getCOCODICEData() {
      this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"));
      this.appHttp({
        url: this.appHttp.adornAppUrl("/WarehouseBarcode/getCOCODICEData"),
        method: "get",
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          if (data.map !== undefined) {
            this.COCODICEData = data.map.cocodicelist;
            this.COCODICEData30 = data.map.cocodicelist.slice(0, 30);
            //  console.log("44444444444:" + JSON.stringify(this.FSUserData));
          } else {
            this.COCODICEData = [];
            this.COCODICEData30 = [];
          }
        } else {
          this.COCODICEData = [];
          this.COCODICEData30 = [];
        }
      });
    },

    filterCheck(query = "") {
      query = query.replace(/\s*/g, "");
      var list = this.COCODICEData.filter((item) => {
        return item.COCODICEN && item.COCODICEN.includes(query);
      });
      if (list.length > 30) {
        this.COCODICEData30 = list.slice(0, 30);
      } else {
        this.COCODICEData30 = list;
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
      this.appHttp({
        url: this.appHttp.adornAppUrl("/WarehouseBarcode/savenew"),
        method: "get",
        params: this.appHttp.adornParams({
          erpCode: this.dataForm.erpcode,
          mnum: this.dataForm.arcodice,
          mname: this.dataForm.ardesart,
          arcodice: this.dataForm.drawno,
          COCODICE: this.dataForm.coDescom,
          ggxh: "", //this.dataForm.ggxh,
          CREATEMAN: this.dataForm.createman,
          isInserting: this.isInserting,
          id: this.id,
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

<style scoped>
.button2 {
  color: #fff;
  background-color: #2d6be9;
  width: 70px;
}
</style>