<template>
    <article class="sub-page parent-dom">
        <el-row>
            <el-col :span="24">
                <el-card class="box-card">
                    <div slot="header" class="clearfix">
                        <el-row slot="header">
                            <el-col :span="24" class="header-right">
                                <el-tooltip class="item"
                                            effect="dark" content="新增" placement="top-start">
                                    <el-button type="success" icon="el-icon-plus"
                                               @click="addHandler()"></el-button>
                                </el-tooltip>
                                <el-tooltip class="item"
                                            effect="dark" content="批量删除" placement="top-start">
                                    <el-button type="danger" icon="el-icon-delete"
                                               :disabled="dataListSelections.length <= 0"
                                               @click="deleteHandle()"></el-button>
                                </el-tooltip>
                                <el-tooltip class="item"
                                            effect="dark" content="启用规则" placement="top-start">
                                    <el-button type="info" icon="fa fa-check"
                                               :disabled="dataListSelections.length <= 0"
                                               @click="enableRuleHandler()"></el-button>
                                </el-tooltip>
                                <el-tooltip class="item"
                                            effect="dark" content="禁用规则" placement="top-start">
                                    <el-button type="info" icon="fa fa-times"
                                               :disabled="dataListSelections.length <= 0"
                                               @click="disableRuleHandler()"></el-button>
                                </el-tooltip>
                            </el-col>
                        </el-row>
                    </div>
                    <div class="text item">
                        <el-table
                                :data="dataList"
                                border
                                v-loading="dataListLoading"
                                @selection-change="selectionChangeHandle"
                                style="width: 100%;">
                            <el-table-column
                                    type="selection"
                                    header-align="center"
                                    align="center"
                                    width="50">
                            </el-table-column>
                            <el-table-column
                                    prop="id"
                                    v-if="false">
                            </el-table-column>
                            <el-table-column
                                    header-align="center"
                                    align="center"
                                    width="150"
                                    label="状态">
                                <template slot-scope="scope">
                                    <el-tag v-if="scope.row.enabled === 0" size="small" type="warning"
                                    >禁用
                                    </el-tag>
                                    <el-tag v-else-if="scope.row.enabled === 1" size="small" type="success"
                                    >启用
                                    </el-tag>
                                </template>
                            </el-table-column>
                            <el-table-column
                                    header-align="left"
                                    align="left"
                                    label="工作名称">
                                <template slot-scope="scope">
                                    <p class="key-name">
                                        {{ scope.row.flowName }}
                                    </p>
                                </template>
                            </el-table-column>
                            <el-table-column
                                    prop="agentUserName"
                                    header-align="center"
                                    align="center"
                                    label="委托人"
                                    width="300">
                            </el-table-column>
                            <el-table-column
                                    header-align="center"
                                    align="center"
                                    label="有效期"
                                    width="250">
                                <template slot-scope="scope">
                                    {{ getEffectiveTime(scope.row.beginTime,scope.row.endTime) }}
                                </template>
                            </el-table-column>
                        </el-table>
                        <el-pagination
                                :background="true"
                                @size-change="sizeChangeHandle"
                                @current-change="currentChangeHandle"
                                :current-page="pageIndex"
                                :page-sizes="[10, 20, 50, 100]"
                                :page-size="pageSize"
                                :total="totalPage"
                                layout="total, sizes, prev, pager, next, jumper">
                        </el-pagination>
                    </div>
                </el-card>
            </el-col>
        </el-row>
        <el-dialog
                title="新增"
                :close-on-click-modal="false"
                :visible.sync="showAddDialog"
                width="700px"
                append-to-body>
            <el-form :model="dataForm" ref="dataForm" :rules="rules" label-width="110px">
                <el-row>
                    <el-col :span="24">
                        <el-form-item label="要委托的工作" prop="flowName">
                            <flow-selection-tree style="margin-right: 10px"
                                                 ref="treeInput"
                                                 size="small"
                                                 width="100%"
                                                 :treeInputWidth="400"
                                                 :treeData="menuList"
                                                 @listenToChildEvent="getFlowName">
                            </flow-selection-tree>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="是否启用" prop="enabled">
                            <el-switch
                                    v-model="dataForm.enabled"
                                    active-color="#13ce66"
                                    inactive-color="#c4c4c4"
                                    :active-value="1"
                                    :inactive-value="0">
                            </el-switch>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="有效期起始">
                            <el-col :span="4">
                                <el-switch
                                        v-model="dataForm.beginTimeFlag"
                                        active-color="#13ce66"
                                        inactive-color="#c4c4c4"
                                        :active-value="1"
                                        :inactive-value="0"
                                        style="margin-right: 5px">
                                </el-switch>
                                不限
                            </el-col>
                            <el-col :span="8" v-if="dataForm.beginTimeFlag===0">
                                <el-date-picker
                                        v-model="dataForm.beginTime"
                                        type="date"
                                        placeholder="选择日期"
                                        format="yyyy-MM-dd"
                                        value-format="yyyy-MM-dd HH:mm:ss">
                                </el-date-picker>
                            </el-col>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="有效期结束">
                            <el-col :span="4">
                                <el-switch
                                        v-model="dataForm.endTimeFlag"
                                        active-color="#13ce66"
                                        inactive-color="#c4c4c4"
                                        :active-value="1"
                                        :inactive-value="0"
                                        style="margin-right: 5px">
                                </el-switch>
                                不限
                            </el-col>
                            <el-col :span="8" v-if="dataForm.endTimeFlag===0">
                                <el-date-picker
                                        v-model="dataForm.endTime"
                                        type="date"
                                        placeholder="选择日期"
                                        format="yyyy-MM-dd"
                                        value-format="yyyy-MM-dd HH:mm:ss">
                                </el-date-picker>
                            </el-col>
                        </el-form-item>
                    </el-col>
                    <el-col :span="24">
                        <el-form-item label="受委托人" prop="agentUserName">
                            <el-input v-model="dataForm.agentUserName" :readonly="true" placeholder="请选择受委托人">
                                <el-button slot="append" @click="selectUserHandler" icon="el-icon-edit"/>
                            </el-input>
                        </el-form-item>
                    </el-col>
                </el-row>
            </el-form>
            <select-user-for-all ref="selectUserForAll2" :title="'选择人员'"
                                 :isSingle="true"
                                 :isDataFromApi="true"
                                 @submit="getSelectUserForAll2">
            </select-user-for-all>
            <span slot="footer" class="dialog-footer">
                <el-button @click="showAddDialog = false">取消</el-button>
                <el-button type="primary" @click="dataFormSubmit()" :disabled="isSubmitDisable">确定</el-button>
            </span>
        </el-dialog>
    </article>
</template>

<script>
    import flowSelectionTree from './flowSelectionTree'
    import selectUserForAll from './select/SelectUserForSecretLevel'

    export default {
        name: "flowAgent",
        data() {
            return {
                //message实例容器  用于关闭上一个message
                messageBox: null,

                //表格数据
                dataList: [],
                dataListLoading: false,

                //当前页面索引
                pageIndex: 1,
                //当前页显示多少条
                pageSize: 10,
                //总页数
                totalPage: 0,

                dataListSelections: [],


                showAddDialog: false,
                dataForm: {
                    beginTime: '',
                    beginTimeFlag: 1,
                    endTime: '',
                    endTimeFlag: 1,
                    enabled: 1,
                    flowId: '',
                    flowType: '',
                    flowName: '',
                    agentUserId: '',
                    agentUserName: '',
                    appId: ''
                },
                rules: {
                    flowName: [
                        {required: true, message: '工作名称不能为空', trigger: 'change'}
                    ],
                    agentUserName: [
                        {required: true, message: '受委托人不能为空', trigger: 'change'}
                    ],
                },
                menuList: [],
                //表单重复提交
                isSubmitDisable: false,
            }
        },
        created() {
            this.getFlowAgentList()
        },
        components: {
            flowSelectionTree,
            selectUserForAll
        },
        methods: {
            getEffectiveTime(beginTime, endTime) {
                let str = ''
                if (beginTime === null || beginTime === undefined || beginTime === '') {
                    if (endTime === null || endTime === undefined || endTime === '') {
                        str = '一直有效'
                    } else {
                        str = '结束于' + endTime.replace(' 00:00:00', '')
                    }
                } else {
                    if (endTime === null || endTime === undefined || endTime === '') {
                        str = '开始于' + beginTime.replace(' 00:00:00', '')
                    } else {
                        str = beginTime.replace(' 00:00:00', '') + '至' + endTime.replace(' 00:00:00', '')
                    }
                }
                return str
            },
            getFlowAgentList() {
                this.dataListLoading = true
                this.$http({
                    url: this.$http.adornWorkFlowUrl('/'+this.$cookie.get('appName')+'/wfdFlowAgents'),
                    method: 'get',
                    params: this.$http.adornParams({
                        'current': this.pageIndex,
                        'size': this.pageSize
                    })
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        if (data.page.records.length > 0) {
                            this.dataList = data.page.records
                            this.totalPage = data.page.total
                        } else {
                            this.dataList = []
                            if (this.pageIndex > 1) {
                                this.pageIndex--
                                this.getFlowAgentList()
                            }
                        }
                        this.dataListLoading = false
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }

                })
            },
            deleteHandle() {
                let ids = this.dataListSelections.map(item => {
                    return item.id
                })
                this.$confirm(`确定要删除选中项吗？`, '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    type: 'warning'
                }).then(() => {
                    this.$http({
                        url: this.$http.adornWorkFlowUrl('/'+this.$cookie.get('appName')+'/wfdFlowAgents'),
                        method: 'delete',
                        data: this.$http.adornData(ids)
                    }).then(({data}) => {
                        if (data && data.code === 40000) {
                            this.getFlowAgentList()
                            this.messageBox && this.messageBox.close();
                            this.messageBox = this.$message({
                                message: data.msg,
                                type: 'success',
                                duration: 1500
                            })
                        } else {
                            this.messageBox && this.messageBox.close();
                            this.messageBox = this.$message.error(data.msg)
                        }
                    })
                }).catch(() => {
                })
            },
            enableRuleHandler() {
                let ids = this.dataListSelections.map(item => {
                    return item.id
                })
                this.$http({
                    url: this.$http.adornWorkFlowUrl('/'+this.$cookie.get('appName')+'/wfdFlowAgents/enableRule'),
                    method: 'post',
                    data: this.$http.adornData(ids)
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.getFlowAgentList()
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message({
                            message: data.msg,
                            type: 'success',
                            duration: 1500
                        })
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                })
            },
            disableRuleHandler() {
                let ids = this.dataListSelections.map(item => {
                    return item.id
                })
                this.$http({
                    url: this.$http.adornWorkFlowUrl('/'+this.$cookie.get('appName')+'/wfdFlowAgents/disableRule'),
                    method: 'post',
                    data: this.$http.adornData(ids)
                }).then(({data}) => {
                    if (data && data.code === 40000) {
                        this.getFlowAgentList()
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message({
                            message: data.msg,
                            type: 'success',
                            duration: 1500
                        })
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                })
            },
            // 多选
            selectionChangeHandle(val) {
                this.dataListSelections = val
            },
            // 每页数
            sizeChangeHandle(val) {
                this.pageSize = val
                this.pageIndex = 1;
                this.getFlowAgentList()
            },
            // 分页空间 当前页改变 触发事件方法
            currentChangeHandle(val) {
                this.pageIndex = val
                this.getFlowAgentList()
            },

            addHandler() {
                this.showAddDialog = true
                // 重置表单
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.dataForm.beginTime = ''
                this.dataForm.beginTimeFlag = 1
                this.dataForm.endTime = ''
                this.dataForm.endTimeFlag = 1
                this.dataForm.enabled = 1
                this.dataForm.flowId = ''
                this.dataForm.flowName = ''
                this.dataForm.flowType = ''
                this.dataForm.agentUserId = ''
                this.dataForm.agentUserName = ''
                this.dataForm.appId = this.$cookie.get('appName')
                this.getMenuList()
            },
            getMenuList() {
                this.menuList = []
                this.menuList.push({
                    name: '所有流程', id: '0', type: 'parentNode', children: []
                })
                this.$http({
                    url: this.$http.adornWorkFlowUrl(this.dataForm.appId+'/wfdFlowCategorys/list/all', true),
                    method: 'get',
                    params: this.$http.adornParams({
                        'app_id': this.dataForm.appId
                    })
                }).then((response) => {
                    if (response.data && response.data.code === 40000) {
                        let list = response.data.list
                        if (list.length > 0) {
                            for (let i = 0; i < list.length; i++) {
                                this.menuList[0].children.push({
                                    name: list[i].name,
                                    id: list[i].id,
                                    type: 'categoryNode',
                                    children: []
                                })
                                this.getFlowList(list[i].id, i)
                            }
                        }
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                }).catch(() => {
                })
            },
            getFlowList(categoryId, i) {
                this.$http({
                    url: this.$http.adornWorkFlowUrl(this.dataForm.appId+'/wfdFlows/list/all', true),
                    method: 'get',
                    params: this.$http.adornParams({
                        'category_id': categoryId
                    })
                }).then((response) => {
                    if (response.data && response.data.code === 40000) {
                        let list = response.data.list
                        if (list.length > 0) {
                            for (let j = 0; j < list.length; j++) {
                                this.menuList[0].children[i].children.push({
                                    name: list[j].name,
                                    id: list[j].id,
                                    type: 'childNode',
                                    children: []
                                })
                            }
                        }
                    } else {
                        this.messageBox && this.messageBox.close();
                        this.messageBox = this.$message.error(data.msg)
                    }
                }).catch(() => {
                })
            },
            getFlowName(data) {
                this.dataForm.flowName = data.flowName
                this.dataForm.flowId = data.flowId
                this.dataForm.flowType = data.flowType
            },
            selectUserHandler() {
                this.$nextTick(() => {
                    this.$refs.selectUserForAll2.init()
                });
            },
            getSelectUserForAll2(data) {
                this.dataForm.agentUserId = data[0].id
                this.dataForm.agentUserName = data[0].name
            },
            dataFormSubmit(){
                this.isSubmitDisable = true
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.$http({
                            url: this.$http.adornWorkFlowUrl('/'+this.dataForm.appId+'/wfdFlowAgents/save/flowAgent'),
                            method: 'post',
                            data: this.$http.adornData(this.dataForm)
                        }).then(({data}) => {
                            if (data && data.code === 40000) {
                                this.messageBox && this.messageBox.close();
                                this.messageBox = this.$message({
                                    message: '操作成功',
                                    type: 'success',
                                    duration: 1500,
                                    onClose: () => {
                                    }
                                });
                                this.showAddDialog = false
                                this.getFlowAgentList()
                            } else {
                                this.messageBox && this.messageBox.close();
                                this.messageBox = this.$message.error(data.msg)
                            }
                        })
                    }
                })
                setTimeout(() => {
                    this.isSubmitDisable = false
                }, 500)
            }
        }
    }
</script>

<style scoped>

</style>
