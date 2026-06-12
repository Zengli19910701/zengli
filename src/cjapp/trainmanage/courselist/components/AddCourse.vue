<template>
  <el-dialog
      :title="isInserting ? '新增课程':'修改'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="800px"
      append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="120px">
      <el-form-item label="课程ID" prop="courseId" v-if="false">
          <el-input v-model="dataForm.courseId" placeholder="课程ID"></el-input>
      </el-form-item>
      <el-form-item label="课程编号" prop="courseNumber" v-if="!isInserting">
          <el-input v-model="dataForm.courseNumber" placeholder="课程名称"></el-input>
      </el-form-item>
      <el-form-item label="课程名称" prop="courseName">
          <el-input v-model="dataForm.courseName" placeholder="课程名称"></el-input>
      </el-form-item>
      <el-form-item label="教师ID" prop="teacherId" v-if="false">
          <el-input v-model="dataForm.teacherId" placeholder="教师ID"></el-input>
      </el-form-item>
      <el-form-item label="教师名字" prop="teacherName">
          <!-- <el-input v-model="dataForm.teacherName" placeholder="教师名字"></el-input> -->
          <!-- <el-select v-model="dataForm.teacherId" clearable placeholder="请选择教师名字">
            <el-option
                v-for="item in Teacheroptions"
                :key="item.teacherId"
                :label="item.teacherName"
                :value="item.teacherId">
            </el-option>
          </el-select> -->
          <select v-model="dataForm.teacherId" clearable placeholder="请选择教师名字">
            <option
                v-for="item in Teacheroptions"
                :key="item.teacherId"
                :label="item.teacherName"
                :value="item.teacherId">
            </option>
          </select>
      </el-form-item>
      <el-row>
        <el-col :span="12">
          <el-form-item label="课程类型" prop="trainMode">
              <el-radio-group v-model="dataForm.trainMode">
                  <el-radio :label="'ONLINE'">{{ '线上' }}</el-radio>
                  <el-radio :label="'ONSITE'">{{ '线下' }}</el-radio>
              </el-radio-group>
              <!-- <el-input v-model="dataForm.trainMode" placeholder="课程类型"></el-input> -->
          </el-form-item>
          <el-form-item label="课程级别" prop="courseLevel">
            <el-radio-group v-model="dataForm.courseLevel">
                <el-radio :label="'FIRSTLEVEL'">{{ '一级' }}</el-radio>
                <el-radio :label="'SECONDLEVEL'">{{ '二级' }}</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="需要评价" prop="evaluateType">
            <el-radio-group v-model="dataForm.evaluateType">
                <el-radio :label="'AFTEREVAL'">{{ '必评' }}</el-radio>
                <el-radio :label="'NOEVAL'">{{ '选评' }}</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="课程考试" prop="examType">
            <el-radio-group v-model="dataForm.examType">
                <el-radio :label="'EXAM'">{{ '必考' }}</el-radio>
                <el-radio :label="'EXEMPT'">{{ '选考' }}</el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="课程学习" prop="courseType">
            <el-radio-group v-model="dataForm.courseType">
                <el-radio :label="'MUSTLEARN'">{{ '必学' }}</el-radio>
                <el-radio :label="'SELECTLEARN'">{{ '选学' }}</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="课时" prop="classHour">
            <el-input v-model="dataForm.classHour" placeholder="课时"></el-input>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="授课(截止)时间" prop="closeDate">
            <el-date-picker
              v-model="dataForm.closeDate"
              type="datetime"
              value-format="yyyy-MM-dd HH:mm:ss"
              placeholder="选择截止时间">
            </el-date-picker>
          </el-form-item>
        </el-col>
      </el-row>
      <el-form-item label="课程类别" prop="plateId">
        <select v-model="dataForm.plateId" clearable placeholder="请选择课程类别">
          <option
              v-for="item in plateoptions"
              :key="item.plateId"
              :label="item.plateName"
              :value="item.plateId">
          </option>
        </select>
      </el-form-item>
      <el-form-item label="学生角色" prop="trainroleId">
        <!-- <el-select v-model="dataForm.trainroleIdList" multiple clearable placeholder="请选择学生角色">
          <el-option
              v-for="item in roleoptions"
              :key="item.trainroleId"
              :label="item.trainRoleName"
              :value="item.trainroleId">
          </el-option>
        </el-select> -->
        <select v-model="dataForm.trainroleIdList" multiple placeholder="请选择学生角色">
          <option
              v-for="item in roleoptions"
              :key="item.trainroleId"
              :label="item.trainRoleName"
              :value="item.trainroleId">
          </option>
        </select>
      </el-form-item>
      <el-form-item label="上传文件">
        <div style="display: flex;margin-left: 30px;">
          <el-upload
            name="file"
            :action="uploadUrl"
            :file-list="fileList"
            :on-change="handleChange"
            :on-remove="handleRemove"
            :on-exceed="handleExceed"
            multiple
            :limit="3"
            :auto-upload="false">
              <el-button size="small" slot="trigger" type="primary">点击选择上传文件</el-button>
          </el-upload>
          <!-- <el-button size="mini" type="success" style="height: 31.6px;" @click="submitUpload">上传</el-button> -->
        </div>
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
        courseId: '',
        trainMode: '',
        courseNumber: '',
        courseName: '',
        teacherId: '',
        teacherName: '',
        courseType: '',
        courseLevel: '',
        examType: '',
        classHour: '',
        plateId: '',
        evaluateType: '',
        closeDate: '',
        trainroleIdList: [],
      },

      //教师
      Teacheroptions:[
        {teacherId:1,teacherName:'张欣'},
      ],
      //课程类别
      plateoptions:[
          {plateId:1,plateName:'党建'},
          // {plateId:2,plateName:'岗位素质'},
          // {plateId:3,plateName:'质量'},
      ],
      //角色类别
      roleoptions:[
          {trainroleId:1,trainRoleName:'党建'},
          // {trainroleId:2,trainRoleName:'岗位素质'},
      ],

      //文件上传
      uploadUrl: '',
      fileList: [],
      currentFile: [],
     
      dataRule: {
        courseName: [
          {required: true, message: '课程名称不能为空', trigger: 'blur'}
        ],
        closeDate: [
          {required: true, message: '截止时间不能为空', trigger: 'blur'}
        ],
        plateId: [
          {required: true, message: '课程类别不能为空', trigger: 'blur'}
        ],
        trainMode: [
          {required: true, message: '课程类型不能为空', trigger: 'blur'}
        ],
        examType: [
          {required: true, message: '课程考试不能为空', trigger: 'blur'}
        ],
        courseLevel: [
          {required: true, message: '课程级别不能为空', trigger: 'blur'}
        ],
        courseType: [
          {required: true, message: '课程学习不能为空', trigger: 'blur'}
        ],
        evaluateType: [
          {required: true, message: '需要评价不能为空', trigger: 'blur'}
        ],
        classHour: [
          {required: true, message: '课时不能为空', trigger: 'blur'}
        ],
        trainroleIdList: [
          {required: true, message: '角色不能为空', trigger: 'blur'}
        ],
      }
    }
  },
  created () {
    (this.uploadUrl = this.appHttp.adornAppUrl("/trainmanage/course/b"));
    this.getTeacher();
  },
  methods: {
    init(id) {
      if (this.$refs['dataForm'] !== undefined) {
        this.$refs['dataForm'].resetFields()
      }
      this.isInserting = id === '' || id === undefined
      this.dataForm.courseId = id
      //获取课程类别
      this.getplateoptions()
      //获取学生角色
      this.getroleoptions()
      this.visible = true

      // 新增
      if (this.isInserting) {
        this.dataForm.courseId= '',
        this.dataForm.trainMode =  'ONLINE',
        this.dataForm.courseNumber = '',
        this.dataForm.courseName =  '',
        this.dataForm.teacherId =  '',
        this.dataForm.teacherName =  '',
        this.dataForm.courseType =  '',
        this.dataForm.courseLevel =  '',
        this.dataForm.examType =  'EXEMPT',
        this.dataForm.classHour =  '2',
        this.dataForm.plateId =  '',
        this.dataForm.evaluateType =  'NOEVAL',
        this.dataForm.trainroleIdList = []
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl('/trainmanage/course/' + this.dataForm.courseId),
          methods: 'get'
        }).then(({data}) => {
          if (data && data.code === 40000) {
            // console.log("修改课程",data);
            this.dataForm = data.instance
          }
        })
      }
    },

    // 表单提交
    dataFormSubmit() {
      this.isSubmitDisable = true
      //获取课程编号
      if(this.isInserting){
        // 获取当前时间
        let now = new Date();
        // 获取当前时间年份
        let year = now.getFullYear();
        // 获取当前时间月份，注意月份从0开始计数，需要加1
        let month = now.getMonth() + 1;
        // 获取当前时间日期
        let day = now.getDate();
        // 获取当前时间小时数
        let hour = now.getHours();
        // 获取当前时间分钟数
        let minute = now.getMinutes();
        // 获取当前时间秒数
        let second = now.getSeconds();
        // 拼接课程编号
        this.dataForm.courseNumber = 'CR' + year + month + day + hour + minute  + second + '001';
      }
      this.$refs['dataForm'].validate((valid) => {
        if (valid) {
          this.appHttp({
            url: this.appHttp.adornAppUrl('/trainmanage/course'),
            method: this.isInserting ? 'post' : 'put',
            data: this.appHttp.adornParams(this.dataForm)
          }).then(({data}) => {
            if (data && data.code === 40000) {
              debugger
              if(this.currentFile.length>0){
                this.submitUpload();
              }else{
                this.messageBox && this.messageBox.close();
                this.messageBox = this.$message({
                  message: data.msg,
                  type: 'success',
                  duration: 1500
                });
                this.visible = false;
                this.$emit('refreshDataList')
              }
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
    },

    //获取教师
    getTeacher(){
      this.appHttp({
        url: this.appHttp.adornAppUrl('/trainmanage/course/getTeacher'),
        methods: 'get'
      }).then(({data}) => {
        console.log("获取教师",data);
        if (data && data.code === 40000) {
          this.Teacheroptions = data.instance
        }
      })
    },
    //获取课程类别
    getplateoptions(){
      this.appHttp({
        url: this.appHttp.adornAppUrl('/trainmanage/course/getplateoptions'),
        methods: 'get'
      }).then(({data}) => {
        // console.log("获取课程类别",data);
        if (data && data.code === 40000) {
          this.plateoptions = data.instance
        }
      })
    },
    //获取学生角色
    getroleoptions(){
      this.appHttp({
        url: this.appHttp.adornAppUrl('/trainmanage/course/getroleoptions'),
        methods: 'get'
      }).then(({data}) => {
        // console.log("获取学生角色",data);
        if (data && data.code === 40000) {
          this.roleoptions = data.page.records
        }
      })
    },

    handleChange(file,fileList){
        this.currentFile.push(file);
    },
    handleRemove(file,fileList){
        this.currentFile = this.currentFile.filter(function (item) {
            return item.name != file.name;
        });
    },
    handleExceed(file,fileList){
        this.$message.warning(
            `当前限制选择3个文件、本次选择了${file.length}个文件、共选择了${fileList.length+1}个文件`
        );
    },
    //上传
    submitUpload(){
      if(this.currentFile.length === 0){
          this.$message.warning(`当前选择了0个文件`);
          return;
      }
      let formDate = new FormData();
      formDate.append("fileNum",this.dataForm.courseNumber);
      formDate.append("trainroleIdList",this.dataForm.trainroleIdList);
      formDate.append("fileAaa",'');
      // formDate.append("userId",this.userInfo.user.userName);
      let key;
      for (key in this.currentFile){
        formDate.append("currentFile",this.currentFile[key].raw);
      }
      this.appHttp({
          url: this.appHttp.adornAppUrl('/trainmanage/course/update'),
          method: 'post',
          data: formDate
      }).then(({data}) => {
          console.log("上传文件",data);
          if (data && data.code === 40000) {
              this.messageBox && this.messageBox.close()
              this.messageBox = this.$message({
              message: '文件上传成功',
              type: 'success',
              //duration: 1500,
              onClose: () => {
              }
              });
              this.visible = false;
              this.$emit('refreshDataList')
          } else {
              this.messageBox && this.messageBox.close()
              this.messageBox = this.$message.error(data.msg)
          }
          this.fileList = [];
          this.currentFile = [];
          this.visible = false;
          this.$emit('refreshDataList')
      });
    },
  }
}
</script>