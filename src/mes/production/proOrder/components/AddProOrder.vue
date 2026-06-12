<template>
  <el-dialog
      :title="isInserting ? '新增':'修改'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="900px"
      append-to-body>
    
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="150px">
        <el-row>
          <el-col :span="12">
            <el-form-item label="订单状态" prop="rcCodseq">
              <el-radio-group v-model="dataForm.rcCodseq" disabled>
                <el-radio-button :label="1">未确认</el-radio-button>
                <el-radio-button :label="0">确认</el-radio-button>
              </el-radio-group>
            </el-form-item>
            <!-- <el-form-item label="订单id" prop="rcId">
              <el-input v-model="dataForm.rcId" placeholder="订单描述" disabled></el-input>
            </el-form-item> -->
            <el-form-item label="工号编码" prop="rcCocodice">
                <el-input v-model="dataForm.rcCocodice" placeholder="工号编码" disabled></el-input>
            </el-form-item>
              <el-form-item label="工号名称" prop="coDescom">
              <el-input v-model="dataForm.coDescom" placeholder="工号名称" disabled></el-input>
            </el-form-item>
            <el-form-item label="主承制部门" prop="deptName">
              <el-input v-model="dataForm.deptName" placeholder="主承制部门" disabled></el-input>
            </el-form-item>
            <el-form-item label="订单号" prop="rcCodice">
                <el-input v-model="dataForm.rcCodice" placeholder="订单号" disabled></el-input>
            </el-form-item>
              <el-form-item label="创建时间" prop="createtime">
              <el-input v-model="dataForm.createtime" placeholder="创建时间" type="datetime" disabled></el-input>
            </el-form-item>
            <el-form-item label="BOM序号" prop="bomOrder">
              <el-input v-model="dataForm.bomOrder" placeholder="BOM序号" disabled></el-input>
            </el-form-item>
            <el-form-item label="零部件图号" prop="rcArcodice">
                <el-input v-model="dataForm.rcArcodice" placeholder="零部件图号" disabled></el-input>
            </el-form-item>
              <el-form-item label="零部件名称" prop="materialName">
              <el-input v-model="dataForm.materialName" placeholder="零部件名称" disabled></el-input>
            </el-form-item>
            <el-form-item label="零组件名称" prop="arDesart">
              <el-input v-model="dataForm.arDesart" placeholder="零组件名称" disabled></el-input>
            </el-form-item>
            <el-form-item label="物料编码" prop="arUdm2">
              <el-input v-model="dataForm.arUdm2" placeholder="物料编码" disabled></el-input>
            </el-form-item>
            <el-form-item label="订单状态" prop="srCodice">
                <el-input v-model="dataForm.srCodice" placeholder="订单状态" disabled></el-input>
            </el-form-item>
            <el-form-item label="数量" prop="rcQta">
              <el-input v-model="dataForm.rcQta" placeholder="数量" disabled></el-input>
            </el-form-item>
            <el-form-item label="船检钢印标识" prop="boatcheckState">
              <el-input v-model="dataForm.boatcheckState" placeholder="船检钢印标识" disabled></el-input>
            </el-form-item>       
            <el-form-item label="计调员" prop="distapcher">
              <el-input v-model="dataForm.distapcher" placeholder="计调员" disabled></el-input>
            </el-form-item>
            <el-form-item label="技术员" prop="rounter">
                <el-input v-model="dataForm.rounter" placeholder="技术员" disabled></el-input>
            </el-form-item>
            <el-form-item label="关重属性" prop="weights">
              <!-- <el-radio-group v-model="dataForm.weights">
                <el-radio-button :label="1" >x</el-radio-button>
                <el-radio-button :label="0">√</el-radio-button>
              </el-radio-group> -->
              <el-checkbox true-label="0" false-label="1" v-model="dataForm.weights" disabled></el-checkbox>
            </el-form-item>
            <el-form-item label="BOM路径" prop="bomUrl">
              <el-input type="textarea" v-model="dataForm.bomUrl" placeholder="BOM路径" disabled></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="二级部套编码" prop="partno2">
              <el-input v-model="dataForm.partno2" placeholder="二级部套编码" disabled></el-input>
            </el-form-item>
            <el-form-item label="成本对象编码" prop="objectCode">
                <el-input v-model="dataForm.objectCode" placeholder="成本对象编码" disabled></el-input>
            </el-form-item>
              <el-form-item label="物料属性" prop="ctCodice">
              <el-input v-model="dataForm.ctCodice" placeholder="物料属性" disabled></el-input>
            </el-form-item>
            <el-form-item label="炉批号" prop="batchno">
              <el-input v-model="dataForm.batchno" placeholder="炉批号" disabled></el-input>
            </el-form-item>
            <el-form-item label="计划开始日期" prop="rcDtinprv">
                <el-input v-model="dataForm.rcDtinprv" placeholder="计划开始日期" disabled></el-input>
            </el-form-item>
              <el-form-item label="计划结束日期" prop="rcDtcons">
              <el-input v-model="dataForm.rcDtcons" placeholder="计划结束日期" disabled></el-input>
            </el-form-item>
            <el-form-item label="销售子订单编号" prop="rcNumriga">
              <el-input v-model="dataForm.rcNumriga" placeholder="销售子订单编号" disabled></el-input>
            </el-form-item>
            <el-form-item label="工号编码" prop="rcCocodice">
                <el-input v-model="dataForm.rcCocodice" placeholder="工号编码" disabled></el-input>
            </el-form-item>
            <el-form-item label="工艺路线编码" prop="rcSottocom">
              <el-input v-model="dataForm.rcSottocom" placeholder="工艺路线编码" disabled></el-input>
            </el-form-item>
            <el-form-item label="分解最大层级" prop="rcColor">
              <el-input v-model="dataForm.rcColor" placeholder="分解最大层级" disabled></el-input>
            </el-form-item>
            <el-form-item label="生成可考虑库存" prop="rcEsplosa">
                <!-- <el-input v-model="dataForm.rcEsplosa" placeholder="生成可考虑库存"></el-input> -->
                <el-checkbox :true-label="0" :false-label="1" v-model="dataForm.rcEsplosa" disabled></el-checkbox>
            </el-form-item>
              <el-form-item label="匹配物料" prop="replaceType">
              <!-- <el-input v-model="dataForm.replaceType" placeholder="匹配物料" ></el-input> -->
              <el-checkbox true-label="0" false-label="1" v-model="dataForm.replaceType" disabled></el-checkbox>
            </el-form-item>
            <el-form-item label="零件消耗程度" prop="rcHold">
              <!-- <el-input v-model="dataForm.rcHold" placeholder="零件消耗程度"></el-input> -->
              <el-checkbox :true-label="0" :false-label="1" v-model="dataForm.rcHold" disabled></el-checkbox>
            </el-form-item>
            <el-form-item label="最大使用程度" prop="rcIndipendente">
                <el-input v-model="dataForm.rcIndipendente" placeholder="最大使用程度" disabled></el-input>
            </el-form-item>
            <el-form-item label="补投类型" prop="btType">
              <el-input v-model="dataForm.btType" placeholder="补投类型" disabled></el-input>
            </el-form-item>
            <el-form-item label="APS排产优先级" prop="weighaps">
                <el-input v-model="dataForm.weighaps" placeholder="APS排产优先级" disabled></el-input>
            </el-form-item>
            <el-form-item label="备注" prop="beizhu">
              <el-input type="textarea" :autosize="{ minRows: 2, maxRows: 4}" v-model="dataForm.beizhu" disabled
                        placeholder="备注"></el-input>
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
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      currentRow: [],
      current: 1,
      size: 10,
      total: 0,
      dataList: [],
      dataForm: {
        rcCodseq:'',
        rcId: '',
        rcArcodice: '',
        rcCocodice: '',
        deptName: '',
        rcCodice:'',
        createtime: '',
        bomOrder: '',
        coDescom: '',
        materialName: '',
        arDesart: '',
        arUdm2 : "",
        srCodice : "",
        rcQta : "",
        boatcheckState : "",
        distapcher : "",
        rounter : "",
        weights : "",
        bomUrl : "",
        partno2 : "",
        objectCode : "",
        ctCodice : "",
        batchno : "",
        rcDtinprv : "",
        rcDtcons : "",
        rcNumriga : "",
        rcSottocom : "",
        rcColor : "",
        rcEsplosa :"",
        replaceType : "",
        rcHold : "",
        rcIndipendente :"",
        btType : "",
        weighaps : "",
        beizhu: '',
      },
      firstDataId: '',
      search: '',
      inventoryId: '',
      dataRule: {
        rcCodseq: [
          {required: true, message: '不能为空', trigger: 'blur'}
        ],
        rcArcodice: [
          {required: true, message: '不能为空', trigger: 'blur'}
        ],
        rcCocodice: [
          {required: true, message: '不能为空', trigger: 'blur'}
        ],
        rcCodice: [
          {required: true, message: '不能为空', trigger: 'blur'}
        ],
      }
    }
  },
  methods: {

    searchHandler() {
      this.getDataList()
    },

    // 每页数
    sizeChangeHandle(val) {
      this.size = val
      this.current = 1
      this.getDataList()
    },
    // 当前页
    currentChangeHandle(val) {
      this.current = val
      this.getDataList()
    },


    clearResultHandler() {
      this.setCurrent();
      // this.dataForm.rcId = '';
      this.dataForm.rcArcodice = '';
      this.dataForm.rcCocodice = '';
      this.dataForm.deptName = '';
      this.dataForm.rcCodice = '';
      this.dataForm.createtime = '';
      this.dataForm.bomOrder = '';
      this.dataForm.coDescom = '';
      this.dataForm.materialName = '';
      this.dataForm.arDesart = '';
      this.dataForm.beizhu = '';
    },

    submitResultHandler() {
      this.dataFormSubmit();
    },

    setCurrent(row) {
      this.$refs.singleTable.setCurrentRow(row);
    },

    handleCurrentChange(val) {
      this.currentRow = val;
      // this.inventoryId = this.currentRow.id
    },


    getDataList() {
      this.dataList = []
      this.dataListLoading = true
      this.appHttp({
        url: this.appHttp.adornAppUrl('/proOrder'),
        method: 'get',
        params: this.appHttp.adornParams({
          'current': this.current,
          'size': this.size,
          'firstDataId': this.firstDataId,
          'search': this.search,
          'isSelfMade': 1
        })
      }).then(({data}) => {
        if (data && data.code === 40000) {
          if (data.page !== undefined) {
            this.dataList = data.page.records
            this.total = data.page.total
          } else {
            this.dataList = []
            this.total = 0
          }
        } else {
          this.dataList = []
        }
        this.dataListLoading = false
      })
    },

    init(id) {
      if (this.$refs['dataForm'] !== undefined) {
        this.$refs['dataForm'].resetFields()
      }
      this.isInserting = id === '' || id === undefined
      this.dataForm.rcId = id
      this.visible = true
      // this.firstDataId = firstDataId
      // this.getDataList()
      // 新增
      if (this.isInserting) {
        // this.dataForm.rcId = '';
        this.dataForm.rcArcodice = '';
        this.dataForm.rcCocodice = '';
        this.dataForm.deptName = '';
        this.dataForm.rcCodice = '';
        this.dataForm.createtime = '';
        this.dataForm.bomOrder = '';
        this.dataForm.coDescom = '';
        this.dataForm.materialName = '';
        this.dataForm.arDesart = '';
        this.dataForm.arUdm2 = '';
        this.dataForm.srCodice = '';
        this.dataForm.rcQta = '';
        this.dataForm.boatcheckState = '';
        this.dataForm.distapcher = '';
        this.dataForm.rounter = '';
        this.dataForm.weights = '';
        this.dataForm.bomUrl = '';
        this.dataForm.partno2 = '';
        this.dataForm.objectCode = '';
        this.dataForm.ctCodice = '';
        this.dataForm.batchno = '';
        this.dataForm.rcDtinprv = '';
        this.dataForm.rcDtcons = '';
        this.dataForm.rcNumriga = '';
        this.dataForm.rcSottocom = '';
        this.dataForm.rcColor = '';
        this.dataForm.rcEsplosa = '';
        this.dataForm.replaceType = '';
        this.dataForm.rcHold = '';
        this.dataForm.rcIndipendente = '';
        this.dataForm.btType = '';
        this.dataForm.weighaps = '';
        this.dataForm.beizhu = '';
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl('/proOrder/' + this.dataForm.rcId),
          methods: 'get'
        }).then(({data}) => {
          console.log(data)
          if (data && data.code === 40000) {
            data.instance=data.instance[0]
            
            this.dataForm.rcCodseq = data.instance.rcCodseq;
            // this.dataForm.rcId = data.instance.rcId;
            this.dataForm.rcArcodice = data.instance.rcArcodice;
            this.dataForm.rcCocodice = data.instance.rcCocodice;
            this.dataForm.deptName = data.instance.deptName;
            this.dataForm.rcCodice = data.instance.rcCodice;
            this.dataForm.createtime = data.instance.createtime;
            this.dataForm.bomOrder = data.instance.bomOrder;
            this.dataForm.coDescom = data.instance.coDescom;
            this.dataForm.materialName = data.instance.materialName;
            this.dataForm.arDesart = data.instance.arDesart;
            this.dataForm.arUdm2 = data.instance.arUdm2;
            this.dataForm.srCodice = data.instance.srCodice;
            this.dataForm.rcQta = data.instance.rcQta;
            this.dataForm.boatcheckState = data.instance.boatcheckState;
            this.dataForm.distapcher = data.instance.distapcher;
            this.dataForm.rounter = data.instance.rounter;
            this.dataForm.weights = data.instance.weights;
            this.dataForm.bomUrl = data.instance.bomUrl;
            this.dataForm.partno2 = data.instance.partno2;
            this.dataForm.objectCode = data.instance.objectCode;
            this.dataForm.ctCodice = data.instance.ctCodice;
            this.dataForm.batchno = data.instance.batchno;
            this.dataForm.rcDtinprv = data.instance.rcDtinprv;
            this.dataForm.rcDtcons = data.instance.rcDtcons;
            this.dataForm.rcNumriga = data.instance.rcNumriga;
            this.dataForm.rcSottocom = data.instance.rcSottocom;
            this.dataForm.rcColor = data.instance.rcColor;
            this.dataForm.rcEsplosa = data.instance.rcEsplosa;
            this.dataForm.replaceType = data.instance.replaceType;
            this.dataForm.rcHold = data.instance.rcHold;
            this.dataForm.rcIndipendente = data.instance.rcIndipendente;
            this.dataForm.btType = data.instance.btType;
            this.dataForm.weighaps = data.instance.weighaps;
            this.dataForm.beizhu = data.instance.beizhu;
          }
        })
      }
    },
    // 表单提交
    dataFormSubmit() {
      this.isSubmitDisable = true;
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl('proOrder'),
            method: this.isInserting ? 'post' : 'put',
            data: this.$http.adornParams({
              // 'firstDataId':this.firstDataId,
              // 'inventoryCategory': this.inventoryCategory,
              // 'inventoryId': this.inventoryId,
              'rcCodseq': this.dataForm.rcCodseq,
              'rcId': this.dataForm.rcId || undefined,
              'rcArcodice': this.dataForm.rcArcodice,
              'rcCocodice': this.dataForm.rcCocodice,
              'deptName': this.dataForm.deptName,
              'rcCodice': this.dataForm.rcCodice,
              'createtime': this.dataForm.createtime,
              'bomOrder': this.dataForm.bomOrder,
              'coDescom':this.dataForm.coDescom,
              'materialName': this.dataForm.materialName,
              'arDesart': this.dataForm.arDesart,
              'arUdm2':this.dataForm.arUdm2 ,
              'srCodice':this.dataForm.srCodice,
              'rcQta':this.dataForm.rcQta,
              'boatcheckState':this.dataForm.boatcheckState ,
              'distapcher':this.dataForm.distapcher ,
              'rounter':this.dataForm.rounter ,
              'weights':this.dataForm.weights ,
              'bomUrl':this.dataForm.bomUrl ,
              'partno2':this.dataForm.partno2 ,
              'objectCode':this.dataForm.objectCode ,
              'ctCodice':this.dataForm.ctCodice ,
              'batchno':this.dataForm.batchno ,
              'rcDtinprv':this.dataForm.rcDtinprv ,
              'rcDtcons':this.dataForm.rcDtcons ,
              'rcNumriga':this.dataForm.rcNumriga ,
              'rcSottocom':this.dataForm.rcSottocom ,
              'rcColor':this.dataForm.rcColor ,
              'rcEsplosa':this.dataForm.rcEsplosa ,
              'replaceType':this.dataForm.replaceType ,
              'rcHold':this.dataForm.rcHold,
              'rcIndipendente':this.dataForm.rcIndipendente ,
              'btType':this.dataForm.btType ,
              'weighaps':this.dataForm.weighaps ,
              'beizhu': this.dataForm.beizhu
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