<template>
  <el-dialog
      :title="isInserting ? '新增':'修改'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="1200px"
      append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="80px">
      <el-row>
        <el-col :span="6">
          <el-form-item label="任务ID" prop="taskId">
            <el-input v-model="dataForm.taskId" placeholder="任务ID"></el-input>
          </el-form-item>
          <el-form-item label="任务编号" prop="taskNumber">
            <el-input v-model="dataForm.taskNumber" placeholder="任务编号"></el-input>
          </el-form-item>
          <el-form-item label="任务类型" prop="taskType">
            <el-input v-model="dataForm.taskType" placeholder="任务类型"></el-input>
          </el-form-item>
          <el-form-item label="任务当前流程" prop="taskDesc">
            <el-input v-model="dataForm.taskDesc" placeholder="任务当前流程"></el-input>
          </el-form-item>
          <el-form-item label="发起人" prop="sponsor">
            <el-input v-model="dataForm.sponsor" placeholder="发起人"></el-input>
          </el-form-item>
          <el-form-item label="发起人电话" prop="phonenumber">
            <el-input v-model="dataForm.phonenumber" placeholder="发起人电话"></el-input>
          </el-form-item>
          <el-form-item label="发起时间" prop="calltime">
            <el-input v-model="dataForm.calltime" placeholder="发起时间"></el-input>
          </el-form-item>
          <el-form-item label="预计起运时间" prop="starttime">
            <el-input v-model="dataForm.starttime" placeholder="预计起运时间"></el-input>
          </el-form-item>
          <el-form-item label="发起部门" prop="deptmentId">
            <el-input v-model="dataForm.deptmentId" placeholder="发起部门"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <!-- <el-form-item label="项目组名" prop="taskNumber">
            <el-input v-model="dataForm.taskNumber" placeholder="项目组名"></el-input>
          </el-form-item> -->
          <el-form-item label="工号" prop="projectNumber">
            <el-input v-model="dataForm.projectNumber" placeholder="工号"></el-input>
          </el-form-item>
          <el-form-item label="装运货物名称" prop="productName">
            <el-input v-model="dataForm.productName" placeholder="装运货物名称"></el-input>
          </el-form-item>
          <el-form-item label="货物长度" prop="productLength">
            <el-input v-model="dataForm.productLength" placeholder="货物长度"></el-input>
          </el-form-item>
          <el-form-item label="货物宽度" prop="productWidth">
            <el-input v-model="dataForm.productWidth" placeholder="货物宽度"></el-input>
          </el-form-item>
          <el-form-item label="货物高度" prop="productHight">
            <el-input v-model="dataForm.productHight" placeholder="货物高度"></el-input>
          </el-form-item>
          <el-form-item label="货物重量" prop="productWeight">
            <el-input v-model="dataForm.productWeight" placeholder="货物重量"></el-input>
          </el-form-item>
          <el-form-item label="图号" prop="drawingNo">
            <el-input v-model="dataForm.drawingNo" placeholder="图号"></el-input>
          </el-form-item>
          <el-form-item label="数量" prop="qty">
            <el-input v-model="dataForm.qty" placeholder="数量"></el-input>
          </el-form-item>
          <el-form-item label="类型" prop="tranType">
            <el-input v-model="dataForm.tranType" placeholder="类型"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="接收部门" prop="recDept">
            <el-input v-model="dataForm.recDept" placeholder="接收部门"></el-input>
          </el-form-item>
          <el-form-item label="接收计划员" prop="recPlanner">
            <el-input v-model="dataForm.recPlanner" placeholder="接收计划员"></el-input>
          </el-form-item>
          <el-form-item label="车型" prop="vehicleType">
            <el-input v-model="dataForm.vehicleType" placeholder="车型"></el-input>
          </el-form-item>
          <el-form-item label="起运点" prop="startPos">
            <el-input v-model="dataForm.startPos" placeholder="起运点"></el-input>
          </el-form-item>
          <el-form-item label="起运库位" prop="beginLocation">
            <el-input v-model="dataForm.beginLocation" placeholder="起运库位"></el-input>
          </el-form-item>
          <el-form-item label="起运是否需要行车" prop="isNeedHangChe">
            <el-input v-model="dataForm.isNeedHangChe" placeholder="起运是否需要行车"></el-input>
          </el-form-item>
          <el-form-item label="卸货点" prop="endPos">
            <el-input v-model="dataForm.endPos" placeholder="卸货点"></el-input>
          </el-form-item>
          <el-form-item label="卸货库位" prop="endLocation">
            <el-input v-model="dataForm.endLocation" placeholder="卸货库位"></el-input>
          </el-form-item>
          <el-form-item label="卸货是否需要行车" prop="isNeedHangCheXh">
            <el-input v-model="dataForm.isNeedHangCheXh" placeholder="卸货是否需要行车"></el-input>
          </el-form-item>
          <el-form-item label="备注" prop="distance">
            <el-input type="textarea" :autosize="{ minRows: 3, maxRows: 4}" v-model="dataForm.distance"
                      placeholder="备注"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="部门审核人" prop="auditor">
            <el-input v-model="dataForm.auditor" placeholder="部门审核人"></el-input>
          </el-form-item>
          <el-form-item label="审核时间" prop="auditTime">
            <el-input v-model="dataForm.auditTime" placeholder="审核时间"></el-input>
          </el-form-item>
          <el-form-item label="司机接单时间" prop="driverRecTime">
            <el-input v-model="dataForm.driverRecTime" placeholder="司机接单时间"></el-input>
          </el-form-item>
          <!-- <el-form-item label="司机到达起运点时间" prop="qty">
            <el-input v-model="dataForm.qty" placeholder="司机到达起运点时间"></el-input>
          </el-form-item>
          <el-form-item label="发起人确认装货完成时间" prop="tranType">
            <el-input v-model="dataForm.tranType" placeholder="发起人确认装货完成时间"></el-input>
          </el-form-item>
          <el-form-item label="司机到达卸货点时间" prop="recDept">
            <el-input v-model="dataForm.recDept" placeholder="司机到达卸货点时间"></el-input>
          </el-form-item>
          <el-form-item label="发起人确认卸货完成时间" prop="recPlanner">
            <el-input v-model="dataForm.recPlanner" placeholder="发起人确认卸货完成时间"></el-input>
          </el-form-item> -->
          <el-form-item label="响应评价" prop="logisticsRating">
            <el-input v-model="dataForm.logisticsRating" placeholder="响应评价"></el-input>
          </el-form-item>
          <el-form-item label="任务评价" prop="taskRating">
            <el-input v-model="dataForm.taskRating" placeholder="任务评价"></el-input>
          </el-form-item>
          <el-form-item label="评价内容" prop="ratingDescription">
            <el-input v-model="dataForm.ratingDescription" placeholder="评价内容"></el-input>
          </el-form-item>
          <el-form-item label="佳安总调接单时间" prop="selectTime">
            <el-input v-model="dataForm.selectTime" placeholder="佳安总调接单时间"></el-input>
          </el-form-item>
          <el-form-item label="佳安总调接单人" prop="selectId">
            <el-input v-model="dataForm.selectId" placeholder="佳安总调接单人"></el-input>
          </el-form-item>
          <!-- <el-form-item label="任务车辆" prop="taskRating">
            <el-input v-model="dataForm.taskRating" placeholder="任务车辆"></el-input>
          </el-form-item> -->
          <el-form-item label="车辆类型" prop="vehicleType">
            <el-input v-model="dataForm.vehicleType" placeholder="车辆类型"></el-input>
          </el-form-item>
        </el-col>
      </el-row>

      <!-- <el-form-item label="是否专检" prop="inspectionFlag">
        <el-checkbox-group v-model="dataForm.inspectionFlag">
          <el-checkbox-button :label="'0'" :key="0">专检</el-checkbox-button>
          <el-checkbox-button :label="'1'" :key="1">自检</el-checkbox-button>
          <el-checkbox-button :label="'2'" :key="2">互检</el-checkbox-button>
          <el-checkbox-button :label="'3'" :key="3">军检</el-checkbox-button>
        </el-checkbox-group>
      </el-form-item> -->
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