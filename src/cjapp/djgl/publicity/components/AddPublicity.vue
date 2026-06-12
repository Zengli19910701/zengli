<template>
  <el-dialog
      :title="isInserting ? '新增':'修改'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="800px"
      append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="200px">
      <!-- <el-form-item label="部门编号" prop="deptNum">
        <el-input v-model="dataForm.deptNum" placeholder="部门编号"></el-input>
      </el-form-item> -->
      <el-form-item label="部门名称" prop="deptName">
        <el-input v-model="dataForm.deptName" placeholder="部门名称"></el-input>
      </el-form-item>
      <el-form-item label="内宣计划数" prop="innerPlan">
        <el-input v-model="dataForm.innerPlan" placeholder="内宣计划数"></el-input>
      </el-form-item>
      <el-form-item label="内宣完成数" prop="innerFinish">
        <el-input v-model="dataForm.innerFinish" placeholder="内宣完成数"></el-input>
      </el-form-item>
      <el-form-item label="内宣完成率" prop="innerRate">
        <el-input v-model="dataForm.innerRate" placeholder="内宣完成率"></el-input>
      </el-form-item>
      <el-form-item label="视频计划数" prop="videoPlan">
        <el-input v-model="dataForm.videoPlan" placeholder="视频计划数"></el-input>
      </el-form-item>
      <el-form-item label="视频完成数" prop="videoFinish">
        <el-input v-model="dataForm.videoFinish" placeholder="视频完成数"></el-input>
      </el-form-item>
      <el-form-item label="视频完成率" prop="videoRate">
        <el-input v-model="dataForm.videoRate" placeholder="视频完成率"></el-input>
      </el-form-item>
      <el-form-item label="日期" prop="periodNum">
        <el-date-picker
            v-model="dataForm.periodNum"
            value-format="yyyyMM"
            clearable
            type="month"
            placeholder="选择月份">
        </el-date-picker>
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
        publicityId: '',
        // deptNum: '',
        deptName: '',
        innerPlan: '',
        innerFinish: '',
        innerRate: '',
        videoPlan: '',
        videoFinish: '',
        videoRate: '',
        periodNum: '',
      },
      dataRule: {
        deptName: [
          {required: true, message: '部门名称不能为空', trigger: 'blur'}
        ],
        periodNum: [
          {required: true, message: '日期不能为空', trigger: 'blur'}
        ],
        innerPlan: [
          {
            validator: (rule, value, callback) => {
              if (value === '' || /^\d+(\.\d+)?$/.test(value)) {
                  callback();  // 验证通过
              } else {
                  callback(new Error('内宣计划数必须为数字(可带小数点)'));  // 验证失败，返回错误信息
              }
            },
            trigger: 'blur'
          }
        ],
        innerFinish: [
          {
            validator: (rule, value, callback) => {
              if (value === '' || /^\d+(\.\d+)?$/.test(value)) {
                  callback();  // 验证通过
              } else {
                  callback(new Error('内宣完成数必须为数字(可带小数点)'));  // 验证失败，返回错误信息
              }
            },
            trigger: 'blur'
          }
        ],
        innerRate: [
          {
            validator: (rule, value, callback) => {
              if (value === '' || /^\d+(\.\d+)?$/.test(value)) {
                  callback();  // 验证通过
              } else {
                  callback(new Error('内宣完成率必须为数字(可带小数点)'));  // 验证失败，返回错误信息
              }
            },
            trigger: 'blur'
          }
        ],
        videoPlan: [
          {
            validator: (rule, value, callback) => {
              if (value === '' || /^\d+(\.\d+)?$/.test(value)) {
                  callback();  // 验证通过
              } else {
                  callback(new Error('视频计划数必须为数字(可带小数点)'));  // 验证失败，返回错误信息
              }
            },
            trigger: 'blur'
          }
        ],
        videoFinish: [
          {
            validator: (rule, value, callback) => {
              if (value === '' || /^\d+(\.\d+)?$/.test(value)) {
                  callback();  // 验证通过
              } else {
                  callback(new Error('视频完成数必须为数字(可带小数点)'));  // 验证失败，返回错误信息
              }
            },
            trigger: 'blur'
          }
        ],
        videoRate: [
          {
            validator: (rule, value, callback) => {
              if (value === '' || /^\d+(\.\d+)?$/.test(value)) {
                  callback();  // 验证通过
              } else {
                  callback(new Error('视频完成率必须为数字(可带小数点)'));  // 验证失败，返回错误信息
              }
            },
            trigger: 'blur'
          }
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
      this.dataForm.publicityId = id
      this.visible = true

      // 新增
      if (this.isInserting) {
        console.log(11);
        this.dataForm.publicityId= '',
        // this.dataForm.deptNum= '',
        this.dataForm.deptName= '',
        this.dataForm.innerPlan= '',
        this.dataForm.innerFinish= '',
        this.dataForm.innerRate= '',
        this.dataForm.videoPlan= '',
        this.dataForm.videoFinish= '',
        this.dataForm.videoRate= '',
        this.dataForm.periodNum= ''
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl('/Publicity/' + this.dataForm.publicityId),
          methods: 'get'
        }).then(({data}) => {
          console.log(data);
          if (data && data.code === 40000) {
            this.dataForm = data.instance
            this.dataForm.periodNum= data.instance.periodNum.toString()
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
            url: this.appHttp.adornAppUrl('/Publicity'),
            method: this.isInserting ? 'post' : 'put',
            data: this.appHttp.adornParams({
              'publicityId': this.dataForm.publicityId || undefined,

              // 'deptNum': this.dataForm.deptNum,
              'deptName': this.dataForm.deptName,
              'innerPlan': this.dataForm.innerPlan,
              'innerFinish': this.dataForm.innerFinish,
              'innerRate': this.dataForm.innerRate,
              'videoPlan': this.dataForm.videoPlan,
              'videoFinish': this.dataForm.videoFinish,
              'videoRate': this.dataForm.videoRate,
              'periodNum': this.dataForm.periodNum,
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