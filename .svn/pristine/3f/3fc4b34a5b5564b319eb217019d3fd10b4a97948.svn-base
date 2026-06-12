<template>
  <el-dialog
      :title="'工艺编制'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="900px"
      append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="80px">
      <el-form-item label="版本类别" prop="category">
        <el-select v-model="dataForm.category" default="'历史订单'" placeholder="请选择版本类别">
          <el-option :key="'历史订单'" :value="'历史订单'" :label="'历史订单版本复用'"></el-option>
          <el-option :key="'新版本'" :value="'新版本'" :label="'编制新版本'"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item v-if="dataForm.category =='新版本'" label="bom版本" prop="bomVersionId">
        <el-select v-model="dataForm.bomVersionId" placeholder="请选择bom版本">
          <el-option v-for="item in bomVersionList" :key="item.id" :value="item.id"
                     :label="item.versionNo + '  ' + item.versionName"></el-option>
        </el-select>
      </el-form-item>
      <el-form-item v-if="dataForm.category =='历史订单'" label="历史订单" prop="erpOrderId">
        <el-input v-model="dataForm.erpOrderId" placeholder="请选择历史订单"></el-input>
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
      erpOrderId: '',
      inventoryId: '',

      bomVersionList: [],

      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        id: '',
        category: '',
        bomVersionId: '',
        erpOrderId: '',
      },
      dataRule: {
        category: [
          {required: true, message: '请选择版本类别', trigger: 'blur'}
        ],
      }
    }
  },
  methods: {
    init(id, inventoryId) {
      this.visible = true;
      this.erpOrderId = id;
      this.inventoryId = inventoryId;
      this.appHttp({
        url: this.appHttp.adornAppUrl('/bomVersion/queryVersionList'),
        method: 'get',
        params: this.appHttp.adornParams({
          'inventoryId': this.inventoryId,
        })
      }).then(({data}) => {
            if (data && data.code === 40000) {
              this.bomVersionList = data.list
            } else {
              this.bomVersionList = []
            }
          }
      )
    },


// 表单提交
    dataFormSubmit() {
      this.isSubmitDisable = true
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl('/erpOrder/newVersionEdit'),
            method: 'post',
            params: this.appHttp.adornParams({
              'bomVersionId': this.dataForm.bomVersionId,
              'inventoryId': this.inventoryId,
              'erpOrderId': this.erpOrderId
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
              this.$router.openTaskWindow({ flowCode: 'orderTecEditApplication',formId:this.erpOrderId })
              // this.$emit('refreshDataList')
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(data.msg)
            }
          })


          // this.$router.openTaskWindow({flowCode: 'technologyEditApplication', formId: this.dataForm.id})


          this.visible = false;
          // this.$router.openTaskWindow({flowCode: 'technologyEditApplication', formId: this.dataForm.id})

        }
      });
      setTimeout(() => {
        this.isSubmitDisable = false
      }, 500)
    }
  }
}
</script>