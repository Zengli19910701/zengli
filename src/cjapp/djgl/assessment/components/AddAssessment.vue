<template>
  <el-dialog
      :title="isInserting ? '新增':'修改'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="600px"
      append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="80px">
      <el-form-item label="组织id" prop="organizationId">
        <el-tag>{{dataForm.organizationId}}</el-tag>
        <!-- <el-input v-model="dataForm.organizationId" placeholder="组织id"></el-input> -->
      </el-form-item>
      <el-form-item label="组织名称" prop="assessName">
        <el-tag>{{dataForm.assessName}}</el-tag>
        <!-- <el-input v-model="dataForm.assessName" placeholder="组织名称"></el-input> -->
      </el-form-item>
      <el-form-item label="月度时间" prop="periodNum" v-if="dataForm.periodNum!=0 && dataForm.periodNum!='' && dataForm.periodNum!=null">
        <el-tag>{{dataForm.periodNum}}</el-tag>
        <!-- <el-input v-model="dataForm.periodNum" placeholder="月度时间"></el-input> -->
      </el-form-item>
      <el-form-item label="季度时间" prop="quarterNum" v-if="dataForm.quarterNum!=0 && dataForm.quarterNum!='' && dataForm.quarterNum!=null">
        <el-tag>{{dataForm.quarterNum}}</el-tag>
        <!-- <el-input v-model="dataForm.quarterNum" placeholder="季度时间"></el-input> -->
      </el-form-item>
      <el-form-item label="分数" prop="score">
        <el-input v-model="dataForm.score" placeholder="分数"></el-input>
      </el-form-item>
      <!-- <el-form-item label="扣分事项" prop="assessContent">
        <el-input v-model="dataForm.assessContent" placeholder="扣分事项"></el-input>
      </el-form-item> -->
      <el-form-item label="备注" prop="remark">
        <el-input v-model="dataForm.remark" placeholder="备注"></el-input>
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
        assessmentId: '',
        organizationId: '',
        assessName: '',
        periodNum: '',
        quarterNum: '',
        score: '',
        assessContent: '',
        remark: '',
      },
      dataRule: {
        score: [
          {required: true, message: '分数不能为空', trigger: 'blur'}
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
      this.dataForm.assessmentId = id
      this.visible = true

      // 新增
      if (this.isInserting) {
        this.dataForm.assessName = ''
        this.dataForm.score = ''
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl('/Assessment/' + this.dataForm.assessmentId),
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
            url: this.appHttp.adornAppUrl('/Assessment'),
            method: this.isInserting ? 'post' : 'put',
            data: this.appHttp.adornParams({
              'assessmentId': this.dataForm.assessmentId || undefined,
              'organizationId': this.dataForm.organizationId,
              'assessName': this.dataForm.assessName,
              'periodNum': this.dataForm.periodNum,
              'quarterNum': this.dataForm.quarterNum,
              'score': this.dataForm.score,
              'assessContent': this.dataForm.assessContent,
              'remark': this.dataForm.remark,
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