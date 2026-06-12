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
          <el-form-item label="人员编号" prop="code">
            <el-tag>{{dataForm.code}}</el-tag>
          </el-form-item>
          <el-form-item label="人员名称" prop="name">
            <el-tag>{{dataForm.name}}</el-tag>
          </el-form-item>
          <el-form-item label="卡号" prop="usedName">
            <el-input v-model="dataForm.usedName" placeholder="卡号"></el-input>
            <!-- <el-tag>{{dataForm.usedName}}</el-tag> -->
          </el-form-item>
          <el-form-item label="部门编号" prop="deptcode">
            <el-tag>{{dataForm.deptcode}}</el-tag>
          </el-form-item>
          <el-form-item label="部门名称" prop="deptname">
            <el-tag>{{dataForm.deptcode}}</el-tag>
          </el-form-item>
          <el-form-item label="刀工具最大借用量" prop="nickName">
            <el-input type="number" v-model="dataForm.nickName" placeholder="刀工具最大借用量"></el-input>
            <!-- <el-tag>{{dataForm.nickName}}</el-tag> -->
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
      isInserting: true,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        id: "",
        usedName: "",
        nickName: "",
      },
      dataRule: {
        // testgroupno: [
        //   { required: true, message: "检验组编号不能为空", trigger: "blur" },
        // ],
        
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
        this.messageBox = this.$message.error("暂不能新增");
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl("/Person/" + this.dataForm.id),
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
            url: this.appHttp.adornAppUrl("/Person"),
            method: this.isInserting ? "post" : "put",
            data: this.appHttp.adornParams({
              id: this.dataForm.id || undefined,
              usedName: this.dataForm.usedName,
              nickName: this.dataForm.nickName,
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