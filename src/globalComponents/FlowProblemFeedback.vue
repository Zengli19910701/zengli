<template>
  <article>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm" label-width="100px">
      <el-form-item label="车间名称">
        <el-input v-model="dataForm.workshopName" placeholder="车间名称" disabled></el-input>
      </el-form-item>
      <el-form-item label="班组名称">
        <el-input v-model="dataForm.groupName" placeholder="班组名称" disabled></el-input>
      </el-form-item>
      <el-form-item label="汇报人">
        <el-input v-model="dataForm.reporterName" placeholder="班组名称" disabled></el-input>
      </el-form-item>
      <el-form-item label="汇报时间">
        <el-input v-model="dataForm.reportTime" placeholder="汇报时间" disabled></el-input>
      </el-form-item>
      <!--      <el-form-item label="问题单号">-->
      <!--        <el-input v-model="dataForm.codeNo" placeholder="问题单号" disabled></el-input>-->
      <!--      </el-form-item>-->
      <!--      <el-form-item label="问题名称">-->
      <!--        <el-input v-model="dataForm.problemName" placeholder="问题名称" disabled></el-input>-->
      <!--      </el-form-item>-->
      <el-form-item label="问题分类">
        <el-input v-model="dataForm.problemCategory" placeholder="问题分类" disabled></el-input>
      </el-form-item>
      <el-form-item label="紧急程度">
        <el-input v-model="dataForm.problemPriority" placeholder="紧急程度" disabled></el-input>
      </el-form-item>
      <el-form-item label="问题描述">
        <el-input type="textarea" :autosize="{ minRows: 3, maxRows: 4}"
                  v-model="dataForm.problemDescription" placeholder="问题描述" disabled></el-input>
      </el-form-item>
      <el-form-item label="是否结束">
        <el-input v-model="dataForm.closeFlag" placeholder="是否结束" disabled></el-input>
      </el-form-item>
      <!--      <el-form-item label="处理人" prop="handlerName">-->
      <!--        <el-input v-model="dataForm.handlerName" placeholder="处理人" disabled></el-input>-->
      <!--      </el-form-item>-->
      <el-form-item label="处理意见" prop="treatmentOpinion">
        <workflow-input :operationName="'edit'"  type="textarea" :autosize="{ minRows: 3, maxRows: 4}"
                  v-model="dataForm.treatmentOpinion" placeholder="处理意见" ></workflow-input>
      </el-form-item>
    </el-form>
  </article>
</template>
​
<script>

import workflowInput from "@/platform/common/components/ace-ui/WorkflowInput"

export default {
  name: 'Problem',
  data() {
    return {
      formId: '',
      userInfo: [],

      dataForm: {
        id: '',
        workshopId: '',
        workshopName: '',
        groupId: '',
        groupName: '',
        reporterId: '',
        reporterName: '',
        codeNo: '',
        problemName: '',
        problemCategory: '',
        problemPriority: '',
        problemDescription: '',
        reportTime: '',
        closeFlag: '',
        treatmentOpinion: '',
        handlerId: '',
        handlerName: '',
        handleTime: '',
      },

      dataRule: {
        treatmentOpinion: [
          {required: true, message: '处理意见不能为空', trigger: 'blur'}
        ],
      }

    };
  },

  inject: ["processShell"],

  components: {
    workflowInput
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
    this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'))
    let formId = this.processShell.nodeInfo.flow.businessKey;
    this.dataForm.id = formId
    this.$nextTick(() => {
      this.getProblemInfo();
    })
  },
  methods: {
    getProblemInfo() {
      this.appHttp({
        url: this.appHttp.adornAppUrl('/wipProblem/' + this.dataForm.id),
        methods: 'get'
      }).then(({data}) => {
        if (data && data.code === 40000) {
          this.dataForm.workshopId = data.instance.workshopId
          this.dataForm.workshopName = data.instance.workshopName
          this.dataForm.groupId = data.instance.groupId
          this.dataForm.groupName = data.instance.groupName
          this.dataForm.reporterId = data.instance.reporterId
          this.dataForm.reporterName = data.instance.reporterName;
          this.dataForm.reportTime = data.instance.reportTime;
          this.dataForm.codeNo = data.instance.codeNo;
          this.dataForm.problemName = data.instance.problemName;
          this.dataForm.problemCategory = data.instance.problemCategory;
          this.dataForm.problemPriority = data.instance.problemPriority;
          this.dataForm.problemDescription = data.instance.problemDescription;
          this.dataForm.closeFlag = data.instance.closeFlag;
          this.dataForm.handlerId = data.instance.handlerId;
          this.dataForm.handlerName = data.instance.handlerName;
          this.dataForm.handleTime = data.instance.handleTime;
          this.dataForm.treatmentOpinion = data.instance.treatmentOpinion;
        }
      })
    },
    beforeHandOver(next) {
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl('/wipProblem'),
            method: 'put',
            data: this.appHttp.adornParams({
              'id': this.dataForm.id,
              'handlerId': this.userInfo.user.id,
              'handlerName': this.userInfo.user.realName,
              'treatmentOpinion': this.dataForm.treatmentOpinion,

              'closeFlag': 1
            })
          }).then(({data}) => {
            if (data && data.code === 40000) {
              next();
            } else {
              // this.messageBox && this.messageBox.close();
              // this.messageBox = this.$message.error(data.msg)
            }
          })

        }
      })
    }
  }
}
</script>