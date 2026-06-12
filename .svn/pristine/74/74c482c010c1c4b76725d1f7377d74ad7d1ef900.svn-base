<template>
    <el-form :model="dataForm"
             :rules="dataRule"
             ref="dataForm"
             size="small"
             label-width="100px"
             style="padding-top: 15px">
        <el-row :gutter="20">
            <el-col :span="6">
                <el-form-item label="申请人"
                              prop="username">
                    <workflow-input v-model="dataForm.username"
                                    :readonly="true">
                    </workflow-input>
                </el-form-item>
            </el-col>
            <el-col :span="6">
                <el-form-item label="申请部门"
                              prop="sqdepm">
                    <workflow-input v-model="dataForm.sqdepm"
                                    :readonly="true">
                    </workflow-input>
                </el-form-item>
            </el-col>
            <el-col :span="6">
                <el-form-item label="申请时间"
                              prop="applytime">
                    <workflow-date-picker v-model="dataForm.applytime"
                                          type="date"
                                          format="yyyy-MM-dd HH:mm:ss"
                                          value-format="yyyy-MM-dd HH:mm:ss"
                                          :readonly="true">
                    </workflow-date-picker>
                </el-form-item>
            </el-col>
            <el-col :span="6">
                <el-form-item label="生产批号"
                              prop="olcodice">
                    <workflow-input v-model="dataForm.olcodice"
                                    :readonly="true">
                    </workflow-input>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row :gutter="20">
            <el-col :span="6">
                <el-form-item label="工号名称"
                              prop="projectname">
                    <workflow-input v-model="dataForm.projectname"
                                    :readonly="true"
                                    placeholder="点击选择工号"
                                    @click.native="getProject()">
                    </workflow-input>
                </el-form-item>
            </el-col>
            <el-col :span="6">
                <el-form-item label="零件图号"
                              prop="arcodice">
                    <workflow-input v-model="dataForm.arcodice"
                                    :readonly="true">
                    </workflow-input>
                </el-form-item>
            </el-col>
            <el-col :span="6">
                <el-form-item label="零件名称"
                              prop="ardesart">
                    <workflow-input v-model="dataForm.ardesart"
                                    :readonly="true">
                    </workflow-input>
                </el-form-item>
            </el-col>
            <el-col :span="6">
                <el-form-item label="BOM序号"
                              prop="bomorder">
                    <workflow-input v-model="dataForm.bomorder"
                                    :readonly="true">
                    </workflow-input>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row :gutter="20">
            <el-col :span="24">
                <el-form-item label="变更原因"
                              prop="changereason">
                    <workflow-input v-model="dataForm.changereason"
                                    type="textarea"
                                    :rows="4">
                    </workflow-input>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row :gutter="20">
            <el-col :span="24">
                <el-form-item label="变更内容"
                              prop="changecontent">
                    <workflow-input v-model="dataForm.changecontent"
                                    type="textarea"
                                    :rows="4">
                    </workflow-input>
                </el-form-item>
            </el-col>
        </el-row>
        <el-row>
            <div>
                <!-- 工号选择弹窗-->
                <select-projectbg ref="selectProjectbg" @selectProjectbg="setProjectName"></select-projectbg>
            </div>
        </el-row>
        <el-row>
            <vxe-button title="新增" type="primary"  @click="addHandle()"  v-show="dealStatus" style="margin-bottom: 5px;margin-left: 15px;"
            icon="vxe-icon--plus">新增工艺
        </vxe-button>
        </el-row>
        <el-row>
            <div>
                <!-- 弹窗，新增/修改-->
                <add-temp-gxinfo ref="addTempGxinfo" @refreshDataList="getDataList"></add-temp-gxinfo>
                <update-temp-gxinfo ref="updateTempGxinfo" @refreshDataList="getDataList"></update-temp-gxinfo>
                <vxe-table
                    style="margin-left: 1%;margin-right: 1%"
                    align="center"
                    size="mini"
                    show-overflow
                    export-config
                    highlight-current-row
                    highlight-current-column
                    resizable
                    row-key
                    border
                    :loading="dataListLoading"
                    :data="dataList">
                    <vxe-table-column
                        fixed="left"
                        header-align="center"
                        width="90"
                        title="操作">
                    <template slot-scope="scope">
                        <el-button
                            size="mini"
                            type="text"
                            title="编辑"
                            v-if="dealStatus == true"
                            @click="UpdateHandle(scope.row)">
                            编辑
                        </el-button>
                        <el-button
                            size="mini"
                            type="text"
                            title="删除"
                            v-if="scope.row.edittype =='新增' && dealStatus == true "
                            @click="deleteHandle(true,scope.row.id,scope.row.oldworkcenter)">删除
                        </el-button>
                    </template>
                    </vxe-table-column>
                    <vxe-table-column 
                        type="seq" 
                        title="序号" 
                        width="60">
                    </vxe-table-column>
                    <vxe-table-column 
                        field="newwpseq" 
                        title="工序号（新）">
                    </vxe-table-column>
                    <vxe-table-column 
                        field="wpseq" 
                        title="工序号(旧)">
                    </vxe-table-column>
                    <vxe-table-column 
                        field="newoperationname" 
                        title="工序名称(新)">
                    </vxe-table-column>
                    <vxe-table-column 
                        field="operationname" 
                        title="工序名称（旧）">
                    </vxe-table-column>
                    <vxe-table-column 
                        field="newworkcentername" 
                        title="工作中心(新)">
                    </vxe-table-column>
                    <vxe-table-column
                        field="oldworkcentername"
                        title="工作中心（旧）">
                    </vxe-table-column>
                    <vxe-table-column 
                        field="newdegs" 
                        title="定额工时(新)">
                    </vxe-table-column>
                    <vxe-table-column
                        field="degs"
                        title="定额工时（旧）">
                    </vxe-table-column>
                    <vxe-table-column 
                        field="currentflag"
                        title="当前工序状态">
                        <template slot-scope="scope">
                            <el-tag v-if="scope.row.currentflag === '05'">未计划</el-tag>
                            <el-tag v-if="scope.row.currentflag === '10'">已计划</el-tag>
                            <el-tag v-if="scope.row.currentflag === '15'">已派工</el-tag>
                            <el-tag v-if="scope.row.currentflag === '20'">已领取</el-tag>
                            <el-tag v-if="scope.row.currentflag === '23'">暂停</el-tag>
                            <el-tag v-if="scope.row.currentflag === '25'">加工开始</el-tag>
                            <el-tag v-if="scope.row.currentflag === '30'">提交首检</el-tag>
                            <el-tag v-if="scope.row.currentflag === '35'">首检不通过</el-tag>
                            <el-tag v-if="scope.row.currentflag === '40'">首检通过</el-tag>
                            <el-tag v-if="scope.row.currentflag === '45'">提交专检</el-tag>
                            <el-tag v-if="scope.row.currentflag === '48'">正在专检</el-tag>
                            <el-tag v-if="scope.row.currentflag === '50'">任务完成</el-tag>
                          </template>
                    </vxe-table-column>
                    <vxe-table-column 
                        field="edittype" 
                        title="修改类型">
                        <template slot-scope="scope">
                            <label v-if="scope.row.edittype === '未变更'">未变更</label>
                            <el-tag v-if="scope.row.edittype === '新增'" style="background: yellow;">新增</el-tag>
                            <el-tag v-if="scope.row.edittype === '修改'" style="background: yellow;">修改</el-tag>
                        </template>
                    </vxe-table-column>
                </vxe-table>
                <vxe-pager
                        perfect
                        size="small"
                        :current-page="current"
                        :page-size="size"
                        :total="total"
                        :layouts="['PrevPage','JumpNumber','NextPage','FullJump','Sizes','Total',]"
                        @page-change="currentChangeHandle"
                ></vxe-pager>
            </div>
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
    import addTempGxinfo from './FlowTempChange/AddTempGxinfo'
    import updateTempGxinfo from './FlowTempChange/UpdateTempGxinfo'
    import selectProjectbg from './FlowTempChange/selectProjectbg'
    import Utils from "@/utils.js";

    export default {
        name: "TectempChange",
        data() {
            return {
                importData: [],
                params:{
                    olCodice: '',
                    projectname: '',
                    arcodice: '',
                    ardesart: '',
                    bomorder: ''
                },
                current: 1,
                search:"",
                dealStatus:false,
                size: 10,
                total: 0,
                dataRule: {
                    sortIndex: [
                        {required: true, message: '序号不能为空', trigger: 'blur'}
                    ]
                },
                messageBox: null,
                dataForm: {
                    id: '',
                    userId: '',
                    username: '',
                    olcodice: '',
                    projectname: '',
                    arcodice: '',
                    ardesart: '',
                    bomorder: '',
                    changereason: '',
                    changecontent: '',
                    sqdepm: '',
                    flowcode: '',
                    applytime: ''
                },
                nodename:'',
                dataList: [],
                userInfo: '',
                appId: '',
                formId: "",
                dataListSelections: [],
                dataListLoading: false,
                addFlg: 0,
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
            fileUploader,
            addTempGxinfo,
            updateTempGxinfo,
            selectProjectbg
        },
        mounted() {
            // this.processShell.createButton({
            //     name: '测试按钮',
            //     type: 'warning',
            //     eventName: 'testBtn',
            //     operations: ['update']
            // });
            this.processShell.$on("beforeSave", this.dataFormSubmit);
            this.processShell.$on("beforeUpdate", this.dataFormSubmit);
            this.processShell.$on("beforeHandOver", this.beforeHandOver);
            this.processShell.$on("beforeUpdate", this.beforeUpdate);
        },
        created() {
            //接收路由传递参数
            if(this.$router.currentRoute.params.params != null){
                this.params = this.$router.currentRoute.params.params;
            }
            this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'))
            this.appId = this.$cookie.get("appName");
            this.init()
        },
        methods: {

             // 新增
            addHandle() {
                this.$nextTick(() => {
                    this.$refs.addTempGxinfo.init(this.formId,this.dataList)
                })
            },

            //修改
            UpdateHandle(val) {
                if(val != undefined){
                    if(val.currentflag > 20){
                        this.$message.warning("工序已领工，不允许编辑!");
                        return;
                    }
                }
                this.$nextTick(() => {
                    this.$refs.updateTempGxinfo.init(val,this.formId,this.dataList)
                })
            },

            //工号弹窗
            getProject(){
                if(this.nodename.includes('工艺中心','特种工艺所','军品中心','民品中心')  || this.nodename == '发起人' ||this.nodename == '' ){
                    this.$refs.selectProjectbg.open();
                }
            },

            //获取工号信息赋值
            setProjectName(val){
                
                this.dataForm.projectname = val.projectname;
                this.dataForm.olcodice = val.olCodice;
                this.dataForm.ardesart = val.ardesart;
                this.dataForm.arcodice = val.arCodice;
                this.dataForm.bomorder = val.bomorder;
            },

            /**
             * 删除方法
             * @param {Boolean} isAloneDelete 删除类型: 是否是单条删除
             * @param {String} id isAloneDelete为true的情况下使用
             * @param {Boolean} userName isAloneDelete为true的情况下使用
             * */
            deleteHandle(isAloneDelete, id, name) {
            let ids = isAloneDelete ? [id] : this.dataListSelectionsId
            let names = isAloneDelete ? [name] : this.dataListSelectionsName
            this.$confirm('p', '提示', {
                message: `
                                <p style="word-wrap:break-word">
                                确认删除该新增工序信息?
                                </p>
                            `,
                dangerouslyUseHTMLString: true,
                confirmButtonText: '确定',
                cancelButtonText: '取消',
                type: 'warning'
            }).then(() => {
                this.appHttp({
                url: this.appHttp.adornAppUrl('/TecTempChanGxzb'),
                method: 'delete',
                data: this.appHttp.adornParams(ids)
                }).then(result => {
                    let data = result.data
                    if (data && data.code === 40000) {
                        this.messageBox && this.messageBox.close()
                        this.messageBox = this.$message({
                        message: '操作成功',
                        type: 'success',
                        onClose: () => {
                        }
                    })
                    this.getDataList()
                } else {
                    this.messageBox && this.messageBox.close()
                    this.messageBox = this.$message.error(data.msg)
                    }
                })
              }).catch(() => {
                })
            },

            init() {
                //订单信息初始化
                if(this.params != ""){
                    this.dataForm.olcodice = this.params.olCodice;
                    this.dataForm.projectname = this.params.projectname;
                    this.dataForm.arcodice = this.params.arcodice;
                    this.dataForm.ardesart = this.params.ardesart;
                    this.dataForm.bomorder = this.params.bomorder;
                }
                let formId = this.processShell.nodeInfo.flow.businessKey;
                if (formId != undefined && formId != null && formId != '') {
                    this.addFlg = 1
                    this.formId = formId
                    this.appHttp({
                        url: this.appHttp.adornAppUrl(`tecTempChanged/${this.formId}`),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm = data.instance
                            this.nodename = data.instance.nodeName

                            //根据当前节点动态渲染编辑按钮
                            debugger;
                            if(this.nodename.includes('工艺中心','特种工艺所','军品中心','民品中心')){
                                this.dealStatus = true;
                            }
                        }
                    }).catch(() => {
                        
                    })
                } else {
                    this.addFlg = 0
                    this.dataForm.id = this.getUuid()
                    this.formId = this.dataForm.id
                    this.dataForm.userId = this.userInfo.user.id
                    this.dataForm.username = this.userInfo.user.realName
                    this.dataForm.flowcode = 'TepTechChangeApplication'
                    this.dataForm.applytime = this.dateFormat()
                    this.appHttp({
                        url: this.appHttp.adornAppUrl(`tecTempChanged/getFirstDeptname/${this.userInfo.user.userName}`),
                        methods: 'get'
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.dataForm.sqdepm = data.dep
                        }
                    }).catch(() => {
                    })
                }
                this.getDataList();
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

            selectAuthHandler() {
                this.$refs.selectAuth.showDialog(this.appId)
            },

            dataFormSubmit(next) {
                if(this.dataForm.projectname == ''){
                    alert("请选择工号数据");
                    return;
                }
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        if (this.addFlg === 0) {
                            this.appHttp({
                                url: this.appHttp.adornAppUrl("tecTempChanged/add/tecTempChanged"),
                                method: 'post',
                                data: this.appHttp.adornData(this.dataForm)
                            }).then((request) => {
                                if (request.data.code === 40000) {
                                    this.processShell.reloadPage({
                                        formId: this.dataForm.id,
                                        flowCode: this.dataForm.flowcode
                                    })

                                } else {
                                    this.messageBox && this.messageBox.close();
                                    this.messageBox = this.$message.error(request.data.msg)
                                }
                            })
                        } else {
                            // 更新操作
                            this.appHttp({
                                url: this.appHttp.adornAppUrl("tecTempChanged"),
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
                // Utils.$emit("fresh");
                this.appHttp({
                    url: this.appHttp.adornAppUrl("tecTempChanged"),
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

            getDataList() {
                this.deviceData = []
                this.appHttp({
                    url: this.appHttp.adornAppUrl('/TecTempChanGxzb/getTempChangeGxzbList'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.current,
                        'size': this.size,
                        'parentid': this.formId,
                        'search': this.search
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.page !== undefined) {
                            this.dataList = data.page.records
                            this.total = data.page.total
                        } else {
                            this.dataList = []
                            this.total = 0
                        }
                    } else {
                        this.dataList = []
                    }
                    this.dataListLoading = false
                })
            },

            // 每页数
            sizeChangeHandle(val) {
                this.size = val
                this.current = 1
                this.getDataList()
            },
            //分页改变
            currentChangeHandle({type, currentPage, pageSize}) {
                if (type === "current") {
                    this.current = currentPage;
                    this.getDataList();
                } else {
                    this.sizeChangeHandle(pageSize);
                }
            },


        }
    }
</script>

<style scoped>
</style>
