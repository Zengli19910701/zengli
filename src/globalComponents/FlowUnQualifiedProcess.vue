<template>
    <el-form :model="dataForm"
             :rules="dataRule"
             ref="dataForm"
             size="small"
             label-width="100px"
             style="padding-top: 15px">
        <el-row :gutter="20">
            <el-col :span="8">
                <el-form-item label="检验员"
                              prop="inspectorName">
                    <workflow-input v-model="dataForm.inspectorName"
                                    :disabled="true"></workflow-input>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row :gutter="20">
            <el-col :span="8">
                <el-form-item label="检验时间"
                              prop="inspectionTime">
                    <workflow-date-picker v-model="dataForm.inspectionTime"
                                          type="date"
                                          format="yyyy-MM-dd HH:mm:ss"
                                          value-format="yyyy-MM-dd HH:mm:ss"
                                          :disabled="true"></workflow-date-picker>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row :gutter="20" style="padding-top: 50px;padding-bottom: 50px">
            <el-col :span="8">
                <el-form-item label="检验结论" prop="inspectionResultValue">
                    <el-radio-group v-model="dataForm.inspectionResultValue" :disabled="status==='2'" style="padding-left: 50px">
                        <el-radio :label="0">报废</el-radio>
                        <el-radio :label="1">返工</el-radio>
                    </el-radio-group>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row :gutter="20">
            <el-col :span="8">
                <el-form-item label="整改项"
                              prop="rectificationItem">
                    <workflow-input :operationName="'add'"
                                    v-model="dataForm.rectificationItem"
                                    type="textarea"
                                    :rows="4"></workflow-input>
                </el-form-item>
            </el-col>
        </el-row>
    </el-form>

</template>

<script>
    import workflowDatePicker from '@/platform/common/components/ace-ui/WorkflowDatePicker'
    import workflowButton from "@/platform/common/components/ace-ui/WorkflowButton"
    import workflowInput from "@/platform/common/components/ace-ui/WorkflowInput"
    import workflowUpload from '@/platform/common/components/ace-ui/WorkflowUpload'
    import fileUploader from '@/platform/common/components/ace-ui/WorkflowUpload.js'

    export default {
        name: "FlowUnQualifiedProcess",
        data() {
            return {
                importData: [],
                dataRule: {
                    inspectionResultValue: [
                        {required: true, message: '请选择检验结论', trigger: 'blur'}
                    ]
                },
                messageBox: null,
                dataForm: {
                    id: '',
                    inspectorId: '',
                    inspectorName: '',
                    inspectionTime: '',
                    inspectionResultValue:'',
                    inspectionResult:'',
                    rectificationItem: '',
                    flowCode: '',
                    nodeName: '',
                },
                userInfo: '',
                appId: '',
                formId: '',
                addFlg: 0
            }
        },
        inject: ["processShell"],
        components: {
            workflowDatePicker,
            workflowButton,
            workflowInput,
            workflowUpload,
            fileUploader
        },
        mounted() {
            this.processShell.createButton({
                name: '测试按钮',
                type: 'warning',
                eventName: 'testBtn',
                operations: ['update']
            });
            this.processShell.$on("testBtn", this.testBtnHandler);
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
            testBtnHandler() {
                this.processShell.rename("自定义标题")
                alert(this.dataForm.flowCode)
            },
            init() {
                let formId = this.processShell.nodeInfo.flow.businessKey;
                if (formId != undefined && formId != null && formId != '') {
                    this.addFlg = 1
                    this.formId = formId
                    this.appHttp({
                        url: this.appHttp.adornAppUrl(`inspectorReceive/${formId}`),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm = data.instance
                            this.dataForm.inspectionResultValue=data.instance.inspectionResult=='报废'? 0:1
                            console.log(data.instance)
                        }
                    }).catch(() => {
                    })
                } else {
                    this.addFlg = 0
                    this.dataForm.id = this.getUuid()
                    this.dataForm.inspectorId = this.userInfo.user.id
                    this.dataForm.inspectorName = this.userInfo.user.realName
                    this.dataForm.flowCode = this.processShell.flowCode
                    this.dataForm.inspectionTime = this.dateFormat()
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
            dataFormSubmit(next) {
                let params=this.$route.params
                params.qmsInspectionSheet.inspectionResult=this.dataForm.inspectionResultValue=='0' ? '报废':'返工'
                params.qmsInspectionSheet.id=this.dataForm.id
                params.qmsInspectionSheet.flowCode=this.dataForm.flowCode
                let paramsJson={
                    'qmsInspectionSheet':JSON.stringify(params.qmsInspectionSheet),
                    'qmsInspectionSheetItems':JSON.stringify(params.qmsInspectionSheetItems),
                    'task':JSON.stringify(params.task)

                }
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        if (this.addFlg === 0) {
                            this.appHttp({
                                url: this.appHttp.adornAppUrl(`inspectorReceive/check`),
                                method: 'post',
                                data: this.appHttp.adornData(paramsJson)
                            }).then((request) => {
                                if (request.data.code === 40000) {
                                    this.processShell.reloadPage({
                                        formId: this.dataForm.id,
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
                                url: this.appHttp.adornAppUrl(`inspectorReceive`),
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
                                    this.processShell.reloadPage({
                                        formId: this.dataForm.id,
                                        flowCode: this.dataForm.flowCode
                                    })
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
                    url: this.appHttp.adornAppUrl(`inspectorReceive`),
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
