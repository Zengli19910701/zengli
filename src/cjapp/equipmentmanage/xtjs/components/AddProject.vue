<template>
  <el-dialog
      :title="isInserting ? '新增':'修改'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="600px"
      append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="80px">
      <el-form-item label="项目编号" prop="projectNumber">
        <el-input v-model="dataForm.projectNumber" placeholder="编号"></el-input>
      </el-form-item>
      <el-form-item label="项目名称" prop="projectName">
        <el-input v-model="dataForm.projectName" placeholder="名称"></el-input>
      </el-form-item>
      <el-form-item label="项目状态" prop="status">
        <el-tag>执行</el-tag>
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
        projectId: '',
        projectNumber: '',
        projectName: '',
        status: 'ENABLE',
      },
      dataRule: {
        projectName: [
          {required: true, message: '项目名称不能为空', trigger: 'blur'}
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
      this.dataForm.projectId = id
      this.visible = true

      // 新增
      if (this.isInserting) {
        this.dataForm.projectNumber = ''
        this.dataForm.projectName = ''
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl('/logistics/Project/' + this.dataForm.projectId),
          methods: 'get'
        }).then(({data}) => {
          if (data && data.code === 40000) {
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
            url: this.appHttp.adornAppUrl('/logistics/Project'),
            method: this.isInserting ? 'post' : 'put',
            data: this.appHttp.adornParams({
              'projectId': this.dataForm.projectId || undefined,

              'projectNumber': this.dataForm.projectNumber,
              'projectName': this.dataForm.projectName,
              'status': this.dataForm.status,
            })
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