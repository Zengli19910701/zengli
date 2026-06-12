<template>
    <el-dialog
            :title="'任务自检'"
            :close-on-click-modal="false"
            append-to-body
            :visible.sync="visible"
            width="900px">
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm" @keyup.enter.native="dataFormSubmit()"
                 label-width="100px">
            <el-row>
                <el-col :span="12">
                    <el-form-item label="在制件名称" prop="selfMadeName">
                        <el-input show-word-limit v-model.trim="dataForm.selfMadeName" placeholder="" disabled></el-input>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="检验工序" prop="processName">
                        <el-input show-word-limit v-model.trim="dataForm.processName" placeholder="" disabled></el-input>
                    </el-form-item>
                </el-col>
            </el-row>
            <el-row>
                <el-col :span="12">
                    <el-form-item label="检验员" prop="inspector">
                        <el-input show-word-limit v-model.trim="dataForm.inspector" placeholder="" disabled></el-input>
                    </el-form-item>
                </el-col>
                <el-col :span="12">
                    <el-form-item label="检验时间" prop="inspectTime">
                        <el-input show-word-limit v-model.trim="dataForm.recordTime" placeholder="" disabled></el-input>
                    </el-form-item>
                </el-col>
            </el-row>
        </el-form>

        <!--        <el-card shadow="never">-->
        <!--            <el-row>-->
        <!--                <el-col :span="18" style="line-height: 24px;font-size:16px">检查模块</el-col>-->
        <el-col :span="24" style="margin-top: 10px">
            <el-table :default-expand-all="true"
                      border
                      :data="dataList"
                      row-key="id"
                      style="width: 100%;">
                <el-table-column
                        prop="id"
                        v-if="false">
                </el-table-column>
                <el-table-column
                        header-align="center"
                        align="center"
                        prop="description"
                        label="描述">
                </el-table-column>
                <el-table-column
                        header-align="center"
                        align="center"
                        prop="standardContent"
                        label="检测标准及要求">
                </el-table-column>
                <el-table-column
                        header-align="center"
                        align="center"
                        prop="tools"
                        label="检测工具">
                </el-table-column>
<!--                <el-table-column-->
<!--                        header-align="center"-->
<!--                        align="center"-->
<!--                        prop="frequency"-->
<!--                        label="专检频次">-->
<!--                </el-table-column>-->
                <el-table-column prop="result" label="专检结论" width="100" show-overflow-tooltip align="center">
                    <template slot-scope="scope">
                        <el-radio-group v-if="scope.row.category==='1'" v-model="scope.row.result" @change="checkChange(scope.row)">
                            <el-radio :label="1" style="color: blue; margin-right: 0px;">✔</el-radio>
                            <el-radio :label="0" style="color: red; margin-left: 0px;">✘</el-radio>
                        </el-radio-group>
                        <el-input v-else placeholder="请输入" size="small" v-model="scope.row.result" @change="checkChange(scope.row)"></el-input>
                    </template>
                </el-table-column>
            </el-table>
            <el-pagination
                    :background="true"
                    style="text-align: right"
                    @size-change="sizeChangeHandle"
                    @current-change="currentChangeHandle"
                    :current-page="pageIndex"
                    :page-sizes="[5, 10, 15, 20]"
                    :page-size="pageSize"
                    :total="totalPage"
                    layout="total, sizes, prev, pager, next, jumper">
            </el-pagination>
        </el-col>
        <!--            </el-row>-->
        <!--        </el-card>-->
        <!--        <el-card shadow="never">-->
        <!--            <el-row>-->
        <!--                <el-col :span="18" style="line-height: 24px;font-size:16px">备注</el-col>-->
        <el-col :span="24" style="margin-top: 10px">
            <el-form :model="dataForm" :rules="dataRule" ref="dataForm" label-width="100px">
                <el-form-item label="整改备注" prop="rectificationItem">
                    <el-input type="textarea" maxlength="2000" show-word-limit v-model="dataForm.rectificationItem"
                              :rows="4"></el-input>
                </el-form-item>
            </el-form>
        </el-col>
        <!--            </el-row>-->
        <!--        </el-card>-->
        <span slot="footer" class="dialog-footer">
            <el-button size="larger" type="primary" @click="pass()">通过</el-button>
            <el-button size="larger" type="primary" @click="fail()">不通过</el-button>
            <el-button size="larger" type="primary" @click="unQualified()">不合格</el-button>
            <el-button size="larger" @click="visible = false">关闭</el-button>
      </span>
    </el-dialog>
</template>

<script>
    import {formatDate} from "element-ui/lib/utils/date-util";

    export default {
        name: "CheckSelf",
        data() {
            return {
                visible: false,
                isInserting: true,
                currentAppId: '',
                tid: '',
                dataForm: {
                    id: '',
                    selfMadeName: '',
                    processName: '',
                    inspector: '',
                    inspectTime: '',
                    rectificationItem: ''
                },
                dataRule: {
                    templateId: [
                        {required: true, message: '消息模板标识不能为空', trigger: 'blur'},
                    ],
                },
                dataList: [],
                dataListLoading: false,
                //当前页面索引
                pageIndex: 1,
                //当前页显示多少条
                pageSize: 5,
                //总页数
                totalPage: 0,
                userInfo: ''
            }
        },
        components: {},
        created() {

        },
        methods: {
            // 每页数
            sizeChangeHandle(val) {
                this.pageSize = val
                this.pageIndex = 1;
                this.getCheckItems()
            },
            // 当前页
            currentChangeHandle(val) {
                this.pageIndex = val
                this.getCheckItems()
            },
            init(row) {
                this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'))
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.isInserting = row.id === ''
                this.visible = true
                if (row) {
                    this.dataForm.id = row.id
                    this.dataForm.inspector = this.userInfo.user.userName
                    this.dataForm.selfMadeName = row.selfMadeName
                    this.dataForm.processName = row.processName
                    this.dataForm.recordTime = formatDate(new Date(), 'yyyy-MM-dd hh:mm')
                }

                this.getCheckItems();
            },

            checkChange(result){
                this.dataList.find(x=>x.id===result.id).result=result.result
            },

            pass() {
                this.check('通过')
            },
            fail() {
                this.check('不通过')
            },
            unQualified() {
                this.check('不合格')
            },

            check(inspectionResult) {
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.$http({
                            url: this.appHttp.adornAppUrl(`/operatorFinish/check`),
                            method: 'post',
                            data:this.appHttp.adornData({
                                'qmsInspectionSheet':JSON.stringify({
                                    'id':'',
                                    'taskId':this.dataForm.id,
                                    'recordTime':this.dataForm.recordTime,
                                    'inspectorId':this.userInfo.user.id,
                                    'inspectionResult':inspectionResult,
                                    'rectificationItem':this.dataForm.rectificationItem,
                                }),
                                'qmsInspectionSheetItems':JSON.stringify(this.dataList)
                            })
                        }).then(({data}) => {
                            if (data && data.code === 40000) {
                                this.messageBox && this.messageBox.close();
                                this.messageBox = this.$message({
                                    message: data.msg,
                                    type: 'success',
                                    duration: 1500
                                });
                                this.visible = false;
                                this.$emit('refreshDataList')
                            } else {
                                this.messageBox && this.messageBox.close();
                                this.messageBox = this.$message.error(data.msg)
                            }
                        })
                    }
                });
            },

            getCheckItems() {
                this.dataListLoading = true
                this.$http({
                    url: this.appHttp.adornAppUrl('/operatorFinish/getCheckItems'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.pageIndex,
                        'size': this.pageSize,
                        'id': this.dataForm.id
                    })
                }).then(({data}) => {
                    if (data.page !== undefined) {
                        this.dataList = data.page.records
                        this.totalPage = data.page.total
                    } else {
                        this.dataList = []
                        this.totalPage = 0
                    }
                    this.dataListLoading = false
                })
            }
        }
    }
</script>

<style scoped>

</style>