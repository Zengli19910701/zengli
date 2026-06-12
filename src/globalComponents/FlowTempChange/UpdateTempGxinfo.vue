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
      <el-form-item label="工序号(新)" prop="newwpseq" v-if="dataForm.edittype !='新增'">
        <el-input v-model="dataForm.newwpseq" placeholder="工序号" size="small"  style="width: 80%"  v-if="dataForm.edittype !='新增'" type="number" min="1" step="1"></el-input>
      </el-form-item>
      <el-form-item label="工序号(旧)" prop="wpseq">
        <el-input v-model="dataForm.wpseq" placeholder="工序号" size="small"  style="width: 80%" :readonly="dataForm.edittype =='未变更' || dataForm.edittype =='修改'" type="number" min="1" step="1"></el-input>
      </el-form-item>
      <el-form-item label="工序名称(新)" prop="newoperationname" v-if="dataForm.edittype !='新增'">
        <el-input v-model="dataForm.newoperationname" placeholder="工序名称(新)" size="small" style="width: 80%" :readonly="true" v-if="dataForm.edittype !='新增'"></el-input>
        <el-button  icon="el-icon-s-finance" @click="selectBasProcess" size="small" v-if="dataForm.edittype !='新增'"/>
      </el-form-item>
      <el-form-item label="工序编码(新)" prop="newoperation" v-if="dataForm.edittype !='新增'">
        <el-input v-model="dataForm.newoperation" placeholder="工序编码(新)" size="small" style="width: 80%" :readonly="true" v-if="dataForm.edittype !='新增'"></el-input>
      </el-form-item>
      <el-form-item label="工序名称(旧)" prop="operationname">
        <el-input v-model="dataForm.operationname" placeholder="工序名称(旧)" size="small"  style="width: 80%" :readonly="true"></el-input>
        <el-button  icon="el-icon-s-finance" @click="selectBasProcess" size="small" v-if="isInserting || dataForm.edittype =='新增'"/>
      </el-form-item>
      <el-form-item label="工序编码(旧)" prop="operation">
        <el-input v-model="dataForm.operation" placeholder="工序编码(旧)" size="small" style="width: 80%" :readonly="true"></el-input>
      </el-form-item>
      <el-form-item label="工作中心(新)" prop="newworkcenter" v-if="dataForm.edittype !='新增'">
        <el-input v-model="dataForm.newworkcenter" placeholder="新工作中心" size="small" style="width: 80%" :readonly="true" v-if="dataForm.edittype !='新增'"></el-input>
        <el-button  icon="el-icon-s-finance" @click="selectWorkcenter" size="small" v-if="dataForm.edittype !='新增'"/>
      </el-form-item>
      <el-form-item label="工作中心名称(新)" prop="newworkcentername" v-if="dataForm.edittype !='新增'">
        <el-input v-model="dataForm.newworkcentername" placeholder="工作中心名称" size="small" style="width: 80%" :readonly="true" v-if="dataForm.edittype !='新增'"></el-input>
      </el-form-item>
      <el-form-item label="旧工作中心(旧)" prop="oldworkcenter">
        <el-input v-model="dataForm.oldworkcenter" placeholder="旧工作中心" size="small"  style="width: 80%" :readonly="true"></el-input>
        <el-button  icon="el-icon-s-finance" @click="selectWorkcenter" size="small" v-if="isInserting || dataForm.edittype =='新增'"/>
      </el-form-item>
      <el-form-item label="工作中心名称(旧)" prop="oldworkcentername">
        <el-input v-model="dataForm.oldworkcentername" placeholder="工作中心名称" size="small" style="width: 80%" :readonly="true"></el-input>
      </el-form-item>
      <el-form-item label="定额工时(新)" prop="newdegs" v-if="dataForm.edittype !='新增'">
        <el-input v-model="dataForm.newdegs" placeholder="定额工时" size="small" style="width: 80%" type="number" step="0.01" min="0.01" v-if="dataForm.edittype !='新增'"></el-input>
      </el-form-item>
      <el-form-item label="定额工时(旧)" prop="degs">
        <el-input v-model="dataForm.degs" placeholder="定额工时" size="small"  style="width: 80%" type="number" step="0.01" min="0.01"></el-input>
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
      dataList:[],
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        id: '',
        parentid:'',
        wpseq: '',
        newwpseq:'',
        newoperationname: '',
        newoperation: '',
        operationname: '',
        operation: '',
        newworkcenter:'',
        oldworkcenter: '',
        edittype: '',
        newworkcentername:'',
        oldworkcentername:'',
        degs:'',
        newdegs:'',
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
        if(this.dataForm.edittype == '新增'){
          this.dataForm.oldworkcenter = this.selectionOrder[0].wcno;
          this.dataForm.oldworkcentername = this.selectionOrder[0].wcname;
        }else{
          this.dataForm.newworkcenter = this.selectionOrder[0].wcno;
          this.dataForm.newworkcentername = this.selectionOrder[0].wcname;
        }
      })
    },

    setBasProcessResult(arg){
      this.$nextTick(()=>{
        this.selectionOrder = arg[0];
        if(this.dataForm.edittype == '新增'){
          this.dataForm.operation = this.selectionOrder[0].fnumber;
          this.dataForm.operationname = this.selectionOrder[0].fname;
        }else{
          this.dataForm.newoperation = this.selectionOrder[0].fnumber;
          this.dataForm.newoperationname = this.selectionOrder[0].fname;
        }
      })
    },

    init(val,parentid,dataList) {
      if (this.$refs['dataForm'] !== undefined) {
        this.$refs['dataForm'].resetFields()
      }
      this.isInserting = val === '' || val === undefined
      if(val != undefined){
        this.dataForm.id = val.id
      }
      this.visible = true
      this.dataList = dataList
      this.dataForm.parentid = parentid
      this.dataForm.wpseq = val.wpseq;
      this.dataForm.newwpseq = val.newwpseq;
      this.dataForm.newoperationname = val.newoperationname;
      this.dataForm.newoperation = val.newoperation;
      this.dataForm.operationname = val.operationname;
      this.dataForm.operation = val.operation;
      this.dataForm.newworkcenter = val.newworkcenter;
      this.dataForm.oldworkcenter = val.oldworkcenter;
      this.dataForm.edittype = val.edittype;
      this.dataForm.newworkcentername = val.newworkcentername;
      this.dataForm.oldworkcentername = val.oldworkcentername;
      debugger;
      this.dataForm.degs = val.degs;
      this.dataForm.newdegs = val.newdegs;
    },

    // 表单提交
    dataFormSubmit() {
      if(this.dataList.length > 0){
        for (var p in this.dataList) {
          if(this.dataForm.newwpseq != '' || this.dataForm.newwpseq != undefined){
              if(this.dataForm.edittype == '新增'){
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
              }else{
                if(this.dataList[p].newwpseq == undefined || this.dataList[p].newwpseq == null || this.dataList[p].newwpseq == ''){
                    if (this.dataList[p].wpseq === this.dataForm.newwpseq) {
                    this.$message.warning("工序号已存在，无法添加!");
                    return;
                    }
                }else{
                    if (this.dataList[p].newwpseq === this.dataForm.newwpseq) {
                      this.$message.warning("工序号已存在，无法添加!");
                      return;
                    }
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
              'id': this.dataForm.id || undefined,
              'wpseq': this.dataForm.wpseq,
              'newwpseq': this.dataForm.newwpseq,
              'operation': this.dataForm.operation,
              'newoperation': this.dataForm.newoperation,
              'newworkcenter': this.dataForm.newworkcenter,
              'oldworkcenter': this.dataForm.oldworkcenter,
              'parentid': this.dataForm.parentid,
              'degs': this.dataForm.degs,
              'newdegs': this.dataForm.newdegs,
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