<template>
  <el-dialog
      :title="isInserting ? '新增':'修改'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="900px"
      append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="80px">
      <el-form-item label="检验项" prop="checkItemName" :labelCol="{span:10}"
                    :wrapperCol="{span:20}">
        <el-input v-model="dataForm.checkItemName" placeholder="检验项名称"></el-input>
      </el-form-item>
      <el-form-item label="分类" prop="categoryId">
        <el-input v-model="dataForm.categoryName" placeholder="检验项分类" disabled></el-input>
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input type="textarea" :autosize="{ minRows: 3, maxRows: 4}" v-model="dataForm.remark"
                  placeholder="备注"></el-input>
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
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        id: '',
        checkItemName: '',
        categoryId: '',
        categoryName: '',
        remark: '',
      },
      dataRule: {
        checkItemName: [
          {required: true, message: '检验项名称不能为空', trigger: 'blur'}
        ],
        categoryId: [
          {required: true, message: '检验项分类不能为空', trigger: 'blur'}
        ],
      }
    }
  },
  methods: {
    init(id, firstDataId,firstDataName) {
      if (this.$refs['dataForm'] !== undefined) {
        this.$refs['dataForm'].resetFields()
      }
      this.isInserting = id === '' || id === undefined
      this.dataForm.id = id

      this.visible = true
      // 新增
      if (this.isInserting) {
            this.dataForm.categoryName = firstDataName
            this.dataForm.checkItemName = ''
            this.dataForm.categoryId = firstDataId
            this.dataForm.remark = ''
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl('/checkItem/getCheckItemInfo/' + this.dataForm.id),
          methods: 'get'
        }).then(({data}) => {
          if (data && data.code === 40000) {
            this.dataForm.checkItemName = data.instance.checkItemName
            this.dataForm.categoryId = data.instance.categoryId
            this.dataForm.categoryName = data.instance.categoryName
            this.dataForm.remark = data.instance.remark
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
            url: this.appHttp.adornAppUrl('/checkItem'),
            method: this.isInserting ? 'post' : 'put',
            data: this.$http.adornData({
              'id': this.dataForm.id || undefined,
              'checkItemName': this.dataForm.checkItemName,
              'categoryId': this.dataForm.categoryId,
              'remark': this.dataForm.remark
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