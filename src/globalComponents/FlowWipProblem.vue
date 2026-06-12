<template>
    <el-form :model="dataForm"
             :rules="dataRule"
             ref="dataForm"
             size="small"
             label-width="100px"
             style="padding-top: 15px">
        <el-row :gutter="20">
            <el-col :span="8">
                <el-form-item label="班组"
                              prop="groupName">
                    <workflow-input v-model="dataForm.groupName"
                                    :disabled="true"></workflow-input>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="车间"
                              prop="workshopName">
                    <workflow-input v-model="dataForm.workshopName"
                                    :disabled="true"></workflow-input>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row :gutter="20">
            <el-col :span="8">
                <el-form-item label="汇报人"
                              prop="reporterName">
                    <workflow-input v-model="dataForm.reporterName"
                                    :disabled="true"></workflow-input>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="汇报时间"
                              prop="reportTime">
                    <workflow-date-picker v-model="dataForm.reportTime"
                                          type="date"
                                          format="yyyy-MM-dd HH:mm:ss"
                                          value-format="yyyy-MM-dd HH:mm:ss"
                                          :disabled="true"></workflow-date-picker>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row :gutter="20">
            <el-col :span="8">
                <el-form-item label="问题分类"
                              prop="problemCategory">
                    <workflow-select v-model="dataForm.problemCategory"
                                     placeholder="请选择">
                        <el-option v-for="item in problemCategoryList"
                                   :key="item.value"
                                   :label="item.label"
                                   :value="item.value"
                                   :disabled="item.disabled">
                        </el-option>
                    </workflow-select>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="问题程度"
                              prop="problemPriority">
                    <workflow-select v-model="dataForm.problemPriority"
                                     placeholder="请选择">
                        <el-option v-for="item in problemPriorityList"
                                   :key="item.value"
                                   :label="item.label"
                                   :value="item.value"
                                   :disabled="item.disabled">
                        </el-option>
                    </workflow-select>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row :gutter="20">
            <el-col :span="8">
                <el-form-item label="问题描述"
                              prop="problemDescription">
                    <workflow-input v-model="dataForm.problemDescription"
                                    :operationName="'update'"
                                    type="textarea"
                                    :rows="4"></workflow-input>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row :gutter="20">
            <el-col :span="8">
                <el-form-item label="改善意见"
                              prop="improvementOpinion">
                    <workflow-input v-model="dataForm.improvementOpinion"
                                    :operationName="'update'"
                                    type="textarea"
                                    :rows="4"></workflow-input>
                </el-form-item>
            </el-col>
        </el-row>
<!--        <el-row :gutter="20">-->
<!--            <el-col :span="20">-->
<!--                <el-form-item label="附件使用">-->
<!--                    <file-uploader :configuration-key="'componentSampleDrawing'"-->
<!--                                   :form-id="formId"-->
<!--                                   operationName="fileUpload"-->
<!--                                   :allow-upload="true"-->
<!--                                   :allow-delete="true"-->
<!--                                   :allow-download="true"/>-->
<!--                </el-form-item>-->
<!--            </el-col>-->
<!--        </el-row>-->

    </el-form>

</template>

<script>
    import workflowDatePicker from '@/platform/common/components/ace-ui/WorkflowDatePicker'
    import workflowButton from "@/platform/common/components/ace-ui/WorkflowButton"
    import workflowInput from "@/platform/common/components/ace-ui/WorkflowInput"
    import workflowSelect from '@/platform/common/components/ace-ui/WorkflowSelect'
    import workflowUpload from '@/platform/common/components/ace-ui/WorkflowUpload'
    import fileUploader from '@/platform/common/components/ace-ui/WorkflowUpload.js'

    export default {
        name: "FlowWipProblem",
        data() {
            return {
                importData: [],
                dataRule: {
                    problemDescription: [
                        {required: true, message: '问题描述不能为空', trigger: 'blur'}
                    ]
                },
                messageBox: null,
                dataForm: {
                    id: '',
                    taskId:'',
                    workshopId:'',
                    workshopName: '',
                    groupId: '',
                    groupName:'',
                    reportTime: '',
                    reporterId: '',
                    reporterName:'',
                    problemCategory: '',
                    problemPriority: '',
                    problemDescription: '',
                    improvementOpinion: '',
                    flowCode: '',
                    nodeName:'',
                },
                dataList: [],
                problemCategoryList: [
                    {
                        label: '机器问题',
                        value: 0
                    },
                    {
                        label: '材料问题',
                        value: 1
                    },
                    {
                        label: '工具问题',
                        value: 2
                    },
                    {
                        label: '其它问题',
                        value: 3
                    }
                ],
                problemPriorityList: [
                    {
                        label: '紧急',
                        value: 0
                    },
                    {
                        label: '严重',
                        value: 1
                    },
                    {
                        label: '一般',
                        value: 2
                    }
                ],
                userInfo: '',
                appId: '',
                formId: '',
                dataListSelections: [],
                addFlg: 0,
                userInfo: [],
            }
        },
        inject: ["processShell"],
        components: {
            workflowDatePicker,
            workflowButton,
            workflowInput,
            workflowSelect,
            workflowUpload,
            fileUploader
        },
        mounted() {
            this.processShell.$on("beforeSave", this.dataFormSubmit);
            this.processShell.$on("beforeUpdate", this.dataFormSubmit);
            this.processShell.$on("beforeHandOver", this.beforeHandOver);
            this.processShell.$on("beforeUpdate", this.beforeUpdate);
        },
        created() {
            this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'))
            console.log(this.userInfo)
            this.appId = this.$cookie.get("appName");
            this.init()
        },
        methods: {
            init() {
                this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'))
                let formId = this.processShell.nodeInfo.flow.businessKey;
                if (formId != undefined && formId != null && formId != '') {
                    this.addFlg = 1
                    this.formId = formId
                    this.appHttp({
                        url: this.appHttp.adornAppUrl(`problem/${formId}`),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm = data.instance
                        }
                    }).catch(() => {
                    })
                } else {
                    this.addFlg = 0
                    this.dataForm.id = this.getUuid()
                    this.formId = this.dataForm.id
                    this.dataForm.reporterId=this.userInfo.user.id
                    this.dataForm.reporterName = this.userInfo.user.realName
                    this.dataForm.flowCode = this.processShell.flowCode
                    this.dataForm.reportTime = this.dateFormat()
                    this.appHttp({
                        url: this.appHttp.adornAppUrl(`problem/getMesUserInfo/${this.dataForm.reporterId}`),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.groupId = data.instance.teamId
                            this.dataForm.groupName = data.instance.teamName
                            this.dataForm.workshopId=data.instance.workshopId
                            this.dataForm.workshopName=data.instance.workshopName
                        }
                    }).catch(() => {
                    })
                }
            },
            beforeUpdate(data, next) {
            },
            dateFormat() {
                let date = new Date();
                let year = date.getFullYear();
                /* 在日期格式中，月份是从0开始的，因此要加0
                 * 使用三元表达式在小于10的前面加0，以达到格式统一  如 09:11:05
                 * */
                let month = date.getMonth() + 1 < 10 ? "0" + (date.getMonth() + 1) : date.getMonth() + 1;
                let day = date.getDate() < 10 ? "0" + date.getDate() : date.getDate();
                let hours = date.getHours() < 10 ? "0" + date.getHours() : date.getHours();
                let minutes = date.getMinutes() < 10 ? "0" + date.getMinutes() : date.getMinutes();
                let seconds = date.getSeconds() < 10 ? "0" + date.getSeconds() : date.getSeconds();
                // 拼接
                return year + "-" + month + "-" + day + " " + hours + ":" + minutes + ":" + seconds
            },
            getUuid() {
                let s = [];
                let hexDigits = "0123456789abcdef";
                for (let i = 0; i < 36; i++) {
                    s[i] = hexDigits.substr(Math.floor(Math.random() * 0x10), 1);
                }
                s[14] = "4";  // bits 12-15 of the time_hi_and_version field to 0010
                s[19] = hexDigits.substr((s[19] & 0x3) | 0x8, 1);  // bits 6-7 of the clock_seq_hi_and_reserved to 01
                s[8] = s[13] = s[18] = s[23] = "-";

                let uuid = s.join("");
                return uuid;
            },
            selectChangeEvent(a) {
                this.dataListSelections = []
                this.dataListSelections = a.selection
            },
            selectAllEvent(a) {
                this.dataListSelections = []
                this.dataListSelections = a.selection
            },
            dataFormSubmit(next) {
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        if (this.addFlg === 0) {
                            this.appHttp({
                                url: this.appHttp.adornAppUrl(`problem/add/addProblem`),
                                method: 'post',
                                data: this.appHttp.adornData(this.dataForm)
                            }).then((request) => {
                                if (request.data.code === 40000) {
                                    this.processShell.reloadPage({
                                        formId: this.dataForm.id,
                                        problemCategory:this.dataForm.problemCategory,
                                        flowCode: this.dataForm.flowCode
                                    })

                                } else {
                                    this.messageBox && this.messageBox.close();
                                    this.messageBox = this.$message.error(request.data.msg)
                                }
                            })
                        } else {
                            // 更新操作
                            this.appHttp({
                                url: this.appHttp.adornAppUrl(`problem`),
                                method: 'put',
                                data: this.appHttp.adornData(this.dataForm)
                            }).then((request) => {
                                if (request.data.code === 40000) {
                                    this.messageBox && this.messageBox.close();
                                    this.messageBox = this.$message({
                                        message: request.data.msg,
                                        type: 'success',
                                        duration: 1500
                                    });
                                    // this.processShell.reloadPage({
                                    //     formId: this.dataForm.id,
                                    //     flowCode: this.dataForm.flowCode
                                    // })
                                } else {
                                    this.messageBox && this.messageBox.close();
                                    this.messageBox = this.$message.error(request.data.msg)
                                }
                            })
                        }

                    }
                })
            },
            beforeHandOver(next) {
                this.appHttp({
                    url: this.appHttp.adornAppUrl(`problem`),
                    method: 'put',
                    data: this.appHttp.adornData(this.dataForm)
                }).then((request) => {
                    if (request.data.code === 40000) {
                        next();
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(request.data.msg)
                    }
                })
            },


        }
    }
</script>

<style scoped>
</style>
