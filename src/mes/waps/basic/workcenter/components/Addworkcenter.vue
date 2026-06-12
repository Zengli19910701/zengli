<template>
  <el-dialog
      :title="isInserting ? '新增':'修改'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="800px"
      append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="150px">
      <el-form-item label="工作中心编号" prop="wcno">
        <el-input v-model="dataForm.wcno" placeholder="工作中心编号" ></el-input>
      </el-form-item>
      <el-form-item label="工作中心名称" prop="wcname">
        <el-input v-model="dataForm.wcname" placeholder="工作中心名称"></el-input>
      </el-form-item>
      <el-form-item label="部门编号" prop="deptno">
        <el-input v-model="dataForm.deptno" placeholder="部门编号"></el-input>
      </el-form-item>
      <el-form-item label="部门名称" prop="deptname">
        <el-input v-model="dataForm.deptname" placeholder="部门名称" ></el-input>
      </el-form-item>
      <el-form-item label="是否为关键中心" prop="fiskeyworkcenter">
            <el-radio-group v-model="dataForm.fiskeyworkcenter">
              <el-radio-button :label ="1">是</el-radio-button>
              <el-radio-button :label ="0">否</el-radio-button>
            </el-radio-group>
          </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 4}" v-model="dataForm.remark"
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
      sectionList: '',
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        id: '',
        wcno: '',
        wcname: '',
        deptno: '',
        deptname: '',
        fiskeyworkcenter: '',
        remark: ''
      },
      dataRule: {        
        wcno: [
          {required: true, message: '工作中心编号不能为空', trigger: 'blur'}
        ],
        wcname: [
          {required: true, message: '工作中心名称不能为空', trigger: 'blur'}
        ],
        deptno: [
          {required: true, message: '部门编号不能为空', trigger: 'blur'}
        ],
        deptname: [
          {required: true, message: '部门名称不能为空', trigger: 'blur'}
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
      if (this.isInserting) {
        this.dataForm.wcno = ''
        this.dataForm.wcname = ''
        this.dataForm.deptno = ''
        this.dataForm.deptname = ''
        this.dataForm.fiskeyworkcenter = ''
        this.dataForm.remark = ''
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl('/apsBasWorkcenter/getone'),
          method: "GET",
          params: this.appHttp.adornParams({
             'id':this.dataForm.id,
          })
        }).then(({data}) => {
          if (data && data.code === 40000) {
            this.dataForm = data.instance
            
            // this.dataForm.wcno = data.instance.wcno
            // this.dataForm.wcname = data.instance.wcname
            // this.dataForm.deptno = data.instance.deptno
            // this.dataForm.deptname = data.instance.deptname
            // this.dataForm.remark = data.instance.remark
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
            url: this.appHttp.adornAppUrl('/apsBasWorkcenter'),
            method: this.isInserting ? 'post' : 'put',
            data: this.appHttp.adornParams({
              'id': this.dataForm.id || undefined,
              'wcno': this.dataForm.wcno,
              'wcname': this.dataForm.wcname,
              'deptno': this.dataForm.deptno,
              'deptname': this.dataForm.deptname,
              'fiskeyworkcenter': this.dataForm.fiskeyworkcenter,              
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