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
       
        <el-form-item label="课程名称" prop="courseName">
            <el-input v-model="dataForm.courseName" placeholder="课程名称"></el-input>
        </el-form-item>
        <el-form-item label="教师ID" prop="teacherId">
            <el-input v-model="dataForm.teacherId" placeholder="教师ID"></el-input>
        </el-form-item>
        <el-form-item label="教师名字" prop="teacher">
            <el-input v-model="dataForm.teacher" placeholder="教师名字"></el-input>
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
            <el-form-item label="课时" prop="classHour">
              <el-input v-model="dataForm.classHour" placeholder="课时"></el-input>
            </el-form-item>
          </el-col>

          <el-col :span="12">
            <el-form-item label="课程学习" prop="courseType">
              <el-radio-group v-model="dataForm.courseType">
                  <el-radio :label="'MUSTLEARN'">{{ '必学' }}</el-radio>
                  <el-radio :label="'SELECTLEARN'">{{ '选学' }}</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="课程考试" prop="examType">
              <el-radio-group v-model="dataForm.examType">
                  <el-radio :label="'MUSTLEARN'">{{ '必考' }}</el-radio>
                  <el-radio :label="'SELECTLEARN'">{{ '选考' }}</el-radio>
              </el-radio-group>
            </el-form-item>
            <el-form-item label="上传文件">
          
            </el-form-item>
            <el-form-item label="授课(截止)时间">
              <el-date-picker
                v-model="dataForm.closeDate"
                type="datetime"
                value-format="yyyy-MM-dd HH:mm:ss"
                placeholder="选择截止时间">
              </el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="课程类别" prop="plate">
          <el-select v-model="dataForm.plate" placeholder="请选择课程类别">
            <el-option
                v-for="item in plateoptions"
                :key="item.plateId"
                :label="item.plateName"
                :value="item.plateId">
            </el-option>
          </el-select>
        </el-form-item>
        <el-form-item label="学生角色">
          <el-select v-model="dataForm.role" placeholder="请选择学生角色">
            <el-option
                v-for="item in roleoptions"
                :key="item.trainroleId"
                :label="item.trainRoleName"
                :value="item.trainroleId">
            </el-option>
          </el-select>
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
          courseName: '',
          teacherId: '',
          teacher: '',
          courseType: '',
          courseLevel: '',
          examType: '',
          classHour: '',
          plate: '',
          evaluateType: '',
          closeDate: '',
          role: '',
        },

        //课程类别
        plateoptions:[
            {plateId:1,plateName:'党建'},
            {plateId:2,plateName:'岗位素质'},
            {plateId:3,plateName:'质量'},
        ],
        //角色类别
        roleoptions:[
            {trainroleId:1,trainRoleName:'党建'},
            {trainroleId:2,trainRoleName:'岗位素质'},
           
        ],
       
        dataRule: {
          courseName: [
            {required: true, message: '课程名称不能为空', trigger: 'blur'}
          ],
        //   taskRating: [
        //     {required: true, message: '任务评价不能为空', trigger: 'blur'}
        //   ],
        }
      }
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
          this.dataForm.trainMode =  '',
          this.dataForm.courseName =  '',
          this.dataForm.teacherId =  '',
          this.dataForm.teacher =  '',
          this.dataForm.courseType =  '',
          this.dataForm.courseLevel =  '',
          this.dataForm.examType =  '',
          this.dataForm.classHour =  '',
          this.dataForm.plate =  '',
          this.dataForm.evaluateType =  ''
        } else {
          // 修改
          this.appHttp({
            url: this.appHttp.adornAppUrl('/trainmanage/course/' + this.dataForm.courseId),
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
              url: this.appHttp.adornAppUrl('/trainmanage/course'),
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
      },

      //获取课程类别
      getplateoptions(){
        this.appHttp({
          url: this.appHttp.adornAppUrl('/trainmanage/coursemanage/getplateoptions'),
          methods: 'get'
        }).then(({data}) => {
          console.log(data);
          if (data && data.code === 40000) {
            this.plateoptions = data.instance
          }
        })
      },
      //获取学生角色
      getroleoptions(){
        this.appHttp({
          url: this.appHttp.adornAppUrl('/trainmanage/coursemanage/getroleoptions'),
          methods: 'get'
        }).then(({data}) => {
          console.log(data);
          if (data && data.code === 40000) {
            this.roleoptions = data.page.records
          }
        })
      },
    }
  }
  </script>