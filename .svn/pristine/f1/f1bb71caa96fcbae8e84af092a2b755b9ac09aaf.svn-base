<template>
  <el-dialog
      :title="'文件'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="1000px"
      append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="80px">

      <el-form-item label="类别" prop="inspectionFlag">
        <el-checkbox-group v-model="dataForm.inspectionFlag">
          <el-checkbox-button :label="'0'" :key="0">专检</el-checkbox-button>
          <el-checkbox-button :label="'1'" :key="1">自检</el-checkbox-button>
          <el-checkbox-button :label="'2'" :key="2">互检</el-checkbox-button>
          <el-checkbox-button :label="'3'" :key="3">军检</el-checkbox-button>
        </el-checkbox-group>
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
        taskId: '',
        taskNumber: '',
        taskType: '',
        taskDesc: '',
        sponsor: '',
        phonenumber: '',
        calltime: '',
        starttime: '',
        deptmentId: '',
        // : '',
        projectNumber: '',
        productName: '',
        productLength: '',
        productWidth: '',
        productHight: '',
        productWeight: '',
        drawingNo: '',
        qty: '',
        tranType: '',
        recDept: '',
        recPlanner: '',
        vehicleType: '',
        startPos: '',
        beginLocation: '',
        isNeedHangChe: '',
        endPos: '',
        endLocation: '',
        isNeedHangCheXh: '',
        distance: '',
        projectNumber: '',
        productName: '',
        productLength: '',
        productWidth: '',
        productHight: '',
        productWeight: '',
        drawingNo: '',
        qty: '',
        tranType: '',
        recDept: '',
        recPlanner: '',
        vehicleType: '',
        startPos: '',
        beginLocation: '',
        isNeedHangChe: '',
        endPos: '',
        endLocation: '',
        isNeedHangCheXh: '',
        distance: '',
        auditor: '',
        auditTime: '',
        driverRecTime: '',
        // : '',
        // : '',
        // : '',
        // : '',
        logisticsRating: '',
        taskRating: '',
        ratingDescription: '',
        selectTime: '',
        selectId: '',
        // : '',
        vehicleType: '',
      },

      // dataForm: {
      //   id: '',
      //   processNo: '',
      //   processName: '',
      //   processCategory: '',
      //   processContent: '',
      //   processCycle: '',
      //   remark: '',
      //   inspectionFlag: [],
      //   productionMode: '1',
      //   sectionId: ''
      // },
      dataRule: {
        logisticsRating: [
          {required: true, message: '响应评价不能为空', trigger: 'blur'}
        ],
        taskRating: [
          {required: true, message: '任务评价不能为空', trigger: 'blur'}
        ],
        // processCategory: [
        //   {required: true, message: '类别不能为空', trigger: 'blur'}
        // ],
        // processContent: [
        //   {required: true, message: '工序内容不能为空', trigger: 'blur'}
        // ],
        // inspectionFlag: [
        //   {required: true, message: '检验类别不能为空', trigger: 'blur'}
        // ],
        // productionMode: [
        //   {required: true, message: '生产方式不能为空', trigger: 'blur'}
        // ],
        // processCycle: [
        //   {required: true, message: '周期不能为空', trigger: 'blur'}
        // ],
      }
    }
  },
  methods: {
    init(id) {
      if (this.$refs['dataForm'] !== undefined) {
        this.$refs['dataForm'].resetFields()
      }
      this.isInserting = id === '' || id === undefined
      this.dataForm.taskId = id
      this.visible = true

      // 新增
      if (this.isInserting) {
        this.dataForm.taskId= '',
        this.dataForm.taskNumber =  '',
        this.dataForm.taskType =  '',
        this.dataForm.taskDesc =  '',
        this.dataForm.sponsor =  '',
        this.dataForm.phonenumber =  '',
        this.dataForm.calltime =  '',
        this.dataForm.starttime =  '',
        this.dataForm.deptmentId =  '',
        // this.dataForm. =  '',
        this.dataForm.projectNumber =  '',
        this.dataForm.productName =  '',
        this.dataForm.productLength =  '',
        this.dataForm.productWidth =  '',
        this.dataForm.productHight =  '',
        this.dataForm.productWeight =  '',
        this.dataForm.drawingNo =  '',
        this.dataForm.qty =  '',
        this.dataForm.tranType =  '',
        this.dataForm.recDept =  '',
        this.dataForm.recPlanner =  '',
        this.dataForm.vehicleType =  '',
        this.dataForm.startPos =  '',
        this.dataForm.beginLocation =  '',
        this.dataForm.isNeedHangChe =  '',
        this.dataForm.endPos =  '',
        this.dataForm.endLocation =  '',
        this.dataForm.isNeedHangCheXh =  '',
        this.dataForm.distance =  '',
        this.dataForm.projectNumber =  '',
        this.dataForm.productName =  '',
        this.dataForm.productLength =  '',
        this.dataForm.productWidth =  '',
        this.dataForm.productHight =  '',
        this.dataForm.productWeight =  '',
        this.dataForm.drawingNo =  '',
        this.dataForm.qty =  '',
        this.dataForm.tranType =  '',
        this.dataForm.recDept =  '',
        this.dataForm.recPlanner =  '',
        this.dataForm.vehicleType =  '',
        this.dataForm.startPos =  '',
        this.dataForm.beginLocation =  '',
        this.dataForm.isNeedHangChe =  '',
        this.dataForm.endPos =  '',
        this.dataForm.endLocation =  '',
        this.dataForm.isNeedHangCheXh =  '',
        this.dataForm.distance =  '',
        this.dataForm.auditor =  '',
        this.dataForm.auditTime =  '',
        this.dataForm.driverRecTime =  '',
        // this.dataForm. =  '',
        // this.dataForm. =  '',
        // this.dataForm. =  '',
        // this.dataForm. =  '',
        this.dataForm.logisticsRating =  '',
        this.dataForm.taskRating =  '',
        this.dataForm.ratingDescription =  '',
        this.dataForm.selectTime =  '',
        this.dataForm.selectId =  '',
        // this.dataForm. =  '',
        this.dataForm.vehicleType =  ''
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl('/logistics/Task/' + this.dataForm.taskId),
          methods: 'get'
        }).then(({data}) => {
          if (data && data.code === 40000) {
            console.log(data);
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
            url: this.appHttp.adornAppUrl('/logistics/Task'),
            method: this.isInserting ? 'post' : 'put',
            data: this.appHttp.adornParams(this.dataForm)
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