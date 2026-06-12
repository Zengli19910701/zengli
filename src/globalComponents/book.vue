<template>
    <div>
        <el-dialog
                :title="isInserting ? '新增':'修改'"
                :close-on-click-modal="false"
                append-to-body
                width="1000px"
                :visible.sync="visible">
            <el-form :model="dataForm" ref="dataForm" label-width="80px">
                <el-row :gutter="20">
                    <el-col :span="8">
                        <el-form-item label="申请人" prop="borrowUserName">
                            <el-input v-model="dataForm.borrowUserName" :readonly="true" size="medium"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="申请部门" prop="borrowDepName">
                            <el-input v-model="dataForm.borrowDepName" size="medium"
                                      :readonly="true"></el-input>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="申请时间" prop="applyTime">
                            <el-date-picker v-model="dataForm.applyTime" size="medium" type="date"
                                            format="yyyy-MM-dd"
                                            value-format="yyyy-MM-dd"></el-date-picker>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="20">
                    <el-col :span="8">
                        <el-form-item label="借阅用途" prop="bookNames">
                            <el-select v-model="dataForm.lendingPurpose" placeholder="请选择">
                                <el-option
                                        v-for="item in lendingPurposeList"
                                        :key="item.value"
                                        :label="item.label"
                                        :value="item.value"
                                        :disabled="item.disabled">
                                </el-option>
                            </el-select>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="接收人" prop="manageUserName">
                            <el-input v-model="dataForm.manageUserName" size="medium" :readonly="true">
                                <el-button slot="append" @click="selectUserHandler"
                                           icon="el-icon-s-custom"></el-button>
                            </el-input>
                            <select-user-for-secret-level ref="selectUserForSecretLevel" :isSingle="true" :height="600"
                                                          :title="'选择用户'"
                                                          @submit="selectResultUserHandler"
                                                          :importData="manageUserImportData"></select-user-for-secret-level>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="接收部门" prop="manageDepName">
                            <el-input v-model="dataForm.manageDepName" size="medium" :readonly="true">
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="20">
                    <el-col :span="16">
                        <el-form-item label="借阅书籍" prop="bookNames">
                            <el-input v-model="dataForm.bookNames" size="medium" :readonly="true">
                                <el-button slot="append" @click="getBookHandler" icon="el-icon-edit"></el-button>
                            </el-input>
                            <select-book ref="selectBook"
                                         :enableMultiSelect="true" :height="600"
                                         :title="'选择书籍'"
                                         @submit="selectResultBookHandler"
                                         :importData="bookImportData"></select-book>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="数字Demo" prop="numberValue">
                            <el-input-number v-model="dataForm.numberValue" :min="1"></el-input-number>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="20">
                    <el-col :span="16">
                        <el-form-item label="复选Demo">
                            <el-checkbox-group v-model="checkBoxList" @change="handleCheckedCitiesChange">
                                <el-checkbox v-for="city in cities" :label="city" :key="city">{{city}}</el-checkbox>
                            </el-checkbox-group>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="单选Demo">
                            <el-radio-group v-model="dataForm.radioValue">
                                <el-radio :label="3">备选项3</el-radio>
                                <el-radio :label="6">备选项6</el-radio>
                            </el-radio-group>
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="20">
                    <el-col :span="8">
                        <el-form-item label="选择权限" prop="authName">
                            <el-input v-model="dataForm.authName">
                                <el-button slot="append" @click="selectAuthHandler"
                                           icon="el-icon-search"></el-button>
                            </el-input>
                            <select-auth ref="selectAuth" @submit="getAuthInfo"></select-auth>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="选择角色" prop="roleName">
                            <el-input v-model="dataForm.roleName">
                                <el-button slot="append" @click="selectRoleHandler"
                                           icon="el-icon-search"></el-button>
                            </el-input>
                            <select-role ref="selectRole" :title="'选择角色'" :appId="appId" :enableMultiSelect="false"
                                         @submit="selectRoleResultHandler"></select-role>
                        </el-form-item>
                    </el-col>
                    <el-col :span="8">
                        <el-form-item label="附件使用">
                            <file-uploader
                                    :configuration-key="'test-file2'"
                                    :form-id="formId1"
                                    :allow-upload="true"
                                    :allow-delete="true"
                                    :allow-download="true"
                            />
                        </el-form-item>
                    </el-col>
                </el-row>
                <el-row :gutter="20">
                    <el-col :span="24">
                        <el-form-item label="借阅原因" prop="remark">
                            <el-input type="textarea" v-model="dataForm.remark" placeholder="借阅原因"
                                      :rows="4"></el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
      <span slot="footer" class="dialog-footer">
          <el-button @click="visible = false">取消</el-button>
          <el-button type="primary" @click="dataFormSubmit()">确定</el-button>
      </span>
        </el-dialog>
    </div>
</template>

<script>
    import selectUserForSecretLevel from '@/platform/common/components/select/SelectUserForSecretLevel.vue'
    import selectBook from '@/testapp/bookManage/components/SelectBook.vue'
    import selectAuth from '@/platform/common/components/selectAuth'
    import selectRole from '@/platform/common/components/select/SelectRole'
    import fileUploader from '@/platform/common/components/uploader/FileUploader'

    export default {
        name: "AddOrUpdBorrowBook",
        data() {
            return {
                //message实例容器  用于关闭上一个message
                messageBox: null,
                isInserting: true,
                visible: false,
                dataForm: {
                    id: '',
                    borrowUserId: '',
                    borrowUserName: '',
                    remark: '',
                    manageUserId: '',
                    manageUserName: '',
                    borrowDepId: '',
                    borrowDepName: '',
                    manageDepId: '',
                    manageDepName: '',
                    applyTime: '',
                    flowCode: '',
                    nodeName: '',
                    bookIds: '',
                    bookNames: '',

                    lendingPurpose: '',
                    checkboxValue: '',
                    radioValue: '',
                    numberValue: 0,
                    authId: '',
                    authName: '',
                    roleId: '',
                    roleName: '',
                    fileId: '',
                    fileName: ''
                },
                borrowUserImportData: [],
                manageUserImportData: [],
                bookImportData: [],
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
                cities: ['上海', '北京', '广州', '深圳', '连云港', '大连'],
                appId: '',
                formId1: '',
                userInfo: '',

            }
        },
        created() {
            this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'))
        },
        components: {
            selectUserForSecretLevel,
            selectBook,
            selectAuth,
            selectRole,
            fileUploader
        },
        methods: {
            showDialog(id) {
                // 重置表单
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.appId = this.$cookie.get("appName")
                this.isInserting = id === ''
                this.visible = true
                // 新增
                if (this.isInserting) {
                    this.dataForm.id = this.getUuid()
                    this.dataForm.borrowUserId = this.userInfo.user.id
                    this.dataForm.borrowUserName = this.userInfo.user.realName
                    this.dataForm.remark = ''
                    this.dataForm.manageUserId = ''
                    this.dataForm.manageUserName = ''

                    this.dataForm.manageDepId = ''
                    this.dataForm.manageDepName = ''
                    this.dataForm.applyTime = ''
                    this.dataForm.flowCode = 'borrowBookApplication'
                    this.dataForm.nodeName = ''
                    this.dataForm.bookIds = ''
                    this.dataForm.bookNames = ''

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

                } else {
                    // 修改
                    this.appHttp({
                        url: this.appHttp.adornAppUrl(`borrowBooks/${id}`),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm = data.instance
                        }
                    }).catch(() => {
                    })
                }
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
            selectUserHandler() {
                this.$refs.selectUserForSecretLevel.init()
            },
            selectResultUserHandler(data) {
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
            getBookHandler() {
                this.$refs.selectBook.init(this.bookImportData)
            },
            selectResultBookHandler(data) {
                this.bookImportData = data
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
            dataFormSubmit() {
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.appHttp({
                            url: this.appHttp.adornAppUrl(`bpm/createFlowIntanceByCode`),
                            method: 'post',
                            data: this.appHttp.adornData({
                                'code': this.dataForm.flowCode,
                                'businessKey': this.dataForm.id
                            })
                        }).then((result) => {
                            if (result.data.code === 40000) {
                                this.appHttp({
                                    url: this.appHttp.adornAppUrl(`borrowBooks/add/borrowBook`),
                                    // method: this.isInserting ? 'post' : 'put',
                                    method: 'post',
                                    data: this.appHttp.adornData(this.dataForm)
                                }).then(({data}) => {
                                    this.visible = false
                                    this.$router.createDynamicRoute({
                                        //路由名称
                                        name: result.data.tasks[0].id,
                                        //路由地址
                                        path: result.data.tasks[0].id,
                                        //引用组件地址
                                        url: 'platform/common/components/ProcessShell.vue',
                                        //标签页 title
                                        title: '借书申请' + '-' + result.data.flow.startTime.substring(0, 10),
                                    }, {formId: this.dataForm.id, flowCode: this.dataForm.flowCode})
                                })
                            } else {
                                this.messageBox && this.messageBox.close();
                                this.messageBox = this.$message.error(result.data.msg)
                            }
                        })

                    }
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
            }
        }
    }
</script>

<style scoped>

</style>
