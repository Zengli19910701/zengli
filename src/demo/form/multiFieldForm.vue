<template>
  <div class="multi-field-form">
    <div class="demo-card-list__header">
      <div class="demo-card-list__header-title">多字段表单</div>
      <!-- <div class="demo-card-list__header-remarks">多字段表单多字段表单多字段表单多字段表单多字段表单多字段表单多字段表单多字段表单。</div> -->
    </div>
    <div class="demo-card-list__main">
      <el-form
        :model="ruleForm"
        :rules="rules"
        ref="ruleForm"
        label-width="100px"
        class="demo-ruleForm"
      >
        <el-row>
          <el-col :span="6">
            <el-form-item label="姓名" prop="name">
              <el-input size="mini" v-model="ruleForm.name"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="用户名" prop="cname">
              <el-input size="mini" v-model="ruleForm.cname"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="职工编号" prop="employeeNumber">
              <el-input size="mini" v-model="ruleForm.employeeNumber"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="考勤工号" prop="attendanceNumber">
              <el-input size="mini" v-model="ruleForm.attendanceNumber"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="部门" prop="department">
              <el-input size="mini" v-model="ruleForm.department"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="性别" prop="sex">
              <el-select size="mini" v-model="ruleForm.sex" placeholder="请选择性别">
                <el-option label="男" value="1"></el-option>
                <el-option label="女" value="2"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="手机号" prop="telephone">
              <el-input size="mini" v-model="ruleForm.telephone"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="手机短号" prop="shortTelephone">
              <el-input size="mini" v-model="ruleForm.shortTelephone"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="涉密等级" prop="confidentialityLevel">
              <el-select size="mini" v-model="ruleForm.confidentialityLevel" placeholder="请选择涉密等级">
                <el-option label="等级一" value="1"></el-option>
                <el-option label="等级二" value="2"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="岗位名称" prop="positionTitle">
              <el-select size="mini" v-model="ruleForm.positionTitle" placeholder="请选择岗位名称">
                <el-option label="管理" value="1"></el-option>
                <el-option label="软件开发" value="2"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="办公电话" prop="officeTelephone">
              <el-input size="mini" v-model="ruleForm.officeTelephone"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="在职状态" prop="jobStatus">
              <el-select size="mini" v-model="ruleForm.jobStatus" placeholder="请选择岗位名称">
                <el-option label="在职" value="1"></el-option>
                <el-option label="退休" value="2"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="公司员工" prop="workers">
              <el-checkbox-group v-model="ruleForm.workers">
                <el-checkbox size="mini" name="workers"></el-checkbox>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="6">
            <el-form-item label="籍贯" prop="officeTelephone">
              <el-input size="mini" v-model="ruleForm.officeTelephone"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="民族" prop="jobStatus">
              <el-select size="mini" v-model="ruleForm.jobStatus" placeholder="请选择岗位名称">
                <el-option label="汉族" value="1"></el-option>
                <el-option label="其他" value="2"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="用户过期时间" prop="dateValue">
              <el-date-picker
                size="mini"
                v-model="ruleForm.dateValue"
                type="date"
                placeholder="选择日期"
              ></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="6">
            <el-form-item label="用户锁定" prop="workers">
              <el-checkbox-group v-model="ruleForm.workers">
                <el-checkbox size="mini" name="workers"></el-checkbox>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="身份证号" prop="idCard">
              <el-input size="mini" v-model="ruleForm.idCard"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="出生日期" prop="birthDay">
              <el-date-picker
                size="mini"
                v-model="ruleForm.birthDay"
                type="date"
                placeholder="选择日期"
              ></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="年龄" prop="age">
              <el-input size="mini" v-model="ruleForm.age"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="健康状况" prop="health">
              <el-select size="mini" v-model="ruleForm.health" placeholder="请选择健康状况">
                <el-option label="良好" value="1"></el-option>
                <el-option label="其他" value="2"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="婚姻状况" prop="age">
              <el-select size="mini" v-model="ruleForm.health" placeholder="请选择健康状况">
                <el-option label="良好" value="1"></el-option>
                <el-option label="其他" value="2"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="参加工作日期" prop="birthDay">
              <el-date-picker
                size="mini"
                v-model="ruleForm.birthDay"
                type="date"
                placeholder="选择日期"
              ></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="入所日期" prop="birthDay">
             <el-date-picker
                size="mini"
                v-model="ruleForm.birthDay"
                type="date"
                placeholder="选择日期"
              ></el-date-picker>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="入公司日期" prop="birthDay">
              <el-date-picker
                size="mini"
                v-model="ruleForm.birthDay"
                type="date"
                placeholder="选择日期"
              ></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="政治面貌" prop="age">
              <el-select size="mini" v-model="ruleForm.health" placeholder="请选择政治面貌">
                <el-option label="党员" value="1"></el-option>
                <el-option label="团员" value="2"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="入党日期" prop="birthDay">
              <el-date-picker
                size="mini"
                v-model="ruleForm.birthDay"
                type="date"
                placeholder="选择日期"
              ></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="行政职务" prop="position">
              <el-select size="mini" v-model="ruleForm.position" placeholder="请选择行政职务">
                <el-option label="董事长" value="1"></el-option>
                <el-option label="总经理" value="2"></el-option>
                <el-option label="部长" value="3"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="工龄" prop="serviceLength">
              <el-input size="mini" v-model="ruleForm.serviceLength"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="技术职称" prop="position">
              <el-select size="mini" v-model="ruleForm.position" placeholder="请选择技术职称">
                <el-option label="工程师" value="1"></el-option>
                <el-option label="会计" value="2"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="编制" prop="serviceLength">
              <el-select size="mini" v-model="ruleForm.position" placeholder="请选择技术职称">
                <el-option label="所事业" value="1"></el-option>
                <el-option label="所企业" value="2"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="职称类别" prop="jobType">
              <el-input size="mini" v-model="ruleForm.jobType"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="毕业日期" prop="graduationDate">
              <el-date-picker
                size="mini"
                v-model="ruleForm.graduationDate"
                type="date"
                placeholder="选择日期"
              ></el-date-picker>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="毕业院校" prop="jobType">
              <el-input size="mini" v-model="ruleForm.jobType"></el-input>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="最高学历" prop="graduationDate">
              <el-select size="mini" v-model="ruleForm.graduationDate" placeholder="请选择技术职称">
                <el-option label="本科" value="1"></el-option>
                <el-option label="硕士" value="2"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="12">
            <el-form-item label="专业类型" prop="graduationDate">
              <el-select size="mini" v-model="ruleForm.graduationDate" placeholder="请选择技术职称">
                <el-option label="计算机" value="1"></el-option>
                <el-option label="自动化" value="2"></el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="专业名称" prop="jobType">
              <el-input size="mini" v-model="ruleForm.jobType"></el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="备注" prop="desc" class="form-desc">
          <el-input type="textarea" :rows="1" v-model="ruleForm.desc"></el-input>
        </el-form-item>
        <el-form-item style="margin-top: 10px;">
          <el-button size="mini" type="primary" @click="submitForm('ruleForm')">立即创建</el-button>
          <el-button size="mini" @click="resetForm('ruleForm')">重置</el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      ruleForm: {
        name: "",
        cname: "",
        employeeNumber: "",
        attendanceNumber: "",
        department: "",
        sex: "",
        telephone: "",
        shortTelephone: "",
        confidentialityLevel: "",
        positionTitle: "",
        officeTelephone: "",
        jobStatus: "",
        workers: "",
        dateValue: "",
        idCard: "",
        birthDay: "",
        age: "",
        health: "",
        position: "",
        serviceLength: "",
        jobType: "",
        graduationDate: "",
        region: "",
        desc: "",
      },
      rules: {
        name: [
          { required: true, message: "请输入姓名", trigger: "blur" },
          { min: 3, max: 5, message: "长度在 3 到 5 个字符", trigger: "blur" },
        ],
        cname: [
          { required: true, message: "请输入用户名", trigger: "blur" },
          {
            min: 3,
            max: 12,
            message: "长度在 3 到 12 个字符",
            trigger: "blur",
          },
        ],
        employeeNumber: [
          { required: true, message: "请输入职工编号", trigger: "blur" },
          { min: 3, max: 8, message: "长度在 3 到 8 个字符", trigger: "blur" },
        ],
        attendanceNumber: [
          { required: true, message: "请输入考勤工号", trigger: "blur" },
          { min: 3, max: 8, message: "长度在 3 到 8 个字符", trigger: "blur" },
        ],
        department: [
          { required: true, message: "请输入部门", trigger: "blur" },
          { min: 3, max: 8, message: "长度在 3 到 8 个字符", trigger: "blur" },
        ],
        region: [
          { required: true, message: "请选择活动区域", trigger: "change" },
        ],
        desc: [{ required: true, message: "请填写活动形式", trigger: "blur" }],
      },
    };
  },
  methods: {
    getTableList() {
      this.httpa({
        url: "/demo/list",
        method: "get",
      }).then(({ data }) => {
        console.log(data);
        this.tableData = data.data.list;
        this.total = data.data.total;
        this.$nextTick(() => {
          console.log(this.$refs.myTable);
        });
      });
    },
    submitForm(formName) {
      this.$refs[formName].validate((valid) => {
        if (valid) {
          alert("submit!");
        } else {
          console.log("error submit!!");
          return false;
        }
      });
    },
    resetForm(formName) {
      this.$refs[formName].resetFields();
    },
  },
  computed: {
    documentClientHeight: {
      get() {
        return this.$store.state.common.documentClientHeight;
      },
    },
    documentClientWidth: {
      get() {
        return this.$store.state.common.documentClientWidth;
      },
    },
  },
  mounted() {
    console.log(this.documentClientWidth);
  },
  created() {
    this.getTableList();
  },
};
</script>

<style lang="scss">
@import "@/platform/assets/scss/mixi.scss";
.multi-field-form {
  &__header {
    padding: 24px;
    &-title {
      font-size: 18px;
      line-height: 24px;
      font-weight: bold;
      color: $light--color--text-1;
    }
    &-remarks {
      margin-top: 8px;
      font-size: 14px;
      line-height: 21px;
      color: $light--color--text-4;
    }
  }
  &__main {
    padding: 0 16px 16px 16px;
    .el-form {
      background: #fff;
      padding: 24px;
    }
  }
  .el-form {
    background: #fff;
    padding: 24px;
  }
  .el-form-item {
    margin-bottom: 18px;
  }
  .el-form-item__label{
    line-height: 28px;
  }
  .el-form-item__content {
    line-height: 28px;
    height: 28px;
  }
  .form-desc{
    .el-form-item__error{
      padding-top: 6px;
    }
  }
  .el-select{
    width: 100%;
  }
  .el-date-editor{
    width: 100%;
  }
}
</style>