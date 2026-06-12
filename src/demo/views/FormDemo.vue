<template>
    <div class="formDemo">
        <el-card class="demoContent">
            <div slot="header" class="clearfix header">
                <span>AceForm表单</span>
            </div>
            <div style="overflow: auto;padding: 0;margin: 0;height: 100%">
                <ace-form pop-error-message tips-color="orange" :model="ruleForm" :rules="rules" ref="ruleForm"
                          label-width="80px" class="demo-ruleForm" label-position="left" backgroundColor="#74b9ff"
                          tipsColor="#fdcb6e" padding="20px" border="1px solid #ff7675">
                    <ace-form-item label="活动名称" prop="name" tips-text="活动名称">
                        <el-input v-model="ruleForm.name"></el-input>
                    </ace-form-item>
                    <ace-form-item label="活动区域" prop="region" tips-text="活动区域" tips-color="#fd79a8">
                        <el-select v-model="ruleForm.region" placeholder="请选择活动区域">
                            <el-option label="区域一" value="shanghai"></el-option>
                            <el-option label="区域二" value="beijing"></el-option>
                        </el-select>
                    </ace-form-item>
                    <ace-form-item label="活动时间" required>
                        <el-col :span="11">
                            <ace-form-item prop="date1">
                                <el-date-picker type="date" placeholder="选择日期" v-model="ruleForm.date1"
                                                style="width: 100%;"></el-date-picker>
                            </ace-form-item>
                        </el-col>
                        <el-col class="line" :span="2">-</el-col>
                        <el-col :span="11">
                            <ace-form-item prop="date2">
                                <el-time-picker placeholder="选择时间" v-model="ruleForm.date2"
                                                style="width: 100%;"></el-time-picker>
                            </ace-form-item>
                        </el-col>
                    </ace-form-item>
                    <ace-form-item label="即时配送" prop="delivery">
                        <el-switch v-model="ruleForm.delivery"></el-switch>
                    </ace-form-item>
                    <ace-form-item label="活动性质" prop="type">
                        <el-checkbox-group v-model="ruleForm.type">
                            <el-checkbox label="美食/餐厅线上活动" name="type"></el-checkbox>
                            <el-checkbox label="地推活动" name="type"></el-checkbox>
                            <el-checkbox label="线下主题活动" name="type"></el-checkbox>
                            <el-checkbox label="单纯品牌曝光" name="type"></el-checkbox>
                        </el-checkbox-group>
                    </ace-form-item>
                    <ace-form-item label="特殊资源" prop="resource">
                        <el-radio-group v-model="ruleForm.resource">
                            <el-radio label="线上品牌商赞助"></el-radio>
                            <el-radio label="线下场地免费"></el-radio>
                        </el-radio-group>
                    </ace-form-item>
                    <ace-form-item label="活动形式" prop="desc">
                        <el-input type="textarea" v-model="ruleForm.desc"></el-input>
                    </ace-form-item>
                    <ace-form-item>
                        <el-button type="primary" @click="submitForm('ruleForm')">立即创建</el-button>
                        <el-button @click="resetForm('ruleForm')">重置</el-button>
                    </ace-form-item>
                </ace-form>
            </div>
        </el-card>
    </div>
</template>

<script>
    import AceForm from "../../platform/ace-ui/container/form/AceForm";
    import AceFormItem from "../../platform/ace-ui/container/form/AceFormItem";

    export default {
        name: "TestForm",
        data() {
            return {
                ruleForm: {
                    name: '',
                    region: '',
                    date1: '',
                    date2: '',
                    delivery: false,
                    type: [],
                    resource: '',
                    desc: ''
                },
                rules: {
                    name: [
                        {required: true, message: '请输入活动名称', trigger: 'blur'},
                        {min: 3, max: 5, message: '长度在 3 到 5 个字符', trigger: 'blur'}
                    ],
                    region: [
                        {required: true, message: '请选择活动区域', trigger: 'change'}
                    ],
                    date1: [
                        {type: 'date', required: true, message: '请选择日期', trigger: 'change'}
                    ],
                    date2: [
                        {type: 'date', required: true, message: '请选择时间', trigger: 'change'}
                    ],
                    type: [
                        {type: 'array', required: true, message: '请至少选择一个活动性质', trigger: 'change'}
                    ],
                    resource: [
                        {required: true, message: '请选择活动资源', trigger: 'change'}
                    ],
                    desc: [
                        {required: true, message: '请填写活动形式', trigger: 'blur'}
                    ]
                }
            };
        },
        components: {
            AceForm,
            AceFormItem
        },
        methods: {
            submitForm(formName) {
                this.$refs[formName].validate((valid) => {
                    if (valid) {
                        alert('创建成功!');
                    } else {
                        console.log('提交失败!!');
                        return false;
                    }
                });
            },
            resetForm(formName) {
                this.$refs[formName].resetFields();
            }
        }
    }
</script>
<style lang="scss">
    .formDemo {
        padding: 10px;
        .demoContent {
            .el-card__header {
                height: 40px;
                line-height: 40px;
                border-bottom: 1px solid #ddd;
            }

            .el-card__body {
                padding: 10px;
                height: 500px;
            }
        }

        .header {
            font-weight: bold;
            font-size: 17px;
        }

    }
</style>