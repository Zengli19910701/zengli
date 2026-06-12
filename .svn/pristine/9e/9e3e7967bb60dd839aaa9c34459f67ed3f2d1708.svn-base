<template>
  <div class="demo-filter-list">
    <div class="demo-filter-list__header">
      <div class="demo-filter-list__header-title">抽屉表单</div>
    </div>
    <div class="demo-filter-list__main">
      <el-button @click="drawer = true" type="primary" style="margin-left: 16px;">打开抽屉表单</el-button>
      <el-drawer
        title="我是标题"
        :visible.sync="drawer"
        :direction="direction"
        :before-close="handleClose"
      >
        <el-form
          :model="ruleForm"
          :rules="rules"
          ref="ruleForm"
          label-width="100px"
          class="demo-ruleForm"
        >
          <el-form-item label="活动名称" prop="name">
            <el-input size="small" v-model="ruleForm.name"></el-input>
          </el-form-item>
          <el-form-item label="活动区域" prop="region">
            <el-select size="small" v-model="ruleForm.region" placeholder="请选择活动区域">
              <el-option label="区域一" value="shanghai"></el-option>
              <el-option label="区域二" value="beijing"></el-option>
            </el-select>
          </el-form-item>
          <el-form-item label="活动时间" required style="margin-bottom: 0;">
            <el-col :span="11">
              <el-form-item prop="date1">
                <el-date-picker
                 size="small"
                  type="date"
                  placeholder="选择日期"
                  v-model="ruleForm.date1"
                  style="width: 100%;"
                ></el-date-picker>
              </el-form-item>
            </el-col>
            <el-col class="line" :span="2">-</el-col>
            <el-col :span="11">
              <el-form-item prop="date2">
                <el-time-picker size="small" placeholder="选择时间" v-model="ruleForm.date2" style="width: 100%;"></el-time-picker>
              </el-form-item>
            </el-col>
          </el-form-item>
          <el-form-item label="即时配送" prop="delivery" style="margin-bottom: 0;">
            <el-switch size="small" v-model="ruleForm.delivery"></el-switch>
          </el-form-item>
          <el-form-item label="活动性质" prop="type">
            <el-checkbox-group size="small" v-model="ruleForm.type">
              <el-checkbox label="美食/餐厅线上活动" name="type"></el-checkbox>
              <el-checkbox label="地推活动" name="type"></el-checkbox>
              <el-checkbox label="线下主题活动" name="type"></el-checkbox>
              <el-checkbox label="单纯品牌曝光" name="type"></el-checkbox>
            </el-checkbox-group>
          </el-form-item>
          <el-form-item label="特殊资源" prop="resource">
            <el-radio-group v-model="ruleForm.resource">
              <el-radio size="small" label="线上品牌商赞助"></el-radio>
              <el-radio size="small" label="线下场地免费"></el-radio>
            </el-radio-group>
          </el-form-item>
          <el-form-item label="活动形式" prop="desc">
            <el-input size="small" type="textarea" v-model="ruleForm.desc"></el-input>
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="submitForm('ruleForm')">立即创建</el-button>
            <el-button @click="resetForm('ruleForm')">重置</el-button>
          </el-form-item>
        </el-form>
      </el-drawer>
    </div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      drawer: false,
      direction: 'rtl',
      ruleForm: {
        name: "",
        region: "",
        date1: "",
        date2: "",
        delivery: false,
        type: [],
        resource: "",
        desc: "",
      },
      rules: {
        name: [
          { required: true, message: "请输入活动名称", trigger: "blur" },
          { min: 3, max: 5, message: "长度在 3 到 5 个字符", trigger: "blur" },
        ],
        region: [
          { required: true, message: "请选择活动区域", trigger: "change" },
        ],
        date1: [
          {
            type: "date",
            required: true,
            message: "请选择日期",
            trigger: "change",
          },
        ],
        date2: [
          {
            type: "date",
            required: true,
            message: "请选择时间",
            trigger: "change",
          },
        ],
        type: [
          {
            type: "array",
            required: true,
            message: "请至少选择一个活动性质",
            trigger: "change",
          },
        ],
        resource: [
          { required: true, message: "请选择活动资源", trigger: "change" },
        ],
        desc: [{ required: true, message: "请填写活动形式", trigger: "blur" }],
      },
    };
  },
  methods: {
    handleClose(done) {
      this.$confirm("确认关闭？")
        .then((_) => {
          done();
        })
        .catch((_) => {});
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
    isLight() {
      return this.$store.state.platform.themeOption.theme !== "custom-dark";
    },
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
  },
};
</script>

<style lang="scss">
@import "@/platform/assets/scss/mixi.scss";
.demo-filter-list {
  .el-button--small.el-dropdown__caret-button {
    .el-dropdown__icon {
      margin: -1px 3px;
    }
  }
  &__header {
    padding: 24px;
    background-color: #fff;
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
    padding: 16px;
    .el-form{
        padding-right: 24px;
    }
  }
  .el-form-item{
    margin-bottom: 18px;
    // height: 32px;
  }
  .el-form-item__content{
    line-height: 32px;
  }
  .el-form-item__error{
    padding-top: 0;
  }
  .el-date-editor{
    margin-bottom: 4px;
  }
  .el-textarea{
    margin-bottom: 4px;
  }
  
}
</style>