<template>
  <el-dialog
      :title="isInserting ? '新增':'修改'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="600px"
      append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="120px">
      <el-form-item label="培训角色名id" prop="trainroleId" v-if="false">
        <el-input v-model="dataForm.trainroleId" placeholder="培训角色名id"></el-input>
      </el-form-item>
      <el-form-item label="培训角色编号" prop="trainRoleNum">
        <el-input v-model="dataForm.trainRoleNum" placeholder="培训角色名编号"></el-input>
      </el-form-item>
      <el-form-item label="培训角色名" prop="trainRoleName">
        <el-input v-model="dataForm.trainRoleName" placeholder="培训角色名"></el-input>
      </el-form-item>
    </el-form>
    <span slot="footer" class="dialog-footer">
        <el-button @click="visible = false">取消</el-button>
        <el-button type="primary" @click="dataFormSubmit()" :disabled="isSubmitDisable">确定</el-button>
      </span>
  </el-dialog>
</template>
​
<script>
export default {
  name: "add-or-update",
  data() {
    return {
      sectionList: '',
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        trainroleId: '',
        trainRoleNum: '',
        trainRoleName: '',
      },
     
      dataRule: {
        trainRoleNum: [
          {required: true, message: '培训角色编号不能为空', trigger: 'blur'}
        ],
        trainRoleName: [
          {required: true, message: '培训角色名称不能为空', trigger: 'blur'}
        ],
      }
    }
  },
  methods: {
    init(id) {
      if (this.$refs['dataForm'] !== undefined) {
        this.$refs['dataForm'].resetFields()
      }
      this.isInserting = id === '' || id === undefined
      this.dataForm.trainroleId = id
      this.visible = true

      // 新增
      if (this.isInserting) {
        this.dataForm.trainroleId= '',
        this.dataForm.trainRoleNum =  '',
        this.dataForm.trainRoleName =  ''
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl('/trainmanage/student/' + this.dataForm.trainroleId),
          methods: 'get'
        }).then(({data}) => {
          if (data && data.code === 40000) {
            console.log(data);
            this.dataForm = data.instance
          }
        })
      }
    },

    // 表单提交
    dataFormSubmit() {
      this.isSubmitDisable = true
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl('/trainmanage/student'),
            method: this.isInserting ? 'post' : 'put',
            data: this.appHttp.adornParams(this.dataForm)
          }).then(({data}) => {
            if (data && data.code === 40000) {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message({
                message: data.msg,
                type: 'success',
                duration: 1500
              });
              this.visible = false;
              this.$emit('refreshDataList')
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg)
            }
          })
        }
      });
      setTimeout(() => {
        this.isSubmitDisable = false
      }, 500)
    }
  }
}
</script>