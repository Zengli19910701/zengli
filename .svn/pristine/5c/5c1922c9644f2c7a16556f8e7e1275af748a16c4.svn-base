<template>
  <el-dialog
      :title="'评分'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="800px"
      append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="80px">

      <el-form-item label="" prop="rateScore">
          <div class="block" :disabled="isSubmitDisable">
            <span class="demonstration">请评价</span>
            <el-rate v-model="dataForm.rateScore" @change="change()">
            </el-rate>
          </div>
        </el-form-item>
    </el-form>
        <span slot="footer" class="dialog-footer">
          <el-button @click="visible = false">取消</el-button>
          <el-button type="primary" @click="dataFormSubmit()" :disabled="isSubmitDisable">确定</el-button>
        </span>
  </el-dialog>
</template>

<script>
    export default{
        name: "scores",
        data(){
            return{
              sectionList: '',
              isSubmitDisable: false,
              isInserting: true,
              visible: false,
              messageBox: null,
              dataForm:{
              id: '',
              rateScore:'',
              close_time:'',
              disabled: true,
              value1:null,
              colors:['#99A9BF','#F7BA2A','#FF9900']
              },
              dataRule: {
                  ratesorce: [
                    {required: true, message: '评分不能为空', trigger: 'blur'}
                  ],
                }
            }
        },

    methods: {
     init(id,rateScore) {
      if (this.$refs['dataForm'] !== undefined) {
        this.$refs['dataForm'].resetFields()
      }
      this.isInserting = id === '' || id === undefined
      this.dataForm.id = id
      this.dataForm.rateScore = rateScore
      this.visible = true   
    },

    change(){
      // console.log(this.rateScore);
      this.$forceUpdate();
    },

    dataFormSubmit() {
      this.isSubmitDisable = true
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          var i = 1;
          this.appHttp({
            url: this.appHttp.adornAppUrl('/abnManagement'),
            method: this.isInserting ? 'post' : 'put',
            data: this.appHttp.adornParams({
              'id': this.dataForm.id || undefined,
              'rateScore': this.dataForm.rateScore,
            'astatus': '已关闭' ,
            'closeTime':this.dataForm.close_time,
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
              // this.getNextProcessNo();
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