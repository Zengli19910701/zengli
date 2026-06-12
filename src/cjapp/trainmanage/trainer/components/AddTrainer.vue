<template>
  <el-dialog
      :title="isInserting ? '新增':'修改'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="1000px"
      append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="120px">
      <el-form-item label="ID" prop="trainerId" v-if="false">
        <el-input v-model="dataForm.trainerId" placeholder="培训人员id"></el-input>
      </el-form-item>
      <el-form-item label="课程id" prop="courseId">
        <el-input v-model="dataForm.courseId" placeholder="课程名称"></el-input>
      </el-form-item>
      <el-form-item label="人员id" prop="trainuserId">
        <el-input v-model="dataForm.trainuserId" placeholder="姓名"></el-input>
      </el-form-item>
      <el-form-item label="总体学习进度" prop="totalLearningProgress">
        <el-input v-model="dataForm.totalLearningProgress" placeholder="总体学习进度"></el-input>
      </el-form-item>
      <el-form-item label="课件数量" prop="fileCount">
        <el-input v-model="dataForm.fileCount" placeholder="课件数量"></el-input>
      </el-form-item>
      <el-form-item label="学习完课件数量" prop="finishCount">
        <el-input v-model="dataForm.finishCount" placeholder="学习完课件数量"></el-input>
      </el-form-item>
      <el-row>
        <el-col :span="12">
          <el-form-item label="考试标识" prop="examFlag">
            <el-radio-group v-model="dataForm.examFlag">
              <el-radio-button label="false">否</el-radio-button>
              <el-radio-button label="true">是</el-radio-button>
            </el-radio-group>
            <!-- <el-input v-model="dataForm.examFlag" placeholder="考试标识"></el-input> -->
          </el-form-item>
          <el-form-item label="考试时间" prop="examTime">
            <el-date-picker
              v-model="dataForm.examTime"
              type="datetime"
              value-format="yyyy-MM-dd HH:mm:ss"
              placeholder="选择考试时间">
            </el-date-picker>
          </el-form-item>
          <el-form-item label="签到标识" prop="signFlag">
            <el-radio-group v-model="dataForm.signFlag">
              <el-radio-button label="false">否</el-radio-button>
              <el-radio-button label="true">是</el-radio-button>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="签到时间" prop="sigTime">
            <el-date-picker
              v-model="dataForm.sigTime"
              type="datetime"
              value-format="yyyy-MM-dd HH:mm:ss"
              placeholder="选择考试时间">
            </el-date-picker>
          </el-form-item>
          <el-form-item label="是否请假" prop="leaveFlag">
            <el-radio-group v-model="dataForm.leaveFlag">
              <el-radio-button label="false">否</el-radio-button>
              <el-radio-button label="true">是</el-radio-button>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="请假时间" prop="leaveTime">
            <el-date-picker
              v-model="dataForm.leaveTime"
              type="datetime"
              value-format="yyyy-MM-dd HH:mm:ss"
              placeholder="选择考试时间">
            </el-date-picker>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="是否学完所有课程附件" prop="finishAllCourseAttachment">
            <el-radio-group v-model="dataForm.finishAllCourseAttachment">
              <el-radio-button label="false">否</el-radio-button>
              <el-radio-button label="true">是</el-radio-button>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="额外加入学生" prop="isExtraStudent">
            <el-radio-group v-model="dataForm.isExtraStudent">
              <el-radio-button label="false">否</el-radio-button>
              <el-radio-button label="true">是</el-radio-button>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="截止日期" prop="totalFinisheTime">
            <el-date-picker
              v-model="dataForm.totalFinisheTime"
              type="datetime"
              value-format="yyyy-MM-dd HH:mm:ss"
              placeholder="选择考试时间">
            </el-date-picker>
          </el-form-item>
          <el-form-item label="推荐标识" prop="fingerPrint">
            <el-input v-model="dataForm.fingerPrint" placeholder="推荐标识"></el-input>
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
      sectionList: '',
      //表单重复提交
      isSubmitDisable: false,
      isInserting: true,
      visible: false,
      //message实例容器  用于关闭上一个message
      messageBox: null,
      dataForm: {
        trainerId: '',
        courseId: '',
        trainuserId: '',
        totalLearningProgress: '',
        fileCount: '',
        finishCount: '',
        examFlag: '',
        examTime: '',
        signFlag: '',
        sigTime: '',
        leaveFlag: '',
        leaveTime: '',
        finishAllCourseAttachment: '',
        isExtraStudent: '',
        totalFinisheTime: '',
        fingerPrint: '',
      },
     
      dataRule: {
        courseId: [
          {required: true, message: '培训课程id不能为空', trigger: 'blur'}
        ],
        trainuserId: [
          {required: true, message: '培训人员不能为空', trigger: 'blur'}
        ],
      }
    }
  },
  methods: {
    init(id) {
      if (this.$refs['dataForm'] !== undefined) {
        this.$refs['dataForm'].resetFields()
      }
      this.isInserting = id === '' || id === undefined
      this.dataForm.trainerId = id
      this.visible = true

      // 新增
      if (this.isInserting) {
        this.dataForm = {
          trainerId: '',
          courseId: '',
          trainuserId: '',
          totalLearningProgress: '',
          fileCount: '',
          finishCount: '',
          examFlag: '',
          examTime: '',
          signFlag: '',
          sigTime: '',
          leaveFlag: '',
          leaveTime: '',
          finishAllCourseAttachment: '',
          isExtraStudent: '',
          totalFinisheTime: '',
          fingerPrint: '',
        }
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl('/trainmanage/trainer/' + this.dataForm.trainerId),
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
            url: this.appHttp.adornAppUrl('/trainmanage/trainer'),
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