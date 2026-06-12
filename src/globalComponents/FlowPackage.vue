<template>
  <article>
    <select-order ref="SelectOrder" @setValue="setValue(arguments)"></select-order>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm" label-width="80px">
      <el-col :span="12">
      </el-col>
      <el-col :span="12">
        <el-form-item label="项目编号" prop="projectCode">
          <!--          <el-input v-model="dataForm.orderNo" disabled></el-input>-->
          <el-input
              disabled="true"
               placeholder="请选择订单"
              v-model="dataForm.projectCode"
              style="z-index: 999"
               readonly>
            <el-button
                :disabled="!editable"
                slot="append" icon="el-icon-search" @click="orderSelectHandle"></el-button>
          </el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="订单编号" prop="processName">
          <el-input v-model="dataForm.orderNo" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="产品编号">
          <el-input v-model="dataForm.inventoryNo" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="产品名称">
          <el-input v-model="dataForm.inventoryName" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="数量">
          <el-input v-model="dataForm.qty" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-col :span="12">
        <el-form-item label="任务状态">
          <el-input v-model="dataForm.state" disabled></el-input>
        </el-form-item>
      </el-col>
      <el-form-item label="打包描述">
        <workflow-input type="textarea" :autosize="{ minRows: 3, maxRows: 4}" v-model="dataForm.opinion"
                        :operationName="'update'"
                        placeholder="打包描述"></workflow-input>
      </el-form-item>
    </el-form>
  </article>
</template>
​
<script>

import workflowInput from "@/platform/common/components/ace-ui/WorkflowInput"
import SelectOrder from "./package/SelectOrder";
import {getUUID} from "../platform/utils";

export default {
  name: 'Problem',
  data() {
    return {
      formId: '',
      userInfo: [],
      editable: false,
      dataForm: {
        id: '',
        projectCode: '',
        inventoryName: '',
        inventoryNo: '',
        orderNo: '',
        orderState: '',
        qty: '',
        state: '',
        jointId: '',
        opinion: ''
      },


      dataRule: {
        projectCode: [
          {required: true, message: '项目编码不能为空', trigger: 'blur'}
        ],
        treatmentOpinion: [
          {required: true, message: '处理意见不能为空', trigger: 'blur'}
        ],
      }

    };
  },

  inject: ["processShell"],

  components: {
    workflowInput,
    SelectOrder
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


    this.processShell.$on("saveBtnClick", this.saveBtnClick);
    this.processShell.$on("beforeSave", this.dataFormSubmit);
    this.processShell.$on("beforeHandOver", this.beforeHandOver);

  },
  created() {
    console.log(this.$router)
    this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'))
    console.log(this.userInfo)

    let formId = this.processShell.nodeInfo.flow.businessKey;
    this.dataForm.id = formId
    this.$nextTick(() => {
      this.init(formId);
    })
  },
  methods: {
    init(id) {
      let availableOperations = this.processShell.nodeInfo.availableOperations
      if (id) {
        this.editable = false;
      }
      availableOperations.forEach(item => {
        if (item == 'update') {
          this.editable = true;
        }
      });



      if (this.$refs['dataForm'] !== undefined) {
        this.$refs['dataForm'].resetFields()
      }
      this.dataForm.id = id
      if (this.dataForm.id) {
        this.processShell.createButton({
          name: '保存',
          type: 'primary',
          eventName: 'saveBtnClick',
          operations: ['update']
        });

        this.appHttp({
          url: this.appHttp.adornAppUrl('/package/' + this.dataForm.id),
          methods: 'get'
        }).then(({data}) => {
          if (data && data.code === 40000) {
            this.dataForm.jointId = data.instance.jointId
            this.dataForm.projectCode = data.instance.projectCode
            this.dataForm.inventoryNo = data.instance.inventoryNo
            this.dataForm.inventoryName = data.instance.inventoryName
            this.dataForm.orderState = data.instance.orderState
            this.dataForm.state = data.instance.state
            this.dataForm.qty = data.instance.qty;
            this.dataForm.orderNo = data.instance.orderNo
            this.dataForm.opinion = data.instance.opinion
          }
        });
      }
    },


    setValue(arg) {
      this.dataForm.jointId = arg[0].id;
      this.dataForm.projectCode = arg[0].projectCode;
      this.dataForm.orderNo = arg[0].orderNo;
      this.dataForm.inventoryNo = arg[0].inventoryNo;
      this.dataForm.inventoryName = arg[0].inventoryName;
      this.dataForm.qty = arg[0].qty
      this.dataForm.state = arg[0].state
    },

    orderSelectHandle() {
      this.$refs.SelectOrder.init();
    },

    dataFormSubmit() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          let uuid = getUUID()
          this.appHttp({
            url: this.appHttp.adornAppUrl('/package/add'),
            method: 'post',
            data: this.appHttp.adornParams({
              'id': uuid,
              'jointId': this.dataForm.jointId,
              'opinion': this.dataForm.opinion,
            })
          }).then((request) => {
            if (request.data.code === 40000) {
              this.processShell.reloadPage({
                formId: uuid,
                flowCode: 'packageApplication'
              })
            } else {
              this.messageBox && this.messageBox.close();
              this.messageBox = this.$message.error(request.data.msg)
            }
          })
        }
      })
    },

    saveBtnClick() {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl('/package'),
            method: 'PUT',
            data: this.appHttp.adornParams({
              'id': this.dataForm.id,
              'jointId': this.dataForm.jointId,
              'opinion': this.dataForm.opinion,
            })
          }).then((request) => {
            if (request.data.code === 40000) {
              this.processShell.reloadPage({
                formId: this.dataForm.id,
                flowCode: 'packageApplication'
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
        }
      })
    }
  }
}
</script>