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
                              prop="borrowUserName">
                    <workflow-input v-model="dataForm.borrowUserName"
                                    :disabled="true"></workflow-input>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="申请部门"
                              prop="borrowDepName">
                    <workflow-input v-model="dataForm.borrowDepName"
                                    :disabled="true"></workflow-input>
                </el-form-item>
            </el-col>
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
        <el-row :gutter="20">
            <el-col :span="8">
                <el-form-item label="接收人"
                              >
                    <workflow-input :operationName="'add'"
                                    v-model="dataForm.manageUserName"
                                    :readonly="true">
                        <workflow-button :operationName="'add'"
                                         slot="append"
                                         @click="selectUserHandler"
                                         icon="el-icon-s-custom"></workflow-button>
                    </workflow-input>
                    <select-user-for-secret-level ref="selectUserForSecretLevel"
                                                  :isSingle="true"
                                                  :height="600"
                                                  :title="'选择用户'"
                                                  @submit="selectResultUserHandler"
                                                  :importData="manageUserImportData"></select-user-for-secret-level>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="接收部门"
                              prop="manageDepName">
                    <workflow-input :operationName="'add'"
                                    v-model="dataForm.manageDepName"
                                    :readonly="true">
                    </workflow-input>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="借阅用途"
                              prop="lendingPurpose">
                    <workflow-select v-model="dataForm.lendingPurpose"
                                     placeholder="请选择">
                        <el-option v-for="item in lendingPurposeList"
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
                <el-form-item label="复选Demo">
                    <workflow-checkbox-group v-model="checkBoxList"
                                             @change="handleCheckedCitiesChange">
                        <workflow-checkbox v-for="city in cities"
                                           :label="city"
                                           :key="city">{{city}}
                        </workflow-checkbox>
                    </workflow-checkbox-group>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="单选Demo">
                    <workflow-radio-group v-model="dataForm.radioValue">
                        <workflow-radio :label="3">备选项3</workflow-radio>
                        <workflow-radio :label="6">备选项6</workflow-radio>
                    </workflow-radio-group>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="数字Demo"
                              prop="numberValue">
                    <workflow-input-number v-model="dataForm.numberValue"
                                           :min="1"></workflow-input-number>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row :gutter="20">
            <el-col :span="8">
                <el-form-item label="选择权限"
                              prop="authName">
                    <workflow-input v-model="dataForm.authName"
                                    :readonly="true">
                        <workflow-button :operationName="'update'"
                                         slot="append"
                                         @click="selectAuthHandler"
                                         icon="el-icon-search"></workflow-button>
                    </workflow-input>
                    <select-auth ref="selectAuth"
                                 @submit="getAuthInfo"></select-auth>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="选择角色"
                              prop="roleName">
                    <workflow-input v-model="dataForm.roleName">
                        <workflow-button :operationName="'update'"
                                         slot="append"
                                         @click="selectRoleHandler"
                                         icon="el-icon-search"></workflow-button>
                    </workflow-input>
                    <select-role ref="selectRole"
                                 :title="'选择角色'"
                                 :appId="appId"
                                 :enableMultiSelect="false"
                                 @submit="selectRoleResultHandler"></select-role>
                </el-form-item>
            </el-col>
            <el-col :span="8">
                <el-form-item label="密级"
                              prop="secretLevel">
                    <workflow-select v-model="dataForm.secretLevel"
                                     placeholder="请选择密级">
                        <el-option v-for="item in secretLevelList"
                                   :key="item.id"
                                   :label="item.name"
                                   :value="item.id"></el-option>
                    </workflow-select>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row :gutter="20">
            <el-col :span="20">
                <el-form-item label="附件使用">
                    <file-uploader :configuration-key="'technologyDrawing'"
                                   :form-id="formId"
                                   operationName="fileUpload"
                                   :allow-upload="true"
                                   :allow-delete="true"
                                   :allow-download="true"/>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row :gutter="20">
            <el-col :span="24">
                <el-form-item label="备注"
                              prop="remark">
                    <workflow-input v-model="dataForm.remark"
                                    type="textarea"
                                    :rows="4"></workflow-input>
                </el-form-item>
            </el-col>
        </el-row>
        <el-divider content-position="left"><i style="size: 20px">书籍列表</i></el-divider>
        <el-row>
            <el-col :span="24">
                <select-book ref="selectBook"
                             :enableMultiSelect="true"
                             :height="400"
                             :title="'选择书籍'"
                             @submit="selectResultBookHandler"></select-book>
                <workflow-button size="small"
                                 type="success"
                                 icon="el-icon-plus"
                                 plain
                                 @click="getBookHandler">添加
                </workflow-button>
                <workflow-button size="small"
                                 type="danger"
                                 icon="el-icon-minus"
                                 plain
                                 style="margin-left: 10px"
                                 :disabled="dataListSelections.length<=0"
                                 @click="delBookHandler">删除
                </workflow-button>
            </el-col>
        </el-row>
        <el-row style="margin-top: 10px">
            <vxe-table height="300px"
                       border
                       highlight-hover-row
                       highlight-hover-column
                       ref="table1"
                       :data="dataList"
                       @checkbox-all="selectAllEvent"
                       @checkbox-change="selectChangeEvent"
                       :sort-config="{trigger: 'cell', orders: ['asc', 'desc', 'null']}">
                <vxe-table-column type="checkbox"
                                  width="60"
                                  align="center">
                </vxe-table-column>
                <vxe-table-column field="name"
                                  title="书名"
                                  align="left"
                                  header-align="left"
                                  sortable
                                  :remote-sort="true">
                </vxe-table-column>
                <vxe-table-column field="wordSizeDeterm"
                                  title="字数范围"
                                  align="left"
                                  header-align="left"
                                  sortable>
                    <template slot-scope="scope">
                        <div v-for="item in optionDataFormat">
                            <span v-if="scope.row.wordSizeDeterm===item.value">{{item.label}}</span>
                        </div>
                    </template>
                </vxe-table-column>
                <vxe-table-column field="isFinish"
                                  title="完结状态"
                                  align="left"
                                  header-align="left"
                                  sortable>
                    <template slot-scope="scope">
                        <el-tag v-if="scope.row.isFinish === 0"
                                size="small"
                                type="warning">否
                        </el-tag>
                        <el-tag v-else-if="scope.row.isFinish === 1"
                                size="small"
                                type="success">是
                        </el-tag>
                    </template>
                </vxe-table-column>
                <vxe-table-column field="introduction"
                                  title="简介"
                                  show-overflow
                                  align="left"
                                  header-align="left">
                </vxe-table-column>
            </vxe-table>
        </el-row>

    </el-form>

</template>

<script>
    import selectUserForSecretLevel from '@/platform/common/components/select/SelectUserForSecretLevel.vue'
    import workflowRadioGroup from '@/platform/common/components/ace-ui/WorkflowRadioGroup'
    import workflowCheckbox from '@/platform/common/components/ace-ui/WorkflowCheckbox'
    import workflowCheckboxGroup from '@/platform/common/components/ace-ui/WorkflowCheckboxGroup'
    import workflowSelect from '@/platform/common/components/ace-ui/WorkflowSelect'
    import workflowRadio from '@/platform/common/components/ace-ui/WorkflowRadio'
    import workflowDatePicker from '@/platform/common/components/ace-ui/WorkflowDatePicker'
    import workflowButton from "@/platform/common/components/ace-ui/WorkflowButton"
    import workflowInput from "@/platform/common/components/ace-ui/WorkflowInput"
    import workflowUpload from '@/platform/common/components/ace-ui/WorkflowUpload'
    import workflowInputNumber from '@/platform/common/components/ace-ui/WorkflowInputNumber'
    import selectAuth from '@/platform/common/components/selectAuth'
    import selectRole from '@/platform/common/components/select/SelectRole'
    import fileUploader from '@/platform/common/components/ace-ui/WorkflowUpload.js'
    import selectBook from '@/testapp/bookManage/components/SelectBook.vue'

    export default {
        name: "BorrowBook",
        data() {
            return {
                optionDataFormat: [
                    {
                        value: 0,
                        label: '50万以下'
                    },
                    {
                        value: 1,
                        label: '50万到100万之间'
                    },
                    {
                        value: 2,
                        label: '100万到200万之间'
                    },
                    {
                        value: 3,
                        label: '200万到500万之间'
                    },
                    {
                        value: 4,
                        label: '500万以上'
                    },
                ],
                importData: [],
                dataRule: {
                    manageUserName: [
                        {required: true, message: '接收人不能为空', trigger: 'blur'}
                    ],
                    sortIndex: [
                        {required: true, message: '序号不能为空', trigger: 'blur'}
                    ]
                },
                messageBox: null,
                dataForm: {
                    id: '',
                    borrowUserId: '',
                    borrowUserName: '',
                    manageUserId: '',
                    manageUserName: '',
                    remark: '',
                    borrowDepId: '',
                    borrowDepName: '',
                    manageDepId: '',
                    manageDepName: '',
                    flowCode: '',
                    nodeName: '',
                    bookIds: '',
                    books: [],
                    applyTime: '',
                    lendingPurpose: '',
                    checkboxValue: '',
                    radioValue: '',
                    numberValue: 0,
                    authId: '',
                    authName: '',
                    roleId: '',
                    roleName: '',
                    secretLevel: 5
                    // fileId: '',
                    // fileName: ''
                },
                dataList: [],
                lendingPurposeList: [
                    {
                        label: '用途1',
                        value: 0
                    },
                    {
                        label: '用途2',
                        value: 1
                    }
                ],
                checkBoxList: [],
                cities: ['上海', '北京', '广州'],
                userInfo: '',
                manageUserImportData: [],
                appId: '',
                formId: '',
                dataListSelections: [],
                addFlg: 0,
                secretLevelList: [
                    {id: 1, name: '绝密'},
                    {id: 2, name: '机密'},
                    {id: 3, name: '秘密'},
                    {id: 4, name: '内部'},
                    {id: 5, name: '非密'}
                ],
            }
        },
        inject: ["processShell"],
        components: {
            selectUserForSecretLevel,
            selectBook,
            workflowRadioGroup,
            workflowCheckbox,
            workflowCheckboxGroup,
            workflowSelect,
            workflowRadio,
            workflowDatePicker,
            workflowButton,
            workflowInput,
            workflowUpload,
            workflowInputNumber,
            selectAuth,
            selectRole,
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
                alert()
                this.processShell.rename("自定义标题")
            },
            init() {
                let formId = this.processShell.nodeInfo.flow.businessKey;
                if (formId != undefined && formId != null && formId != '') {
                    this.addFlg = 1
                    this.formId = formId
                    this.appHttp({
                        url: this.appHttp.adornAppUrl(`borrowBooks/${formId}`),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm = data.instance
                            if (data.instance.checkboxValue != '' && data.instance.checkboxValue != null && data.instance.checkboxValue != undefined) {
                                this.checkBoxList = data.instance.checkboxValue.split(',')
                            }

                            this.dataList = []
                            this.dataList = this.dataForm.books
                        }
                    }).catch(() => {
                    })
                } else {
                    this.addFlg = 0
                    this.dataForm.id = this.getUuid()
                    this.formId = this.dataForm.id
                    this.dataForm.borrowUserId = this.userInfo.user.id
                    this.dataForm.borrowUserName = this.userInfo.user.realName
                    this.dataForm.flowCode = 'borrowBookApplication'
                    this.dataForm.applyTime = this.dateFormat()
                    this.appHttp({
                        url: this.appHttp.adornAppUrl(`interfaces/getManageDepName/${this.dataForm.borrowUserId}`),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.borrowDepId = data.dep.id
                            this.dataForm.borrowDepName = data.dep.name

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
            selectUserHandler() {
                this.$refs.selectUserForSecretLevel.init()
            },
            selectResultUserHandler(data) {
                if (data.length === 0) {
                    this.manageUserImportData = []
                    this.dataForm.manageUserId = ''
                    this.dataForm.manageUserName = ''
                    this.dataForm.manageDepId = ''
                    this.dataForm.manageDepName = ''
                    return
                }
                this.manageUserImportData = data
                this.dataForm.manageUserId = data[0].id
                this.dataForm.manageUserName = data[0].name
                this.appHttp({
                    url: this.appHttp.adornAppUrl(`interfaces/getManageDepName/${data[0].id}`),
                    methods: 'get'
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.dataForm.manageDepId = data.dep.id
                        this.dataForm.manageDepName = data.dep.name

                    }
                }).catch(() => {
                })
            },
            selectAuthHandler() {
                this.$refs.selectAuth.showDialog(this.appId)
            },
            getAuthInfo(selection) {
                if (selection === null) return;
                this.dataForm.authId = selection.id;
                this.dataForm.authName = selection.name
            },
            selectRoleHandler() {
                let importData = []
                if (this.dataForm.roleId != '') {
                    importData.push({id: this.dataForm.roleId, name: this.dataForm.roleName})
                }
                this.$refs.selectRole.init(importData)
            },
            selectRoleResultHandler(data) {
                if (data === null || data.length === 0) return;
                this.dataForm.roleId = data[0].id
                this.dataForm.roleName = data[0].name
            },
            getBookHandler() {
                this.$refs.selectBook.init(this.dataList)
            },
            selectResultBookHandler(data) {
                this.dataList = data
                data.forEach((item, index) => {
                    if (index === data.length - 1) {
                        this.dataForm.bookNames = this.dataForm.bookNames + item.name
                        this.dataForm.bookIds = this.dataForm.bookIds + item.id
                    } else {
                        this.dataForm.bookNames = this.dataForm.bookNames + item.name + ','
                        this.dataForm.bookIds = this.dataForm.bookIds + item.id + ','
                    }

                })
            },
            handleCheckedCitiesChange(value) {
                let checkboxValue = ''
                value.forEach((item, index) => {
                    if (index === value.length - 1) {
                        checkboxValue = checkboxValue + item
                    } else {
                        checkboxValue = checkboxValue + item + ','
                    }
                })
                this.dataForm.checkboxValue = checkboxValue
            },
            selectChangeEvent(a) {
                this.dataListSelections = []
                this.dataListSelections = a.selection
            },
            selectAllEvent(a) {
                this.dataListSelections = []
                this.dataListSelections = a.selection
            },
            delBookHandler() {
                let newDelSelections = this.dataListSelections
                let newEvents = JSON.parse(JSON.stringify(this.dataList))
                let newEvents2 = newEvents
                for (let i = 0; i < newEvents2.length; i++) {
                    for (let j = 0; j < newDelSelections.length; j++) {
                        if (newEvents2[i].id === newDelSelections[j].id) {
                            newEvents.splice(i, 1)
                        }
                    }
                }
                this.dataList = newEvents
            },
            dataFormSubmit(next) {
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        if (this.addFlg === 0) {
                            this.appHttp({
                                url: this.appHttp.adornAppUrl(`borrowBooks/add/borrowBook`),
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
                                url: this.appHttp.adornAppUrl(`borrowBooks`),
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
                    url: this.appHttp.adornAppUrl(`borrowBooks`),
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
