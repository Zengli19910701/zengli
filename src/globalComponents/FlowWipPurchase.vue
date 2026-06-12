<template>
    <el-form :model="dataForm"
             :rules="dataRule"
             ref="dataForm"
             size="small"
             label-width="100px"
             style="padding-top: 15px">
        <el-row :gutter="20">
            <el-col :span="8">
                <el-form-item label="申请人"
                              prop="userName">
                    <workflow-input v-model="dataForm.userName"
                                    :disabled="true"></workflow-input>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row :gutter="20">
            <el-col :span="8">
                <el-form-item label="申请部门"
                              prop="depName">
                    <workflow-input v-model="dataForm.depName"
                                    :disabled="true"></workflow-input>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row :gutter="20">
            <el-col :span="8">
                <el-form-item label="申请时间"
                              prop="applyTime">
                    <workflow-date-picker v-model="dataForm.applyTime"
                                          type="date"
                                          format="yyyy-MM-dd HH:mm:ss"
                                          value-format="yyyy-MM-dd HH:mm:ss"
                                          :disabled="true"></workflow-date-picker>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row :gutter="20" style="padding-top: 50px">
            <el-col :span="8">
                <el-form-item label="产品名称" prop="inventoryName">
                    <workflow-input v-model="dataForm.inventoryName" :disabled="true">
                        <workflow-button slot="append"
                                         icon="el-icon-search"
                                         style="background-color: #0E64A0"
                                         @click="inventorySelectHandle"
                                         :operationName="'update'">
                        </workflow-button>
                    </workflow-input>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row :gutter="20" style="padding-top: 50px">
            <el-col :span="8">
                <el-form-item label="采购数量"
                              prop="qty">
                    <workflow-input v-model="dataForm.qty"></workflow-input>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row :gutter="20" style="padding-top: 50px">
            <el-col :span="8">
                <el-form-item label="备注"
                              prop="remark">
                    <workflow-input :operationName="'add'"
                                    v-model="dataForm.remark"
                                    type="textarea"
                                    :rows="4"></workflow-input>
                </el-form-item>
            </el-col>
        </el-row>
        <inventory-select ref="inventorySelect" @submit="selectResultHandle(arguments)"></inventory-select>
    </el-form>
</template>

<script>
    import workflowDatePicker from '@/platform/common/components/ace-ui/WorkflowDatePicker'
    import workflowButton from "@/platform/common/components/ace-ui/WorkflowButton"
    import workflowInput from "@/platform/common/components/ace-ui/WorkflowInput"
    import workflowUpload from '@/platform/common/components/ace-ui/WorkflowUpload'
    import fileUploader from '@/platform/common/components/ace-ui/WorkflowUpload.js'
    import inventorySelect from '@/mes/components/InventorySelect'

    export default {
        name: "FlowWipPurchase",
        data() {
            return {
                importData: [],
                dataRule: {
                    inventoryName: [
                        {required: true, message: '存货不能为空', trigger: 'blur'}
                    ],
                    qty: [
                        {required: true, message: '数量不能为空', trigger: 'blur'}
                    ]
                },
                messageBox: null,
                dataForm: {
                    id: '',
                    userId: '',
                    userName: '',
                    depId: '',
                    depName: '',
                    applyTime: '',
                    inventoryId:'',
                    inventoryName:'',
                    qty:0.00,
                    remark: '',
                    flowCode: '',
                    nodeName:'',
                },
                dataList: [],
                userInfo: '',
                appId: '',
                formId: '',
                dataListSelections: [],
                addFlg: 0,
            }
        },
        inject: ["processShell"],
        components: {
            workflowDatePicker,
            workflowButton,
            workflowInput,
            workflowUpload,
            fileUploader,
            inventorySelect
        },
        mounted() {
            // this.processShell.createButton({
            //     name: '测试按钮',
            //     type: 'warning',
            //     eventName: 'testBtn',
            //     operations: ['update']
            // });
            // this.processShell.$on("testBtn", this.testBtnHandler);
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
                alert()
                this.processShell.rename("自定义标题")
            },
            init() {
                let formId = this.processShell.nodeInfo.flow.businessKey;
                if (formId != undefined && formId != null && formId != '') {
                    this.addFlg = 1
                    this.formId = formId
                    this.appHttp({
                        url: this.appHttp.adornAppUrl(`wipPurchase/${formId}`),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.id = data.instance.id
                            this.dataForm.userId=data.instance.user.id
                            this.dataForm.userName=data.instance.user.userName
                            this.dataForm.depId=data.instance.dep.id
                            this.dataForm.depName=data.instance.dep.name
                            this.dataForm.applyTime=data.instance.applyTime
                            this.dataForm.inventoryId=data.instance.inventory.id
                            this.dataForm.inventoryName=data.instance.inventory.inventoryName
                            this.dataForm.remark=data.instance.remark
                            this.dataForm.qty=data.instance.qty
                            this.dataForm.flowCode=data.instance.flowCode
                            this.dataForm.nodeName=data.instance.nodeName
                            console.log("ins",data.instance)
                            console.log("dataForm",this.dataForm)
                        }
                    }).catch(() => {
                    })
                } else {
                    this.addFlg = 0
                    this.dataForm.id = this.getUuid()
                    this.formId = this.dataForm.id
                    this.dataForm.userId = this.userInfo.user.id
                    this.dataForm.userName = this.userInfo.user.realName
                    this.dataForm.flowCode = this.processShell.flowCode
                    this.dataForm.applyTime = this.dateFormat()
                    this.appHttp({
                        url: this.appHttp.adornAppUrl(`interfaces/getManageDepName/${this.dataForm.userId}`),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.depId = data.dep.id
                            this.dataForm.depName = data.dep.name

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
                                url: this.appHttp.adornAppUrl(`wipPurchase/add/addWipPurchase`),
                                method: 'post',
                                data: this.appHttp.adornData(this.dataForm)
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
                                url: this.appHttp.adornAppUrl(`wipPurchase`),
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
                    url: this.appHttp.adornAppUrl(`wipPurchase`),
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

            inventorySelectHandle() {
                this.$refs.inventorySelect.init()
            },
            selectResultHandle(arg){
                this.dataForm.inventoryId=arg[0][0].id
                this.dataForm.inventoryName=arg[0][0].inventoryName
                console.log("arg",arg)
            }
        }
    }
</script>

<style scoped>
</style>
