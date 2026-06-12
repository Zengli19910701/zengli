<template>
  <el-dialog
    :title="'工艺新增'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="1080px"
    append-to-body
  >
    <el-form
      :model="dataForm"
      :rules="dataRule"
      ref="dataForm"
      @keyup.enter.native="dataFormSubmit()"
      label-width="120px"
    >
      <el-row>
        <el-col :span="6">
          <el-form-item label="工序号" prop="gxnum">
            <el-input v-model="dataForm.gxnum" placeholder="请输入工序号">
            </el-input> </el-form-item
        ></el-col>
        <el-col :span="6">
          <el-form-item label="工序名称" prop="processnum">
            <el-select v-model="dataForm.processnum" size="mini" filterable>
              <el-option
                v-for="(item, fnumber) in gxlist"
                :key="fnumber"
                :label="item.fnumber + ' - ' + item.fname"
                :value="item.fnumber"
                @click.native="gxClick(item.fname)"
              >
              </el-option>
            </el-select> </el-form-item
        ></el-col>
        <el-col :span="6">
          <el-form-item label="主承制部门" prop="deptnum">
            <el-select
              v-model="dataForm.deptnum"
              @change="getwclist"
              size="mini"
            >
              <el-option
                v-for="(item, code) in deptlist"
                :key="code"
                :label="item.name"
                :value="item.code"
                @click.native="deptClick(item.name)"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="工作中心" prop="wcnum">
            <el-select v-model="dataForm.wcnum" size="mini" filterable>
              <el-option
                v-for="(item, wcno) in wclist"
                :key="wcno"
                :label="item.wcname"
                :value="item.wcno"
                @click.native="wcClick(item.wcname)"
              >
              </el-option>
            </el-select> </el-form-item
        ></el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="单件定额工时" prop="degs">
            <el-input
              v-model="dataForm.degs"
              placeholder="单件定额工时"
              type="number"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="是否关键工序" prop="iskey">
            <template>
              <el-radio v-model="dataForm.iskey" label="0">否</el-radio>
              <el-radio v-model="dataForm.iskey" label="1">是</el-radio>
            </template>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="24">
          <el-form-item label="工艺备注">
            <el-input
              type="textarea"
              v-model="dataForm.gybz"
              placeholder="请输入工艺备注信息"
            ></el-input> </el-form-item
        ></el-col>
      </el-row>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button
        type="primary"
        @click="dataFormSubmit()"
        :disabled="isSubmitDisable"
        icon="el-icon-receiving"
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
  name: "addManuOrderInfogy",
  data() {
    return {
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      dataForm: {
        olcodice: "",
        gxnum: "",
        processnum: "",
        processname: "",
        deptnum: "",
        deptname: "",
        wcnum: "",
        wcname: "",
        olqta: "1",
        degs: "",
        iskey: "0",
        gybz: "",
      },
      gxlist: [],
      deptlist: [],
      wclist: [],
      dataRule: {
        gxnum: [{ required: true, message: "工序号不能为空", trigger: "blur" }],
        processnum: [
          { required: true, message: "工序名称不能为空", trigger: "blur" },
        ],
        deptnum: [
          { required: true, message: "主承制部门不能为空", trigger: "blur" },
        ],
        wcnum: [
          { required: true, message: "工作中心不能为空", trigger: "blur" },
        ],
        degs: [
          { required: true, message: "单件定额工时不能为空", trigger: "blur" },
        ],
      },
    };
  },

  components: {},
  methods: {
    //处理弹框
    initSet(rrow) {
      //初始化
      this.gxlist = [];
      this.deptlist = [];

      this.dataForm.olcodice = rrow.olCodice;
      this.dataForm.olqta = rrow.olQta;
      this.dataForm.processnum = "";
      this.dataForm.deptnum = "";
      this.dataForm.wcnum = "";
      this.dataForm.degs = 1;

      this.visible = true;
      this.$nextTick(() => {
        this.$refs["dataForm"].resetFields();

        //获取工序，主制部门
        this.appHttp({
          url: this.appHttp.adornAppUrl("manuOrder/getGxDeptList"),
          method: "get",
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            //console.log("data:" + JSON.stringify(data));
            this.gxlist = data.map.bplist;

            this.deptlist = data.map.bdlist;
          } else {
            this.gxlist = [];
            this.deptlist = [];
          }
          this.dataListLoading = false;
        });
      });
    },
    //表头校验是否通过
    isValidate() {
      let isV = true;
      if (this.$refs["dataForm"] != undefined) {
        this.$refs["dataForm"].validate((valid) => {
          isV = valid;
        });
      }
      return isV;
    },

    //获取点击的工序名称
    gxClick(val) {
      this.dataForm.processname = val;
    },

    //获取点击的主制部门名称
    deptClick(val) {
      this.dataForm.deptname = val;
    },

    //获取点击的工作中心名称
    wcClick(val) {
      this.dataForm.wcname = val;
    },

    //部门下拉框选择部门后更新工作中心列表
    getwclist() {
      this.wclist = [];
      this.dataForm.wcnum = "";
      //获取部门下的工作中心信息
      this.appHttp({
        url: this.appHttp.adornAppUrl("/manuProcess/wcInfoByDept"),
        method: "get",
        params: this.appHttp.adornParams({
          deptnum: this.dataForm.deptnum + "00",
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          //console.log("row.xzwcnum:" + JSON.stringify(row.xzwcnum));
          this.wclist = data.wcList;
        }
      });
    },

    // 表单提交
    dataFormSubmit() {
      if (!this.isValidate()) {
        this.$message.error("请填写完整后再提交。");
        return;
      }
      this.isSubmitDisable = true;

      this.appHttp({
        url: this.appHttp.adornAppUrl("manuOrder/addOrderGy"),
        method: "post",
        data: this.appHttp.adornParams({
          dataform: this.dataForm,
        }),
      }).then(({ data }) => {
        if (data && data.code === 40000) {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message({
            message: data.info,
            type: "success",
            duration: 1500,
          });
          this.visible = false;
          this.$emit("refresh");
          //this.$parent.refresh();
        } else {
          this.messageBox && this.messageBox.close();
          this.messageBox = this.$message.error(data.info);
        }
      });
      setTimeout(() => {
        this.isSubmitDisable = false;
      }, 500);
    },
  },
};
</script>
