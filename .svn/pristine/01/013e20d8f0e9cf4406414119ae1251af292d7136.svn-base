<template>
  <el-dialog
      :title="'订单分解'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="900px"
      append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="80px">

      <el-form-item label="订单总量" prop="qty">
        <el-input v-model="dataForm.qty" placeholder="订单总数量" disabled readonly></el-input>
      </el-form-item>
      <el-form-item label="未拆单量" prop="remainQty">
        <el-input v-model="dataForm.remainQty" placeholder="未拆单数量" disabled readonly></el-input>
      </el-form-item>
      <el-form-item label="拆单数量" prop="splitQty">
        <el-input-number v-model="dataForm.splitQty" :min="1" :max="dataForm.remainQty" placeholder="拆单数量"
                         disabled></el-input-number>
      </el-form-item>
      <el-form-item label="开始时间" prop="planStartTime">
        <el-date-picker v-model="dataForm.planStartTime" format="yyyy-MM-dd" value-format="yyyy-MM-dd" placeholder="计划开始时间"></el-date-picker>
      </el-form-item>
      <el-form-item label="结束时间" prop="planEndTime">
        <el-date-picker v-model="dataForm.planEndTime"format="yyyy-MM-dd" value-format="yyyy-MM-dd" placeholder="计划结束时间"></el-date-picker>
      </el-form-item>
      <el-form-item label="备注" prop="remark">
        <el-input type="textarea" :autosize="{ minRows: 3, maxRows: 4}" v-model="dataForm.remark"></el-input>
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
    var validateDate1 = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请输入计划开始时间'));
      } else {
        if (new Date(this.planStartTime).getTime() - new Date(this.dataForm.planStartTime).getTime() > 0) {
          callback(new Error('工单开始时间不能早于订单计划时间'));
        } else if (new Date(this.planEndTime).getTime() - new Date(this.dataForm.planStartTime).getTime() < 0) {
          callback(new Error('工单开始时间不能晚于订单计划时间'));
        }
        callback();
      }
    };

    var validateDate2 = (rule, value, callback) => {
      if (value === '') {
        callback(new Error('请输入计划结束时间'));
      } else {
        if (new Date(this.planStartTime).getTime() - new Date(this.dataForm.planEndTime).getTime() > 0) {
          callback(new Error('工单结束时间不能早于订单计划时间'));
        } else if (new Date(this.planEndTime).getTime() - new Date(this.dataForm.planEndTime).getTime() < 0) {
          callback(new Error('工单结束时间不能晚于订单计划时间'));
        }
        callback();
      }
    };


    return {
      //表单重复提交
      isSubmitDisable: false,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        id: '',
        qty: '',
        remainQty: '',
        splitQty: '',
        erpOrderId: '',
        planStartTime: '',
        planEndTime: '',
        remark: ''
      },

      planStartTime: '',
      planEndTime: '',

      dataRule: {
        planStartTime: [
          {validator: validateDate1, trigger: 'blur'}
        ],
        planEndTime: [
          {validator: validateDate2, trigger: 'blur'}
        ],
      }
    }
  },
  methods: {
    init(id) {
      if (this.$refs['dataForm'] !== undefined) {
        this.$refs['dataForm'].resetFields()
      }
      this.dataForm.id = id
      // 拆单
      this.appHttp({
        url: this.appHttp.adornAppUrl('/erpOrder/' + this.dataForm.id),
        methods: 'get'
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.dataForm.id = data.instance.id
          this.dataForm.qty = data.instance.qty
          this.dataForm.remainQty = data.instance.remainQty
          this.dataForm.erpOrderId = data.instance.erpOrderId
          this.planStartTime = data.instance.planStartTime;
          this.planEndTime = data.instance.planEndTime;
        }
        this.visible = true

      })
    },
    // 表单提交
    dataFormSubmit() {
      this.isSubmitDisable = true
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl('erpOrder/orderSplit'),
            method: 'put',
            params: this.appHttp.adornParams({
              'erpOrderId': this.dataForm.id,
              'splitQty': this.dataForm.splitQty,
              'planStartTime': this.dataForm.planStartTime,
              'planEndTime': this.dataForm.planEndTime,
              'workOrderRemark': this.dataForm.remark,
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
      }, 1000)

    }
  }
}
</script>