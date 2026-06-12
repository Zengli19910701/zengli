<template>
  <el-dialog
      :title="isInserting ? '新增':'修改'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="800px"
      append-to-body>
      <selectWorkcenter ref="selectWorkcenter" @setWorkcenterResult="setWorkcenterResult(arguments)"/>
      <select-bas-process ref="selectBasProcess" @setBasProcessResult="setBasProcessResult(arguments)"/>
      <selectDevice ref="selectDevice" @setDeviceResult="setDeviceResult(arguments)"/>
      <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="150px">

      <el-form-item label="ID" prop="id" v-if="false">
          <el-input v-model="dataForm.id"   placeholder="id" size="small"  style="width: 60%"/>
      </el-form-item>
      <el-form-item label="工序号" prop="wpseq">
        <el-input v-model="dataForm.wpseq" placeholder="工序号" size="small"  style="width: 80%" type="number" min="1" step="1"></el-input>
      </el-form-item>
      <el-form-item label="工序编码" prop="operation">
        <el-input v-model="dataForm.operation" placeholder="工序名称" size="small"  style="width: 80%" :readonly="true"></el-input>
        <el-button  icon="el-icon-s-finance" @click="selectBasProcess" size="small" />
      </el-form-item>
      <el-form-item label="工序名称" prop="operationname">
        <el-input v-model="dataForm.operationname" placeholder="工序名称" size="small"  style="width: 80%" :readonly="true"></el-input>
      </el-form-item>
      <el-form-item label="工作中心" prop="oldworkcenter">
        <el-input v-model="dataForm.oldworkcenter" placeholder="旧工作中心" size="small"  style="width: 80%" :readonly="true"></el-input>
        <el-button  icon="el-icon-s-finance" @click="selectWorkcenter" size="small" />
      </el-form-item>
      <el-form-item label="工作中心名称" prop="oldclDescdl">
        <el-input v-model="dataForm.oldclDescdl" placeholder="工作中心名称" size="small" style="width: 80%" :readonly="true"></el-input>
      </el-form-item>
      <el-form-item label="定额工时" prop="degs">
        <el-input v-model="dataForm.degs" placeholder="工作中心名称" size="small" style="width: 80%"  type="number" step="0.01" min="0.01"></el-input>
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
import selectDevice from './selectDevice'
import selectWorkcenter from './selectWorkcenter'
import selectBasProcess from './selectBasProcess'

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
      dataList:[],
      dataForm: {
        id: '',
        parentid:'',
        wpseq: '',
        operation:'',
        operationname: '',
        oldworkcenter: '',
        edittype: '',
        oldclDescdl:'',
        degs:'',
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
    selectWorkcenter,
    selectBasProcess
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

    selectBasProcess(){
      this.$nextTick(()=>{
        this.$refs.selectBasProcess.open();
      })
    },
     
    // 显示
    setDeviceResult(arg){
      this.selectionOrder = arg[0];
      this.dataForm.maCodice = this.selectionOrder[0].maCodice;
      this.dataForm.maDesmac = this.selectionOrder[0].maDesmac;              
    },

    setWorkcenterResult(arg){
      this.$nextTick(()=>{
        this.selectionOrder = arg[0];
        this.dataForm.oldworkcenter = this.selectionOrder[0].wcno;
        this.dataForm.oldclDescdl = this.selectionOrder[0].wcname;
      })
    },

    setBasProcessResult(arg){
      this.$nextTick(()=>{
        this.selectionOrder = arg[0];
        this.dataForm.operation = this.selectionOrder[0].fnumber;
        this.dataForm.operationname = this.selectionOrder[0].fname;
      })
    },

    init(parentid,dataList) {
      if (this.$refs['dataForm'] !== undefined) {
        this.$refs['dataForm'].resetFields()
      }
      this.dataForm.parentid = parentid
      this.visible = true
      this.dataForm.wpseq = ''
      this.dataForm.operation = ''
      this.dataForm.operationname = ''
      this.dataForm.oldworkcenter = ''
      this.dataForm.degs = ''
      this.dataForm.edittype = ''
      this.dataList = dataList
    },

    // 表单提交
    dataFormSubmit() {
      //新增必填字段校验逻辑、工序重复校验逻辑
      if(this.dataForm.operation == undefined || this.dataForm.operation == null || this.dataForm.operation == ''){
            this.$message.warning("请填写工序编码!");
            return;
      }
      if(this.dataForm.oldworkcenter == undefined || this.dataForm.oldworkcenter == null || this.dataForm.oldworkcenter == ''){
            this.$message.warning("请选择工作中心!");
            return;
      }
      if(this.dataForm.wpseq == undefined || this.dataForm.wpseq == null || this.dataForm.wpseq == ''){
            this.$message.warning("请填写工序号!");
            return;
      }
      if(this.dataList.length > 0){
        for (var p in this.dataList) {
          if(this.dataForm.edittype == '未变更' || this.dataForm.edittype == '新增'){
            if (this.dataList[p].wpseq === this.dataForm.wpseq) {
              this.$message.warning("工序号已存在，无法添加!");
              return;
            }
          }else{
            if(this.dataList[p].newwpseq == undefined || this.dataList[p].newwpseq == null || this.dataList[p].newwpseq == ''){
              if (this.dataList[p].wpseq === this.dataForm.wpseq) {
                this.$message.warning("工序号已存在，无法添加!");
                return;
              }
            }else{
              if (this.dataList[p].newwpseq === this.dataForm.wpseq) {
                this.$message.warning("工序号已存在，无法添加!");
                return;
              }
            }
          }
        }
      }else{
          this.$message.warning("工序明细数据不存在，无法保存!");
          return;
      }
      this.isSubmitDisable = true
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl('/TecTempChanGxzb'),
            method: this.isInserting ? 'post' : 'put',
            data: this.appHttp.adornParams({
              'wpseq': this.dataForm.wpseq,
              'operation': this.dataForm.operation,
              'oldworkcenter': this.dataForm.oldworkcenter,
              'parentid': this.dataForm.parentid,
              'degs':this.dataForm.degs,
              'edittype': this.dataForm.edittype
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
              this.dataList = [];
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