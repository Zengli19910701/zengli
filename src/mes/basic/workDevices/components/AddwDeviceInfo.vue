<template>
  <el-dialog
      :title="isInserting ? '新增':'修改'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="800px"
      append-to-body>
      <selectWorkcenter ref="selectWorkcenter" @setWorkcenterResult="setWorkcenterResult(arguments)"/>
      <selectDevice ref="selectDevice" @setDeviceResult="setDeviceResult(arguments)"/>


    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="150px">

      <el-form-item label="ID" prop="id" v-if="false">
          <el-input v-model="dataForm.id"   placeholder="id" size="small"  style="width: 60%"/>
      </el-form-item>
      <el-form-item label="工作中心编号" prop="clCodice">
        <el-input v-model="dataForm.clCodice" placeholder="工作中心编号" size="small"  style="width: 80%" disabled></el-input>
        <el-button  icon="el-icon-s-finance" @click="selectWorkcenter" size="small"/>
      </el-form-item>
      <el-form-item label="工作中心名称" prop="clDescdl">
        <el-input v-model="dataForm.clDescdl" placeholder="工作中心名称" size="small" style="width: 80%" disabled></el-input>
      </el-form-item>
      <el-form-item label="设备编号" prop="maCodice">
        <el-input v-model="dataForm.maCodice" placeholder="设备编号" size="small"  style="width: 80%" disabled></el-input>
        <el-button  icon="el-icon-s-finance" @click="selectDevice" size="small"/>
      </el-form-item>
        <el-form-item label="设备名称" prop="maDesmac">
        <el-input v-model="dataForm.maDesmac" placeholder="设备名称" size="small"  style="width: 80%" disabled></el-input>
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
import selectDevice from '../components/selectDevice'
import selectWorkcenter from '../components/selectWorkcenter'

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
        clCodice: '',
        clDescdl: '',
        maCodice: '',
        maDesmac: '',
      },
      dataRule: {        
        clCodice: [
          {required: true, message: '工作中心编号不能为空', trigger: 'blur'}
        ],
        maCodice: [
          {required: true, message: '部门编号不能为空', trigger: 'blur'}
        ],
        
      }
    }
  },
  components:{ 
    selectDevice,
    selectWorkcenter
  },
  methods: {
    selectDevice(){
      this.$nextTick(()=>{
        this.$refs.selectDevice.open();
      })
    },
    selectWorkcenter(){
      this.$nextTick(()=>{
        this.$refs.selectWorkcenter.open();
      })
    },
     
    // 显示
    setDeviceResult(arg){
      this.selectionOrder = arg[0];
      this.dataForm.maCodice = this.selectionOrder[0].maCodice;
      this.dataForm.maDesmac = this.selectionOrder[0].maDesmac;              
    },
    setWorkcenterResult(arg){
      this.selectionOrder = arg[0];
      this.dataForm.clCodice = this.selectionOrder[0].clCodice;
      this.dataForm.clDescdl = this.selectionOrder[0].clDescdl;
    },

    init(id) {
      if (this.$refs['dataForm'] !== undefined) {
        this.$refs['dataForm'].resetFields()
      }
      this.isInserting = id === '' || id === undefined
      this.dataForm.id = id
      this.visible = true

      // 新增
      if (this.isInserting) {
        // this.dataForm.id = ''
        this.dataForm.clCodice = ''
        this.dataForm.clDescdl = ''
        this.dataForm.maCodice = ''
        this.dataForm.maDesmac = ''
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl('/cdfm/' + this.dataForm.id),
          methods: 'get'
        }).then(({data}) => {
          if (data && data.code === 40000) {
            this.dataForm = data.instance[0]
          }
        })
      }
    },

    // 表单提交
    dataFormSubmit() {
      console.log(111111);
      this.isSubmitDisable = true
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl('/cdfm'),
            method: this.isInserting ? 'post' : 'put',
            data: this.appHttp.adornParams({
              'id': this.dataForm.id || undefined,
              'clCodice': this.dataForm.clCodice,
              'clDescdl': this.dataForm.clDescdl,
              'maCodice': this.dataForm.maCodice,
              'maDesmac': this.dataForm.maDesmac,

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
<style scoped>
/* el-input禁用后字体颜色不变 */
.el-input /deep/ .el-input__inner{
  color: rgb(83, 80, 80) !important;
  cursor: pointer;
}
</style>