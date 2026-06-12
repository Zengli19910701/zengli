<template>
  <el-dialog
      :title="'打包申请'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="900px"
      append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="80px">
      <el-col :span="12">
      </el-col>
      <el-col :span="12">
        <el-form-item label="工单编号" prop="processName">
          <el-input v-model="dataForm.orderNo" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="产品编号">
          <el-input v-model="dataForm.inventoryNo" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="产品名称">
          <el-input v-model="dataForm.inventoryName" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="数量">
          <el-input v-model="dataForm.qty" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="生产状态">
          <el-input v-model="dataForm.orderState" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="任务状态">
          <el-input v-model="dataForm.taskState" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-form-item label="打包描述">
        <el-input type="textarea" :autosize="{ minRows: 3, maxRows: 4}" v-model="dataForm.opinion"
                  placeholder="打包描述"></el-input>
      </el-form-item>
    </el-form>
    <span slot="footer" class="dialog-footer">
      <el-button type="primary" @click="dataFormSubmit()" :disabled="isSubmitDisable">提交审核</el-button>
      <el-button @click="visible = false">取消</el-button>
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
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        id: '',
        inventoryName: '',
        inventoryNo: '',
        orderNo: '',
        orderState: '',
        qty: '',
        taskState: '',
        opinion: ''
      },
      dataRule: {
        // aa: [
        //   {required: true, message: '周期不能为空', trigger: 'blur'}
        // ],
      }
    }
  },
  methods: {
    init(id) {
      if (this.$refs['dataForm'] !== undefined) {
        this.$refs['dataForm'].resetFields()
      }
      this.dataForm.id = id
      this.visible = true
      // 修改
      this.appHttp({
        url: this.appHttp.adornAppUrl('/package/' + this.dataForm.id),
        methods: 'get'
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.dataForm.inventoryNo = data.instance.inventoryNo
          this.dataForm.inventoryName = data.instance.inventoryName
          this.dataForm.orderState = data.instance.orderState
          this.dataForm.taskState = data.instance.taskState
          this.dataForm.qty = data.instance.qty
          this.dataForm.orderNo = data.instance.orderNo
          this.dataForm.opinion = data.instance.opinion
        }
      })
    },


    // 表单提交
    dataFormSubmit() {
      this.isSubmitDisable = true
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl('/package'),
            method: 'post',
            data: this.appHttp.adornParams({
              'id': this.dataForm.id,
              'opinion': this.dataForm.opinion,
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