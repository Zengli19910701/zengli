<template>
  <article>

    <el-form :model="dataForm" :rules="dataRule" ref="dataForm" label-width="80px">

      <el-col :span="12">
        <el-form-item label="订单编号">
          <el-input v-model="dataForm.orderNo" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="项目代码">
          <el-input v-model="dataForm.projectCode" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="数量">
          <el-input v-model="dataForm.qty" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="开始时间">
          <el-input v-model="dataForm.planStartTime" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="结束时间">
          <el-input v-model="dataForm.planEndTime" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="采购时间">
          <el-input v-model="dataForm.purchaseTime" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-form-item label="备注">
        <workflow-input type="textarea" :autosize="{ minRows: 3, maxRows: 4}" v-model="dataForm.opinion"
                        disabled></workflow-input>
      </el-form-item>
      <el-col :span="24">
        <el-form-item label="工艺版本" prop="tecVersionId">
          <workflow-select :operationName="'edit'" v-model="dataForm.tecVersionId" placeholder="请选择工艺版本" style="width: 100%">
            <el-option v-for="item in dataList" :key="item.id" :value="item.id"
                       :label="item.versionNo"></el-option>
          </workflow-select>
        </el-form-item>
      </el-col>
    </el-form>
  </article>
</template>
​
<script>

import workflowInput from "@/platform/common/components/ace-ui/WorkflowInput"
import workflowSelect from '@/platform/common/components/ace-ui/WorkflowSelect'

export default {
  data() {
    return {
      dataList: [],
      disabled: '',
      formId: '',
      userInfo: [],
      dataForm: {
        id: '',
        orderNo: '',
        projectCode: '',
        qty: '',
        inventoryId: '',
        tecVersionId: '',
        planStartTime: '',
        planEndTime: '',
        purchaseTime: '',
        remark: '',
      },


      dataRule: {
        tecVersionId: [
          {required: true, message: '工艺版本信息不能为空', trigger: 'blur'}
        ],
      }

    };
  },

  inject: ["processShell"],

  components: {
    workflowInput,
    workflowSelect
  },

  mounted() {
    // this.processShell.createButton({
    //     name: '测试按钮',
    //     type: 'warning',
    //     eventName: 'testBtn',
    //     // operations: []
    // });
    // this.processShell.createButton({
    //     name: '版本迭代',
    //     type: 'success',
    //     eventName: 'testBtn',
    //     // operations: []
    // });


    this.processShell.$on("beforeSave", this.dataFormSubmit);

    this.processShell.$on("beforeHandOver", this.beforeHandOver);

  },
  created() {
    let formId = this.processShell.nodeInfo.flow.businessKey;
    if (!formId) {
      formId = this.$route.params.erpOrderId;
    }
    this.$nextTick(() => {
      this.init(formId);
    });
  },
  methods: {
    init(id) {
      if (this.$refs['dataForm'] !== undefined) {
        this.$refs['dataForm'].resetFields()
      }
      this.dataForm.id = id
      this.appHttp({
        url: this.appHttp.adornAppUrl('/erpOrder/findErpOrderInfo/' + this.dataForm.id),
        methods: 'get'
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.dataForm.orderNo = data.instance.orderNo
          this.dataForm.projectCode = data.instance.projectCode
          this.dataForm.qty = data.instance.qty
          this.dataForm.planStartTime = data.instance.planStartTime
          this.dataForm.planEndTime = data.instance.planEndTime
          this.dataForm.purchaseTime = data.instance.purchaseTime
          this.dataForm.remark = data.instance.remark
          this.dataForm.tecVersionId = data.instance.tecVersionId
          this.dataForm.inventoryId = data.instance.inventoryId

          this.appHttp({
            url: this.appHttp.adornAppUrl('/tecVersion/getApplyVersionByInventoryId/' + this.dataForm.inventoryId),
            method: 'get',
          }).then(({data}) => {
            if (data && data.code === 40000) {
              this.dataList = data.list
              if (this.dataList.length == 0) {
                this.$alert('当前产品下无工艺信息，请先编辑工艺，再进行绑定！', '', {
                  confirmButtonText: '确定',
                  // callback: action => {
                  //     this.$message({
                  //         type: 'info',
                  //         message: `action: ${ action }`
                  //     });
                  // }
                });
              } else {
              }
            } else {
              this.dataList = []
              this.$message.error(data.message)
            }
          })

        }
      })
    },

    dataFormSubmit(next) {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl('/erpOrder'),
            method: 'put',
            data: this.appHttp.adornParams({
              'id': this.dataForm.id,
              'tecVersionId': this.dataForm.tecVersionId,
              // 'state': 3
            })
          }).then((request) => {
            if (request.data.code === 40000) {
              this.processShell.reloadPage({
                formId: this.dataForm.id,
                flowCode: 'technologyBindApplication'
              })
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(request.data.msg)
            }
          })
        }
      })
    },


    beforeHandOver(next) {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          next();
          // this.appHttp({
          //   url: this.appHttp.adornAppUrl('/erpOrder'),
          //   method: 'put',
          //   data: this.appHttp.adornParams({
          //     'id': this.erpOrderId,
          //     'inventoryId': this.inventoryId,
          //     'tecVersionId': this.dataForm.tecVersionId,
          //     'state': 3
          //   })
          // }).then((request) => {
          //   if (request.data.code === 40000) {
          //     this.processShell.reloadPage({
          //       formId: this.dataForm.id,
          //       flowCode: 'technologyBindApplication'
          //     })
          //   } else {
          //     this.messageBox && this.messageBox.close();
          //     this.messageBox = this.$message.error(request.data.msg)
          //   }
          // })
        }
      })
    }
  }
}
</script>