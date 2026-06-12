<template>
  <el-dialog
      :title="'数量修改'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="900px"
      append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="80px">

      <el-form-item label="存货编号" prop="inventoryNo">
        <el-input v-model="dataForm.inventoryNo" placeholder="编号" disabled></el-input>
      </el-form-item>
      <el-form-item label="存货名称" prop="inventoryName">
        <el-input v-model="dataForm.inventoryName" placeholder="名称" disabled></el-input>
      </el-form-item>
      <el-form-item label="数量" prop="num">
        <el-input-number v-model="dataForm.num" :min="0.01" :precision="2" :step="1"></el-input-number>
      </el-form-item>
      <el-form-item label="单位" prop="mainUnit">
        <el-input v-model="dataForm.mainUnit" placeholder="单位" disabled></el-input>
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
  name: "materialBindUpdate",
  data() {
    return {
      versionId: '',
      tecRouteId: '',
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        id: '',
        num: '',
        inventoryId: '',
        inventoryNo: '',
        inventoryName: '',
        mainUnit: '',
        type: '',
        supplierName: '',
      },
      dataRule: {
        num: [
          {required: true, message: '数量不能为空', trigger: 'blur'}
        ],
      }
    }
  },
  methods: {
    init(arg,tecRouteId,versionId) {
      this.tecRouteId = tecRouteId;
      this.versionId = versionId;

      this.dataForm.id = arg.id
      this.dataForm.inventoryId = arg.inventoryId
      this.dataForm.inventoryNo = arg.inventoryNo
      this.dataForm.inventoryName = arg.inventoryName
      this.dataForm.num = arg.num
      this.dataForm.mainUnit = arg.mainUnit
      this.visible = true

    },
    // 表单提交
    dataFormSubmit() {
      this.isSubmitDisable = true
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl('/technology/materialBindUpdate'),
            method: 'put',
            params: this.appHttp.adornParams({
              'id': this.dataForm.id,
              'inventoryId': this.dataForm.inventoryId,
              'num': this.dataForm.num,
              'tecRouteId': this.tecRouteId,
              'versionId': this.versionId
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