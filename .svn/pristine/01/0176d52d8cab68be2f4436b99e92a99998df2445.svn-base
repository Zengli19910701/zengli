<template>
  <el-dialog :title="'接收'" :close-on-click-modal="false" :visible.sync="visible" width="800px" append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm" @keyup.enter.native="dataFormSubmit()"
      label-width="80px">

      <el-form-item label="处理意见" prop="dealNote">
        <el-input type="textarea" :autosize="{ minRows: 3, maxRows: 4}" v-model="dataForm.dealNote" placeholder="处理意见">
        </el-input>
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
          id: '',
          disabled: true,
          acceptuser: '',
          dealNote: '',
          username: '',
          accepttime: '',

        },
        dataRule: {
          dealNote: [
            { required: true, message: '异常处理描述不能为空', trigger: 'blur' }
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
        this.dataForm.id = id
        this.visible = true


        // 新增
        //   if (this.isInserting) {
        //     // this.getNextProcessNo();
        //     this.dataForm.dealNote = ''

        //   } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl('/abnReceive/' + this.dataForm.id),
          methods: 'get'
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            this.dataForm.dealNote = data.instance.dealNote;
          }
        })
        //   }
      },


      // 表单提交
      dataFormSubmit() {
        this.isSubmitDisable = true
        this.$refs['dataForm'].validate((valid) => {
          if (valid) {
            var i = 1;
            this.appHttp({
              url: this.appHttp.adornAppUrl('/abnReceive'),
              method: this.isInserting ? 'post' : 'put',
              data: this.appHttp.adornParams({
                'id': this.dataForm.id || undefined,
                'dealNote': this.dataForm.dealNote,
                'acceptuser': this.dataForm.acceptuser,
                'astatus': '已接收'
              })
            }).then(({ data }) => {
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