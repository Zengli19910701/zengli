<template>
    <el-dialog
            :title="'分配工时'"
            :close-on-click-modal="false"
            append-to-body
            :visible.sync="visible"
            width="900px">
        <el-form :model="dataForm" :rules="dataRule" ref="dataForm" @keyup.enter.native="dataFormSubmit()"
                 label-width="100px">
            <el-row>
                <el-col :span="8">
                    <el-form-item label="操作者" prop="operatorName">
                        <el-input show-word-limit v-model.trim="dataForm.operatorName" placeholder="" disabled></el-input>
                    </el-form-item>
                </el-col>
                <el-col :span="8">
                    <el-form-item label="定额工时" prop="ratedHour">
                        <el-input show-word-limit v-model.trim="dataForm.ratedHour" placeholder="" disabled></el-input>
                    </el-form-item>
                </el-col>
            </el-row>
        </el-form>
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
                        prop="userName"
                        label="人员">
                </el-table-column>
                <el-table-column prop="ratedHour" label="分配工时" width="100" show-overflow-tooltip align="center">
                    <template slot-scope="scope">
                        <el-input placeholder="请输入" size="small" v-model="scope.row.workHour" @change="checkChange(scope.row)"></el-input>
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
        <span slot="footer" class="dialog-footer">
            <el-button size="larger" type="primary" @click="submit()">确定</el-button>
            <el-button size="larger" @click="visible = false">关闭</el-button>
      </span>
    </el-dialog>
</template>

<script>
    import {formatDate} from "element-ui/lib/utils/date-util";

    export default {
        name: "RatedHourAllocation",
        data() {
            return {
                visible: false,
                currentAppId: '',
                dataForm: {
                    id: '',
                    operatorName: '',
                    ratedHour: ''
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
                userInfo: '',
                taskId:''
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
                this.getEndUsers()
            },
            // 当前页
            currentChangeHandle(val) {
                this.pageIndex = val
                this.getEndUsers()
            },
            init(row) {
                this.userInfo = JSON.parse(sessionStorage.getItem('userInfo'))
                if (this.$refs['dataForm'] !== undefined) {
                    this.$refs['dataForm'].resetFields()
                }
                this.visible = true
                this.taskId=row.id
                if (row) {
                    this.dataForm.operatorName = this.userInfo.user.userName
                    this.dataForm.ratedHour = row.ratedHour
                }

                this.getEndUsers();
            },

            getEndUsers() {
                this.dataListLoading = true
                this.$http({
                    url: this.appHttp.adornAppUrl('/operatorFinish/getEndUsers'),
                    method: 'get',
                    params: this.appHttp.adornParams({
                        'current': this.pageIndex,
                        'size': this.pageSize,
                        'taskId': this.taskId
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
            },

            checkChange(row){
                this.dataList.find(x=>x.id===row.id).workHour=row.workHour
                console.log("result",this.dataList)
            },

            submit() {
                this.$refs['dataForm'].validate((valid) => {
                    if (valid) {
                        this.$http({
                            url: this.appHttp.adornAppUrl(`/operatorFinish/allocateRatedHour`),
                            method: 'post',
                            data:this.appHttp.adornData(this.dataList)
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

        }
    }
</script>

<style scoped>

</style>