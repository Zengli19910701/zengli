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
      <el-form-item label="检验组编号" prop="testgroupno">
        <el-input
          v-model="dataForm.testgroupno"
          placeholder="检验组编号"
        ></el-input>
      </el-form-item>
      <el-form-item label="检验组名称" prop="testgroupname">
        <el-input
          v-model="dataForm.testgroupname"
          placeholder="检验组名称"
        ></el-input>
      </el-form-item>
      <el-form-item label="部门编号" prop="deptno">
        <el-input v-model="dataForm.deptno" style="width:92%" placeholder="部门编号"></el-input>
        <el-button  icon="el-icon-s-finance" @click="selectDept()" size="small"/>
      </el-form-item>
      <el-form-item label="部门名称" prop="deptname">
        <el-input v-model="dataForm.deptname" placeholder="部门名称"></el-input>
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input
          type="textarea"
          :autosize="{ minRows: 2, maxRows: 4 }"
          v-model="dataForm.remark"
          placeholder="备注"
        ></el-input>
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

    <selectDept ref="selectDept" @setDeptResult="setDeptResult(arguments)"/>

  </el-dialog>
</template>
<script>
import selectDept from '../components/selectDept.vue'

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
        testgroupno: "",
        testgroupname: "",
        deptno: "",
        deptname: "",
        remark: "",
      },
      dataRule: {
        testgroupno: [
          { required: true, message: "检验组编号不能为空", trigger: "blur" },
        ],
        testgroupname: [
          { required: true, message: "检验组名称不能为空", trigger: "blur" },
        ],
        deptno: [
          { required: true, message: "部门编号不能为空", trigger: "blur" },
        ],
        deptname: [
          { required: true, message: "部门名称不能为空", trigger: "blur" },
        ],
      },
    };
  },
  components: {
    selectDept,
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
        this.dataForm.id = "";
        this.dataForm.testgroupno = "";
        this.dataForm.testgroupname = "";
        this.dataForm.deptno = "";
        this.dataForm.deptname = "";
        this.dataForm.remark = "";
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl("/basTestgroup/id"),
          methods: "get",
          params: this.appHttp.adornParams({
            id: encodeURIComponent(this.dataForm.id),
          }),
        }).then(({ data }) => {
          // console.log("修改检验组",data);
          if (data && data.code === 40000) {
            this.dataForm.testgroupno = data.instance.testgroupno;
            this.dataForm.testgroupname = data.instance.testgroupname;
            this.dataForm.deptno = data.instance.deptno;
            this.dataForm.deptname = data.instance.deptname;
            this.dataForm.remark = data.instance.remark;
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
            url: this.appHttp.adornAppUrl("/basTestgroup"),
            method: this.isInserting ? "post" : "put",
            data: this.appHttp.adornParams({
              id: this.dataForm.id || undefined,
              testgroupno: this.dataForm.testgroupno,
              testgroupname: this.dataForm.testgroupname,
              deptno: this.dataForm.deptno,
              deptname: this.dataForm.deptname,
              remark: this.dataForm.remark,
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

    // 选择负责部门信息
    selectDept(){
      this.$nextTick(()=>{
        this.$refs.selectDept.open();
      })
    },
    // 负责部门信息显示
    setDeptResult(arg){
      var selectionOrder = arg[0];
      this.dataForm.deptno = selectionOrder[selectionOrder.length-1].deptno
      this.dataForm.deptname = selectionOrder[selectionOrder.length-1].deptname
    },
  },
};
</script>