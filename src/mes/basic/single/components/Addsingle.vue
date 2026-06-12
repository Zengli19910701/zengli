<template>
  <el-dialog
    :title="isInserting ? '新增' : '修改'"
    :close-on-click-modal="false"
    :visible.sync="visible"
    width="900px"
    append-to-body
  >
    <el-form
      :model="dataForm"
      :rules="dataRule"
      ref="dataForm"
      @keyup.enter.native="dataFormSubmit()"
      label-width="150px"
    >
      <el-form-item label="批次号" prop="olCodice">
        <el-input v-model="dataForm.olCodice" placeholder="批次号"></el-input>
      </el-form-item>
      <el-form-item label="单件编号" prop="singleNo">
        <el-input v-model="dataForm.singleNo" placeholder="单件编号"></el-input>
      </el-form-item>
      <el-form-item label="顺序号" prop="orderno">
        <el-input v-model="dataForm.orderno" placeholder="顺序号"></el-input>
      </el-form-item>
      <el-form-item label="ERP条码" prop="erpCode">
        <el-input v-model="dataForm.erpCode" placeholder="ERP条码"></el-input>
      </el-form-item>
      <el-form-item label="是否有效" prop="isVaild">
        <el-radio-group v-model="dataForm.isVaild">
          <el-radio-button :label="1">有效</el-radio-button>
          <el-radio-button :label="0">无效</el-radio-button>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="是否合格" prop="cstatus">
        <el-radio-group v-model="dataForm.cstatus">
          <el-radio-button :label="1">合格</el-radio-button>
          <el-radio-button :label="0">不合格</el-radio-button>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="报工id" prop="fbId">
        <el-input v-model="dataForm.fbId" placeholder="报工id"></el-input>
      </el-form-item>
      <el-form-item label="返工次数" prop="fgTimes">
        <el-input v-model="dataForm.fgTimes" placeholder="返工次数"></el-input>
      </el-form-item>
      <el-form-item label="不合格次数" prop="bhTimes">
        <el-input
          v-model="dataForm.bhTimes"
          placeholder="不合格次数"
        ></el-input>
      </el-form-item>
      <el-form-item label="单件状态" prop="olsStatus">
        <el-radio-group v-model="dataForm.olsStatus">
          <el-radio-button :label="0">提交首件检验</el-radio-button>
          <el-radio-button :label="5">首件通过</el-radio-button>
          <el-radio-button :label="10">首件不通过</el-radio-button>
          <el-radio-button :label="15">自检中</el-radio-button>
          <el-radio-button :label="20">专检中</el-radio-button>
          <el-radio-button :label="25">流检中</el-radio-button>
          <el-radio-button :label="35">返工</el-radio-button>
          <el-radio-button :label="40">返修</el-radio-button>
        </el-radio-group>
      </el-form-item>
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
  name: "add-or-update",
  data() {
    return {
      sectionList: "",
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        id: "",
        olCodice: "",
        singleNo: "",
        orderno: "",
        erpCode: "",
        isVaild: "",
        cstatus: "",
        fbId: "",
        fgTimes: "",
        bhTimes: "",
        olsStatus: "",
      },
      dataRule: {
        olCodice: [
          { required: true, message: "批次号不能为空", trigger: "blur" },
        ],
        singleNo: [
          { required: true, message: "单件编号不能为空", trigger: "blur" },
        ],
        orderno: [
          { required: true, message: "顺序号不能为空", trigger: "blur" },
        ],
        erpCode: [
          { required: true, message: "ERP条码不能为空", trigger: "blur" },
        ],
        fgTimes: [
          {
            pattern: /^-?[0-9]\d*$/,
            required: true,
            message: "需要输入整数",
            trigger: "blur",
          },
        ],
        bhTimes: [
          {
            pattern: /^-?[0-9]\d*$/,
            required: true,
            message: "需要输入整数",
            trigger: "blur",
          },
        ],
      },
    };
  },
  methods: {
    init(id) {
      if (this.$refs["dataForm"] !== undefined) {
        this.$refs["dataForm"].resetFields();
      }
      this.isInserting = id === "" || id === undefined;
      this.dataForm.id = id;
      this.visible = true;

      // 新增
      if (this.isInserting) {
        this.dataForm.olCodice = "";
        this.dataForm.singleNo = "";
        this.dataForm.orderno = "";
        this.dataForm.erpCode = "";
        this.dataForm.isVaild = "1";
        this.dataForm.cstatus = "1";
        this.dataForm.fbId = "";
        this.dataForm.fgTimes = "";
        this.dataForm.bhTimes = "";
        this.dataForm.olsStatus = "0";
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl("/basSingleinfo/" + this.dataForm.id),
          methods: "get",
        }).then(({ data }) => {
          console.log(data);
          if (data && data.code === 40000) {
            this.dataForm = data.instance;
          }
        });
      }
    },

    // 表单提交
    dataFormSubmit() {
      this.isSubmitDisable = true;
      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/basSingleinfo"),
            method: this.isInserting ? "post" : "put",
            data: this.appHttp.adornParams({
              id: this.dataForm.id || undefined,
              olCodice: this.dataForm.olCodice,
              singleNo: this.dataForm.singleNo,
              orderno: this.dataForm.orderno,
              erpCode: this.dataForm.erpCode,
              isVaild: this.dataForm.isVaild,
              cstatus: this.dataForm.cstatus,
              fbId: this.dataForm.fbId,
              fgTimes: this.dataForm.fgTimes,
              bhTimes: this.dataForm.bhTimes,
              olsStatus: this.dataForm.olsStatus,
            }),
          }).then(({ data }) => {
            if (data && data.code === 40000) {
              console.log(data);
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