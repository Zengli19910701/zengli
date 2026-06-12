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
        <el-col :span="24">
          <el-form-item label="项目状态" prop="projectState">
            <el-radio-group v-model="dataForm.projectState">
              <el-radio-button :label="0">准备</el-radio-button>
              <el-radio-button :label="1">执行</el-radio-button>
              <el-radio-button :label="2">关闭</el-radio-button>
              <el-radio-button :label="3">暂停</el-radio-button>
              <el-radio-button :label="4">取消</el-radio-button>
              <el-radio-button :label="5">入库</el-radio-button>
              <el-radio-button :label="6">发货</el-radio-button>
              <el-radio-button :label="7">交付</el-radio-button>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-form-item label="计划时间" prop="jhsj">
          <el-date-picker
            v-model="jhsj"
            type="daterange"
            value-format="yyyy-MM-dd"
            range-separator="至"
            start-placeholder="计划开工时间"
            end-placeholder="计划完工时间"
            style="width: 72%"
          />
        </el-form-item>
      </el-row>

      <el-row>
        <el-col :span="11">
          <el-form-item label="项目编码" prop="projectNo">
            <el-input
              v-model="dataForm.projectNo"
              placeholder="项目编码"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="11">
          <el-form-item label="工号名称" prop="projectName">
            <el-input
              v-model="dataForm.projectName"
              placeholder="工号名称"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="11">
          <el-form-item label="计划数量" prop="jhsl">
            <el-input v-model="dataForm.jhsl" placeholder="计划数量"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="11">
          <el-form-item label="计量单位" prop="jldw">
            <el-input v-model="dataForm.jldw" placeholder="计量单位"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="11">
          <el-form-item label="交付产品编码" prop="productNo">
            <el-input
              v-model="dataForm.productNo"
              placeholder="交付产品编码"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="11">
          <el-form-item label="交付产品名称" prop="productName">
            <el-input
              v-model="dataForm.productName"
              placeholder="交付产品名称"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="11">
          <el-form-item label="船号" prop="shipNo">
            <el-input v-model="dataForm.shipNo" placeholder="船号"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="11">
          <el-form-item label="船东" prop="shipOwner">
            <el-input
              v-model="dataForm.shipOwner"
              placeholder="船东"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="11">
          <el-form-item label="订货客户" prop="dhkh">
            <el-input v-model="dataForm.dhkh" placeholder="订货客户"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="11">
          <el-form-item label="主承制部门" prop="mainDept">
            <el-input
              v-model="dataForm.mainDept"
              placeholder="主承制部门"
            ></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <el-row>
        <el-col :span="11">
          <el-form-item label="工期" prop="timeLimit">
            <el-input
              v-model="dataForm.timeLimit"
              placeholder="工期"
            ></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="11">
          <el-form-item label="是否MES上线" prop="isOnMes">
            <el-tag>手工创建</el-tag>
          </el-form-item>
        </el-col>
      </el-row>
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
      isInserting: false,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      jhsj: "",
      dataForm: {
        id: "",
        projectNo: "",
        projectName: "",
        projectState: "1",
        dhkh: "",
        jhsl: "",
        jldw: "",
        jhkgsj: "",
        jhwgsj: "",

        // qwjfq:'',
        // protype:'',
        productNo: "",
        productName: "",

        shipNo: "",
        shipOwner: "",
        timeLimit: "",
        mainDept: "",

        isOnMes: "",
        // isOnErp: '',
        // isgz:''
      },
      dataRule: {
        projectNo: [
          { required: true, message: "项目编码不能为空", trigger: "blur" },
        ],
        jhsl: [
          {
            pattern: /^-?[1-9]\d*$/,
            required: true,
            message: "需要输入整数",
            trigger: "blur",
          },
        ],
        timeLimit: [
          {
            pattern: /^-?[1-9]\d*$/,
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
        this.dataForm.projectNo = "";
        this.dataForm.projectName = "";
        this.dataForm.projectState = "";
        this.dataForm.dhkh = "";
        this.dataForm.jhsl = "";
        this.dataForm.jldw = "";
        this.dataForm.jhkgsj = "";
        this.dataForm.jhwgsj = "";
        this.jhsj = "";

        // this.dataForm.qwjfq = ''
        // this.dataForm.protype = ''
        this.dataForm.productNo = "";
        this.dataForm.productName = "";

        this.dataForm.shipNo = "";
        this.dataForm.shipOwner = "";
        this.dataForm.timeLimit = "";
        this.dataForm.mainDept = "";

        this.dataForm.isOnMes = "1";
        // this.dataForm.isOnErp = ''
        // this.dataForm.isgz= ''
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl("/basProject/" + this.dataForm.id),
          methods: "get",
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            // console.log('data.instance:'+JSON.stringify(data))
            this.dataForm = data.instance;
            if (this.dataForm.jhkgsj != null) {
              this.jhsj = [];
              this.jhsj.push(this.dataForm.jhkgsj, this.dataForm.jhwgsj);
            }
          }
        });
      }
    },

    // 表单提交
    dataFormSubmit() {
      this.isSubmitDisable = true;
      //计划时间
      console.log(this.jhsj);

      this.dataForm.jhkgsj = this.jhsj[0];
      this.dataForm.jhwgsj = this.jhsj[1];
      this.$refs["dataForm"].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl("/basProject"),
            method: this.isInserting ? "post" : "put",
            data: this.appHttp.adornParams({
              projectNo: this.dataForm.projectNo,
              projectName: this.dataForm.projectName,
              projectState: this.dataForm.projectState,
              dhkh: this.dataForm.dhkh,
              jhsl: this.dataForm.jhsl,
              jldw: this.dataForm.jldw,
              jhkgsj: this.dataForm.jhkgsj,
              jhwgsj: this.dataForm.jhwgsj,
              // 'qwjfq': this.dataForm.qwjfq,
              // 'protype': this.dataForm.protype,
              productNo: this.dataForm.productNo,
              productName: this.dataForm.productName,
              shipNo: this.dataForm.shipNo,
              shipOwner: this.dataForm.shipOwner,
              timeLimit: this.dataForm.timeLimit,
              mainDept: this.dataForm.mainDept,
              isOnMes: this.dataForm.isOnMes,
              // 'isOnErp': this.dataForm.isOnErp,
              // 'isgz':this.dataForm.isgz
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