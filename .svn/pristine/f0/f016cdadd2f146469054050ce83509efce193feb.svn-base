<template>
  <el-dialog
      :title="isInserting ? '新增':'修改'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="900px"
      append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="120px">
      <el-row>
        <el-col :span="12">
          <el-form-item label="物料编码" prop="materialNumber">
            <el-input v-model="dataForm.materialNumber" placeholder="物料编码" disabled></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="工装名称" prop="maNumber">
            <el-input v-model="dataForm.maNumber" placeholder="工装名称"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="ERP编码" prop="erpCode">
            <el-input
              class="input"
              style="font-color: red"
              disabled
              v-model="dataForm.erpCode"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="工号" prop="coDescom">
            <el-select
              v-model="dataForm.coDescom"
              clearable
              filterable
              default-first-option
              placeholder="请选择工号"
              size="small"
            >
              <el-option
                v-for="item in CODESCOMData"
                :key="item.CODESCOM"
                :label="item.CODESCOM"
                :value="item.CODESCOM"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="工作中心" prop="wcname">
            <el-select
              v-model="dataForm.wcname"
              clearable
              filterable
              default-first-option
              placeholder="请选择工作中心"
              size="small"
            >
              <el-option
                v-for="item in workcenter"
                :key="item.WCNAME"
                :label="item.WCNAME"
                :value="item.WCNAME"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="工具状态" prop="maStato">
            <el-input v-model="dataForm.maStato" placeholder="工具状态"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="工具描述" prop="maDescription">
            <el-input v-model="dataForm.maDescription" placeholder="工具描述"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="标准号" prop="drawno">
            <el-input v-model="dataForm.drawno" placeholder="标准号"></el-input>
          </el-form-item>
        </el-col>

        
        

        <el-col :span="12">
          <el-form-item label="数量" prop="wlToolSl">
            <el-input v-model="dataForm.wlToolSl" placeholder="数量"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="单位" prop="wlToolDw">
            <el-select
              v-model="dataForm.wlToolDw"
              clearable
              filterable
              default-first-option
              placeholder="请选择单位"
              size="small"
            >
              <el-option
                v-for="item in wlToolDw"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              >
              </el-option>
            </el-select>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="零件图号" prop="wlToolLjth">
            <el-input v-model="dataForm.wlToolLjth" placeholder="零件图号"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="型号" prop="wlToolXh">
            <el-input v-model="dataForm.wlToolXh" placeholder="型号"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="材料" prop="wlToolCl">
            <el-input v-model="dataForm.wlToolCl" placeholder="材料"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="规格" prop="wlToolGg">
            <el-input v-model="dataForm.wlToolGg" placeholder="规格"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="品牌" prop="wlToolDept">
            <el-input v-model="dataForm.wlToolDept" placeholder="品牌"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="供货商" prop="fsupplier">
            <el-input v-model="dataForm.fsupplier" placeholder="供货商"></el-input>
          </el-form-item>
        </el-col>

        <!-- <el-col :span="12">
          <el-form-item label="库位" prop="psName">
            <el-input v-model="dataForm.psName" placeholder="库位"></el-input>
          </el-form-item>
        </el-col> -->
        <el-col :span="12">
          <el-form-item label="一级分类号" prop="num1Type">
            <el-input v-model="dataForm.num1Type" placeholder="一级分类号"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="二级分类号" prop="num2Type">
            <el-input v-model="dataForm.num2Type" placeholder="二级分类号"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="三级分类号" prop="num3Type">
            <el-input v-model="dataForm.num3Type" placeholder="三级分类号"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="四级分类号" prop="num4Type">
            <el-input v-model="dataForm.num4Type" placeholder="四级分类号"></el-input>
          </el-form-item>
        </el-col>
      </el-row>  

      <el-row>
        <el-col :span="8">
          <el-form-item label="主参数1" prop="param1">
            <el-input v-model="dataForm.param1" placeholder="主参数1"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="主参数2" prop="param2">
            <el-input v-model="dataForm.param2" placeholder="主参数2"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="主参数3" prop="param3">
            <el-input v-model="dataForm.param3" placeholder="主参数3"></el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="创建日期" prop="creatime">
            <el-input
              class="input"
              disabled
              style="font-color: red"
              v-model="dataForm.creatime"
            >
            </el-input>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="创建人" prop="createman">
            <el-input
              class="input"
              disabled
              style="font-color: red"
              v-model="dataForm.createman"
            >
            </el-input>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="8">
          <el-form-item label="是否关键件" prop="weigh">
            <el-radio-group v-model="dataForm.weigh">
              <el-radio-button :label ="1">是</el-radio-button>
              <el-radio-button :label ="0">否</el-radio-button>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="8">
          <el-form-item label="是否消耗件" prop="isused">
            <el-radio-group v-model="dataForm.isused">
              <el-radio-button :label ="1">是</el-radio-button>
              <el-radio-button :label ="0">否</el-radio-button>
            </el-radio-group>
          </el-form-item>
        </el-col>

        <el-col :span="8">
          <el-form-item label="是否领用" prop="lingyongFlag">
            <el-radio-group v-model="dataForm.lingyongFlag">
              <el-radio-button :label ="1">是</el-radio-button>
              <el-radio-button :label ="0">否</el-radio-button>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>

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
      // 用户信息
      userInfo: "",
      // 工号选项
      CODESCOMData: [],
      // 工作中心选项
      workcenter:[],
      

      sectionList: '',
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      // 单位选项
      wlToolDw:[
        {value:'个',label:'个'},
        {value:'件',label:'件'},
        {value:'套',label:'套'},
        {value:'台',label:'台'},
        {value:'扇',label:'扇'},
        {value:'把',label:'把'},
        {value:'支',label:'支'},
        {value:'根',label:'根'},
        {value:'条',label:'条'},
        {value:'盒',label:'盒'},
        {value:'包',label:'包'},
        {value:'卷',label:'卷'},
        {value:'KG',label:'KG'},
        {value:'毫米',label:'毫米'},
        {value:'米',label:'米'},
      ],
      dataForm: {
        id: '',
        materialNumber: '',
        maNumber: '',
        wcname: '',
        maStato: '',
        maDescription: '',
        weigh: '',
        drawno: '',
        isused: '',
        num1Type: '',
        num2Type: '',
        num3Type: '',
        num4Type: '',
        param1: '',
        param2: '',
        param3: '',
        wlToolSl: '',
        wlToolDw: '',
        wlToolLjth: '',
        wlToolXh: '',
        wlToolCl: '',
        wlToolGg: '',
        wlToolDept: '',
        fsupplier: '',
        psName: '',
        lingyongFlag:'',
        creatime: '',


        erpCode: '',
        coDescom: '',
        createman: '',
      },
      dataRule: {
        maNumber: [
          {required: true, message: '工装名称不能为空', trigger: 'blur'}
        ],
        num1Type: [
          {required: true, message: '一级分类号不能为空', trigger: 'blur'}
        ],
        num2Type: [
          {required: true, message: '二级分类号不能为空', trigger: 'blur'}
        ],
        num3Type: [
          {required: true, message: '三级分类号不能为空', trigger: 'blur'}
        ],
        num4Type: [
          {required: true, message: '四级分类号不能为空', trigger: 'blur'}
        ],
        wlToolLjth: [
          {required: true, message: '零件图号不能为空', trigger: 'blur'}
        ],
        wlToolXh: [
          {required: true, message: '型号不能为空', trigger: 'blur'}
        ],
        fsupplier: [
          {required: true, message: '供货商不能为空', trigger: 'blur'}
        ],
        wlToolDw: [
          {required: true, message: '单位不能为空', trigger: 'blur'}
        ],
        wlToolSl: [
          {pattern:/^-?[1-9]\d*$/, required: true, message: '需要输入整数', trigger: 'blur'}
        ],
      }
    }
  },
  created() {
    this.userInfo = JSON.parse(sessionStorage.getItem("userInfo"))
    this.getcode()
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
        // this.getcode()
        // this.dataForm.materialNumber = ''
        this.dataForm.maNumber = ''
        this.dataForm.wcname = ''
        this.dataForm.maStato = ''
        this.dataForm.maDescription = ''
        this.dataForm.weigh = '0'
        this.dataForm.drawno = ''
        this.dataForm.isused = '0'
        this.dataForm.num1Type = ''
        this.dataForm.num2Type = ''
        this.dataForm.num3Type = ''
        this.dataForm.num4Type = ''
        this.dataForm.param1 = ''
        this.dataForm.param2 = ''
        this.dataForm.param3 = ''
        this.dataForm.wlToolSl = '1'
        this.dataForm.wlToolDw = '件'
        this.dataForm.wlToolLjth = ''
        this.dataForm.wlToolXh = ''
        this.dataForm.wlToolCl = ''
        this.dataForm.wlToolGg = ''
        this.dataForm.wlToolDept = ''
        this.dataForm.fsupplier = ''
        this.dataForm.psName = ''
        this.dataForm.lingyongFlag = '1'

        this.dataForm.creatime = this.getnowDate()
        this.dataForm.createman = this.userInfo.user.userName
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl('/basKniftools/' + this.dataForm.id),
          methods: 'get'
        }).then(({data}) => {
          if (data && data.code === 40000) {
            this.dataForm = data.instance
          }
        })
      }
    },
    // 获取当前时间,yyyy-MM-dd hh:mm:ss
    getnowDate(){
      var date = new Date()
      var timeStr = date.getFullYear() +'-'
      if(date.getMonth()<9){
        timeStr += '0'
      }
      timeStr += date.getMonth()+1+'-'
      timeStr += date.getDate() <10 ? ('0'+date.getDate()):date.getDate()
      timeStr += ' '
      timeStr += date.getHours()<10 ? ('0'+date.getHours()):date.getHours()
      timeStr += ':'
      timeStr += date.getMinutes()<10 ? ('0'+date.getMinutes()):date.getMinutes()
      timeStr += ':'
      timeStr += date.getSeconds()<10 ? ('0'+date.getSeconds()):date.getSeconds()
      return timeStr;
    },
    // 获取显示数据
    getcode(){
      this.appHttp({
          url: this.appHttp.adornAppUrl("/basKniftools/getcode"),
          method: "get",
          params: this.appHttp.adornParams({
            isdgj: "1",
          }),
        }).then(({ data }) => {
          if (data && data.code === 40000) {
            // 获取ERP条码
            this.dataForm.erpCode = data.map.erpcode;
            // 获取物料编码
            this.dataForm.materialNumber = data.map.macodice;
            // 获取工号选项
            if (data.map.codescomlist !== undefined) {
              this.CODESCOMData = data.map.codescomlist;
            } else {
              this.CODESCOMData = [];
            }
            // 获取工作中心选项
            if (data.map.workcenterList !== undefined) {
              this.workcenter = data.map.workcenterList;
            } else {
              this.workcenter = [];
            }
          }else{
            this.CODESCOMData = [];
            this.workcenter = [];
          }
        });
    },

    // 表单提交
    dataFormSubmit() {
      this.isSubmitDisable = true
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl('/basKniftools'),
            method: this.isInserting ? 'post' : 'put',
            data: this.appHttp.adornParams({
              'id': this.dataForm.id || undefined,
              'materialNumber':  this.dataForm.materialNumber,
              'maNumber':  this.dataForm.maNumber,
              'wcname':  this.dataForm.wcname,
              'maStato':  this.dataForm.maStato,
              'maDescription':  this.dataForm.maDescription,
              'weigh':  this.dataForm.weigh,
              'drawno':  this.dataForm.drawno,
              'isused':  this.dataForm.isused,
              'num1Type':  this.dataForm.num1Type,
              'num2Type':  this.dataForm.num2Type,
              'num3Type':  this.dataForm.num3Type,
              'num4Type':  this.dataForm.num4Type,
              'param1':  this.dataForm.param1,
              'param2':  this.dataForm.param2,
              'param3':  this.dataForm.param3,
              'wlToolSl':  this.dataForm.wlToolSl,
              'wlToolDw':  this.dataForm.wlToolDw,
              'wlToolLjth':  this.dataForm.wlToolLjth,
              'wlToolXh':  this.dataForm.wlToolXh,
              'wlToolCl':  this.dataForm.wlToolCl,
              'wlToolGg':  this.dataForm.wlToolGg,
              'wlToolDept':  this.dataForm.wlToolDept,
              'fsupplier':  this.dataForm.fsupplier,
              'psName':  this.dataForm.psName,
              'lingyongFlag':  this.dataForm.lingyongFlag,

              'creatime':  this.dataForm.creatime,
              //    ST_MATERIALQCODE(物料条码信息)
              'erpCode':  this.dataForm.erpCode,
              'coDescom':  this.dataForm.coDescom,
              'createman':  this.dataForm.createman,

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