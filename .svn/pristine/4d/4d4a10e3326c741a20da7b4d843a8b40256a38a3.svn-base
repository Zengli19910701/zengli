<template>
  <el-dialog
      :title="isInserting ? '新增':'修改'"
      :close-on-click-modal="false"
      :visible.sync="visible"
      width="1200px"
      append-to-body>
    <el-form :model="dataForm" :rules="dataRule" ref="dataForm"
             @keyup.enter.native="dataFormSubmit()" label-width="150px">
      
      <el-row>
        <el-col :span="12">
          <el-form-item label="id" prop="id" v-if="false">
            <el-input v-model="dataForm.id" placeholder="id"></el-input>
          </el-form-item>
          <el-form-item label="试卷编号" prop="pid" v-if="false">
            <el-input v-model="dataForm.pid" placeholder="试卷编号"></el-input>
          </el-form-item>
          <el-form-item label="试卷名称" prop="pname">
            <el-input v-model="dataForm.pname" placeholder="试卷名称"></el-input>
          </el-form-item>
          <el-form-item label="考试时间（分钟）" prop="plimit">
            <el-input v-model="dataForm.plimit" placeholder="考试时间（分钟）"></el-input>
          </el-form-item>
          <el-form-item label="考试开始时间" prop="effecttime">
            <el-date-picker
              v-model="dataForm.effecttime"
              type="datetime"
              value-format="yyyy-MM-dd HH:mm:ss"
              placeholder="选择考试开始时间">
            </el-date-picker>
            <!-- <el-input v-model="dataForm.effecttime" placeholder="考试开始时间"></el-input> -->
          </el-form-item>
          <el-form-item label="考试结束时间" prop="invalidtime">
            <el-date-picker
              v-model="dataForm.invalidtime"
              type="datetime"
              value-format="yyyy-MM-dd HH:mm:ss"
              placeholder="选择考试结束时间">
            </el-date-picker>
            <!-- <el-input v-model="dataForm.invalidtime" placeholder="考试结束时间"></el-input> -->
          </el-form-item>
          <el-form-item label="考试人员范围" prop="ranges">
            <el-select v-model="dataForm.ranges" filterable placeholder="请选择考试人员范围" :disabled="!isInserting">
              <el-option
                  v-for="item in roleoptions"
                  :key="item.trainRoleName"
                  :label="item.trainRoleName"
                  :value="item.trainRoleName">
              </el-option>
            </el-select>
            <!-- <el-input v-model="dataForm.ranges" placeholder="考试人员范围"></el-input> -->
          </el-form-item>
          <el-form-item label="题库范围" prop="topic">
            <el-select v-model="dataForm.topic" filterable placeholder="请选择考试人员范围" :disabled="!isInserting">
              <el-option
                  v-for="item in TopicList"
                  :key="item.topic"
                  :label="item.topic"
                  :value="item.topic">
              </el-option>
            </el-select>
            <!-- <el-input v-model="dataForm.topic" placeholder="题库范围"></el-input> -->
          </el-form-item>
          <el-form-item label="及格分数" prop="hgfs">
            <el-input v-model="dataForm.hgfs" placeholder="及格分数"></el-input>
          </el-form-item>
          <el-form-item label="总分" prop="zs">
            <el-input v-model="dataForm.zs" placeholder="总分"></el-input>
          </el-form-item>
        </el-col>

        <el-col :span="12">
          <el-form-item label="单选题个数" prop="smodel">
            <el-input v-model="dataForm.smodel" placeholder="单选题个数"></el-input>
          </el-form-item>
          <el-form-item label="单选题每题分数" prop="sfs">
            <el-input v-model="dataForm.sfs" placeholder="单选题每题分数"></el-input>
          </el-form-item>
          <el-form-item label="多选题个数" prop="mmodel">
            <el-input v-model="dataForm.mmodel" placeholder="多选题个数"></el-input>
          </el-form-item>
          <el-form-item label="多选题每题分数" prop="mfs">
            <el-input v-model="dataForm.mfs" placeholder="多选题每题分数"></el-input>
          </el-form-item>
          <el-form-item label="判断题个数" prop="pmodel">
            <el-input v-model="dataForm.pmodel" placeholder="判断题个数"></el-input>
          </el-form-item>
          <el-form-item label="判断题每题分数" prop="pfs">
            <el-input v-model="dataForm.pfs" placeholder="判断题每题分数"></el-input>
          </el-form-item>
          <el-form-item label="备注" prop="bz">
            <el-input v-model="dataForm.bz" placeholder="备注"></el-input>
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
  name: "AddPapers",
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
        id: '',//id
        pid: '',//试卷编号
        pname: '',//试卷名称
        bz: '',//备注
        plimit: '',//答题时间：分钟
        // creater: '',//创建人ID
        // creat: '',//创建人姓名
        // createtime: '',//创建时间
        effecttime: '',//生效时间
        invalidtime: '',//失效时间
        ranges: '',//答题范围
        smodel: '',//单选题道数
        mmodel: '',//多选题道数
        pmodel: '',//判断题道数
        sfs: '',//单选题单题分数
        mfs: '',//多选题单题分数
        pfs: '',//判断题单题分数
        zs: '',//总分
        topic: '',//题库主题
        hgfs: '',//合格分数
        // lx: '',//生成类型：手工/自动
      },
      //考试人员范围
      roleoptions:[
          {trainroleId:1,trainRoleName:'党建'},
          // {trainroleId:2,trainRoleName:'岗位素质'},
      ],
      //题库范围
      TopicList:"",
     
      dataRule: {
        pname: [
          {required: true, message: '试卷名称不能为空', trigger: 'blur'}
        ],
        plimit: [
          {required: true, message: '考试时间不能为空', trigger: 'blur'}
        ],
        effecttime: [
          {required: true, message: '考试开始时间不能为空', trigger: 'blur'}
        ],
        invalidtime: [
          {required: true, message: '考试结束时间不能为空', trigger: 'blur'}
        ],
        ranges: [
          {required: true, message: '考试人员范围不能为空', trigger: 'blur'}
        ],
        topic: [
          {required: true, message: '题库范围不能为空', trigger: 'blur'}
        ],
        hgfs: [
          {required: true, message: '及格分数不能为空', trigger: 'blur'}
        ],
        zs: [
          {required: true, message: '总分不能为空', trigger: 'blur'}
        ],
        smodel: [
          {required: true, message: '单选题个数不能为空', trigger: 'blur'}
        ],
        sfs: [
          {required: true, message: '单选题每题分数不能为空', trigger: 'blur'}
        ],
        mmodel: [
          {required: true, message: '多选题个数不能为空', trigger: 'blur'}
        ],
        mfs: [
          {required: true, message: '多选题每题分数不能为空', trigger: 'blur'}
        ],
        pmodel: [
          {required: true, message: '判断题个数不能为空', trigger: 'blur'}
        ],
        pfs: [
          {required: true, message: '判断题每题分数不能为空', trigger: 'blur'}
        ],
      }
    }
  },
  methods: {
    init(id) {
      //获取题库范围
      this.getTopicList() 
      //获取学生角色
      this.getroleoptions()

      if (this.$refs['dataForm'] !== undefined) {
        this.$refs['dataForm'].resetFields()
      }
      this.isInserting = id === '' || id === undefined
      this.dataForm.id = id
      this.visible = true

      // 新增
      if (this.isInserting) {
        // 获取当前时间
        let now = new Date();
        // 获取当前时间年份
        let year = now.getFullYear();
        // 获取当前时间月份，注意月份从0开始计数，需要加1
        let month = String(now.getMonth() + 1).padStart(2, '0');
        // 获取当前时间日期
        let day = String(now.getDate()).padStart(2, '0');
        // 获取当前时间小时数
        let hour = String(now.getHours()).padStart(2, '0');
        // 获取当前时间分钟数
        let minute = String(now.getMinutes()).padStart(2, '0');
        // 获取当前时间秒数
        let second = String(now.getSeconds()).padStart(2, '0');
        // 拼接课程编号
        this.dataForm.pid = 'EM' + year + month + day + hour + minute  + second;
        this.dataForm.id= '',
        this.dataForm.pname =  '',//试卷名称
        this.dataForm.plimit =  '',//答题时间：分钟
        this.dataForm.bz = '',//备注
        this.dataForm.plimit = '',//答题时间：分钟
        this.dataForm.effecttime = '',//生效时间
        this.dataForm.invalidtime = '',//失效时间
        this.dataForm.ranges = '',//答题范围
        this.dataForm.smodel = '',//单选题道数
        this.dataForm.mmodel = '',//多选题道数
        this.dataForm.pmodel = '',//判断题道数
        this.dataForm.sfs = '',//单选题单题分数
        this.dataForm.mfs = '',//多选题单题分数
        this.dataForm.pfs = '',//判断题单题分数
        this.dataForm.zs = '',//总分
        this.dataForm.topic = '',//题库主题
        this.dataForm.hgfs = ''//合格分数
      } else {
        // 修改
        this.appHttp({
          url: this.appHttp.adornAppUrl('/trainmanage/papers/' + this.dataForm.id),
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
            url: this.appHttp.adornAppUrl('/trainmanage/papers'),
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

    //获取题库范围
    getTopicList() {
      this.appHttp({
        url: this.appHttp.adornAppUrl("/trainmanage/exam/getTopicList"),
        method: "get",
      }).then(({ data }) => {
        // console.log("获取题目主题", data);
        if (data && data.code === 40000) {
          this.TopicList = data.page;
        } else {
          this.TopicList = [];
        }
      });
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
  }
}
</script>